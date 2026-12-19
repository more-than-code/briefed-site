<script lang="ts">
  import LegalPage from '$lib/components/LegalPage.svelte';
  import text from '$lib/legal/privacy.md?raw';
  import { SITE_ORIGIN } from '$lib/site';
</script>

<svelte:head>
  <meta name="description" content="How Briefed collects, uses and protects your data, and the choices you have." />
  <link rel="canonical" href="{SITE_ORIGIN}/privacy" />
</svelte:head>

<LegalPage title="Privacy Policy" {text} />
