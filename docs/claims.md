# Claims ledger

One row per claim on the landing page (`src/lib/components/Landing.svelte`), the Docs page
(`src/lib/components/DocsPage.svelte`), in the video (`PitchVideo.svelte`) and in
`static/llms.txt`, with what proves it on bfd-backend `main` (first checked at release
0.27.0; new and changed rows at 0.35.0, live at app.briefed.cv on 2026-12-23). A claim with no proof does not ship. Paths are bfd-backend's.

| Claim | Proof |
|---|---|
| Saves a job ad from pasted text, a link or a PDF, and fills in company, role, location, dates and what they ask for | home chat posting tools (`server/internal/routes/hometools*.go`), `server/internal/pdftext`; release notes 0.19.0 (country check); `requirementsQualifications` in `docs/career.md` and `web/src/lib/components/PostingSections.svelte` |
| The box takes up to 32,000 characters at a time (shown only when a text is longer) | `MaxMessageChars` in `server/internal/claude/messages.go`, `web/src/lib/message-limit.ts` |
| Quotes warning signs, such as a request for money: no employer named, pay below the minimum wage in New Zealand or Australia, money/ID/bank details before an interview, personal messaging app only | `docs/posting-checks.md` (approved 2026-11-01, minimum wage only), `server/internal/postings/checks.go` (`minimumWages`: New Zealand and Australia only). Corrected 2026-12-24: llms.txt named no countries |
| Writes a CV and cover letter for a job from the career profile and a CV template | `docs/cover-letters.md`, `docs/cv-template-precedence.md`, CV writing skill (`docs/skills.md`) |
| Scores a saved CV out of 100 for accuracy, fit, coverage, and length and format, quoting lines to fix | `docs/cv-scores.md`, `server/internal/cvreview/rubric.json` |
| Briefed checks the CV against the career profile and points out lines it doesn't back up | while writing: `server/internal/routes/hometools_cv.go` (`workGroundingVerdict`, `workGroundingNote`: "Tell the user each one"); when scoring: `rubric.json` accuracy checks ("…the profile does not support") |
| Downloads a CV or cover letter as a PDF named after you, the role and the date | release notes 0.26.0 (Download PDF), 0.21.1 (file name) and 0.35.0 (cover letters, live 2026-12-23), `server/internal/cvpdf` |
| Tracks applications: Draft, Submitted, In review, Interviewing, Offer, Rejected, Withdrawn, No reply | `docs/career.md` (Applications, migration 053) |
| Interview rehearsal: prepare from your notes, then a mock interview in chat | `web/src/lib/skill-command.ts` (Rehearsal skill), `server/internal/skills/files/rehearsal/SKILL.md` |
| Library: notes, PDFs and files in folders the chat can read | `docs/career.md` (Library, `chatReadable` for Markdown, text and PDF) |
| Contact details reach the AI only as placeholders, unless they are in a picture the person attaches; real ones appear when you view, print or download a CV or cover letter | `docs/account-pii-placeholders.md`; `server/internal/cvpdf`; MCP server instructions; privacy policy; pictures go to the AI as they are (`server/internal/routes/chatplain.go`). Corrected 2026-12-24: the page left out pictures |
| Briefed's agent proposes each posting, CV or profile page, and you approve it in chat | MCP server instructions ("anything it proposes waits for the user to approve it"), chat proposal tools |
| Connected assistants get only the permissions you tick; only reading job postings, profile and Library starts ticked; disconnect in Settings, Connected apps | `web/src/routes/oauth/consent/+page.svelte` (`checked={scope === 'record:read'}`), `docs/mcp.md` (scopes; revoking in Settings → Connected apps). Corrected 2026-12-23: the page said each permission starts unticked |
| A connected assistant's edits and deletes wait for your approval by default; new records save at once | release notes 0.28.0 (Approve MCP changes in Briefed), `docs/mcp.md` (Approving changes), `server/migrations/077_mcp_pending_changes.sql` (`users.mcp_approvals`: edits and deletes on, creates off); read again on 0.35.0, 2026-12-23 |
| A connected assistant can't delete a job posting with something attached, or a CV or cover letter that has been sent | `server/internal/routes/mcptools_delete.go` (`deletePostingIfFree`, `deleteDocumentIfUnsent`) |
| Quotes lines to check before you apply, such as a visa rule once you say where you can work (needs the profile's "Where you can work") | `docs/check-before-applying.md`, `server/internal/postings/fit.go`, `web/src/lib/components/FitCheckBox.svelte` |
| The text of the CV and cover letter sent with an application stays as it was | `server/internal/routes/cvs.go` and `cvdrafts.go` (text and title locked once the application is past Draft), `docs/career.md`, release notes 0.32.0 and 0.33.0. Only the text: contact details are filled from the current profile each time. Corrected 2026-12-23: the page said the CV stays unchanged |
| A written mock interview, with the answers that need more work | `server/internal/skills/files/rehearsal/SKILL.md` (Drill; "a short list of answers that were thin") |
| Does not find jobs or send applications; can make mistakes | no job feed or submit route in `server/internal/routes`; `docs/cv-scores.md` (a model finds the problems) |
| Career profile from a pasted CV or questions in chat | `server/internal/skills/files/doctrine/onboarding.md`, `web/src/routes/onboarding` |
| Video: Briefed briefs you on the job: what it asks for, and what to check before you apply | `docs/career.md` (Job postings: company, role, requirements; "Check before applying"), checked on 0.35.0 |
| Video: a CV for each job from your real record, with what the record doesn't back up pointed out | the CV writing and accuracy rows above, `server/internal/cvreview/rubric.json`, checked on 0.35.0 |
| Video: you see where every application stands | the applications row above, checked on 0.35.0 |
| Video: get briefed for the interview, with practice from your own notes | the interview rehearsal row above (preparing and practising from your notes, not the interview briefing left out below), checked on 0.35.0 |
| MCP server `https://mcp.briefed.cv/mcp`, Streamable HTTP, OAuth sign-in | live `/.well-known/oauth-protected-resource/mcp` (checked 2026-12-21), `docs/mcp.md` ("Streamable HTTP"), `web/src/routes/settings/mcp` |
| What a connected assistant can do (read postings, profile, Library; with permission save CVs, track applications, export a CV or cover letter as a PDF, chat with Briefed's agent, and the rest in llms.txt) | live `scopes_supported` (`documents:export`, `cover_letters:export`, checked 2026-12-23), `docs/mcp.md`, privacy policy section on connected apps |
| Free plan with a monthly AI allowance; Briefed shows how much is used | `server/internal/plans`, `docs/usage-resets.md`, usage meter (`GET /api/usage`); when it runs out, AI requests answer 402 until it renews (`server/internal/plans/quota.go`, `Check`), and reading saved records needs no allowance; "free account" wording: Joe, 2026-12-21 |
| Runs on Claude, from Anthropic; data used to answer the request, not to profile you for anyone else | AGENTS.md "only model provider", privacy policy (AI section) |
| CVs, applications and notes are private to the account; by choice you share job ads (never who saved them), how an application ended (as a count) and your career profile with people who open your surveys; a connected assistant sees what you allow | privacy policy, Sharing, surveys and connected apps; `web/src/routes/settings/sharing/+page.svelte`, `docs/posting-marks.md` |
| Delete postings (with their application, CVs and letters), CVs and letters any time | `deleteJobPosting` (`server/internal/routes/jobpostings.go`, `cascade`), `server/internal/routes/cvs.go`, the two pages' Delete dialogs |
| Account deletion by email within 30 days | a promise Briefed keeps by hand: privacy policy, retention. No delete-account route exists in 0.35.0 (`docs/survey-results.md`), so no code sets the 30 days; deleting the `users` row cascades to the user's tables |
| Sign up with email or Google | auth (`internal/signin`), memory go-live 2026-10-19 |

Left out (no proof, or planned): shared "marked by real applicants" counts (shown only from 10 or 3
users), interview briefings (DD uq9y, not built), any user count, testimonial, time saved or Pro price.
