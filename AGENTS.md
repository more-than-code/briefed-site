# briefed-site

Briefed's public site at https://briefed.cv: landing (`/`), Docs (`/docs`), Privacy Policy (`/privacy`), Terms of
Service (`/terms`). SvelteKit with adapter-static, every page prerendered, published by
Cloudflare Pages from `main`. The app is `app.briefed.cv` (bfd-backend); every other path here
answers 308 to it. Hosting and redirects: `docs/hosting.md`. Behaviour: `docs/behaviour.md`.
The landing page follows the `more-than-code/landing-page` skill, so setup details go on `/docs`: its section ranking table, header
record and exceptions are in `docs/landing.md`, and every claim on the page or in `static/llms.txt`
needs a row in `docs/claims.md` with its proof on bfd-backend `main`. A change to the sections or
header changes those tables in the same PR.

Work items: Defect Drainer project "Briefed" (prj_e0ea38874c0d9deb). PRs go into `dev`; Joe
merges `dev` into `main`, which deploys.

## Gates

`pnpm check`, `pnpm test`, `pnpm build` (fails when Product Kit's `site-check` finds a dead link, an
address or script `site-check.config.mjs` does not list, or a wrong header, footer, section order, link
preview, video or crawler file, or when `scripts/check-site.mjs` finds the tables in `docs/landing.md`, the
hero, the wording or llms.txt out of step),
and `pnpm parity <path-to-app>` when `src/app.css` or `static/brand/` change. CI
(`.github/workflows/checks.yml`, job `site`) runs check, test and build on release PRs (`dev` into
`main`), on `main` and by hand, not on PRs into `dev`; `parity` stays local, as it needs the app's
checkout.

Merging into `dev` (Joe, 2026-12-21, Briefed DD k866). PRs into `dev` run no CI and no check is
required on `dev` (no ruleset or branch protection covers it), so the gates run by hand, picked by
the same path map release CI reads:

- **Running the gates.** `.github/path-gates.json` names each check's commands (`commands`, CI's
  steps); Product Kit's `actions/path-gates` (v0.3.1 and up) picks the checks a branch's changed
  paths select, with the map from `origin/dev`, and runs them, at the version the workflow pins:

  ```bash
  git fetch origin dev && git merge origin/dev
  pin=$(grep -rhoE 'actions/path-gates@[0-9a-f]{40}' .github/workflows | head -n1 | cut -d@ -f2)
  gates=$(cd "$(mktemp -d)" && pwd -P)/path-gates.mjs   # no symlink in the path (Product Kit 1jcl)
  curl -fsSL "https://raw.githubusercontent.com/more-than-code/product-kit/$pin/actions/path-gates/index.mjs" -o "$gates"
  node "$gates" run          # exit 0 only if every selected check passed; paste its table (no table means nothing ran: not a pass)
  ```

  When a branch changes a command, `run` prints both versions and runs nothing: read the change, then
  run again with `--accept-commands`. Today only group `docs` (`docs/**`, `README.md`, `AGENTS.md`,
  `CLAUDE.md`) skips `site`. Also run `pnpm parity <path-to-app>` when `src/app.css` or
  `static/brand/` change.
- **Author.** Before opening the PR, the authoring thread merges the latest `origin/dev` into its
  branch (its branch starts from `origin/dev`) and runs the gates its changed paths select there. It
  lists them in the PR's gate table.
- **Review and merge.** An independent review thread, never the author, merges the PR's head into the
  latest `origin/dev` on its own machine (`git checkout --detach origin/dev && git merge --no-ff
  <head>`), runs the gates the PR's changed paths select on that tree, and merges only if all pass
  and the PR's head is still the one tested. If `dev` moves before the merge, it merges the new `dev`
  in and tests again. Nobody rebases or force-pushes a pushed branch. Put the commands and results in
  the review.
- **Release.** CI runs once per release, on the `dev` into `main` PR (Joe, 2026-12-22): open it
  only once every PR of the release is merged into `dev`, and never start Checks by hand on a branch
  or on `dev` as well. A red release run means a `dev` merge skipped the step above: fix it on `dev`
  first, then re-run the release.

Path gates: Product Kit's `actions/path-gates` (pinned by SHA, v0.3.1; its CHANGELOG has the map
format) reads the path map `.github/path-gates.json` from the PR's base and decides, from the PR's
changed files, whether job `site` runs check, test and build; the job always runs and reports. A check is skipped only when every
changed file is in a group that may skip it, and a file in no group runs everything. Group `docs`
(`docs/**`, `README.md`, `AGENTS.md`, `CLAUDE.md`) skips `site`; site code (`src/**`, including
`src/lib/legal/*.md`, `static/**`, `functions/**`, `scripts/**`, `workers/**`, the configs) and `ci` (`.github/**`,
the pnpm manifests, `.npmrc`, `.gitignore`) skip nothing. A new top-level file or folder needs a
group: the job's "Path map coverage" step (the action with `coverage: 'true'`) fails when a tracked
file is in none or a glob matches nothing.

## Rules

- No `/api` call, no cookie, no session, and no analytics code in this repo's source. Two counters run
  on the pages, and the privacy policy names both: Cloudflare adds its Web Analytics script when it
  serves them, and the build adds GoatCounter's through `site-check count` (`docs/hosting.md`, Web
  Analytics and GoatCounter). Links into the app are absolute, from `src/lib/site.ts`.
  One exception, not part of the site and with no analytics: `workers/cv-pages/` asks the app's API for a published CV
  (`docs/hosting.md`, Public CV pages; Joe, 2026-12-23).
- `src/app.css` and `static/brand/` stay byte-identical with the app's; change them there first.
- UI primitives come from Product Kit (`@more-than-code/product-kit-web/<name>`), and so do the header, footer,
  head tags, video player and Updated date (`@more-than-code/product-kit-site`), frozen here. Their look is set in
  `src/site.css`; the footer lists no sister products.
- Use pnpm 12.5.1 (`packageManager`); keep svelte on 5.57.x as the app does.
- This repo is public, so CI runs on GitHub-hosted runners (`runs-on: ubuntu-latest`), never the
  more-than-code shared self-hosted runner, where a fork PR could run code (Joe, 2026-12-20).
