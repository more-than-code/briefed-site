<script lang="ts">
  import LegalPage from '$lib/components/LegalPage.svelte';
  import text from '$lib/legal/privacy.md?raw';
</script>

<LegalPage
  title="Privacy Policy"
  path="/privacy"
  description="How Briefed collects, uses and protects your data, and the choices you have."
  {text}
/>
