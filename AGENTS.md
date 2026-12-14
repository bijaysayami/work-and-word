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
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Site portfolio and sample client/testimonial content lives in src/components/site/data.ts so it can be updated in one place; portfolio descriptions use verified public content without inferring delivered services or technology stacks.
- Animations use framer-motion; respect reduced motion.
- Decorative hero orbit motion uses lightweight SVG/CSS with Framer Motion pointer springs; keep it non-interactive and always playing, with reduced-motion preferences still honoured, to preserve readable, accessible content.
- Contact enquiries use TanStack server functions with shared validation and Lovable Cloud storage so browser code never handles privileged credentials.
- Desktop brand cursors use CSS SVG cursor images with native fallbacks; retain text and disabled cursors so controls remain recognizable.
- Page-level horizontal overflow clipping uses `overflow-x-clip`, never `overflow-x-hidden`, because an `overflow: hidden` ancestor becomes a scroll container and silently disables `position: sticky`.

- Standalone hosting exports keep original compiled CSS and markup, with independent vanilla JavaScript and private PHP enquiry storage; this preserves appearance without requiring React on the external host.
