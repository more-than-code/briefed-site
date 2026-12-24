import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import worker, { nameFrom } from './worker.js';

const page = { html: '<!doctype html><p>Ann</p>', csp: "default-src 'none'; style-src 'sha256-x'", searchable: false };
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });

let kept: Map<string, Response>;
let api: ReturnType<typeof vi.fn<(url: string, init: RequestInit) => Promise<Response>>>;

beforeEach(() => {
  kept = new Map();
  api = vi.fn(async () => json(page));
  vi.stubGlobal('fetch', api);
  vi.stubGlobal('caches', {
    default: {
      // Cloudflare's copies can't be changed in place.
      match: async (key: string) => {
        const res = kept.get(key)?.clone();
        if (res) res.headers.set = () => { throw new TypeError('immutable'); };
        return res;
      },
      put: async (key: string, res: Response) => void kept.set(key, res)
    }
  });
});
afterEach(() => vi.unstubAllGlobals());

async function visit(url: string, init?: RequestInit) {
  const waiting: Promise<unknown>[] = [];
  const res = await worker.fetch(new Request(url, init), {}, { waitUntil: (p) => void waiting.push(p) });
  await Promise.all(waiting);
  return res;
}

describe('nameFrom', () => {
  it.each([
    ['ann.briefed.cv', 'ann'],
    ['ann-lee-2.briefed.cv', 'ann-lee-2'],
    [`${'a'.repeat(30)}.briefed.cv`, 'a'.repeat(30)]
  ])('reads %s', (host, name) => expect(nameFrom(host)).toBe(name));

  it.each(['briefed.cv', 'an.briefed.cv', 'a--b.briefed.cv', '-ann.briefed.cv', 'ann-.briefed.cv', 'x.ann.briefed.cv', 'ann_b.briefed.cv',
    'xn--nn-xia.briefed.cv', `${'a'.repeat(31)}.briefed.cv`, 'ann.briefed.cv.example.com', 'annbriefed.cv', 'ann.example.com'])('refuses %s', (host) =>
    expect(nameFrom(host)).toBeNull());
});

describe('a page', () => {
  it('is what the app answers, with its policy and no listing', async () => {
    const res = await visit('https://ann.briefed.cv/');
    expect(res.status).toBe(200);
    expect(await res.text()).toBe(page.html);
    expect(Object.fromEntries(res.headers)).toEqual({
      'content-type': 'text/html; charset=utf-8',
      'content-security-policy': page.csp,
      'x-content-type-options': 'nosniff',
      'referrer-policy': 'no-referrer',
      'x-robots-tag': 'noindex',
      'cache-control': 'public, max-age=0, must-revalidate, no-transform'
    });
  });

  it('may be listed only when the user chose it', async () => {
    api.mockResolvedValueOnce(json({ ...page, searchable: true }));
    expect((await visit('https://ann.briefed.cv/')).headers.has('x-robots-tag')).toBe(false);
    expect((await visit('https://ann.briefed.cv/')).headers.has('x-robots-tag')).toBe(false);
    api.mockResolvedValueOnce(json({ ...page, searchable: 'true' }));
    expect((await visit('https://bob.briefed.cv/')).headers.get('x-robots-tag')).toBe('noindex');
  });

  it('tells the app the name and nothing about the visitor', async () => {
    await visit('https://ann.briefed.cv/?utm=1', {
      headers: { Cookie: 'a=b', Referer: 'https://x.example/', 'User-Agent': 'me', 'x-real-ip': '203.0.113.9', 'cf-connecting-ip': '203.0.113.9', Authorization: 'Bearer t' }
    });
    const [url, init] = api.mock.calls[0];
    expect(url).toBe('https://api.briefed.cv/api/public/cv-pages/ann');
    expect(init.headers).toEqual({ Accept: 'application/json', 'x-real-ip': '2a06:98c0:3600::103' });
    expect(init.redirect).toBe('manual');
    expect(init.signal).toBeInstanceOf(AbortSignal);
  });

  it('is kept a minute under the name alone', async () => {
    await visit('https://ann.briefed.cv/?a=1');
    const res = await visit('https://ann.briefed.cv/?b=2');
    expect(api).toHaveBeenCalledTimes(1);
    expect([...kept.keys()]).toEqual(['https://ann.briefed.cv/']);
    expect(kept.get('https://ann.briefed.cv/')?.headers.get('cache-control')).toBe('public, max-age=60');
    expect(res.headers.get('cache-control')).toBe('public, max-age=0, must-revalidate, no-transform');
    expect(await res.text()).toBe(page.html);
  });

  it('answers HEAD with no body, and keeps the page for the next GET', async () => {
    const res = await visit('https://ann.briefed.cv/', { method: 'HEAD' });
    expect(res.status).toBe(200);
    expect(await res.text()).toBe('');
    expect(await (await visit('https://ann.briefed.cv/')).text()).toBe(page.html);
    const again = await visit('https://ann.briefed.cv/', { method: 'HEAD' });
    expect([again.status, await again.text(), again.headers.get('content-security-policy')]).toEqual([200, '', page.csp]);
    expect(api).toHaveBeenCalledTimes(1);
  });

  it('is never sent over http', async () => {
    const res = await visit('http://ann.briefed.cv/?a=1');
    expect([res.status, res.headers.get('location'), await res.text()]).toEqual([301, 'https://ann.briefed.cv/', '']);
    expect(api).not.toHaveBeenCalled();
  });
});

