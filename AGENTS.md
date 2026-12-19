# briefed-site

Briefed's public site at https://briefed.cv: landing (`/`), Privacy Policy (`/privacy`), Terms of
Service (`/terms`). SvelteKit with adapter-static, every page prerendered, published by
Cloudflare Pages from `main`. The app is `app.briefed.cv` (bfd-backend); every other path here
answers 308 to it. Hosting and redirects: `docs/hosting.md`. Behaviour: `docs/behaviour.md`.

Work items: Defect Drainer project "Briefed" (prj_e0ea38874c0d9deb). PRs go into `dev`; Joe
merges `dev` into `main`, which deploys.

## Gates

`pnpm check`, `pnpm test`, `pnpm build` (fails on a link to a path this site does not serve),
and `pnpm parity <path-to-app>` when `src/app.css` or `static/brand/` change.

## Rules

- No `/api` call, no cookie, no session, no analytics. Links into the app are absolute, from
  `src/lib/site.ts`.
- `src/app.css` and `static/brand/` stay byte-identical with the app's; change them there first.
- UI primitives come from Product Kit (`@more-than-code/product-kit-web/<name>`), frozen here.
- Use pnpm 12.5.1 (`packageManager`); keep svelte on 5.57.x as the app does.
