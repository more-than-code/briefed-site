<script lang="ts">
  import ArrowLeftIcon from '@lucide/svelte/icons/arrow-left';
  import { Button } from '@more-than-code/product-kit-web/button';
  import Markdown from '$lib/components/Markdown.svelte';
  import SiteFooter from '$lib/components/SiteFooter.svelte';
  import SiteHead from '$lib/components/SiteHead.svelte';
  import SiteHeader from '$lib/components/SiteHeader.svelte';

  /**
   * The Privacy Policy and Terms of Service, as full pages. They are read from
   * the landing page, and from the app's sign-in, survey and Settings pages,
   * which link here absolutely. Back returns to the landing page here, or to
   * the page before when that was one of this site's own.
   */
  let { title, path, description, text }: { title: string; path: string; description: string; text: string } = $props();

  function goBack(event: MouseEvent): void {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    let sameSite = false;
    try {
      sameSite = new URL(document.referrer).origin === location.origin;
    } catch {
      /* No referrer: opened directly or in a new tab. */
    }
    if (!sameSite || history.length < 2) return;
    event.preventDefault();
    history.back();
  }
</script>

<SiteHead title="{title} · Briefed" {description} {path} />

<div class="relative min-h-dvh bg-background text-foreground">
  <SiteHeader />
  <main class="mx-auto w-full max-w-3xl px-4 pt-6 pb-16 sm:px-6">
    <Button
      href="/"
      onclick={goBack}
      variant="ghost"
      class="-ml-2 mb-3 h-11 gap-1.5 rounded-full px-2 font-normal text-muted-foreground"
    >
      <ArrowLeftIcon class="size-5 shrink-0" aria-hidden="true" />
      Back to Briefed
    </Button>
    <h1 class="mb-5 text-xl font-semibold tracking-tight">{title}</h1>
    <Markdown {text} breaks={false} class="doc-prose text-sm leading-relaxed text-foreground" />
  </main>
  <SiteFooter />
</div>
