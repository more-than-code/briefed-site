<script lang="ts">
  import LandingIllustration from '$lib/components/LandingIllustration.svelte';
  import PitchVideo from '$lib/components/PitchVideo.svelte';
  import SiteFooter from '$lib/components/SiteFooter.svelte';
  import SiteHead from '$lib/components/SiteHead.svelte';
  import SiteHeader from '$lib/components/SiteHeader.svelte';
  import { Button } from '@more-than-code/product-kit-web/button';
  import { Textarea } from '@more-than-code/product-kit-web/textarea';
  import SendIcon from '@lucide/svelte/icons/send';
  import FileCheckIcon from '@lucide/svelte/icons/file-check';
  import BriefcaseBusinessIcon from '@lucide/svelte/icons/briefcase-business';
  import MicIcon from '@lucide/svelte/icons/mic';
  import LibraryIcon from '@lucide/svelte/icons/library';
  import { APP_ORIGIN, LLMS_PROMPT, MCP_URL, REGISTER_URL, SIGN_IN_URL, promptUrl } from '$lib/site';

  /**
   * What a visitor sees at `briefed.cv` (landing-page skill 0.7.0). The
   * sections follow the section ranking table in docs/landing.md, and every
   * claim has a row in docs/claims.md. This site has no session and calls no
   * API: every way in is a link to the app (docs/behaviour.md). The only
   * script is the job-ad box, which opens Create account with the text in the
   * address fragment (a recorded exception to the skill's no-JavaScript rule).
   */

  const pageTitle = 'Briefed · Tailored job applications from your real record';
  const pageDescription =
    'Paste a job ad. Briefed writes a CV and cover letter from your own career profile, scores the CV, and tracks the application.';

  /* The flow under the hero: one step per stage, cool to warm. Each step's
     detail shows in the panel beside the flow on hover or focus (CSS only). */
  const steps = [
    {
      name: 'Job ad',
      short: 'Paste it, link it or add the PDF',
      detail:
        "Paste the ad's text, a link to it or a PDF. Briefed reads it in chat and fills in the company, role, location and dates for you to check."
    },
    {
      name: 'Saved posting',
      short: 'Warning signs pointed out',
      detail:
        'When you save it, Briefed quotes any warning signs in the ad: no employer named, pay below the legal minimum wage, a request for money, ID or bank details before an interview, or a personal messaging app as the only contact.'
    },
    {
      name: 'CV and cover letter',
      short: 'Written from your profile',
      detail:
        'Briefed writes a CV and cover letter for this job from your career profile and a CV template. You read the draft, ask for changes, and save it when it is right.'
    },
    {
      name: 'Score',
      short: 'Out of 100, with lines to fix',
      detail:
        "Briefed scores a saved CV for accuracy, fit, coverage, and length and format, and quotes each line to fix. A line your profile doesn't back up counts against accuracy."
    },
    {
      name: 'Apply and track',
      short: 'PDF download and status',
      detail:
        'Download the CV as a PDF named after you, the role and the date. Then track the application from Draft through Interviewing to Offer.'
    }
  ];

  const limits = [
    {
      lead: 'It sees your contact details only as placeholders.',
      text: 'Your real name, email and phone number are filled in only on the CV or cover letter you print or download.'
    },
    {
      lead: 'It is told to write only from your career profile.',
      text: "When a CV is scored, any line your profile doesn't support is flagged for you to fix."
    },
    {
      lead: "Briefed's agent saves nothing without your yes.",
      text: "Briefed's agent proposes each job posting, CV or profile page, and you approve it in chat."
    },
    {
      lead: 'Assistants you connect get only the permissions you tick.',
      text: 'Each permission starts unticked, and you can disconnect an assistant in Settings at any time.'
    }
  ];

  const features = [
    {
      icon: FileCheckIcon,
      title: 'CVs and cover letters',
      text: "Write a CV and cover letter for each job from your profile and your CV templates, see each CV's score, and download it as a PDF."
    },
    {
      icon: BriefcaseBusinessIcon,
      title: 'Job postings and applications',
      text: 'Keep every job ad you save, with its warning signs, and see where each application stands, from Draft to Offer, Rejected or No reply.'
    },
    {
      icon: MicIcon,
      title: 'Interview rehearsal',
      text: 'Prepare for an interview from your notes, then run a mock interview in chat.'
    },
    {
      icon: LibraryIcon,
      title: 'Your Library',
      text: "Keep interview notes, PDFs and other files in folders that Briefed's chat can read."
    }
  ];

  const faq = [
    {
      q: 'Is Briefed free?',
      a: "You can use Briefed on the Free plan, which comes with a monthly AI allowance. Briefed shows how much of it you've used."
    },
    {
      q: 'Which AI does Briefed use?',
      a: 'Claude, from Anthropic. What Briefed sends it is used to answer your request, not to build a profile of you for anyone else.'
    },
    {
      q: 'Who can see my CVs and applications?',
      a: 'Your CVs, applications and notes are private to your account. If you choose to share the job ads you save, other users see the ad itself, never who saved it.'
    },
    {
      q: 'Can I delete my data?',
      a: 'You can delete a job posting, CV or cover letter at any time. To delete your account and everything in it, email us from the address on the account and we do it within 30 days.'
    }
  ];

  const starters = [
    'Save a job ad from a link, PDF or pasted text',
    'Tailor my CV for a backend developer role',
    'Rehearse a system design interview I have next week'
  ];

  const previewAlt =
    'Briefed in use: a request to tailor a saved CV for a job ad, and beside it the tailored CV draft.';

  let prompt = $state('');

  /* Most visitors who use the box or a starter have no account yet (DD
     mfz3), so the text goes to Create account; Sign in is one link away there. */
  function start(text: string): void {
    location.assign(promptUrl(text));
  }

  function submit(event: SubmitEvent): void {
    event.preventDefault();
    start(prompt);
  }
