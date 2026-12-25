// The landing-page skill's build guards (docs/landing.md). Runs after the build, on build/:
// - section order: the landing's sections, by id, equal the section ranking table, in order;
// - header: every page's header matches the header record (brand, page links, one button, menu);
// - link previews: every page has the Open Graph and X large-card tags, with the shared image;
// - hero: at most one picture, marked data-hero-picture;
// - setup details: the landing page shows no MCP address, transport or prompt; the header links to Docs;
// - footer: every page shows the contact email as a mail link;
// - page root: positioned, so hidden labels cannot add blank scroll after the footer;
// - missing files: build/404.html exists, so Cloudflare Pages answers 404 and not the landing page;
// - llms.txt: carries the Docs page's MCP URL and paste-ready prompt;
// - words: no gated or planned wording, legal claims, private names or hosts.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.argv[2] ?? 'build';
const SITE = 'https://briefed.cv';
const pages = { '/': 'index.html', '/docs': 'docs.html', '/privacy': 'privacy.html', '/terms': 'terms.html' };
const problems = [];
const fail = (msg) => problems.push(msg);

const doc = readFileSync('docs/landing.md', 'utf8');
function tableRows(marker) {
  const block = doc.split(`<!-- ${marker}:start -->`)[1]?.split(`<!-- ${marker}:end -->`)[0];
  if (!block) throw new Error(`docs/landing.md has no ${marker} table`);
  return block
    .trim()
    .split('\n')
    .slice(2)
    .map((line) => line.split('|').slice(1, -1).map((cell) => cell.trim()));
}

const decode = (s) =>
  s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();

