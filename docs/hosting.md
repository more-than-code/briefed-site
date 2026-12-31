# Hosting: Cloudflare Pages at briefed.cv

This repo is Briefed's public site. Cloudflare Pages builds it from `main` and serves it at the
apex `briefed.cv` (and `www.briefed.cv`, which redirects to the apex). The app is on
`app.briefed.cv` (Go, a container on a server of our own); MCP and OAuth are on `mcp.briefed.cv`.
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

## GoatCounter

GoatCounter counts page visits next to Cloudflare Web Analytics (Briefed DD lz0i). Its code is
`goatcounter` in `site-check.config.mjs`, and the numbers are at `https://briefed.goatcounter.com`.
The script is in no source file: `pnpm build` runs Product Kit's `site-check count`, which puts it,
pinned by its hash, on every built page and `404.html`, and `site-check` then fails when a page lacks
it. A visit is counted when a page loads, so `<body data-sveltekit-reload>` in `src/app.html` makes
every link load its page anew; `site-check` fails without it. Visits on `localhost` are not counted;
visits to a preview deployment are.

What it collects, from GoatCounter's docs ([privacy](https://www.goatcounter.com/help/privacy),
[sessions](https://www.goatcounter.com/help/sessions)) and
[source](https://github.com/arp242/goatcounter) (default settings in `settings.go`, `count.v5.js`),
read at c031008 on 2026-12-25: page path and title, referrer, campaign tags in the address, browser,
operating system, screen width, country, and region for the US, Russia and China. No cookie or
browser storage. IP address and user agent are kept in memory for less than a day after the last visit,
in two places. The session list drops them after 8 hours (`memstore.go`); a restart writes that list to
the database and deletes it when GoatCounter starts again (`StoreSessions`), so its help page's "never
stored" is not quite true. The request limiter on `/count` drops them after 12 to 18 hours
(`handlers/mw.go`, `Ratelimit`; `sethvargo/go-limiter` clears keys idle for 12 hours, every 6 hours),
in v2.7.0 as well (Briefed DD 8w86).

Two cases are kept longer. A visit taken for a bot, which happens by IP range alone for cloud hosts and so
for some VPNs and company networks, is not counted: its path, full user agent and time, without the IP
address, stay in the `bots` table for 30 days (`handlers/count.go`, `memstore.go` `Persist`,
`cron/tasks.go` `oldBot`). When storing a visit fails, the error log gets the whole visit, IP address
included (`processHit`), with no time limit in the code. What goatcounter.com's own web server logs
can't be read from the source.

The privacy policy ("Visit counts on our public pages") says the same and rests on the default settings:
turning on **Individual pageviews**, **Language** or more regions in GoatCounter changes the policy first.

## What answers what

Other `<name>.briefed.cv` addresses are [public CV pages](#public-cv-pages).

| Path | Answer |
|---|---|
| `/`, `/docs`, `/privacy`, `/terms` | the prerendered page (`build/index.html`, `docs.html`, `privacy.html`, `terms.html`) |
| `/_app/*`, `/brand/*`, `/marketing/*`, `/robots.txt`, `/sitemap.xml` | the file; `/_app/immutable/*` cached for a year |
| a missing file under `/_app/`, `/brand/` or `/marketing/` | 404 with `static/404.html`, `Cache-Control: no-store`, see [Missing files](#missing-files) |
| `/privacy/`, `/terms.html`, `/index.html` | 308 to this site's page |
| `/marketing/player` | the video's page (`build/marketing/player.html`); `_headers` lets this site, and no other, show it in a frame |
| anything else (`/login`, `/s/...`, `/job-postings/shared/...`, `/api/...`, `/mcp`, `/oauth/...`, mail links) | 308 to the same path and query on `https://app.briefed.cv` |

The redirect is a Pages Function (`functions/[[path]].ts`, logic in `functions/redirect.ts`), not
`_redirects`: Cloudflare applies `_redirects` rules even where a file exists, so a catch-all rule
would send the landing page itself to the app. `static/_routes.json` keeps the Function off this
site's own files, so they never run code. Its include and exclude rules together stay under 100
(Cloudflare's limit); a test checks both.

## Missing files

`static/404.html` must stay at the top of the build. Without it Pages takes the site for a
single-page app and answers a missing file with the landing page and 200. During a release a server
can be asked for a new script before it has it; that HTML then matched the `/_app/immutable/*` rule
in `static/_headers` and was cached under the script's address for a year (2026-12-23, DD iyyn).
With the file, Pages answers 404 with `no-store`, which it sets itself whatever `_headers` says, so
the next load asks again. `pnpm build` fails when the file is missing. To check a deployment:

```bash
curl -sI https://briefed.cv/_app/immutable/missing.js | grep -iE '^HTTP|cache-control'   # 404, no-store
```

## Public CV pages

`https://<name>.briefed.cv/` is a CV a Briefed user published (bfd-backend `docs/public-cv-pages.md`, Briefed DD a9ky). It is not
part of the Pages site: a Cloudflare Worker, `cv-pages`, serves it from `workers/cv-pages/worker.js`. The Worker asks
`https://api.briefed.cv/api/public/cv-pages/<name>` for the page, sends the name and nothing about the visitor, and keeps a page, or
"there is none", for 60 seconds. It has no secret, no build and no dependency. **Merging does not deploy it:** the file is uploaded
as it is, on Joe's word.

| In the `briefed.cv` zone | Value |
|---|---|
| Worker | `cv-pages`, module `worker.js`, compatibility date the day it is uploaded, `workers.dev` address off, logs off |
| DNS record | `*`, type `AAAA`, `100::`, proxied. Every other record wins over it |
| Route to the Worker | `*.briefed.cv/*` |
| Routes with no Worker | `www`, `api`, `app`, `mcp` and `joezhou`, each `<name>.briefed.cv/*`, which the wildcard would otherwise catch; the more specific route wins |
| Rate limiting rule | the free plan has one, counting 10 seconds and blocking for 10; not made yet. Its limit and what it may match are decided at the first deployment and written here |

Set the five routes with no Worker **before** the wildcard one: `api` and `www` are proxied, so without theirs the Worker answers for
them.

**Before adding a DNS record on `briefed.cv`**, add its name to `inZone` in bfd-backend `server/internal/cvpage/names.go`, check that
no user holds it, and add a route with no Worker. A record always wins over a user's page.

The free Workers plan gives 100,000 requests a day for the whole account, this site's redirect Function included. Past it both answer
Cloudflare's error until midnight UTC.

To check it, with a page published as `<name>`:

```bash
for h in www api app mcp joezhou; do curl -sI https://$h.briefed.cv/ | head -1; done   # as before the change
curl -sI https://briefed.cv/ | head -1                                                    # 200
curl -s -o /dev/null -w '%{http_code}\n' https://nobody-has-this.briefed.cv/             # 404
curl -sI https://<name>.briefed.cv/ | grep -iE '^HTTP|robots|cache-control|security-policy|set-cookie'
curl -s -A 'Mozilla/5.0' -H 'Accept: text/html' https://<name>.briefed.cv/ | grep -c -iE '<script|email-protection'   # 0
curl -sI http://<name>.briefed.cv/ | head -1                                              # 301 to https
```

The visitor's address must not reach the app. The Worker sets `x-real-ip`, which Cloudflare also uses for `cf-connecting-ip` on requests
inside one zone, so **`api` has to stay proxied in this zone**. The app's log never holds an address, so it can't show whether this works.
To check, let the server's reverse proxy log the `X-Real-Ip`, `X-Forwarded-For` and `CF-Connecting-IP` headers for a minute, for the `api`
address only, open a page nobody opened in the last minute, and look at that request: your own address must not be in it. Then turn that logging off and delete what it wrote.

To take the whole thing down, unset `CV_PAGES_DOMAIN` on the app and redeploy it (every page answers 404 about a minute after that). To undo the address,
delete the `*` record and the six routes.

## Links

Every way into the app is absolute (`src/lib/site.ts`): Sign in goes to `https://app.briefed.cv/login`
(never the app's `/`, which sends a signed-out visitor back to this site),
Create account to `https://app.briefed.cv/login?mode=register`, and a prompt typed or picked on
the landing to `https://app.briefed.cv/login?mode=register#prompt=<text>`. `pnpm build` fails
when a built page links to a page, file or `#section` that is not built. That check is Product Kit's
`site-check` (its README, "Landing page check"). It also fails on a script or an outside address that
`site-check.config.mjs` does not list, so a new one is added there: after an edit to the theme script
in `src/app.html`, copy the new `sha256-…` from the error. A bug or missing option in the check goes to
the Product Kit project in Defect Drainer, not into a local patch.

## Theme and brand parity

`src/app.css` and `static/brand/` are copies of the app's and must stay byte-identical with it.
`pnpm parity <path-to-app>` compares them; the app root holds `src/app.css` and `static/brand/`
(bfd-webapp today, bfd-backend `web/` after the repo move). Change them in the app first, then
copy them here in a PR.
