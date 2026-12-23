# Claims ledger

One row per claim on the landing page (`src/lib/components/Landing.svelte`), in
its video (`PitchVideo.svelte`) and in `static/llms.txt`, with what proves it on bfd-backend `main` (release 0.27.0, live at
app.briefed.cv on 2026-12-21). A claim with no proof does not ship. Paths are bfd-backend's.

| Claim | Proof |
|---|---|
| Saves a job ad from pasted text, a link or a PDF, and fills in company, role, location and dates to check | home chat posting tools (`server/internal/routes/hometools*.go`), `server/internal/pdftext`; release notes 0.19.0 (country check) |
| Quotes warning signs: no employer named, pay below the legal minimum wage, money/ID/bank details before an interview, personal messaging app only | `docs/posting-checks.md` (approved 2026-11-01, minimum wage only), `server/internal/postings/checks.go` |
| Writes a CV and cover letter for a job from the career profile and a CV template | `docs/cover-letters.md`, `docs/cv-template-precedence.md`, CV writing skill (`docs/skills.md`) |
| Scores a saved CV out of 100 for accuracy, fit, coverage, and length and format, quoting lines to fix | `docs/cv-scores.md`, `server/internal/cvreview/rubric.json` |
| A line the profile doesn't back up counts against accuracy (is flagged) | `rubric.json` accuracy checks ("…the profile does not support") |
| Downloads a CV or cover letter as a PDF named after you, the role and the date | release notes 0.26.0 (Download PDF), 0.21.1 (file name) and 0.35.0 (cover letters, live 2026-12-23), `server/internal/cvpdf` |
| Tracks applications: Draft, Submitted, In review, Interviewing, Offer, Rejected, Withdrawn, No reply | `docs/career.md` (Applications, migration 053) |
| Interview rehearsal: prepare from your notes, then a mock interview in chat | `web/src/lib/skill-command.ts` (Rehearsal skill), `server/internal/skills/files/rehearsal/SKILL.md` |
| Library: notes, PDFs and files in folders the chat can read | `docs/career.md` (Library, `chatReadable` for Markdown, text and PDF) |
| Contact details reach the AI only as placeholders; real ones only on the printed or downloaded CV or cover letter | `docs/account-pii-placeholders.md`; `server/internal/cvpdf`; MCP server instructions; privacy policy |
| Briefed's agent proposes each posting, CV or profile page, and you approve it in chat | MCP server instructions ("anything it proposes waits for the user to approve it"), chat proposal tools |
| Connected assistants get only the permissions you tick; each starts unticked; disconnect in Settings, Connected apps | release notes 0.19.0 ("Each permission starts unticked"), `docs/mcp.md` (revoking in Settings → Connected apps) |
| Video: Briefed briefs you on the job: what it asks for, and what to check before you apply | `docs/career.md` (Job postings: company, role, requirements; "Check before applying"), checked on 0.35.0 |
| Video: a CV for each job from your real record, with what the record doesn't back up pointed out | the CV writing and accuracy rows above, `server/internal/cvreview/rubric.json`, checked on 0.35.0 |
| Video: you see where every application stands | the applications row above, checked on 0.35.0 |
| Video: get briefed for the interview, with practice from your own notes | the interview rehearsal row above (preparing and practising from your notes, not the interview briefing left out below), checked on 0.35.0 |
| MCP server `https://mcp.briefed.cv/mcp`, Streamable HTTP, OAuth sign-in | live `/.well-known/oauth-protected-resource/mcp` (checked 2026-12-21), `docs/mcp.md` ("Streamable HTTP"), `web/src/routes/settings/mcp` |
| What a connected assistant can do (read postings, profile, Library; with permission save CVs, track applications, export a CV or cover letter as a PDF, chat with Briefed's agent, and the rest in llms.txt) | live `scopes_supported` (`documents:export`, `cover_letters:export`, checked 2026-12-23), `docs/mcp.md`, privacy policy section on connected apps |
| Free plan with a monthly AI allowance; Briefed shows how much is used | `server/internal/plans`, `docs/usage-resets.md`, usage meter (`GET /api/usage`); "free account" wording: Joe, 2026-12-21 |
| Runs on Claude, from Anthropic; data used to answer the request, not to profile you for anyone else | AGENTS.md "only model provider", privacy policy (AI section) |
| Only you see your CVs and applications; shared job ads never show who saved them | privacy policy, Sharing |
| Delete postings, CVs and letters any time; account deletion by email within 30 days | privacy policy, retention; `docs/career.md` DELETE routes |
| Sign up with email or Google | auth (`internal/signin`), memory go-live 2026-10-19 |

Left out (no proof, or planned): shared "marked by real applicants" counts (shown only from 10 or 3
users), interview briefings (DD uq9y, not built), any user count, testimonial, time saved or Pro price.
