/** Schemes a link or image is allowed to use. Anything else
    (javascript:, data:, vbscript:) is dropped rather than rendered. */
export const SAFE_SCHEME = /^(https?:|mailto:|tel:|\/|#|\.\/|\.\.\/)/i;

export function safeHref(href: string | null | undefined): string | null {
  const value = (href ?? '').trim();
  if (!value) return null;
  // Strip whitespace and control characters, which can smuggle a scheme past the test.
  // eslint-disable-next-line no-control-regex -- control characters are exactly what this strips
  const cleaned = value.replace(new RegExp('[\u0000-\u0020]', 'g'), '');
  return SAFE_SCHEME.test(cleaned) ? cleaned : null;
}

export function escapeAttr(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}
