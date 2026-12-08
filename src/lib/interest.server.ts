// Saves research answers with server-side credentials: visitors can add, never read.
import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { site } from "@/content/site";
import type { InterestInput } from "./interest.schema";

/** Deletes research data older than the retention period stated in the privacy policy. */
export async function purgeExpiredResearchData(): Promise<void> {
  const cutoff = new Date();
  cutoff.setMonth(cutoff.getMonth() - site.researchRetentionMonths);
  const before = cutoff.toISOString();
  const results = await Promise.all([
    supabaseAdmin.from("interest_submissions").delete().lt("created_at", before),
    supabaseAdmin.from("waitlist_signups").delete().lt("created_at", before),
    supabaseAdmin.from("interest_page_visits").delete().lt("created_at", before),
  ]);
  for (const { error } of results) {
    if (error) console.error("research data purge failed", error.message);
  }
}

export async function saveInterest(input: InterestInput): Promise<void> {
  const { error } = await supabaseAdmin.from("interest_submissions").upsert(
    {
      submission_key: input.submissionKey,
      products: input.products,
      frequency: input.frequency ?? null,
      price_range: input.priceRange ?? null,
      location: input.location ?? null,
    },
    { onConflict: "submission_key", ignoreDuplicates: true },
  );
  if (error) {
    console.error("interest submission failed", error.message);
    throw new Error("Could not save the feedback");
  }
}

/** Saves an address once; signing up again with the same address changes nothing. */
export async function saveWaitlistSignup(email: string, consentText: string): Promise<void> {
  const { error } = await supabaseAdmin
    .from("waitlist_signups")
    .insert({ email, consent_given: true, consent_text: consentText });
  // 23505: this address is already on the waitlist.
  if (error && error.code !== "23505") {
    console.error("waitlist signup failed", error.message);
    throw new Error("Could not save the email address");
  }
}

export async function saveInterestPageVisit(): Promise<void> {
  const { error } = await supabaseAdmin.from("interest_page_visits").insert({});
  if (error) console.error("interest page visit failed", error.message);
}
