import { playerPage } from '@more-than-code/product-kit-site/player';
import { VIDEO } from '$lib/video';

/* The page the landing's video opens in a frame. static/_headers lets this site, and only it, frame it. */
export const prerender = true;

export const GET = () =>
  playerPage({
    film: VIDEO.film,
    cover: VIDEO.cover,
    title: VIDEO.title,
    tracks: [{ src: VIDEO.captions, lang: 'en', label: 'English' }]
  });
