import { createServerFn } from "@tanstack/react-start";
import { getDictionary } from "@/i18n";
import { interestSchema, waitlistSchema } from "./interest.schema";
import {
  purgeExpiredResearchData,
  saveInterest,
  saveInterestPageVisit,
  saveWaitlistSignup,
} from "./interest.server";

/** Saves a visitor's wishlist and optional survey answers. Interest only: never an order. */
export const submitInterest = createServerFn({ method: "POST" })
  .inputValidator((data) => interestSchema.parse(data))
  .handler(async ({ data }) => {
    if (data.website) return { ok: true };
    await saveInterest(data);
    await purgeExpiredResearchData();
    return { ok: true };
  });

/** Adds an email address to the launch waitlist, with the consent wording that was shown. */
export const joinWaitlist = createServerFn({ method: "POST" })
  .inputValidator((data) => waitlistSchema.parse(data))
  .handler(async ({ data }) => {
    if (data.website) return { ok: true };
    // Saved in the language the visitor read it in.
    await saveWaitlistSignup(data.email, getDictionary(data.locale).interest.waitlist.consent);
    return { ok: true };
  });

/** Counts one visit to the research page. Saves only the time. */
export const recordInterestVisit = createServerFn({ method: "POST" }).handler(async () => {
  await saveInterestPageVisit();
  return { ok: true };
});
