<script lang="ts">
  import LandingIllustration from '$lib/components/LandingIllustration.svelte';
  import { Button } from '@more-than-code/product-kit-web/button';
  import { Textarea } from '@more-than-code/product-kit-web/textarea';
  import SendIcon from '@lucide/svelte/icons/send';
  import { SITE_ORIGIN, SIGN_IN_URL, REGISTER_URL, promptUrl } from '$lib/site';

  /**
   * What a visitor sees at `briefed.cv`: what Briefed does, and a way in.
   *
   * The box looks like the chat composer because that is where Briefed starts.
   * Using it, or a starter, opens the app's Create account page with the text
   * in the address fragment (`#prompt=`), which the app reads once after
   * sign-in and sends to a new chat. This site has no session and calls no API:
   * every way in is a link to the app (docs/behaviour.md).
   */

  const pageTitle = 'Briefed · Tech job briefings from real applicants';
  const pageDescription =
    'Tech job ads marked by real applicants, plus CVs built only from your own record. Track applications and rehearse interviews with Briefed.';
  /* Interview briefings come in a later release (briefing-prompts.md A2,
     amended by Joe 2026-11-01). When they ship, the intro goes back to "…on the
     tech job ads and interviews you face…" and item 3 loses its badge. The
     tech wording is Marketing's IT focus (docs/marketing/it-focus.md, F1). */
  const intro =
    'Briefings from real applicants on the tech job ads you face, and CVs built only from your own record. Interview briefings are coming soon.';

  let prompt = $state('');

  const starters = [
    'Save a job ad from a link, PDF or pasted text',
    'Tailor my CV for a backend developer role',
    'Rehearse a system design interview I have next week'
  ];

  /* The promotion block (docs/marketing/briefing-prompts.md A2): three pains,
     what Briefed offers, what it guards. */
  const promo: { kind: 'familiar' | 'shares' | 'guards'; title: string; items: { lead?: string; badge?: string; text: string }[] }[] = [
    {
      kind: 'familiar',
      title: 'Sound familiar?',
      items: [
        { lead: 'Ghost ads:', text: 'the same job ad keeps coming back, and your application never gets a reply.' },
        { lead: 'Lost track:', text: "you can't tell where each application stands." },
        { lead: 'Blind interviews:', text: "you walk in without knowing what they'll actually ask." }
      ]
    },
    {
      kind: 'shares',
      title: 'What Briefed offers',
      items: [
        { lead: 'Job ads shared and marked by real applicants:', text: 'reposts and warning signs.' },
        { lead: 'An assistant that does the legwork:', text: 'saves ads, tailors CVs, tracks every application.' },
        {
          lead: 'Interview briefings from real applicants',
          badge: 'Coming soon',
          text: 'rounds, formats and questions. Consented, anonymous and security-scanned.'
        }
      ]
    },
    {
      kind: 'guards',
      title: 'What Briefed guards',
      items: [
        { lead: 'Your truth:', text: 'CVs built only from your own record.' },
        { lead: 'Your identity:', text: 'contact details reach the AI only as placeholders.' },
        { lead: 'Your say:', text: 'nothing added to your record or shared without your yes.' }
      ]
    }
  ];

  const previewAlt =
    'Briefed in use: a request to tailor a saved CV for a job ad, and beside it the tailored CV draft.';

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

<svelte:head>
  <title>{pageTitle}</title>
  <meta name="description" content={pageDescription} />
  <!-- One address for /, whatever the query (/?skill=…): seo-indexing.md, F3. -->
  <link rel="canonical" href="{SITE_ORIGIN}/" />
</svelte:head>

<div class="min-h-dvh bg-background text-foreground">
  <header class="mx-auto flex w-full max-w-5xl items-center justify-between gap-3 px-4 py-4 sm:px-6">
    <img src="/brand/lockup-light.svg" alt="Briefed" class="h-7 w-auto dark:hidden" />
    <img src="/brand/lockup-dark.svg" alt="Briefed" class="hidden h-7 w-auto dark:block" />
    <div class="flex gap-2">
      <Button href={SIGN_IN_URL} variant="ghost">Sign in</Button>
      <Button href={REGISTER_URL}>Create account</Button>
    </div>
  </header>

  <main class="mx-auto w-full max-w-5xl px-4 pt-12 pb-16 sm:px-6 sm:pt-20">
    <h1 class="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
      Your tech job search, briefed.
    </h1>
    <p class="mt-4 max-w-2xl text-base text-muted-foreground">
      {intro}
    </p>

    <!-- Three blocks, each under an h2 of one style, with more room above a
         heading than between it and its block. -->
    <section aria-labelledby="landing-features" class="mt-14">
      <h2 id="landing-features" class="mb-4 text-xl font-semibold tracking-tight">Why Briefed</h2>
      <div class="grid gap-4 md:grid-cols-3">
        {#each promo as group (group.title)}
          <div data-landing-group class="rounded-card border border-border p-4">
            <LandingIllustration kind={group.kind} />
            <h3 class="mt-3 text-sm font-semibold">{group.title}</h3>
            <ul class="mt-2 flex flex-col gap-2 text-sm text-muted-foreground">
              {#each group.items as item (item.text)}
                <li>
                  {#if item.lead}<strong class="font-medium text-foreground">{item.lead}</strong>{#if item.badge}{' '}<span
                        data-coming-soon
                        class="rounded-full bg-surface-muted px-2 py-0.5 align-middle text-[11px] font-medium text-muted-foreground"
                        >{item.badge}</span
                      >:{/if}{' '}{/if}{item.text}
                </li>
              {/each}
            </ul>
          </div>
        {/each}
      </div>
    </section>

    <!-- An unedited screenshot of a real Briefed session with a fictional
         person's data (Riley Tane): the whole window at 1280×800, 2×, sidebar
         included, light and dark. It stays within the body width. -->
    <section aria-labelledby="landing-preview" class="mt-16">
      <h2 id="landing-preview" class="mb-4 text-xl font-semibold tracking-tight">See it in action</h2>
      <figure>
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
        <figcaption class="mt-2 text-sm text-muted-foreground">
          A CV tailored for Kererū Freight from Riley's own profile, ready to review before anything is saved.
        </figcaption>
      </figure>
    </section>

    <!-- The composer and starters keep the reading width; the groups and the
         screenshot above use the page's full width. -->
    <section aria-labelledby="landing-start" class="mt-16 max-w-3xl">
      <h2 id="landing-start" class="mb-4 text-xl font-semibold tracking-tight">Start with your next job ad</h2>
      <!-- relative: the hidden label (absolute) is placed inside the form, not
           against the whole document, which would stretch it into a second scroll. -->
      <form class="relative" onsubmit={submit}>
        <!-- The heading says it on screen; the box keeps its question as its name. -->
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

    </section>
  </main>

  <footer class="mx-auto flex w-full max-w-5xl gap-4 px-4 pb-8 text-sm text-muted-foreground sm:px-6">
    <a href="/privacy" class="inline-flex min-h-11 items-center underline-offset-2 hover:text-foreground hover:underline">Privacy Policy</a>
    <a href="/terms" class="inline-flex min-h-11 items-center underline-offset-2 hover:text-foreground hover:underline">Terms of Service</a>
  </footer>
</div>
