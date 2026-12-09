// Shapes of what the research page may send. Shared by the page and the server.
import { z } from "zod";
import { products } from "@/content/products";
import { defaultLocale, localeIds } from "@/i18n";

export const frequencyIds = [
  "monthly",
  "special_occasions",
  "few_times_a_year",
  "just_curious",
] as const;
// These ids are also the values the database accepts: change both together.
export const priceRangeIds = ["15_25", "25_35", "35_45", "45_55", "over_55", "not_sure"] as const;
export const locationIds = ["tallinn", "tartu", "elsewhere_estonia", "europe", "world"] as const;

const slugs = new Set(products.map((p) => p.slug));

// `website` is a hidden trap field: people leave it empty, automated senders fill it in.
const trap = z.string().max(200).optional();

export const interestSchema = z.object({
  /** Made once per attempt in the browser, so a double click or retry saves one row. */
  submissionKey: z.uuid(),
  products: z
    .array(z.string().max(80))
    .min(1)
    .max(products.length)
    .refine((list) => list.every((s) => slugs.has(s)), "Unknown product")
    .refine((list) => new Set(list).size === list.length, "Duplicate product"),
  frequency: z.enum(frequencyIds).optional(),
  priceRange: z.enum(priceRangeIds).optional(),
  location: z.enum(locationIds).optional(),
  website: trap,
});
export type InterestInput = z.infer<typeof interestSchema>;

export const waitlistSchema = z.object({
  email: z.string().trim().toLowerCase().max(255).pipe(z.email()),
  /** The consent box must be ticked; it is never pre-ticked. */
  consent: z.literal(true),
  /** The language the visitor read the consent sentence in. */
  locale: z.enum(localeIds).default(defaultLocale),
  website: trap,
});
export type WaitlistInput = z.infer<typeof waitlistSchema>;
