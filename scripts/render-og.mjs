// Renders static/marketing/og-image.svg to og-image.png (1200x630), the link-preview card.
// Run after changing the SVG: NODE_PATH=$(npm root -g) node scripts/render-og.mjs (needs Playwright).
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

// Playwright is not a dependency of this site: use the one installed on the machine (NODE_PATH).
const { chromium } = createRequire(import.meta.url)('playwright');

const svg = resolve('static/marketing/og-image.svg');
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.goto(pathToFileURL(svg).href);
await page.screenshot({ path: resolve('static/marketing/og-image.png'), type: 'png' });
await browser.close();
console.log('wrote static/marketing/og-image.png');
