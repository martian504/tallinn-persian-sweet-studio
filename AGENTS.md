<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Products live only in `src/content/products.ts`; cards and product pages render from that list. Why: the owner must be able to change the collection in one place.
- UI copy lives in `src/i18n/locales/<lang>.ts` (same keys per language) and product text is a `Localized` with every language. Why: the owner requires every text in each language.
- Read copy with `useI18n()` in components and `getDictionary(match.context.locale)` in `head()`, never at module scope. Why: the language is per visitor.
- The language is resolved only in the root `beforeLoad` and changed only via `setLocale`. Why: first render, later pages and `<html lang>` stay in step.
- Survey option ids in `src/lib/interest.schema.ts` must equal the check constraints on `interest_submissions`. Why: a missing option renders but fails to save.
- The waitlist saves the consent sentence in the language sent with the sign-up. Why: stored consent must be the wording the visitor read.
- Product photographs open only through `src/components/site/Lightbox.tsx`, shown whole. Why: the owner forbids cropping in the viewer.
- Brand and contact values live in `src/content/site.ts`. Why: one place to change handles and links.
- No prices, sizes, availability, order buttons, order forms, cart, checkout or payment code, and no price fields in product data; `src/test/catalogue.test.ts` enforces this. Why: the site is a portfolio of previous work, not an operating food business.
- The one exception is the market research page (`/interest`, copy under `en.interest`): a wishlist, an optional survey that asks about a price range, and an optional consented email waitlist. It records interest only. Why: the owner is testing demand before deciding to register a business.
- Research data is written only by server functions in `src/lib/interest.functions.ts` using the service-role client; no table has an anonymous policy. Why: visitors must never be able to read submissions or emails.
- Results are read only through `src/lib/dashboard.functions.ts`, which checks `has_role(..., 'admin')` on every call; `/dashboard`'s route guard is not the security boundary. Why: the guard protects the page, not the data.
- Sign-in is Lovable Auth, for the site administrator only; admin rights come from `user_roles`, granted by migration or an `invitations` row applied in the sign-in hook. Why: no visitor accounts, and nobody may promote themselves.
- The retention period lives in `site.researchRetentionMonths`; `purgeExpiredResearchData` enforces it and the privacy policy prints it. Why: the stated period and the real deletion must not drift apart.
- Instagram links go to the profile only (`site.instagramUrl`), never to a direct-message link. Why: Instagram is for following the brand, not for orders.
- The brand mark is rendered only by `src/components/site/Logo.tsx`. Why: swapping in the owner's logo file is a one-file change.
- Product photos come only from the owner's uploads; a product with no photo renders the placeholder in `src/components/site/ProductPhoto.tsx`. Why: the owner forbids generated or stock product images.
- Persian motifs (`pattern-tile`, `frieze`, `arch`) are utilities in `src/styles.css` drawn with CSS masks, and the star divider lives in `src/components/site/Ornament.tsx`. Why: the motif colour comes from a token and the identity changes in one place.
- `arch` is only for atmosphere pictures, never for the owner's product photographs. Why: her photos must not be cut into shapes.
- No border, outline or inset line is drawn on or around any picture. Why: the owner wants images to blend into the layout without a frame.
