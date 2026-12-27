<script lang="ts">
  import '../app.css';
  import '../site.css';
  import type { Snippet } from 'svelte';
  import { SiteFooter, SiteHeader } from '@more-than-code/product-kit-site';
  import { PRODUCT_NAME, SIGN_IN_URL, SITE_SOURCE_URL, SUPPORT_EMAIL } from '$lib/site';
  import { SITE_UPDATED } from '$lib/updated';

  /**
   * Product Kit's header and footer, on every page. site-check.config.mjs
   * (`frame`) says what they must hold. The brand's picture holds the name.
   * Briefed's product repo is private, so there is no GitHub entry, and the
   * footer lists no sister products (Joe, 2026-12-27).
   */
  const links = [
    { label: 'How it works', href: '/#how-it-works' },
    { label: 'Docs', href: '/docs' }
  ];

  let { children }: { children: Snippet } = $props();
</script>

<!-- relative: a hidden label (sr-only) with no positioned ancestor would add blank scroll after the footer. -->
<div class="relative min-h-dvh bg-background text-foreground">
  <SiteHeader name={PRODUCT_NAME} {links} signIn={{ href: SIGN_IN_URL }}>
    {#snippet logo()}
      <img src="/brand/lockup-light.svg" alt="" width="100" height="28" class="h-7 w-auto dark:hidden" />
      <img src="/brand/lockup-dark.svg" alt="" width="100" height="28" class="hidden h-7 w-auto dark:block" />
    {/snippet}
  </SiteHeader>
  {@render children()}
  <SiteFooter privacy="/privacy" terms="/terms" source={SITE_SOURCE_URL} email={SUPPORT_EMAIL} updated={SITE_UPDATED} />
</div>
