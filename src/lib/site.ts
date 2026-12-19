/**
 * The public site's address. Canonical links name it on every deployment, so a
 * preview (`*.pages.dev`) never offers itself as the page to index.
 */
export const SITE_ORIGIN = 'https://briefed.cv';

/**
 * Where the app lives. Every way into Briefed from this site (sign in, create
 * an account, a prompt typed on the landing) is an absolute link here: this
 * site has no session, no `/api` and no app pages.
 */
export const APP_ORIGIN = 'https://app.briefed.cv';

/** The pages this site serves. Every other path answers 308 to the app (functions/[[path]].ts). */
export const SITE_PAGES = ['/', '/privacy', '/terms'] as const;

/** Sign in: the app opens the chat when signed in, its login page when not. */
export const SIGN_IN_URL = `${APP_ORIGIN}/`;

/** Create account: the app's login page, opened on Create account. */
export const REGISTER_URL = `${APP_ORIGIN}/login?mode=register`;

/**
 * A first message for the app's chat. It travels in the fragment, so it never
 * reaches a server log or analytics; the app reads it once after sign-in.
 */
export function promptUrl(text: string): string {
  const message = text.trim();
  if (!message) return REGISTER_URL;
  return `${REGISTER_URL}#prompt=${encodeURIComponent(message)}`;
}
