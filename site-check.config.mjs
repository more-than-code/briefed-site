// Settings of Product Kit's site-check, which `pnpm build` runs on build/ (docs/hosting.md, Links).
/** @type {import('@more-than-code/product-kit-site-check').Settings} */
export default {
	origin: 'https://briefed.cv',
	javascript: 'sveltekit',
	goatcounter: 'briefed', // `site-check count` adds its script to the built pages (docs/hosting.md, GoatCounter)
	scripts: [
		// The theme script in src/app.html. The static 404 page has none.
		{ inline: 'sha256-ltpswqBttWj0tj08nnk5GCe3IyUyTv2+pBaKX/FfEFU=', pages: ['index.html', 'docs.html', 'privacy.html', 'terms.html'] }
	],
	// A RegExp must match the whole address; a string also allows every address below it.
	urls: [
		'https://app.briefed.cv',
		/https:\/\/mcp\.briefed\.cv\/mcp/,
		/https:\/\/github\.com\/more-than-code\/briefed-site/,
		/https:\/\/github\.com\/markedjs\/marked/ // named in the bundled Markdown reader
	]
};
