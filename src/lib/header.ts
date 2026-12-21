/**
 * The header's page links, in section-ranking order (docs/landing.md). The
 * header record there lists the same labels; scripts/check-site.mjs checks the
 * built header on every page against them.
 */
export const HEADER_LINKS = [
  { label: 'How it works', href: '/#how-it-works' },
  { label: 'AI assistants', href: '/#assistants' }
] as const;
