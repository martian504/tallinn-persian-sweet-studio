import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { site } from "@/content/site";
import { purgeExpiredResearchData } from "./interest.server";

type Counts = Record<string, number>;

function tally(values: (string | null)[]): Counts {
  const counts: Counts = {};
  for (const v of values) {
    if (v) counts[v] = (counts[v] ?? 0) + 1;
  }
  return counts;
}

/** The research results. Only the site administrator gets them; everyone else gets a refusal. */
export const getDashboard = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { supabase, userId } = context;
    const { data: isAdmin, error: roleError } = await supabase.rpc("has_role", {
      _user_id: userId,
      _role: "admin",
    });
    if (roleError) throw new Error("Could not check access");
    if (!isAdmin) return { authorized: false as const, userId };

    await purgeExpiredResearchData();

    const [visits, submissions, waitlist] = await Promise.all([
      supabase.from("interest_page_visits").select("id", { count: "exact", head: true }),
      supabase
        .from("interest_submissions")
        .select("products, frequency, price_range, location", { count: "exact" })
        .range(0, 9999),
      supabase
        .from("waitlist_signups")
        .select("id, email, created_at", { count: "exact" })
        .order("created_at", { ascending: false })
        .range(0, 999),
    ]);
    if (visits.error || submissions.error || waitlist.error) {
      throw new Error("Could not load the results");
    }

    const rows = submissions.data;
    return {
      authorized: true as const,
      visits: visits.count ?? 0,
      submissions: submissions.count ?? rows.length,
      surveys: rows.filter((r) => r.frequency || r.price_range || r.location).length,
      products: tally(rows.flatMap((r) => r.products)),
      frequency: tally(rows.map((r) => r.frequency)),
      priceRange: tally(rows.map((r) => r.price_range)),
      location: tally(rows.map((r) => r.location)),
      waitlistCount: waitlist.count ?? waitlist.data.length,
      waitlist: waitlist.data.map((w) => ({ id: w.id, email: w.email, createdAt: w.created_at })),
      retentionMonths: site.researchRetentionMonths,
    };
  });

/** Removes one address from the waitlist, for when someone withdraws their consent. */
export const removeWaitlistEntry = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data) => z.object({ id: z.uuid() }).parse(data))
  .handler(async ({ data, context }) => {
    const { data: isAdmin } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (!isAdmin) throw new Error("Not allowed");
    const { error } = await context.supabase.from("waitlist_signups").delete().eq("id", data.id);
    if (error) throw new Error("Could not remove the address");
    return { ok: true };
  });
