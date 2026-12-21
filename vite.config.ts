import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { execFileSync } from 'node:child_process';
import { defineConfig } from 'vite';

/**
 * The footer's "Updated" date (landing-page skill, Dates): the day of the last
 * commit that changed the published content (src/, static/), in UTC. A shallow
 * clone that lacks that commit falls back to HEAD's commit day, never the build
 * clock; no git at all fails the build.
 */
function siteUpdated(): string {
  const git = (...args: string[]) =>
    execFileSync('git', args, { encoding: 'utf8', env: { ...process.env, TZ: 'UTC' } }).trim();
  const day = git('log', '-1', '--date=format-local:%Y-%m-%d', '--format=%cd', '--', 'src', 'static') ||
    git('log', '-1', '--date=format-local:%Y-%m-%d', '--format=%cd');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) throw new Error(`Cannot read the site's Updated date from git: "${day}"`);
  return day;
}

export default defineConfig({
  plugins: [tailwindcss(), sveltekit()],
  define: { __SITE_UPDATED__: JSON.stringify(siteUpdated()) },
  server: { port: 5175, strictPort: true }
});
