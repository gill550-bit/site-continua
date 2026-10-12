<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep all site copy, public links, contact placeholders and commercial configuration in `src/content.ts` so later content updates have one source of truth.
- Use TanStack file routes with shared site chrome (`site-shell`) and shared section components (`sections.tsx`) so each URL has independent metadata (`pageHead`) and consistent navigation.
- Keep unavailable contact actions disabled behind a clear placeholder notice; do not create live contact URLs until valid details are configured.
- Do not add `.env` files or read `import.meta.env` / `process.env` for site configuration: keep public config in `src/content.ts` and any real secret in Lovable's secret store, because the app deploys as an edge function and a committed env file would ship its contents.
