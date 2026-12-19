import { redirectTarget } from './redirect';

/* Cloudflare Pages Function: runs only for paths _routes.json does not exclude,
   that is, every path that is not one of this site's files. */
export const onRequest = ({ request }: { request: Request }): Response =>
  new Response(null, {
    status: 308,
    headers: { Location: redirectTarget(request.url), 'Cache-Control': 'public, max-age=3600' }
  });
