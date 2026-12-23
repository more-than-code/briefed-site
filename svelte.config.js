import adapter from '@sveltejs/adapter-static';

/** @type {import('@sveltejs/kit').Config} */
const config = {
  compilerOptions: {
    runes: ({ filename }) => (filename.split(/[/\\]/).includes('node_modules') ? undefined : true)
  },
  kit: {
    // Every page is prerendered; there is no fallback page. Cloudflare Pages
    // serves build/ and functions/ answers every other path (docs/hosting.md).
    adapter: adapter({ pages: 'build', assets: 'build', strict: true }),
    // svelte-check type-checks the Pages Functions too.
    typescript: {
      config: (config) => {
        config.include.push('../functions/**/*.ts', '../workers/**/*.js', '../workers/**/*.ts');
      }
    }
  }
};

export default config;
