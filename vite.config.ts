import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { siteUpdated } from '@more-than-code/product-kit-site/updated';
import { defineConfig } from 'vite';

/* The footer's "Updated" date: the day of the last commit that changed the published content, in UTC.
   Cloudflare Pages clones one commit, so the rest of the history comes from the public repo. */
const updated = siteUpdated(['src', 'static'], { repo: 'https://github.com/more-than-code/briefed-site' });

export default defineConfig({
  plugins: [tailwindcss(), sveltekit()],
  define: { __SITE_UPDATED__: JSON.stringify(updated) },
  server: { port: 5175, strictPort: true }
});
