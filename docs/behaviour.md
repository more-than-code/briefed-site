# Behaviour

Ported from bfd-webapp's landing, privacy and terms pages (Landing.svelte, LegalPage.svelte,
`src/lib/legal/`). The copy, the drawings and the preview screenshots are unchanged; the landing
and privacy copy rests on bfd-backend behaviour (contact details reach the AI only as
`{{MY_*}}` placeholders), so a change there changes this copy too.

What changed with the move to its own site (Joe, 2026-12-19, phase 7 Q4):

- The landing has no sign-in dialog and no Google button. **Sign in** links to the app's home,
  which opens the chat when signed in and the login page when not. **Create account** links to
  the app's login page opened on Create account.
- The composer and the three starters open the app's Create account page with the text in the
  address fragment (`#prompt=`, URI-encoded). The fragment never reaches a server or analytics;
  the app reads it once after sign-in and sends it to a new chat (DD mfz3: most visitors who use
  the box have no account yet). An empty box opens Create account with no prompt.
- The site makes no `/api` call, sets no cookie and keeps nothing in storage except reading the
  theme choice (`briefed:theme`, which is per origin, so the app's choice does not carry over).
- Privacy and Terms: **Back to Briefed** returns to the page before when it was one of this
  site's, otherwise opens the landing.
