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
| Web Analytics | on (Joe, 2026-12-23, DD qmp6), and named in the privacy policy, see [Web Analytics](#web-analytics) |

Preview deployments (`*.briefed-site.pages.dev`) answer `X-Robots-Tag: noindex` (`static/_headers`).

## Web Analytics

Cloudflare Web Analytics is on for `briefed.cv`. The script is not in this repo: Cloudflare adds it
to each page as it serves it, loads it from `static.cloudflareinsights.com`, and takes the data at
`/cdn-cgi/rum` on this domain. To check, ask for a page as a browser does, since a plain `curl`
gets it without the script:

```bash
curl -s -A 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/140.0 Safari/537.36' \
  -H 'Accept: text/html' https://briefed.cv/ | grep cloudflareinsights
```

What it collects, from Cloudflare's docs
([beacon](https://developers.cloudflare.com/speed/observatory/rum-beacon/),
[dimensions](https://developers.cloudflare.com/web-analytics/data-metrics/dimensions/),
[Core Web Vitals](https://developers.cloudflare.com/web-analytics/data-metrics/core-web-vitals/)):
page path, referrer, country, browser, operating system, device type, load timings and the element
behind a slow one. It uses no cookie or browser storage, and discards the IP address. The privacy
policy ("Usage statistics on our public pages") says the same, so switching it off, or adding
another tool, changes the policy too.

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
