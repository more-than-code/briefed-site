<script lang="ts">
  import PitchVideo from '$lib/components/PitchVideo.svelte';
  import SiteFooter from '$lib/components/SiteFooter.svelte';
  import SiteHead from '$lib/components/SiteHead.svelte';
  import SiteHeader from '$lib/components/SiteHeader.svelte';
  import { Button } from '@more-than-code/product-kit-web/button';
  import { Textarea } from '@more-than-code/product-kit-web/textarea';
  import ChevronDownIcon from '@lucide/svelte/icons/chevron-down';
  import SendIcon from '@lucide/svelte/icons/send';
  import { REGISTER_URL, SIGN_IN_URL, promptTooLong, promptUrl } from '$lib/site';

  /**
   * What a visitor sees at `briefed.cv` (landing-page skill 0.9.0). The
   * sections follow the section ranking table in docs/landing.md, and every
   * claim has a row in docs/claims.md. Setup details (the MCP address, the
   * prompt for an assistant) are on /docs, never here. This site has no session and calls no
   * API: every way in is a link to the app (docs/behaviour.md). The only
   * script is the job-ad box, which opens Create account with the text in the
   * address fragment (a recorded exception to the skill's no-JavaScript rule).
   */

  const pageTitle = 'Briefed · Get briefed for every job';
  const pageDescription =
    'Applying for many jobs? Briefed sums up each job ad, writes a CV and cover letter from your career profile, tracks every application and helps you practise for the interview.';

  /* How it works: one step per stage, cool to warm. */
  const steps = [
    {
      name: 'Tell Briefed about your work',
      text: 'Paste a CV or answer questions in chat. This builds your career profile.'
    },
    {
      name: 'Add a job ad',
      text: 'Paste text, a link or a PDF, then check what Briefed read.'
    },
    {
      name: 'Read the draft',
      text: 'Ask for changes until the CV or cover letter is right, then save it.'
    },
    {
      name: 'Apply, then keep it up to date',
      text: 'Download the PDF and apply. Then update the status.'
    }
  ];

  const limits = [
    {
      lead: "Briefed's own AI saves nothing without your yes.",
      text: 'It proposes each job ad, CV or profile page in chat, and you approve it.'
    },
    {
      lead: 'It does not see your saved contact details, unless they are in a picture you attach.',
      text: 'It sees stand-ins instead of your name, email and phone number. The real ones appear when you view, print or download your CV or cover letter.'
    },
    {
      lead: 'It does not find jobs or apply for you.',
      text: 'You choose the jobs, and you send each application yourself.'
    },
    {
      lead: 'It can make mistakes.',
      text: 'Read every draft before you send it.'
    }
  ];

  const faq = [
    {
      q: 'Is Briefed free?',
      a: "Yes, on the Free plan, which comes with a monthly AI allowance. Briefed shows how much of it you've used. If it runs out, the AI stops until the allowance renews. You can still open everything you saved."
    },
    {
      q: 'Which AI does Briefed use?',
      a: 'Claude, from Anthropic. What Briefed sends it is used to answer your request, not to build a profile of you for anyone else.'
    },
    {
      q: 'Who can see my CVs and applications?',
      a: 'They are private to your account, and never shared with other users. Some other things you can choose to share: job ads you save (never who saved them), how an application ended (only as a count), and your career profile with people who open your surveys. An AI assistant you connect sees what you allow.'
    },
    {
      q: 'Can I delete my data?',
      a: 'You can delete a job ad, CV or cover letter at any time. Deleting a job ad also deletes its application, CVs and cover letters. To delete your account and everything in it, email us from the address on the account and we do it within 30 days.'
    }
  ];

  const starters = [
    'Help me set up my career profile',
    'Tailor my CV for an office manager role',
    'Practise for an interview I have next week'
  ];

  /* The same screen twice: the chat and the draft on wide screens, the draft's card alone on phones,
     where the whole screen would be too small to read. */
  const screens = [
    { theme: 'light', show: 'dark:hidden' },
    { theme: 'dark', show: 'hidden dark:block' }
  ];
  const previewAlt = 'Briefed in use: a request to tailor a saved CV for a job ad, and the CV draft it wrote, ready to read.';

  let prompt = $state('');
  const tooLong = $derived(promptTooLong(prompt));

  /* Most visitors who use the box or a starter have no account yet (DD
     mfz3), so the text goes to Create account; Sign in is one link away there. */
  function start(text: string): void {
    if (promptTooLong(text)) return;
    location.assign(promptUrl(text));
  }

  function submit(event: SubmitEvent): void {
    event.preventDefault();
    start(prompt);
  }
