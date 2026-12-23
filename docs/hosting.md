# Hosting: Cloudflare Pages at briefed.cv

This repo is Briefed's public site. Cloudflare Pages builds it from `main` and serves it at the
apex `briefed.cv` (and `www.briefed.cv`, which redirects to the apex). The app is on
`app.briefed.cv` (Go, Vercel project `bfd-backend-go`); MCP and OAuth are on `mcp.briefed.cv`.
Background: bfd-backend phase 7 spec, sections 2 and 7 (DD ev6j).

## Pages project settings

| Setting | Value |
|---|---|
| Repository | `more-than-code/briefed-site`, production branch `main` |
| Framework preset | SvelteKit (or none) |
| Build command | `corepack enable && pnpm install --frozen-lockfile && pnpm build` |
| Build output directory | `build` |
| Root directory | `/` (the `functions/` folder must be at the root) |
| Environment variables | `NODE_VERSION=22` |
| Custom domains | `briefed.cv`, `www.briefed.cv` |
| Web Analytics | off: the privacy policy names no analytics for this site |

Preview deployments (`*.briefed-site.pages.dev`) answer `X-Robots-Tag: noindex` (`static/_headers`).

## What answers what

| Path | Answer |
|---|---|
| `/`, `/docs`, `/privacy`, `/terms` | the prerendered page (`build/index.html`, `docs.html`, `privacy.html`, `terms.html`) |
| `/_app/*`, `/brand/*`, `/marketing/*`, `/robots.txt`, `/sitemap.xml` | the file; `/_app/immutable/*` cached for a year |
| `/privacy/`, `/terms.html`, `/index.html` | 308 to this site's page |
| anything else (`/login`, `/s/...`, `/job-postings/shared/...`, `/api/...`, `/mcp`, `/oauth/...`, mail links) | 308 to the same path and query on `https://app.briefed.cv` |

The redirect is a Pages Function (`functions/[[path]].ts`, logic in `functions/redirect.ts`), not
`_redirects`: Cloudflare applies `_redirects` rules even where a file exists, so a catch-all rule
would send the landing page itself to the app. `static/_routes.json` keeps the Function off this
site's own files, so they never run code. Its include and exclude rules together stay under 100
(Cloudflare's limit); a test checks both.

## Links

Every way into the app is absolute (`src/lib/site.ts`): Sign in goes to `https://app.briefed.cv/`,
Create account to `https://app.briefed.cv/login?mode=register`, and a prompt typed or picked on
the landing to `https://app.briefed.cv/login?mode=register#prompt=<text>`. `pnpm build` fails
when a built page links to a path this site does not serve (`scripts/check-links.mjs`).

## Theme and brand parity

`src/app.css` and `static/brand/` are copies of the app's and must stay byte-identical with it.
`pnpm parity <path-to-app>` compares them; the app root holds `src/app.css` and `static/brand/`
(bfd-webapp today, bfd-backend `web/` after the repo move). Change them in the app first, then
copy them here in a PR.
