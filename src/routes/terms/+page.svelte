<script lang="ts">
  import LegalPage from '$lib/components/LegalPage.svelte';
  import text from '$lib/legal/terms.md?raw';
  import { SITE_ORIGIN } from '$lib/site';
</script>

<svelte:head>
  <meta name="description" content="The terms for using Briefed: your account, your content, AI-written drafts and connected apps." />
  <link rel="canonical" href="{SITE_ORIGIN}/terms" />
</svelte:head>

<LegalPage title="Terms of Service" {text} />
