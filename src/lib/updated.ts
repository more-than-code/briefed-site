/**
 * The footer's "Updated" date: the last commit that changed the site's
 * published content, read from git at build time (vite.config.ts), never the
 * build clock.
 */
declare const __SITE_UPDATED__: string;

export const SITE_UPDATED: string = __SITE_UPDATED__;

/** "21 Dec 2026", in UTC. */
export function updatedLabel(date: string): string {
  return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(
    new Date(`${date}T00:00:00Z`)
  );
}
