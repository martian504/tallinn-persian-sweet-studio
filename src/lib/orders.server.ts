import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import type { OrderInquiry } from "./orders.schema";

// Stores one inquiry. Visitors may only add rows; nobody can read them from the site.
export async function saveOrderInquiry(input: OrderInquiry): Promise<void> {
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
  const supabase = createClient<Database>(process.env["SUPABASE_URL"]!, key, {
    auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
    global: {
      // Opaque sb_ keys aren't JWTs; send only apikey, not the default Authorization bearer.
      fetch: (url, init) => {
        const h = new Headers(init?.headers);
        if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) {
          h.delete("Authorization");
        }
        h.set("apikey", key);
        return fetch(url, { ...init, headers: h });
      },
    },
  });

  const { error } = await supabase.from("order_inquiries").insert({
    name: input.name,
    contact: input.contact,
    product: input.product || null,
    quantity: input.quantity || null,
    message: input.message || null,
  });
  if (error) {
    console.error("order inquiry insert failed", error.message);
    throw new Error("Could not save the inquiry");
  }
}
