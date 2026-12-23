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
export const SITE_PAGES = ['/', '/docs', '/privacy', '/terms'] as const;

/** Sign in: the app's login page, which opens the chat for someone already signed in. Not the app's `/`, which sends a guest back here. */
export const SIGN_IN_URL = `${APP_ORIGIN}/login`;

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

/** The product's name, as Joe writes it: the header brand, titles, og:site_name and llms.txt. */
export const PRODUCT_NAME = 'Briefed';

/** Briefed's MCP server. The Docs page and /llms.txt both name it; the landing page never does; a build check keeps them equal. */
export const MCP_URL = 'https://mcp.briefed.cv/mcp';

/** The prompt a visitor pastes into their own assistant (landing-page skill 5a). */
export const LLMS_PROMPT = `Read ${SITE_ORIGIN}/llms.txt and help me set up Briefed.`;

/** This site's own source (public). Briefed's product repo is private, so the header has no GitHub entry. */
export const SITE_SOURCE_URL = 'https://github.com/more-than-code/briefed-site';

/** The link-preview card: one 1200x630 image for every page (static/marketing/og-image.svg is its source). */
export const OG_IMAGE_URL = `${SITE_ORIGIN}/marketing/og-image.png`;
