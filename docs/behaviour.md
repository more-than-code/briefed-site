# Behaviour

Ported from bfd-webapp's landing, privacy and terms pages (Landing.svelte, LegalPage.svelte,
`src/lib/legal/`). The landing was rewritten on 2026-12-21 with Skill Forge's `landing-page`
skill: its sections, header, claims and checks are in [landing.md](landing.md) and
[claims.md](claims.md). The landing and privacy copy rests on bfd-backend behaviour (contact
details reach the AI only as `{{MY_*}}` placeholders), so a change there changes this copy too.

Every page shares one header (brand, How it works, Docs, Sign in, and a Menu at 640 px and below), one
footer (Docs, For AI agents (llms.txt), Privacy, Terms, Site source, the support@briefed.cv mail link, Updated
date), both in `src/routes/+layout.svelte`, and one head (`SiteHead.svelte`: title, description, canonical and
link previews). They are Product Kit's `site` package. The header scrolls away with the page on wide screens
and stays at the top at 640 px and below. The footer lists no sister products. `/llms.txt` is a static file. `/docs` (`DocsPage.svelte`)
holds the setup steps, including the MCP address, which the landing page leaves out.

The landing's video (`PitchVideo.svelte`) loads and plays only when the visitor asks for it, in a frame of
`/marketing/player`, a page of its own that search engines leave out. It has captions and a
text version, and is served from this site, not a video host. Nothing counts plays. Cloudflare Web
Analytics ([hosting.md](hosting.md#web-analytics)) runs on every page, and its timings can name the
element a visitor used when the page was slow to respond, the player included.
GoatCounter ([hosting.md](hosting.md#goatcounter)) counts page visits only, so every link inside the
site loads its page anew.

What changed with the move to its own site (Joe, 2026-12-19, phase 7 Q4):

- The landing has no sign-in dialog and no Google button. **Sign in** links to the app's login
  page, which opens the chat for someone already signed in. It never links to the app's `/`: that
  sends a signed-out visitor back here (Briefed DD 9wic). **Create account** links to
  the app's login page opened on Create account.
- The composer and the three starters open the app's Create account page with the text in the
  address fragment (`#prompt=`, URI-encoded). The fragment never reaches a server or analytics;
  the app reads it once after sign-in and sends it to a new chat (DD mfz3: most visitors who use
  the box have no account yet). An empty box opens Create account with no prompt.
  A text over 32,000 characters, the most the app's chat takes in one message, is not sent: the box
  keeps it and says how long it is (`promptTooLong`, `src/lib/site.ts`; Briefed DD guee).
- The site's own code makes no `/api` call, sets no cookie and keeps nothing in storage except reading the
  theme choice (`briefed:theme`, which is per origin, so the app's choice does not carry over).
- Privacy and Terms: **Back to Briefed** returns to the page before when it was one of this
  site's, otherwise opens the landing.
