<script lang="ts">
  import { Button } from '@more-than-code/product-kit-web/button';
  import SiteFooter from '$lib/components/SiteFooter.svelte';
  import SiteHead from '$lib/components/SiteHead.svelte';
  import SiteHeader from '$lib/components/SiteHeader.svelte';
  import { APP_ORIGIN, LLMS_PROMPT, MCP_URL, REGISTER_URL } from '$lib/site';

  /**
   * The Docs page (landing-page skill 5b): the setup basics the landing page
   * leaves out. The MCP address and the prompt also stand in /llms.txt, and
   * scripts/check-site.mjs keeps them equal. The full list of tools is in the
   * app, behind sign-in, and is linked, never copied here.
   */
  const contents = [
    { href: '#start', label: 'Start using Briefed' },
    { href: '#assistant', label: 'Set up your AI assistant' },
    { href: '#mcp', label: 'Connect over MCP' },
    { href: '#permissions', label: 'What a connected assistant can do' }
  ];
  const can = [
    'Read your saved job postings, career profile and Library.',
    'Save and change job postings, applications, CVs, cover letters and notes.',
    'Download a CV or cover letter as a PDF. The PDF holds your real contact details.',
    'Delete applications, job postings with nothing attached, and CVs and cover letters that have not been sent.',
    "Chat with Briefed's own AI, which uses your AI allowance."
  ];
  const cannot = [
    'Do anything you did not tick. Only reading your job postings, profile and Library is ticked at first.',
    'See your saved contact details in text. It gets placeholders such as {{MY_NAME}}.',
    'Search job sites or send applications through Briefed.'
  ];
</script>

<SiteHead
  title="Docs · Briefed"
  description="Set up Briefed: create an account, fill in your career profile, and connect the AI assistant you already use."
  path="/docs"
/>

<div class="relative min-h-dvh bg-background text-foreground">
  <SiteHeader />
  <main class="mx-auto w-full max-w-3xl px-4 pt-10 pb-16 sm:px-6">
    <h1 class="text-3xl font-semibold tracking-tight">Set up Briefed</h1>
    <p class="mt-3 text-muted-foreground">
      Briefed runs in your browser, so there is nothing to install. You can also use it from an AI assistant you already have.
    </p>
    <nav aria-label="On this page" class="mt-6 rounded-card border border-border px-4 py-2">
      <ul>
        {#each contents as item (item.href)}
          <li><a href={item.href} class="inline-flex min-h-11 items-center underline underline-offset-2">{item.label}</a></li>
        {/each}
      </ul>
    </nav>

    <section id="start" aria-labelledby="start-title" class="doc-section">
      <h2 id="start-title">Start using Briefed</h2>
      <ol>
        <li>Create an account with your email or Google.</li>
        <li>In the chat, paste a CV or ask Briefed to set up your career profile. Every CV is written from this profile.</li>
        <li>Paste a job ad, check what Briefed read from it, and save it.</li>
        <li>Ask for a CV for that job.</li>
      </ol>
      <Button href={REGISTER_URL} class="mt-4 min-h-11">Create a free account</Button>
    </section>

    <section id="assistant" aria-labelledby="assistant-title" class="doc-section">
      <h2 id="assistant-title">Set up your AI assistant</h2>
      <p>If your assistant can open web pages, paste this into it and it will guide you:</p>
      <code data-llms-prompt class="block-code">{LLMS_PROMPT}</code>
      <p>To add Briefed yourself, use the connection details below.</p>
    </section>

    <section id="mcp" aria-labelledby="mcp-title" class="doc-section">
      <h2 id="mcp-title">Connect over MCP</h2>
      <p>
        MCP (Model Context Protocol) is an open standard for connecting an AI assistant to an app. In an assistant that
        supports it, add a custom connector, which some apps call an MCP server:
      </p>
      <dl>
        <dt>Server URL</dt>
        <dd><code data-mcp-url class="inline-code">{MCP_URL}</code></dd>
        <dt>Transport</dt>
        <dd>Streamable HTTP</dd>
        <dt>Sign-in</dt>
        <dd>OAuth, with your Briefed account. Briefed then asks you to tick what the assistant may do.</dd>
      </dl>
    </section>

    <section id="permissions" aria-labelledby="permissions-title" class="doc-section">
      <h2 id="permissions-title">What a connected assistant can do</h2>
      <h3>With the permissions you tick, it can</h3>
      <ul>
        {#each can as item (item)}<li>{item}</li>{/each}
      </ul>
      <h3>It cannot</h3>
      <ul>
        {#each cannot as item (item)}<li>{item}</li>{/each}
      </ul>
      <p>
        By default, an assistant's edits and deletes wait until you approve them in Briefed. New records save at once,
        unless you turn on approval for them too.
      </p>
      <p>
        You can see what each assistant did, and disconnect it, in Settings, Connected apps. The full list of permissions
        and tools is in Briefed, after you sign in.
      </p>
      <Button href="{APP_ORIGIN}/settings/mcp" variant="outline" class="mt-4 min-h-11" target="_blank" rel="noopener"
        >See every permission (sign in needed)<span class="sr-only"> (opens in a new tab)</span></Button
      >
    </section>
  </main>
  <SiteFooter />
</div>

<style>
  .doc-section {
    margin-top: 2.5rem;
    scroll-margin-top: 5rem;
  }
  h2 {
    font-size: 1.25rem;
    font-weight: 600;
    letter-spacing: -0.015em;
  }
  h3 {
    margin-top: 1rem;
    font-weight: 600;
  }
  .doc-section p {
    margin-top: 0.75rem;
  }
  .doc-section ol,
  .doc-section ul {
    margin-top: 0.75rem;
    padding-left: 1.25rem;
  }
  .doc-section ol {
    list-style: decimal;
  }
  .doc-section ul {
    list-style: disc;
  }
  .doc-section li {
    margin-top: 0.375rem;
  }
  dl {
    margin-top: 0.75rem;
  }
  dt {
    margin-top: 0.75rem;
    font-size: 0.875rem;
    color: var(--muted-foreground);
  }
  .block-code,
  .inline-code {
    border-radius: var(--radius-control);
    background: var(--surface-muted);
    font-size: 0.875rem;
    overflow-wrap: anywhere;
    user-select: all;
  }
  .block-code {
    display: block;
    margin-top: 0.75rem;
    padding: 0.75rem;
    white-space: pre-wrap;
  }
  .inline-code {
    padding: 0.125rem 0.375rem;
  }
</style>
