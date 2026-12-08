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
- All visible UI copy lives in `src/i18n/locales/en.ts` and product text uses `Localized` objects read with `loc()`. Why: Estonian and Persian are planned; components must not hard-code copy.
- Brand and contact values live in `src/content/site.ts`. Why: one place to change handles and links.
- No prices, sizes, availability, order buttons, forms, cart, checkout or payment code, and no price fields in product data; `src/test/catalogue.test.ts` enforces this. Why: the site is a portfolio of previous work, not an operating food business.
- Instagram links go to the profile only (`site.instagramUrl`), never to a direct-message link. Why: Instagram is for following the brand, not for orders.
- The brand mark is rendered only by `src/components/site/Logo.tsx`. Why: swapping in the owner's logo file is a one-file change.
- Product photos come only from the owner's uploads; a product with no photo renders the placeholder in `src/components/site/ProductPhoto.tsx`. Why: the owner forbids generated or stock product images.
