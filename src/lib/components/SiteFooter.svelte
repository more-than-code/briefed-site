<script lang="ts">
  import { SITE_SOURCE_URL, SUPPORT_EMAIL } from '$lib/site';
  import { SITE_UPDATED, updatedLabel } from '$lib/updated';

  /** Every page's footer: Docs, the legal pages, the contact email, llms.txt, this site's source and the Updated date. */
  const linkClass = 'inline-flex min-h-11 items-center underline-offset-2 hover:text-foreground hover:underline';
</script>

<footer class="border-t border-border">
  <div class="mx-auto flex w-full max-w-5xl flex-wrap items-center gap-x-5 gap-y-1 px-4 py-6 text-sm text-muted-foreground sm:px-6">
    <a href="/docs" class={linkClass}>Docs</a>
    <a href="/privacy" class={linkClass}>Privacy Policy</a>
    <a href="/terms" class={linkClass}>Terms of Service</a>
    <a href="mailto:{SUPPORT_EMAIL}" class={linkClass}>{SUPPORT_EMAIL}</a>
    <a href="/llms.txt" class={linkClass}>llms.txt</a>
    <a href={SITE_SOURCE_URL} target="_blank" rel="noopener" class={linkClass}
      >Site source<span class="sr-only"> (opens in a new tab)</span></a
    >
    <span class="inline-flex min-h-11 items-center sm:ml-auto">
      Updated&nbsp;<time datetime={SITE_UPDATED}>{updatedLabel(SITE_UPDATED)}</time>
    </span>
  </div>
</footer>
