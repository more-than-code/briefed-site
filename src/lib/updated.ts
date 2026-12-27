/**
 * The footer's "Updated" date: the last commit that changed the site's
 * published content, read from git at build time (vite.config.ts), never the
 * build clock.
 */
declare const __SITE_UPDATED__: string;

export const SITE_UPDATED: string = __SITE_UPDATED__;