// Section order.
const tableIds = tableRows('sections').map((row) => row[0].replace(/`/g, ''));
const landing = readFileSync(join(root, 'index.html'), 'utf8');
const pageIds = [...landing.matchAll(/<section\b[^>]*\bid="([^"]+)"[^>]*\bdata-section\b|<section\b[^>]*\bdata-section\b[^>]*\bid="([^"]+)"/g)].map(
  (m) => m[1] ?? m[2]
);
if (pageIds.join(',') !== tableIds.join(',')) {
  fail(`landing sections ${JSON.stringify(pageIds)} differ from the ranking table ${JSON.stringify(tableIds)}`);
}

// One picture at the top (the skill's doctrine 4): everything before the first section is the hero.
const heroHtml = landing.slice(landing.indexOf('<main'), landing.search(/<section\b[^>]*\bdata-section\b/));
const heroMedia = [...heroHtml.matchAll(/<(video|iframe|figure|img|svg|canvas)\b[^>]*>/g)].map((m) => m[0]);
const heroPictures = heroMedia.filter((tag) => tag.includes('data-hero-picture'));
if (heroPictures.length > 1) fail(`the hero has ${heroPictures.length} pictures, not one`);
for (const tag of heroMedia) {
  if (!/data-hero-picture|data-hero-cover|aria-hidden="true"/.test(tag)) fail(`the hero has a second picture: ${tag.slice(0, 120)}`);
}

// Without a top-level 404.html Pages answers a missing file with the landing page, 200, and
// _headers lets every cache keep that under a script's address for a year (docs/hosting.md).
if (!existsSync(join(root, '404.html'))) fail('404.html is missing: a missing script would be cached as the landing page');

// Setup details belong on /docs.
for (const [re, what] of [
  [/mcp\.briefed\.cv/i, 'the MCP address'],
  [/Streamable HTTP|OAuth|Model Context Protocol|\bMCP\b/, 'connection details'],
  [/npm |npx |curl /, 'a command']
]) {
  if (re.test(decode(landing.slice(landing.indexOf('<main')).replace(/<script[\s\S]*?<\/script>/g, '')))) fail(`/: ${what} belongs on /docs`);
}

// Header record.
const record = Object.fromEntries(tableRows('header').map(([k, v]) => [k, v]));
const productName = record['Product name (brand)'];
const headerLinks = record['Page links, in order'].split(',').map((s) => s.trim());
const signIn = record['Sign in'].replace(/`/g, '');

// Link previews: the shared image exists at 1200x630.
const ogFile = join(root, 'marketing/og-image.png');
if (!existsSync(ogFile)) fail('marketing/og-image.png is missing');
else {
  const png = readFileSync(ogFile);
  const [w, h] = [png.readUInt32BE(16), png.readUInt32BE(20)];
  if (w !== 1200 || h !== 630) fail(`og-image.png is ${w}x${h}, not 1200x630`);
}

const meta = (html, attr, key) => {
  const m =
    html.match(new RegExp(`<meta[^>]*\\b${attr}="${key}"[^>]*\\bcontent="([^"]*)"`)) ??
    html.match(new RegExp(`<meta[^>]*\\bcontent="([^"]*)"[^>]*\\b${attr}="${key}"`));
  return m ? decode(m[1]) : null;
};

const banned = [
  [/coming soon|planned, not built/i, 'planned wording'],
  [/\b(GDPR|HIPAA|SOC ?2|ISO ?27001)[- ]?(compliant|certified)|™|®/i, 'a legal or certification claim'],
  [/trusted by|\d[\d,]* (users|job seekers|customers)|testimonial/i, 'an unbacked proof claim'],
  [/pages\.dev|vercel\.app|supabase\.co|\bpi4\b|binartist|@gmail\.com/i, 'a private host or name']
];

for (const [path, file] of Object.entries(pages)) {
  const html = readFileSync(join(root, file), 'utf8');
  const header = html.match(/<header\b[\s\S]*?<\/header>/)?.[0] ?? '';
  if (!header) fail(`${path}: no header`);
  const brand = header.match(/<a[^>]*data-header-brand[^>]*>[\s\S]*?<\/a>/)?.[0] ?? '';
  if (!/href="\/"/.test(brand) || !brand.includes(`aria-label="${productName}"`) || !decode(brand).includes(productName)) {
    fail(`${path}: header brand must link to / and be named ${productName}`);
  }
  const row = [...header.matchAll(/<a[^>]*data-header-link[^>]*>([\s\S]*?)<\/a>/g)].map((m) => decode(m[1]));
  const menu = [...header.matchAll(/<a[^>]*data-menu-link[^>]*>([\s\S]*?)<\/a>/g)].map((m) => decode(m[1]));
  if (row.join('|') !== headerLinks.join('|')) fail(`${path}: header links ${JSON.stringify(row)}, record says ${JSON.stringify(headerLinks)}`);
  if (!/href="\/docs"[^>]*data-header-link/.test(header)) fail(`${path}: the header has no Docs link`);
  if (menu.join('|') !== headerLinks.join('|')) fail(`${path}: menu links ${JSON.stringify(menu)}, record says ${JSON.stringify(headerLinks)}`);
  const buttons = [...header.matchAll(/data-header-button/g)].length;
  if (buttons !== 1) fail(`${path}: header has ${buttons} buttons, not 1`);
  if (!header.includes(`href="${signIn}"`) || !/>\s*Sign in\s*</.test(header)) fail(`${path}: header Sign in must go to ${signIn}`);
  if (!/<details[^>]*header-menu[\s\S]*?<summary[^>]*>\s*Menu\s*<\/summary>/.test(header)) fail(`${path}: header has no Menu disclosure`);
  if (/github\.com/.test(header)) fail(`${path}: the header has a GitHub link, but the record's exception leaves it out`);

  const footer = html.match(/<footer\b[\s\S]*?<\/footer>/)?.[0] ?? '';
  const contact = footer.match(/<a[^>]*href="mailto:support@briefed\.cv"[^>]*>([\s\S]*?)<\/a>/)?.[1] ?? '';
  if (decode(contact) !== 'support@briefed.cv') fail(`${path}: the footer does not show support@briefed.cv as a mail link`);

  // body scrolls by itself (app.css), so an absolutely placed label (sr-only) with no positioned
  // ancestor stretches the document past the footer.
  if (!/<div class="relative min-h-dvh /.test(html)) fail(`${path}: the page's root element is not position: relative`);

  const title = html.match(/<title>([^<]*)<\/title>/)?.[1];
  if (!title) fail(`${path}: no <title>`);
  if (!meta(html, 'name', 'description')) fail(`${path}: no meta description`);
  const want = {
    'og:site_name': productName,
    'og:url': `${SITE}${path}`,
    'og:image': `${SITE}/marketing/og-image.png`,
    'og:image:width': '1200',
    'og:image:height': '630',
    'og:image:type': 'image/png',
    'twitter:card': 'summary_large_image',
    'twitter:image': `${SITE}/marketing/og-image.png`
  };
  for (const [key, value] of Object.entries(want)) {
    const got = meta(html, key.startsWith('og:') ? 'property' : 'name', key);
    if (got !== value) fail(`${path}: ${key} is ${JSON.stringify(got)}, want ${JSON.stringify(value)}`);
  }
  for (const key of ['og:title', 'og:description', 'og:image:alt']) if (!meta(html, 'property', key)) fail(`${path}: no ${key}`);
  for (const key of ['twitter:title', 'twitter:description', 'twitter:image:alt']) if (!meta(html, 'name', key)) fail(`${path}: no ${key}`);
  const canonical = html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]*)"/)?.[1];
  if (canonical !== `${SITE}${path}`) fail(`${path}: canonical is ${canonical}`);

  const text = decode(html.replace(/<script[\s\S]*?<\/script>/g, ''));
  if (path === '/' || path === '/docs') for (const [re, what] of banned) if (re.test(text)) fail(`${path}: ${what}: ${text.match(re)[0]}`);
}

// llms.txt mirrors the Docs page.
const docsPage = readFileSync(join(root, 'docs.html'), 'utf8');
const llms = readFileSync(join(root, 'llms.txt'), 'utf8');
if (!llms.startsWith(`# ${productName}\n`)) fail(`llms.txt must start with "# ${productName}"`);
const pageMcp = decode(docsPage.match(/<code[^>]*data-mcp-url[^>]*>([\s\S]*?)<\/code>/)?.[1] ?? '');
const pagePrompt = decode(docsPage.match(/<code[^>]*data-llms-prompt[^>]*>([\s\S]*?)<\/code>/)?.[1] ?? '');
if (!pageMcp) fail('the Docs page shows no MCP server URL');
else if (!llms.includes(`Server URL: ${pageMcp}\n`)) fail(`llms.txt does not name the page's MCP URL ${pageMcp}`);
if (!pagePrompt) fail('the Docs page shows no llms.txt prompt');
else if (!llms.includes(`"${pagePrompt}"`)) fail(`llms.txt does not carry the page's prompt ${pagePrompt}`);
for (const [re, what] of banned) if (re.test(llms)) fail(`llms.txt: ${what}: ${llms.match(re)[0]}`);

if (problems.length) {
  console.error(`check-site: ${problems.length} problem(s):\n${problems.join('\n')}`);
  process.exit(1);
}
console.log(`check-site: ${Object.keys(pages).length} pages, ${pageIds.length} sections in ranking order, header, previews and llms.txt match`);
