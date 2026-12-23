/**
 * Where a request this site has no file for goes.
 *
 * `briefed.cv` served the whole app until the app moved to `app.briefed.cv`.
 * Mail links, bookmarks, shared job ads (`/job-postings/shared/...`), survey
 * links (`/s/...`) and connected apps still name the old host, so every path
 * that is not one of this site's own answers 308 to the same path and query on
 * the app. 308 keeps the method and body; the browser keeps the fragment.
 *
 * Kept free of Cloudflare types so the unit test can run it in Node.
 */
export const APP_ORIGIN = 'https://app.briefed.cv';

/** This site's pages. Their files are served before this code runs (_routes.json). */
const SITE_PAGES = new Set(['/', '/docs', '/privacy', '/terms']);

export function redirectTarget(requestUrl: string): string {
  const url = new URL(requestUrl);
  /* `/privacy/` or `/terms.html` reach here because only the exact paths are
     excluded: send them to this site's page, not to the app, which has none. */
  const page = url.pathname.replace(/\.html$/, '').replace(/\/+$/, '') || '/';
  const local = page === '/index' ? '/' : page;
  if (SITE_PAGES.has(local)) return new URL(local, url.origin).toString();
  return `${APP_ORIGIN}${url.pathname}${url.search}`;
}
