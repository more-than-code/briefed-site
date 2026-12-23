<script lang="ts">
  import { PRODUCT_NAME, SIGN_IN_URL } from '$lib/site';
  import { HEADER_LINKS } from '$lib/header';

  /**
   * The family header (landing-page skill HEADER.md), on every page: brand,
   * page links in ranking order, Sign in as the one button, and a Menu
   * disclosure at 640 px and below. Briefed's product repo is private, so the
   * GitHub entry is left out (recorded exception, docs/landing.md).
   */

  /* A menu link to a section of this page would leave the panel open over it.
     Without script the menu still works, it only stays open. */
  let menuOpen = $state(false);
</script>

<header class="site-header sticky top-0 z-20 border-b border-border bg-background">
  <nav aria-label="Main" class="mx-auto flex h-16 w-full max-w-5xl items-center justify-between gap-3 px-4 sm:px-6">
    <a href="/" aria-label={PRODUCT_NAME} data-header-brand class="inline-flex min-h-11 items-center gap-2 text-lg font-semibold tracking-tight">
      <img src="/brand/favicon.svg" alt="" width="28" height="28" class="size-7 dark:hidden" />
      <img src="/brand/icon-192.png" alt="" width="28" height="28" class="hidden size-7 rounded-md dark:block" />
      <span>{PRODUCT_NAME}</span>
    </a>
    <div class="flex items-center gap-1">
      {#each HEADER_LINKS as link (link.href)}
        <a
          href={link.href}
          data-header-link
          class="header-wide hidden min-h-11 items-center rounded-control px-3 text-sm text-muted-foreground hover:text-foreground"
          >{link.label}</a
        >
      {/each}
      <a
        href={SIGN_IN_URL}
        data-header-button
        class="ml-2 inline-flex min-h-11 items-center rounded-control bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >Sign in</a
      >
      <details class="header-menu relative" bind:open={menuOpen}>
        <summary
          class="inline-flex min-h-11 cursor-pointer list-none items-center rounded-control px-3 text-sm text-foreground hover:bg-surface-muted"
          >Menu</summary
        >
        <ul role="list" class="fixed inset-x-0 top-16 border-b border-border bg-background px-4 py-2 shadow-sm">
          {#each HEADER_LINKS as link (link.href)}
            <li>
              <a href={link.href} data-menu-link onclick={() => (menuOpen = false)} class="flex min-h-11 items-center text-base text-foreground">{link.label}</a>
            </li>
          {/each}
        </ul>
      </details>
    </div>
  </nav>
</header>

<style>
  /* One boundary: 640 px (HEADER.md section 2). */
  @media (min-width: 641px) {
    .header-wide {
      display: inline-flex;
    }
    .header-menu {
      display: none;
    }
  }
  .header-menu summary::-webkit-details-marker {
    display: none;
  }
</style>
