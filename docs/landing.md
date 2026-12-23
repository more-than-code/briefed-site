# Landing page

Built with Skill Forge's `landing-page` skill 0.7.0 (DD DEF-20261221-rewrite-the-briefed-cv-landing-page-with-d0vt).
Button and label wording follows `ux-copy`; `persuasion-audit` checked the draft. Spec and Joe's
answers: project file `briefed-site/landing-spec.md` (2026-12-21: build on the recommended answers).
Every claim on the page and in `static/llms.txt` has a row in [claims.md](claims.md).

`scripts/check-site.mjs` runs after every build (`pnpm build`) and fails it when the built pages
drift from the tables below.

## Section ranking table

Page order. A change to the page's sections changes this table in the same PR, with Joe's OK for a
new rank. The order check reads the rows between the markers.

<!-- sections:start -->
| Section id | Question it answers | Rank | Weight |
|---|---|---|---|
| `how-it-works` | What happens when I paste a job ad? | 2 | highlight |
| `safety` | What can Briefed's AI see and do, and what can't it? | 4 | plain |
| `features` | What can I do in Briefed? | 5 | plain |
| `example` | What does a tailored CV look like? | 6 | plain |
| `assistants` | Can I use Briefed from my own AI assistant? | 3 | plain |
| `faq` | What should I know before signing up? | 7 | expander |
| `start` | How do I start? | 1 | closing band |
<!-- sections:end -->

Rank 1 (try it) is the hero's primary button, **Create a free account**, and the closing band.
Rank 2 gets the hero's secondary button and the first header link.

## Overview video

`PitchVideo.svelte`, right under the hero's buttons and before `how-it-works`: the 65-second pitch
video (Joe approved it on 2026-12-23, DD ak5m). It is part of the hero, so it has no row above.

- Files, in `static/marketing/`: `pitch.mp4` (1920x1080, H.264 and AAC, 7.7 MB; Cloudflare Pages
  takes files up to 25 MB), `pitch-poster.webp` (the still picture) and `pitch.en.vtt` (captions).
- It has sound, so it never plays by itself. The browser draws the play button; the still picture
  has none and keeps its middle clear for it.
- The page's text version says the same words as the captions. A new cut changes the video,
  captions, text version and [claims.md](claims.md) together, under new file names, because browsers
  and Cloudflare keep a file for up to four hours.
- Everyone and every company in it is made up, and it says "Illustrative example" on screen.

## Header record

<!-- header:start -->
| Field | Value |
|---|---|
| Product name (brand) | Briefed |
| Short name, and its width ranges | none |
| `GitHub` word hidden in the row | not applicable (no GitHub entry) |
| Open-source part (GitHub label) | none |
| Main product repo | private (more-than-code/bfd-backend) |
| Page links, in order | How it works, AI assistants |
| Sign in | `https://app.briefed.cv/` |
| Exceptions to HEADER.md | No GitHub entry: Briefed's product repo is private (Joe, 2026-12-21). This site's public repo is in the footer as "Site source". |
<!-- header:end -->

The brand mark is `static/brand/favicon.svg` in light and `icon-192.png` in dark (the light mark is
dark navy and would vanish on the dark background).

## Other exceptions to the skill

- **Client JavaScript:** the job-ad box and its starters need a small script to open Create account
  with the text in the address fragment (DD mfz3); the theme reader in `app.html` stays too (Joe,
  2026-12-21). Everything else on the page works without script, including the how-it-works flow
  (CSS `:has()`), the header menu and the FAQ (`<details>`).
- **No comparison table** in this first version (Joe, 2026-12-21).
- **Screenshot:** the example is a real Briefed screen with a made-up person's data (Riley Tane, a
  made-up company), labelled "Illustrative interface".

## Palette

The app's tokens (`src/app.css`, byte-identical with the app's). The five how-it-works stages take
site-only tints, cool to warm (blue 235, indigo 268, violet 305, rose 0, amber 45-60), defined in
`Landing.svelte`, in light and dark; each stage number on its tint meets WCAG AA (checked with a
script, numbers in the PR). Status colours are the app's `success`, `warning`, `danger` and `info`.

## Link previews and llms.txt

- `SiteHead.svelte` sets title, description, canonical, Open Graph and the X large card on every
  page. The image is `static/marketing/og-image.png` (1200x630), rendered from `og-image.svg` with
  `NODE_PATH=$(npm root -g) node scripts/render-og.mjs`.
- `static/llms.txt` mirrors the page's claims. The page's MCP URL and prompt come from
  `src/lib/site.ts` (`MCP_URL`, `LLMS_PROMPT`); the build check fails when `llms.txt` doesn't
  carry the same URL and the same prompt.

## Dates

The footer's "Updated" date is the last commit that changed `src/` or `static/` (UTC), read from git
at build time (`vite.config.ts`). CI checks out full history; a shallow clone falls back to HEAD's
commit day, never the build clock.

## Icons

Lucide (ISC licence, `@lucide/svelte`), inlined at card level only; the licence ships at
`/marketing/lucide-license.txt`.
