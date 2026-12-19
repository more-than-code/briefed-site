<script lang="ts" module>
  import { Marked, type MarkedExtension } from 'marked';
  import { escapeAttr, safeHref } from '$lib/markdown-safe';

  /* Two configurations of the same renderer.
     Chat prose is written in single newlines and reads as the user typed it, so
     it breaks on them. A document does not: it is authored Markdown, where a
     wrapped paragraph is one paragraph, and treating its line endings as breaks
     splits Core Skills across lines the saved page would join. The draft screen
     has to match the saved page exactly, or the preview is not a preview. */
  const options = (breaks: boolean): MarkedExtension => ({
    gfm: true,
    breaks,
    renderer: {
      // Raw HTML in model output is never rendered.
      html() {
        return '';
      },
      link({ href, title, tokens }) {
        const text = this.parser.parseInline(tokens);
        const safe = safeHref(href);
        if (!safe) return text;
        const titleAttr = title ? ` title="${escapeAttr(title)}"` : '';
        return `<a href="${escapeAttr(safe)}"${titleAttr} target="_blank" rel="noopener noreferrer nofollow">${text}</a>`;
      },
      /* An image is a link, never an <img>. Rendering it would let model
         output make the browser send a request without a click — the same
         reason renderCvMarkdown omits images. */
      image({ href, title, text }) {
        const safe = safeHref(href);
        if (!safe) return escapeAttr(text ?? '');
        const titleAttr = title ? ` title="${escapeAttr(title)}"` : '';
        const raw = text ?? '';
        const label = raw.trim() ? escapeAttr(raw) : 'image';
        return `<a href="${escapeAttr(safe)}"${titleAttr} target="_blank" rel="noopener noreferrer nofollow">${label}</a>`;
      }
    }
  });

  const chatMarked = new Marked(options(true));
  const documentMarked = new Marked(options(false));
</script>

<script lang="ts">
  let {
    text,
    class: cls = '',
    /** False for authored documents, matching how the saved page renders them. */
    breaks = true
  }: { text: string; class?: string; breaks?: boolean } = $props();

  const html = $derived(
    String((breaks ? chatMarked : documentMarked).parse(text ?? '', { async: false }))
  );
</script>

<!-- eslint-disable-next-line svelte/no-at-html-tags -- raw HTML dropped and URLs checked by the renderer above -->
<div class="chat-md {cls}">{@html html}</div>
