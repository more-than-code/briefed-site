# briefed-site

Briefed's public site at https://briefed.cv: landing (`/`), Privacy Policy (`/privacy`), Terms of
Service (`/terms`). SvelteKit with adapter-static, every page prerendered, published by
Cloudflare Pages from `main`. The app is `app.briefed.cv` (bfd-backend); every other path here
answers 308 to it. Hosting and redirects: `docs/hosting.md`. Behaviour: `docs/behaviour.md`.
The landing page follows Skill Forge's `landing-page` skill: its section ranking table, header
record and exceptions are in `docs/landing.md`, and every claim on the page or in `static/llms.txt`
needs a row in `docs/claims.md` with its proof on bfd-backend `main`. A change to the sections or
header changes those tables in the same PR.

Work items: Defect Drainer project "Briefed" (prj_e0ea38874c0d9deb). PRs go into `dev`; Joe
merges `dev` into `main`, which deploys.

## Gates

`pnpm check`, `pnpm test`, `pnpm build` (fails on a link to a path this site does not serve, or
when `scripts/check-site.mjs` finds the sections, header, link previews or llms.txt out of step),
and `pnpm parity <path-to-app>` when `src/app.css` or `static/brand/` change. CI
(`.github/workflows/checks.yml`, job `site`) runs check, test and build on release PRs (`dev` into
`main`), on `main` and by hand, not on PRs into `dev`; `parity` stays local, as it needs the app's
checkout.

Merging into `dev` (Joe, 2026-12-21, Briefed DD k866): a PR into `dev` gets no CI, so the review
thread runs the gates itself before it merges. Fetch `dev`, check out the latest `origin/dev`, merge
the PR's head into it locally (`git merge --no-ff`), and there run `pnpm install --frozen-lockfile`,
`pnpm check`, `pnpm test` and `pnpm build` in full whatever the PR changed (the path map's skips are
for CI), plus `pnpm parity` when the PR touches `src/app.css` or `static/brand/`. Merge only when they
pass on that tree and the PR's head is still the one tested; if `dev` moves first, test again. Put
the commands and results in the PR's review.

Path gates: Product Kit's `actions/path-gates` (pinned by SHA, v0.1.1; its CHANGELOG has the map
format) reads the path map `.github/path-gates.json` from the PR's base and decides, from the PR's
changed files, whether job `site` runs check, test and build; the job always runs and reports. A check is skipped only when every
changed file is in a group that may skip it, and a file in no group runs everything. Group `docs`
(`docs/**`, `README.md`, `AGENTS.md`, `CLAUDE.md`) skips `site`; site code (`src/**`, including
`src/lib/legal/*.md`, `static/**`, `functions/**`, `scripts/**`, the configs) and `ci` (`.github/**`,
the pnpm manifests, `.npmrc`, `.gitignore`) skip nothing. A new top-level file or folder needs a
group: the job's "Path map coverage" step (the action with `coverage: 'true'`) fails when a tracked
file is in none or a glob matches nothing.

## Rules

- No `/api` call, no cookie, no session, no analytics. Links into the app are absolute, from
  `src/lib/site.ts`.
- `src/app.css` and `static/brand/` stay byte-identical with the app's; change them there first.
- UI primitives come from Product Kit (`@more-than-code/product-kit-web/<name>`), frozen here.
- Use pnpm 12.5.1 (`packageManager`); keep svelte on 5.57.x as the app does.
- This repo is public, so CI runs on GitHub-hosted runners (`runs-on: ubuntu-latest`), never the
  more-than-code shared self-hosted runner, where a fork PR could run code (Joe, 2026-12-20).
