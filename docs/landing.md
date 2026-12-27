# Landing page

Built with the `more-than-code/landing-page` skill 0.9.0 (DD DEF-20261223-refine-briefed-cv-with-landing-page-skil-2bbw;
first version with 0.7.0, d0vt). Main message: **Get briefed for every job.** (Joe, 2026-12-23).
Button and label wording follows `ux-copy`; `persuasion-audit` checked the draft. Spec and Joe's
answers: project file `briefed-site/landing-spec.md` (2026-12-21: build on the recommended answers).
Every claim on the page and in `static/llms.txt` has a row in [claims.md](claims.md).

The header, footer, head tags, video player and Updated date are Product Kit's `site` package (its README,
"Landing page frame"); this repo holds only their look (`src/site.css`) and words. After every build
(`pnpm build`), the kit's `site-check` compares the built pages with `frame` in `site-check.config.mjs`,
and `scripts/check-site.mjs` fails when the tables below and `frame` differ. A change to a table changes
`frame` too.

## Section ranking table

Page order. A change to the page's sections changes this table in the same PR, with Joe's OK for a
new rank, and `frame.sections`. The check reads the rows between the markers.

<!-- sections:start -->
| Section id | Question it answers | Rank | Weight |
|---|---|---|---|
| `value` | What does Briefed do for each job I apply for? | 1 | highlight, a drawing per card |
| `how-it-works` | What do I do, step by step? | 2 | panel, with one screen |
| `assistants` | Where do I use it, and does it work with my AI assistant? | 3 | short text, simple diagram, link to Docs |
| `safety` | What can Briefed's AI do, and what can't it? | 4 | plain |
| `faq` | What should I know before signing up? | 5 | expander |
| `start` | How do I start? | 1 | closing band |
<!-- sections:end -->

Rank 1 (try it) is the hero's primary button, **Create a free account**, and the closing band.
Rank 2 gets the hero's secondary button and the first header link.

Until 2026-12-23 the page also had `features` (its content is now in `value`) and `example` (its screen
is now in `how-it-works`), and `assistants` held the MCP address, transport and prompt (now on `/docs`).

## Docs page

`/docs` (`DocsPage.svelte`) takes the setup details the landing page leaves out: starting, the prompt
for an assistant, connecting over MCP, and what a connected assistant can and cannot do. Its list
of sections is Product Kit's `DocsNav`: a bar on the left from 1024 px, "On this page" under the header below
that. A new section goes in `sections` too. The section being read is marked in every browser by the kit's own script, which runs with the page's; without JavaScript only Chrome and Edge mark it, and the links work the same. The full list
of permissions and tools stays in the app (`/settings/mcp`), which needs a sign-in, so its link says
so. There is no detailed architecture diagram: Briefed has nothing to install, and the landing page's
simple one covers what a visitor meets.

## Overview video

`PitchVideo.svelte`, right under the hero's buttons and before `value`: the 60-second pitch
video (Joe approved the first cut on 2026-12-23, DD ak5m). It is part of the hero, so it has no row above.

- Files, in `static/marketing/`: `pitch-3.mp4` (1920x1080, H.264 and AAC, 6.9 MB; Cloudflare Pages
  takes files up to 25 MB), `pitch-poster-2.webp` (the still picture) and `pitch-3.en.vtt` (captions).
- It has sound, so it plays only when the visitor asks. The whole still picture is the kit's button: it opens
  `/marketing/player`, a page with only the video, in a frame, and nothing of the film loads before that.
  `static/_headers` lets this site frame that page, and `site-check` fails when it doesn't. The play sign sits
  in the picture's empty lower part.
- Second cut (2026-12-23, DD 5pnv): the first scene is already drawn when playback starts, instead of blank
  paper. Everything else, the sound included, is the cut Joe approved. The still is the "Your brief" scene
  without its title, which nearly repeated the headline, and with its lower part empty for the play sign.
- Third cut (2026-12-23, DD ycn6): one minute at most, as Joe asked. Five silent seconds of the night scene are
  gone; every spoken line stays. The film opens on the still picture and turns that page, so pressing play
  doesn't jump. A new still means a new first frame. It carries the new logo.
- The page's text version says the same words as the captions. A new cut changes the video,
  captions, text version and [claims.md](claims.md) together, under new file names, because browsers
  and Cloudflare keep a file for up to four hours.
- `pitch.mp4`, `pitch-2.mp4` and `pitch.en.vtt`, from the earlier cuts, stay in `static/marketing/` until
  nothing links to them: Joe's portfolio (joezhou.briefed.cv), and pages a browser still has cached.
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
| Page links, in order | How it works, Docs |
| Page link icons | the kit's `steps` and `docs`, from 800 px wide and in the phone menu |
| Sign in | `https://app.briefed.cv/login` |
| Exceptions to HEADER.md | No GitHub entry: Briefed's product repo is private (Joe, 2026-12-21). This site's public repo is in the footer as "Site source". |
<!-- header:end -->

The brand is `static/brand/lockup-light.svg` in light and `lockup-dark.svg` in dark: the mark with the
name drawn in outlined Inter, the same as in the app. The link's label says the name to a screen reader. The masters and how the files are made are in bfd-backend,
`web/docs/brand/logo/README.md`.

## Other exceptions to the skill

- **Phone menu:** script closes it when a link in it is tapped, so it doesn't cover the section
  it opens. Without script it works, and a tap outside closes it.
- **Client JavaScript:** the job-ad box and its starters need a small script to open Create account
  with the text in the address fragment (DD mfz3); the theme reader in `app.html` stays too (Joe,
  2026-12-21). Everything else on the page works without script, including the header menu and the FAQ
  (`<details>`).
- **No comparison table** in this first version (Joe, 2026-12-21).
- **Screenshot:** the screen in `how-it-works` is a real Briefed screen with a made-up person's data (Riley Tane, a
  made-up company), labelled "Illustrative interface". It is cropped, never edited: `landing-screen-*.webp` leaves
  out the sidebar and the end of the CV, and `landing-card-*.webp` shows phones only the chat and the
  draft's card, so the text can be read.

## Palette

The app's tokens (`src/app.css`, byte-identical with the app's). The four how-it-works steps take
site-only tints, cool to warm (blue 235, indigo 268, violet 305, amber 45-60), defined in
`Landing.svelte`, in light and dark; each stage number on its tint meets WCAG AA (checked with a
script, numbers in the PR). Status colours are the app's `success`, `warning`, `danger` and `info`.

## Link previews and llms.txt

- `SiteHead.svelte` (the kit's, with what every page shares) sets title, description, canonical, Open Graph and the X large card on every
  page. The image is `static/marketing/og-image.png` (1200x630), rendered from `og-image.svg` with
  `NODE_PATH=$(npm root -g) node scripts/render-og.mjs`.
- `static/llms.txt` mirrors the pages' claims. The Docs page's MCP URL and prompt come from
  `src/lib/site.ts` (`MCP_URL`, `LLMS_PROMPT`); the build check fails when `llms.txt` doesn't
  carry the same URL and the same prompt.

## Dates

The footer's "Updated" date is the last commit that changed `src/` or `static/` (UTC), read from git
at build time (`siteUpdated` in `vite.config.ts`). Cloudflare Pages clones one commit, so the build fetches the
rest of the history from GitHub, and fails when it can't: never the build clock.

## Icons

Lucide (ISC licence, `@lucide/svelte`), only on the job-ad box's send button, the arrow on each question in `faq` and the legal pages' back link; the licence ships at
`/marketing/lucide-license.txt`.
