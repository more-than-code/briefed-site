/**
 * Public CV pages: serves https://<name>.briefed.cv/ from what the user published in Briefed
 * (docs/hosting.md, Public CV pages; the spec is bfd-backend docs/public-cv-pages.md).
 *
 * This file is what runs: it is uploaded to Cloudflare as it is, with no build, no dependency and
 * no secret. It tells the app the name and nothing about the visitor.
 */

const DOMAIN = 'briefed.cv';
const API = 'https://api.briefed.cv/api/public/cv-pages/';
const KEEP_SECONDS = 60;
const TIMEOUT_MS = 10_000;

/** The app's rule for a name (bfd-backend internal/cvpage ValidName). */
const NAME = /^[a-z0-9]+(-[a-z0-9]+)*$/;

/**
 * No script, no form, no frame, nothing loaded. The page's own policy, which also names its style,
 * comes from the app.
 */
const PLAIN_CSP = "default-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'";

/** no-transform also stops Cloudflare adding its analytics and email scripts to the page. */
const PAGE_CACHE = 'public, max-age=0, must-revalidate, no-transform';

/** @param {string} host @returns {string | null} */
export function nameFrom(host) {
  if (!host.endsWith(`.${DOMAIN}`)) return null;
  const name = host.slice(0, -DOMAIN.length - 1);
  return name.length >= 3 && name.length <= 30 && NAME.test(name) ? name : null;
}

/**
 * @param {number} status
 * @param {string} body
 * @param {Record<string, string>} [more]
 */
function answer(status, body, more = {}) {
  return new Response(body, {
    status,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Content-Security-Policy': PLAIN_CSP,
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'no-referrer',
      'X-Robots-Tag': 'noindex',
      'Cache-Control': 'no-store, no-transform',
      ...more
    }
  });
}

/** @param {string} title @param {string} text */
const notice = (title, text) =>
  `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${title}</title></head>` +
  `<body><h1>${title}</h1><p>${text}</p><p><a href="https://${DOMAIN}">Briefed</a></p></body></html>`;

const notFound = () =>
  answer(404, notice('Page not found', 'There is no page at this address.'), { 'Cache-Control': PAGE_CACHE });

const unavailable = () =>
  answer(502, notice('Page unavailable', 'This page can’t be shown right now. Try again in a minute.'));

/**
 * The page as the app has it now. Only a page or a certain "there is none" may be kept.
 *
 * @param {string} name
 * @returns {Promise<{ response: Response, keep: boolean }>}
 */
async function read(name) {
  try {
    const res = await fetch(API + name, {
      // Cloudflare fills x-real-ip with the visitor's address unless the Worker sets it. This is
      // the address it documents for a Worker's own requests.
      headers: { Accept: 'application/json', 'x-real-ip': '2a06:98c0:3600::103' },
      redirect: 'manual',
      signal: AbortSignal.timeout(TIMEOUT_MS)
    });
    if (res.status === 404) return { response: notFound(), keep: true };
    if (res.status !== 200) throw new Error(`status ${res.status}`);
    const page = /** @type {{ html?: unknown, csp?: unknown, searchable?: unknown }} */ (await res.json());
    if (typeof page.html !== 'string' || !page.html || typeof page.csp !== 'string' || !page.csp) throw new Error('not a page');
    const response = answer(200, page.html, { 'Content-Security-Policy': page.csp, 'Cache-Control': PAGE_CACHE });
    if (page.searchable === true) response.headers.delete('X-Robots-Tag');
    return { response, keep: true };
  } catch {
    return { response: unavailable(), keep: false };
  }
}

/** @param {Response} response @param {string} cacheControl */
function withCache(response, cacheControl) {
  const out = new Response(response.body, response);
  out.headers.set('Cache-Control', cacheControl);
  return out;
}

export default {
  /**
   * @param {Request} request
   * @param {unknown} _env
   * @param {{ waitUntil(promise: Promise<unknown>): void }} ctx
   */
  async fetch(request, _env, ctx) {
    const url = new URL(request.url);
    const head = request.method === 'HEAD';
    if (request.method !== 'GET' && !head) {
      return answer(405, notice('Not allowed', 'This address only shows a page.'), { Allow: 'GET, HEAD' });
    }
    /** @param {Response} r */
    const send = (r) => (head ? new Response(null, r) : r);

    const name = nameFrom(url.hostname);
    if (!name) return send(notFound());
    // A page is never sent in the clear, whatever the zone's own https setting says.
    if (url.protocol === 'http:') {
      return new Response(null, { status: 301, headers: { Location: `https://${url.hostname}${url.pathname}` } });
    }
    // Crawling is allowed: a search engine must read a page to see that it asks not to be listed.
    if (url.pathname === '/robots.txt') {
      return send(answer(200, 'User-agent: *\nAllow: /\n', { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' }));
    }
    if (url.pathname !== '/') return send(notFound());

    // One copy per name, whatever the query string, the method or the scheme.
    const key = `https://${name}.${DOMAIN}/`;
    const cache = /** @type {{ default: Cache }} */ (/** @type {unknown} */ (caches)).default;
    const kept = await cache.match(key);
    if (kept) return send(withCache(kept, PAGE_CACHE));

    const { response, keep } = await read(name);
    if (keep) ctx.waitUntil(cache.put(key, withCache(response.clone(), `public, max-age=${KEEP_SECONDS}`)));
    return send(response);
  }
};