describe('no page', () => {
  it('answers 404 for a name nobody uses, and keeps that too', async () => {
    api.mockResolvedValue(json({ error: 'Not found' }, 404));
    for (let i = 0; i < 2; i++) {
      const res = await visit('https://nobody.briefed.cv/');
      expect(res.status).toBe(404);
      expect(res.headers.get('x-robots-tag')).toBe('noindex');
      expect(await res.text()).toContain('Page not found');
    }
    const head = await visit('https://nobody.briefed.cv/', { method: 'HEAD' });
    expect([head.status, await head.text()]).toEqual([404, '']);
    expect(api).toHaveBeenCalledTimes(1);
  });

  it.each(['https://a--b.briefed.cv/', 'https://ann.briefed.cv/other', 'https://ann.briefed.cv/api/me', 'https://x.ann.briefed.cv/'])(
    'answers 404 itself for %s', async (url) => {
      expect((await visit(url)).status).toBe(404);
      expect(api).not.toHaveBeenCalled();
    });

  it.each(['POST', 'PUT', 'DELETE', 'OPTIONS'])('refuses %s', async (method) => {
    const res = await visit('https://ann.briefed.cv/', { method });
    expect(res.status).toBe(405);
    expect(res.headers.get('allow')).toBe('GET, HEAD');
    expect(api).not.toHaveBeenCalled();
  });

  it('lets search engines read the page, so they see that it is not to be listed', async () => {
    const res = await visit('https://ann.briefed.cv/robots.txt');
    expect(res.headers.get('content-type')).toBe('text/plain; charset=utf-8');
    expect(await res.text()).toBe('User-agent: *\nAllow: /\n');
  });
});

describe('trouble at the app', () => {
  it.each<[string, () => Promise<Response>]>([
    ['a 500', async () => json({ error: 'boom' }, 500)],
    ['a redirect', async () => new Response(null, { status: 302, headers: { Location: 'https://x.example/' } })],
    ['no answer', async () => { throw new TypeError('failed'); }],
    ['no JSON', async () => new Response('<h1>hi</h1>')],
    ['null', async () => json(null)],
    ['no policy', async () => json({ html: '<p>x</p>' })],
    ['no page in it', async () => json({ csp: 'x', html: 1 })]
  ])('answers 502 for %s and keeps nothing', async (_, fail) => {
    api.mockImplementationOnce(fail);
    const res = await visit('https://ann.briefed.cv/');
    expect(res.status).toBe(502);
    expect(res.headers.get('cache-control')).toBe('no-store, no-transform');
    expect(await res.text()).not.toContain('boom');
    expect(kept.size).toBe(0);
    expect((await visit('https://ann.briefed.cv/')).status).toBe(200);
  });
});