</script>

<SiteHead title={pageTitle} description={pageDescription} path="/" />

<div class="min-h-dvh bg-background text-foreground">
  <SiteHeader />

  <main>
    <!-- Hero: the value, one primary action the header doesn't carry, and one
         secondary button to the top-ranked section. -->
    <div class="mx-auto w-full max-w-5xl px-4 pt-12 pb-10 sm:px-6 sm:pt-20">
      <h1 class="max-w-3xl text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
        Tailored job applications, written from your real record.
      </h1>
      <p class="mt-5 max-w-2xl text-base text-muted-foreground sm:text-lg">
        Paste a job ad. Briefed saves it, writes a CV and cover letter from your career profile, scores the CV out of
        100 and keeps track of the application. Briefed's agent saves nothing until you approve it.
      </p>
      <div class="mt-8 flex flex-wrap gap-3">
        <Button href={REGISTER_URL} size="lg" class="min-h-11" data-hero-primary>Create a free account</Button>
        <Button href="#how-it-works" size="lg" variant="outline" class="min-h-11">See how it works</Button>
      </div>
      <div class="mt-10"><PitchVideo /></div>
    </div>

    <div class="mx-auto flex w-full max-w-5xl flex-col gap-16 px-4 pb-16 sm:px-6">
      <!-- Rank 2, highlight: the picture of how it works, right under the hero and its video. -->
      <section id="how-it-works" data-section aria-labelledby="how-it-works-title" class="rounded-card border border-border bg-surface p-4 sm:p-6">
        <h2 id="how-it-works-title" class="text-xl font-semibold tracking-tight sm:text-2xl">
          How Briefed turns a job ad into an application
        </h2>
        <div class="flow mt-5 grid gap-4 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <ol aria-label="Steps" class="grid gap-2 sm:grid-cols-5 lg:grid-cols-1">
            {#each steps as step, i (step.name)}
              <li class="step step-{i + 1} relative rounded-control border border-border bg-surface-raised">
                <input type="radio" name="flow-step" id="flow-step-{i + 1}" class="sr-only" />
                <label for="flow-step-{i + 1}" class="flex cursor-pointer items-start gap-3 p-3 sm:flex-col lg:flex-row">
                  <span class="step-dot inline-flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold">{i + 1}</span>
                  <span class="flex flex-col">
                    <span class="text-sm font-semibold">{step.name}</span>
                    <span class="text-sm text-muted-foreground">{step.short}</span>
                  </span>
                </label>
                <span class="sr-only">{step.detail}</span>
              </li>
            {/each}
          </ol>
          <div aria-hidden="true" class="panel relative min-h-36 rounded-control border border-border bg-surface-raised p-4 text-sm">
            <p class="hint text-muted-foreground">Point at or tap a step to see what Briefed does there.</p>
            {#each steps as step, i (step.name)}
              <div class="explain explain-{i + 1}">
                <p class="font-semibold">{i + 1}. {step.name}</p>
                <p class="mt-1 text-foreground">{step.detail}</p>
              </div>
            {/each}
          </div>
        </div>
      </section>

      <!-- Rank 4: safety and limits, before the feature list. -->
      <section id="safety" data-section aria-labelledby="safety-title" class="grid items-start gap-6 md:grid-cols-[auto_1fr]">
        <div class="hidden md:block"><LandingIllustration /></div>
        <div>
          <h2 id="safety-title" class="text-xl font-semibold tracking-tight">What Briefed's AI can and cannot do</h2>
          <ul class="mt-4 grid gap-3 text-sm text-muted-foreground sm:grid-cols-2">
            {#each limits as item (item.lead)}
              <li class="rounded-card border border-border p-4">
                <strong class="block font-medium text-foreground">{item.lead}</strong>
                {item.text}
              </li>
            {/each}
          </ul>
        </div>
      </section>

      <!-- Rank 5: what you can do. Icons at card level only. -->
      <section id="features" data-section aria-labelledby="features-title">
        <h2 id="features-title" class="text-xl font-semibold tracking-tight">What you can do in Briefed</h2>
        <ul class="mt-4 grid gap-4 sm:grid-cols-2">
          {#each features as feature (feature.title)}
            <li class="flex gap-3 rounded-card border border-border p-4">
              <span class="inline-flex size-10 shrink-0 items-center justify-center rounded-control bg-accent-muted text-accent">
                <feature.icon class="size-5" aria-hidden="true" />
              </span>
              <span>
                <span class="block text-sm font-semibold">{feature.title}</span>
                <span class="mt-1 block text-sm text-muted-foreground">{feature.text}</span>
              </span>
            </li>
          {/each}
        </ul>
      </section>

      <!-- Rank 6: an example. A screenshot of Briefed with a made-up person's
           data (Riley Tane), 1280×800 at 2×, light and dark. -->
      <section id="example" data-section aria-labelledby="example-title">
        <h2 id="example-title" class="text-xl font-semibold tracking-tight">A CV tailored to one job ad</h2>
        <figure class="mt-4">
          <div class="relative">
            <img
              src="/marketing/landing-preview-light.webp"
              alt={previewAlt}
              width="2560"
              height="1600"
              loading="lazy"
              decoding="async"
              class="h-auto w-full rounded-card border border-border dark:hidden"
            />
            <img
              src="/marketing/landing-preview-dark.webp"
              alt={previewAlt}
              width="2560"
              height="1600"
              loading="lazy"
              decoding="async"
              class="hidden h-auto w-full rounded-card border border-border dark:block"
            />
            <span class="absolute top-2 right-2 rounded-full border border-border bg-background px-2 py-0.5 text-xs text-muted-foreground"
              >Illustrative interface</span
            >
          </div>
          <figcaption class="mt-2 text-sm text-muted-foreground">
            A made-up applicant, Riley, asks for a CV for a job at a made-up company. The draft is written from Riley's
            own profile and waits for review before anything is saved.
          </figcaption>
        </figure>
      </section>

      <!-- Rank 3: the agent path. llms.txt and the MCP server. -->
      <section id="assistants" data-section aria-labelledby="assistants-title">
        <h2 id="assistants-title" class="text-xl font-semibold tracking-tight">Use Briefed from your own AI assistant</h2>
        <p class="mt-2 max-w-2xl text-sm text-muted-foreground">
          Briefed works with AI assistants that support MCP, the Model Context Protocol. Your assistant can read your job
          postings, profile and Library, and, with the permissions you tick, save CVs, track applications, download a CV
          as a PDF or chat with Briefed's own agent.
        </p>
        <div class="mt-4 grid gap-4 md:grid-cols-2">
          <div class="flex flex-col rounded-card border border-border p-4">
            <h3 class="text-sm font-semibold">Let your assistant set it up</h3>
            <p class="mt-1 text-sm text-muted-foreground">Paste this into your assistant:</p>
            <code data-llms-prompt class="mt-2 block rounded-control bg-surface-muted p-3 text-sm break-words whitespace-pre-wrap select-all"
              >{LLMS_PROMPT}</code
            >
            <div class="mt-auto pt-4">
              <Button href="/llms.txt" variant="outline" class="min-h-11">Open llms.txt</Button>
            </div>
          </div>
          <div class="flex flex-col rounded-card border border-border p-4">
            <h3 class="text-sm font-semibold">Connect over MCP</h3>
            <dl class="mt-2 grid gap-2 text-sm">
              <div>
                <dt class="text-muted-foreground">Server URL</dt>
                <dd><code data-mcp-url class="rounded-control bg-surface-muted px-1.5 py-0.5 break-all select-all">{MCP_URL}</code></dd>
              </div>
              <div>
                <dt class="text-muted-foreground">Transport</dt>
                <dd>Streamable HTTP</dd>
              </div>
              <div>
                <dt class="text-muted-foreground">Sign-in</dt>
                <dd>OAuth with your Briefed account. You tick what the assistant may do, and disconnect it in Settings, Connected apps.</dd>
              </div>
            </dl>
            <div class="mt-auto pt-4">
              <Button href="{APP_ORIGIN}/settings/mcp" variant="outline" class="min-h-11" target="_blank" rel="noopener"
                >Read the setup guide<span class="sr-only"> (opens in a new tab)</span></Button
              >
            </div>
          </div>
        </div>
      </section>

      <!-- Rank 7, expander. -->
      <section id="faq" data-section aria-labelledby="faq-title">
        <h2 id="faq-title" class="text-xl font-semibold tracking-tight">Questions before you sign up</h2>
        <div class="mt-4 divide-y divide-border rounded-card border border-border">
          {#each faq as item (item.q)}
            <details class="group px-4">
              <summary class="flex min-h-11 cursor-pointer items-center py-2 text-sm font-medium">{item.q}</summary>
              <p class="pb-4 text-sm text-muted-foreground">{item.a}</p>
            </details>
          {/each}
        </div>
      </section>

      <!-- Rank 1, closing band: the job-ad box and starters open Create account. -->
      <section id="start" data-section aria-labelledby="start-title" class="max-w-3xl">
        <h2 id="start-title" class="text-xl font-semibold tracking-tight">Start with your next job ad</h2>
        <!-- relative: the hidden label (absolute) is placed inside the form, not
             against the whole document, which would stretch it into a second scroll. -->
        <form class="relative mt-4" onsubmit={submit}>
          <label for="landing-prompt" class="sr-only">What are you working towards?</label>
          <div class="flex items-end gap-2 rounded-card border border-border bg-surface-raised p-2">
            <Textarea
              id="landing-prompt"
              bind:value={prompt}
              rows={2}
              placeholder="Paste a job ad, or say what you need…"
              class="min-h-11 flex-1 resize-none border-0 bg-transparent shadow-none focus-visible:ring-0 dark:bg-transparent"
              onkeydown={(event) => {
                if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
                  event.preventDefault();
                  start(prompt);
                }
              }}
            />
            <Button type="submit" size="icon" class="size-11 shrink-0" aria-label="Start">
              <SendIcon aria-hidden="true" />
            </Button>
          </div>
        </form>
        <ul class="mt-4 flex flex-col gap-2">
          {#each starters as starter (starter)}
            <li>
              <button
                type="button"
                data-landing-starter
                class="min-h-11 w-full rounded-control border border-border bg-surface-raised px-3 py-2 text-left text-sm text-foreground hover:bg-surface-muted"
                onclick={() => start(starter)}
              >
                {starter}
              </button>
            </li>
          {/each}
        </ul>
        <p class="mt-4 text-sm text-muted-foreground">
          Already have an account? <a href={SIGN_IN_URL} class="underline underline-offset-2 hover:text-foreground">Sign in</a>
        </p>
      </section>
    </div>
  </main>

  <SiteFooter />
</div>

<style>
  /* Flow stages, cool to warm (docs/landing.md, Palette). Site-only: the
     app's tokens in app.css stay byte-identical with the app's. */
  .flow {
    --stage-1: light-dark(oklch(0.48 0.12 235), oklch(0.8 0.1 235));
    --stage-1-tint: light-dark(oklch(0.955 0.03 235), oklch(0.3 0.05 235));
    --stage-2: light-dark(oklch(0.48 0.15 268), oklch(0.8 0.1 268));
    --stage-2-tint: light-dark(oklch(0.955 0.03 268), oklch(0.3 0.06 268));
    --stage-3: light-dark(oklch(0.48 0.15 305), oklch(0.8 0.1 305));
    --stage-3-tint: light-dark(oklch(0.955 0.03 305), oklch(0.3 0.06 305));
    --stage-4: light-dark(oklch(0.5 0.15 0), oklch(0.8 0.1 0));
    --stage-4-tint: light-dark(oklch(0.955 0.03 0), oklch(0.3 0.06 0));
    --stage-5: light-dark(oklch(0.5 0.12 45), oklch(0.82 0.1 60));
    --stage-5-tint: light-dark(oklch(0.96 0.035 60), oklch(0.31 0.05 50));
  }
  .step {
    transition:
      opacity 150ms,
      transform 150ms;
  }
  .step:has(input:focus-visible) {
    box-shadow: 0 0 0 2px var(--ring);
  }
  .step-1 .step-dot { color: var(--stage-1); background: var(--stage-1-tint); }
  .step-2 .step-dot { color: var(--stage-2); background: var(--stage-2-tint); }
  .step-3 .step-dot { color: var(--stage-3); background: var(--stage-3-tint); }
  .step-4 .step-dot { color: var(--stage-4); background: var(--stage-4-tint); }
  .step-5 .step-dot { color: var(--stage-5); background: var(--stage-5-tint); }

  /* A step is active while pointed at; otherwise the one picked (tap, click
     or arrow keys on the radio group) stays active. The active step lifts,
     the rest fade, and the panel shows its detail in its stage colour. */
  .flow:has(.step:hover, input:checked) .step:not(:hover, :has(input:checked)) {
    opacity: 0.55;
  }
  .flow:has(.step:hover) .step:has(input:checked):not(:hover) {
    opacity: 0.55;
  }
  .step:hover,
  .flow:not(:has(.step:hover)) .step:has(input:checked) {
    transform: translateY(-2px);
  }
  .explain {
    display: none;
  }
  .flow:has(.step:hover, input:checked) .hint {
    display: none;
  }
  .flow:has(.step-1:hover) .explain-1,
  .flow:has(.step-2:hover) .explain-2,
  .flow:has(.step-3:hover) .explain-3,
  .flow:has(.step-4:hover) .explain-4,
  .flow:has(.step-5:hover) .explain-5,
  .flow:not(:has(.step:hover)):has(#flow-step-1:checked) .explain-1,
  .flow:not(:has(.step:hover)):has(#flow-step-2:checked) .explain-2,
  .flow:not(:has(.step:hover)):has(#flow-step-3:checked) .explain-3,
  .flow:not(:has(.step:hover)):has(#flow-step-4:checked) .explain-4,
  .flow:not(:has(.step:hover)):has(#flow-step-5:checked) .explain-5 {
    display: block;
  }
  .flow:has(.step-1:hover, #flow-step-1:checked) .panel { border-color: var(--stage-1); }
  .flow:has(.step-2:hover, #flow-step-2:checked) .panel { border-color: var(--stage-2); }
  .flow:has(.step-3:hover, #flow-step-3:checked) .panel { border-color: var(--stage-3); }
  .flow:has(.step-4:hover, #flow-step-4:checked) .panel { border-color: var(--stage-4); }
  .flow:has(.step-5:hover, #flow-step-5:checked) .panel { border-color: var(--stage-5); }

  @media (prefers-reduced-motion: reduce) {
    .step {
      transition: none;
    }
    .step {
      transform: none !important;
    }
  }
</style>
