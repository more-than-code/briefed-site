import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { redirectTarget } from './redirect';

const apex = (path: string) => redirectTarget(`https://briefed.cv${path}`);

describe('redirectTarget', () => {
  it.each([
    ['/login', 'https://app.briefed.cv/login'],
    ['/login?mode=register&next=%2Fcvs', 'https://app.briefed.cv/login?mode=register&next=%2Fcvs'],
    ['/s/abc123?lang=en', 'https://app.briefed.cv/s/abc123?lang=en'],
    ['/job-postings/shared/tok_1', 'https://app.briefed.cv/job-postings/shared/tok_1'],
    ['/api/verify-email?token=x', 'https://app.briefed.cv/api/verify-email?token=x'],
    ['/mcp', 'https://app.briefed.cv/mcp'],
    ['/oauth/authorize?client_id=a&state=b', 'https://app.briefed.cv/oauth/authorize?client_id=a&state=b'],
    ['/.well-known/oauth-authorization-server', 'https://app.briefed.cv/.well-known/oauth-authorization-server'],
    ['/cvs/12', 'https://app.briefed.cv/cvs/12'],
    ['/settings', 'https://app.briefed.cv/settings']
  ])('sends %s to the app with its query', (path, target) => {
    expect(apex(path)).toBe(target);
  });

  it.each([
    ['/docs/', 'https://briefed.cv/docs'],
    ['/privacy/', 'https://briefed.cv/privacy'],
    ['/terms.html', 'https://briefed.cv/terms'],
    ['/index.html', 'https://briefed.cv/'],
    ['//', 'https://briefed.cv/']
  ])('keeps %s on this site', (path, target) => {
    expect(apex(path)).toBe(target);
  });

  it('keeps the host it was asked on for site pages (previews)', () => {
    expect(redirectTarget('https://abc.briefed-site.pages.dev/privacy/')).toBe('https://abc.briefed-site.pages.dev/privacy');
  });
});

describe('_routes.json', () => {
  const routes = JSON.parse(readFileSync('static/_routes.json', 'utf8')) as {
    version: number;
    include: string[];
    exclude: string[];
  };

  it('runs the redirect on every path but the site files', () => {
    expect(routes.version).toBe(1);
    expect(routes.include).toEqual(['/*']);
    for (const path of ['/', '/docs', '/privacy', '/terms', '/_app/*', '/brand/*', '/marketing/*', '/robots.txt', '/sitemap.xml', '/llms.txt']) {
      expect(routes.exclude).toContain(path);
    }
    expect(routes.include.length + routes.exclude.length).toBeLessThanOrEqual(100);
  });
});
