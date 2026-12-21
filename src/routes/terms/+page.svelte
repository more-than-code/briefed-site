<script lang="ts">
  import LegalPage from '$lib/components/LegalPage.svelte';
  import text from '$lib/legal/terms.md?raw';
</script>

<LegalPage
  title="Terms of Service"
  path="/terms"
  description="The terms for using Briefed: your account, your content, AI-written drafts and connected apps."
  {text}
/>