</script>

<SiteHead title={pageTitle} description={pageDescription} path="/" />

<div class="relative min-h-dvh bg-background text-foreground">
  <SiteHeader />

  <main>
    <!-- Hero: the value, one primary action the header doesn't carry, and one
         secondary button to the top-ranked section. Short, so the picture under
         it shows on the first screen. -->
    <div data-hero class="mx-auto w-full max-w-5xl px-4 pt-8 pb-8 sm:px-6 sm:pt-12">
      <h1 class="text-3xl font-semibold tracking-tight text-balance sm:text-5xl">Get briefed for every job.</h1>
      <p class="mt-4 max-w-3xl text-base text-muted-foreground sm:text-lg">
        Briefed sums up each job ad, writes a CV and cover letter, and points out CV lines your career profile doesn't back
        up. It tracks applications and helps you practise for interviews.
      </p>
      <div class="mt-6 flex flex-wrap gap-3">
        <Button href={REGISTER_URL} size="lg" class="min-h-11" data-hero-primary>Create a free account</Button>
        <Button href="#how-it-works" size="lg" variant="outline" class="min-h-11">See how it works</Button>
      </div>
      <div class="mt-8"><PitchVideo /></div>
    </div>

    <div class="mx-auto flex w-full max-w-5xl flex-col gap-16 px-4 pb-16 sm:gap-20 sm:px-6">
      <!-- Highlight: what the visitor gets, one card per part of an application.
           Each card's drawing is made up (Riley's jobs) and labelled. -->
      <section id="value" data-section aria-labelledby="value-title">
        <h2 id="value-title" class="text-xl font-semibold tracking-tight sm:text-2xl">
          What Briefed does for each job you apply for
        </h2>
        <ul class="mt-5 grid gap-4 md:grid-cols-2">
          <li class="value-card">
            <div class="value-text">
              <h3>Sums up the job ad</h3>
              <p>
                Who is hiring, what they ask for and when it closes, plus lines to check first, such as a request for money.
              </p>
            </div>
            <div class="value-art" role="img" aria-label="Example: a job ad for a front desk lead summed up. They want two years on a busy front desk. One line that asks for a 50 dollar fee is marked to check first.">
              <div class="paper">
                <p class="font-semibold">Front desk lead</p>
                <p class="text-muted-foreground">Bluegum Desk · Brisbane</p>
                <p class="text-muted-foreground">Closes 16 January</p>
                <p class="mt-2"><span class="font-semibold">They want:</span> two years on a busy front desk, weekend shifts</p>
                <p class="mt-2 rounded-control bg-warning-muted px-2 py-1.5 text-warning">
                  <span class="font-semibold">Check first:</span> “Pay a $50 registration fee with your application.”
                </p>
              </div>
            </div>
          </li>
          <li class="value-card">
            <div class="value-text">
              <h3>Writes a CV and cover letter for it</h3>
              <p>Both come from your career profile, and the CV is checked against it.</p>
            </div>
            <div class="value-art" role="img" aria-label="Example: two CV lines. One is backed up by the profile. The other, led a team of 12, is not in the profile and is marked to fix.">
              <div class="paper">
                <p class="font-semibold">CV for Front desk lead</p>
                <p class="mt-2 rounded-control bg-success-muted px-2 py-1.5 text-success">
                  “Ran a hotel front desk for three years” <span class="font-semibold whitespace-nowrap">In your profile</span>
                </p>
                <p class="mt-2 rounded-control bg-danger-muted px-2 py-1.5 text-danger">
                  “Led a team of 12” <span class="font-semibold whitespace-nowrap">Not in your profile</span>
                </p>
              </div>
            </div>
          </li>
          <li class="value-card">
            <div class="value-text">
              <h3>Shows where every application stands</h3>
              <p>One list for all of them, from Draft to Offer. The text of the CV you sent stays as it was.</p>
            </div>
            <div class="value-art" role="img" aria-label="Example: three applications. Office manager is interviewing, Front desk lead is submitted, Team mentor has an offer.">
              <div class="paper divide-y divide-border">
                <p class="row"><span>Office manager</span><span class="chip bg-warning-muted text-warning">Interviewing</span></p>
                <p class="row"><span>Front desk lead</span><span class="chip bg-info-muted text-info">Submitted</span></p>
                <p class="row"><span>Team mentor</span><span class="chip bg-success-muted text-success">Offer</span></p>
              </div>
            </div>
          </li>
          <li class="value-card">
            <div class="value-text">
              <h3>Helps you practise for the interview</h3>
              <p>A written mock interview in chat, with questions made from your own notes, and the answers that need more work.</p>
            </div>
            <div class="value-art" role="img" aria-label="Example: a mock interview. Briefed asks about a busy morning at the front desk, and Riley answers.">
              <div class="flex flex-col gap-2">
                <p class="bubble self-start border border-border bg-background">How did you handle a busy morning at the front desk?</p>
                <p class="bubble self-end bg-accent-muted text-foreground">Two guests had the same booking, so I…</p>
              </div>
            </div>
          </li>
        </ul>
        <p class="mt-3 text-sm text-muted-foreground">Illustrative examples: the jobs, companies and CV lines are made up.</p>
      </section>

      <!-- Rank 2: what the visitor does, then one real screen with a made-up
           person's data (Riley Tane), at 2×, light and dark. -->
      <section id="how-it-works" data-section aria-labelledby="how-it-works-title" class="rounded-card border border-border bg-surface p-4 sm:p-6">
        <h2 id="how-it-works-title" class="text-xl font-semibold tracking-tight sm:text-2xl">How to use Briefed, step by step</h2>
        <ol class="steps mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {#each steps as step, i (step.name)}
            <li class="step-{i + 1} flex gap-3 lg:flex-col">
              <span aria-hidden="true" class="step-dot inline-flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold"
                >{i + 1}</span
              >
              <span>
                <span class="block font-semibold">{step.name}</span>
                <span class="mt-1 block text-sm text-muted-foreground">{step.text}</span>
              </span>
            </li>
          {/each}
        </ol>
        <figure class="mt-6">
          {#each screens as { theme, show } (theme)}
            <picture class={show}>
              <source media="(max-width: 639px)" srcset="/marketing/landing-card-{theme}.webp" width="840" height="1180" />
              <img
                src="/marketing/landing-screen-{theme}.webp"
                alt={previewAlt}
                width="2048"
                height="1192"
                loading="lazy"
                decoding="async"
                class="screen h-auto w-full rounded-card border border-border"
              />
            </picture>
          {/each}
          <figcaption class="mt-2 text-sm text-muted-foreground">
            Illustrative interface. Step 3: a made-up applicant, Riley, gets a CV draft to read.
          </figcaption>
        </figure>
      </section>

      <!-- Rank 3: where it runs, and the visitor's own assistant. The setup
           itself is on /docs. -->
      <section id="assistants" data-section aria-labelledby="assistants-title">
        <h2 id="assistants-title" class="text-xl font-semibold tracking-tight sm:text-2xl">
          Use Briefed in your browser or from your AI assistant
        </h2>
        <p class="mt-3 max-w-3xl text-muted-foreground">
          If your AI assistant connects to other apps, it can read your jobs and profile, save CVs and update applications,
          as you allow. By default, new records save at once, and edits and deletes wait for your approval.
        </p>
        <div class="where mt-5" role="img" aria-label="You work in your browser or your AI assistant. Both use Briefed, which keeps your career profile, job ads, CVs and applications. You send each application to the employer yourself.">
          <div class="grid gap-3">
            <div class="box"><strong>Your browser</strong><span>Chat, read and approve</span></div>
            <div class="box"><strong>Your AI assistant</strong><span>With the permissions you tick</span></div>
          </div>
          <span class="arrow">↔</span>
          <div class="box box-main"><strong>Briefed</strong><span>Your career profile, job ads, CVs, cover letters and applications</span></div>
          <span class="arrow">→</span>
          <div class="box"><strong>The employer</strong><span>Gets the CV and letter you send</span></div>
        </div>
        <Button href="/docs#assistant" variant="outline" class="mt-5 min-h-11">Connect your AI assistant</Button>
      </section>

      <!-- Rank 4: safety and limits. -->
      <section id="safety" data-section aria-labelledby="safety-title">
        <h2 id="safety-title" class="text-xl font-semibold tracking-tight sm:text-2xl">What Briefed's AI can and cannot do</h2>
        <ul class="mt-4 grid gap-3 text-sm text-muted-foreground sm:grid-cols-2">
          {#each limits as item (item.lead)}
            <li class="rounded-card border border-border p-4">
              <strong class="block font-medium text-foreground">{item.lead}</strong>
              {item.text}
            </li>
          {/each}
        </ul>
      </section>

      <!-- Rank 5, expander. -->
      <section id="faq" data-section aria-labelledby="faq-title">
        <h2 id="faq-title" class="text-xl font-semibold tracking-tight sm:text-2xl">Questions before you sign up</h2>
        <div class="mt-4 divide-y divide-border rounded-card border border-border">
          {#each faq as item (item.q)}
            <details class="group px-4">
              <summary class="flex min-h-11 cursor-pointer items-center justify-between gap-3 py-2 text-sm font-medium">
                {item.q}
                <ChevronDownIcon aria-hidden="true" class="size-4 shrink-0 text-muted-foreground group-open:rotate-180" />
              </summary>
              <p class="pb-4 text-sm text-muted-foreground">{item.a}</p>
            </details>
          {/each}
        </div>
      </section>

      <!-- Rank 1, closing band: the job-ad box and starters open Create account. -->
      <section id="start" data-section aria-labelledby="start-title" class="max-w-3xl">
        <h2 id="start-title" class="text-xl font-semibold tracking-tight sm:text-2xl">Start with your next job ad</h2>
        <!-- relative: the hidden label (absolute) is placed inside the form, not
             against the whole document, which would stretch it into a second scroll. -->
        <form class="relative mt-4" onsubmit={submit}>
          <label for="landing-prompt" class="sr-only">What are you working towards?</label>
          <div class="flex items-end gap-2 rounded-card border border-border bg-surface-raised p-2">
            <Textarea
              id="landing-prompt"
              bind:value={prompt}
              rows={2}
              aria-invalid={tooLong ? 'true' : undefined}
              aria-describedby={tooLong ? 'landing-prompt-too-long' : undefined}
              placeholder="Paste a job ad, or say what you need…"
              class="max-h-80 min-h-11 flex-1 resize-none border-0 bg-transparent shadow-none focus-visible:ring-0 dark:bg-transparent"
              onkeydown={(event) => {
                if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
                  event.preventDefault();
                  start(prompt);
                }
              }}
            />
            <Button type="submit" size="icon" class="size-11 shrink-0" aria-label="Start" disabled={tooLong !== null}>
              <SendIcon aria-hidden="true" />
            </Button>
          </div>
        </form>
        {#if tooLong}
          <p id="landing-prompt-too-long" class="mt-2 text-sm text-danger" role="alert">{tooLong}</p>
        {/if}
        <p class="mt-2 text-sm text-muted-foreground">Next, you create a free account. Your text goes with you.</p>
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
  /* In-page links land with the title below the sticky header. */
  section[data-section] {
    scroll-margin-top: 5rem;
  }

  /* Step stages, cool to warm (docs/landing.md, Palette). Site-only: the
     app's tokens in app.css stay byte-identical with the app's. */
  .step-1 .step-dot { color: light-dark(oklch(0.48 0.12 235), oklch(0.8 0.1 235)); background: light-dark(oklch(0.955 0.03 235), oklch(0.3 0.05 235)); }
  .step-2 .step-dot { color: light-dark(oklch(0.48 0.15 268), oklch(0.8 0.1 268)); background: light-dark(oklch(0.955 0.03 268), oklch(0.3 0.06 268)); }
  .step-3 .step-dot { color: light-dark(oklch(0.48 0.15 305), oklch(0.8 0.1 305)); background: light-dark(oklch(0.955 0.03 305), oklch(0.3 0.06 305)); }
  .step-4 .step-dot { color: light-dark(oklch(0.5 0.12 45), oklch(0.82 0.1 60)); background: light-dark(oklch(0.96 0.035 60), oklch(0.31 0.05 50)); }

  .value-card {
    display: flex;
    flex-direction: column;
    overflow: hidden;
    border: 1px solid var(--border);
    border-radius: var(--radius-card);
  }
  .value-text {
    padding: 1.25rem;
  }
  .value-text h3 {
    font-weight: 600;
  }
  .value-text p {
    margin-top: 0.25rem;
    color: var(--muted-foreground);
  }
  .value-art {
    display: grid;
    flex: 1;
    min-height: 11.5rem;
    align-content: center;
    padding: 1.25rem;
    border-top: 1px solid var(--border);
    background: var(--surface);
    font-size: 0.875rem;
    line-height: 1.4;
  }
  .paper {
    padding: 0.75rem 1rem;
    border: 1px solid var(--border);
    border-radius: var(--radius-control);
    background: var(--background);
  }
  .row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    padding: 0.5rem 0;
  }
  .chip {
    padding: 0.125rem 0.5rem;
    border-radius: 999px;
    font-weight: 500;
  }
  .bubble {
    max-width: 85%;
    padding: 0.5rem 0.875rem;
    border-radius: 1rem;
  }

  /* The wide screen is cut off at the bottom: fade it out, so it reads as going on. */
  @media (min-width: 640px) {
    .screen {
      mask-image: linear-gradient(#000 82%, transparent);
    }
  }

  /* Where it runs: left to right on wide screens, top to bottom on phones. */
  .where {
    display: grid;
    align-items: center;
    gap: 0.75rem;
    grid-template-columns: minmax(0, 1fr) auto minmax(0, 1.2fr) auto minmax(0, 1fr);
  }
  .box {
    display: flex;
    flex-direction: column;
    gap: 0.125rem;
    padding: 1rem;
    border: 1px solid var(--border);
    border-radius: var(--radius-card);
    font-size: 0.875rem;
  }
  .box strong {
    font-size: 1rem;
    font-weight: 600;
  }
  .box span {
    color: var(--muted-foreground);
  }
  .box-main {
    align-self: stretch;
    justify-content: center;
    border-color: var(--accent);
    background: var(--accent-muted);
  }
  .arrow {
    color: var(--muted-foreground);
    font-size: 1.25rem;
    text-align: center;
  }
  @media (max-width: 767px) {
    .where {
      grid-template-columns: minmax(0, 1fr);
    }
    .arrow {
      transform: rotate(90deg);
    }
  }
</style>
