// The landing-page skill's build guards (docs/landing.md) that Product Kit's site-check does not have.
// Runs after the build, on build/:
// - tables: docs/landing.md's section ranking and header record say what site-check.config.mjs checks;
// - hero: at most one picture, the video (data-site-video);
// - setup details: the landing page shows no MCP address, transport or prompt;
// - page root: positioned, so hidden labels cannot add blank scroll after the footer;
// - missing files: build/404.html exists, so Cloudflare Pages answers 404 and not the landing page;
// - llms.txt: carries the Docs page's MCP URL and paste-ready prompt;
// - words: no gated or planned wording, legal claims, private names or hosts.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import settings from '../site-check.config.mjs';

const root = process.argv[2] ?? 'build';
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

// The tables a person reads and the settings the check reads must say the same.
const { frame } = settings;
const same = (what, table, setting) => {
  if (table !== setting) fail(`docs/landing.md says ${what} ${JSON.stringify(table)}, site-check.config.mjs ${JSON.stringify(setting)}`);
};
const record = Object.fromEntries(tableRows('header'));
same('sections', tableRows('sections').map((row) => row[0].replace(/`/g, '')).join(', '), frame.sections.join(', '));
same('product name', record['Product name (brand)'], frame.name);
same('page links', record['Page links, in order'], frame.links.map((link) => link.label).join(', '));
same('sign in', record['Sign in'].replace(/`/g, ''), frame.signIn);

const landing = readFileSync(join(root, 'index.html'), 'utf8');

// One picture at the top (the skill's doctrine 4): everything before the first section is the hero.
const heroHtml = landing.slice(landing.indexOf('<main'), landing.search(/<section\b[^>]*\bdata-section\b/));
const heroVideo = /<div\b[^>]*\bdata-site-video\b[\s\S]*?<\/details>[\s\S]*?<\/details>/;
const heroRest = heroHtml.replace(heroVideo, '');
if (heroRest === heroHtml) fail('the hero has no video (data-site-video)');
if (heroRest.includes('data-site-video')) fail('the hero has a second video');
for (const [tag] of heroRest.matchAll(/<(video|iframe|figure|img|svg|canvas)\b[^>]*>/g)) {
  if (!tag.includes('aria-hidden="true"')) fail(`the hero has a second picture: ${tag.slice(0, 120)}`);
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

const banned = [
  [/coming soon|planned, not built/i, 'planned wording'],
  [/\b(GDPR|HIPAA|SOC ?2|ISO ?27001)[- ]?(compliant|certified)|™|®/i, 'a legal or certification claim'],
  [/trusted by|\d[\d,]* (users|job seekers|customers)|testimonial/i, 'an unbacked proof claim'],
  [/pages\.dev|vercel\.app|supabase\.co|\bpi4\b|binartist|@gmail\.com/i, 'a private host or name']
];

for (const [path, file] of Object.entries(pages)) {
  const html = readFileSync(join(root, file), 'utf8');
  // body scrolls by itself (app.css), so an absolutely placed label (sr-only) with no positioned
  // ancestor stretches the document past the footer.
  if (!/<div class="relative min-h-dvh /.test(html)) fail(`${path}: the page's root element is not position: relative`);

  const text = decode(html.replace(/<script[\s\S]*?<\/script>/g, ''));
  if (path === '/' || path === '/docs') for (const [re, what] of banned) if (re.test(text)) fail(`${path}: ${what}: ${text.match(re)[0]}`);
}

// llms.txt mirrors the Docs page.
const docsPage = readFileSync(join(root, 'docs.html'), 'utf8');
const llms = readFileSync(join(root, 'llms.txt'), 'utf8');
if (!llms.startsWith(`# ${frame.name}\n`)) fail(`llms.txt must start with "# ${frame.name}"`);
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
console.log(`check-site: ${Object.keys(pages).length} pages, docs/landing.md's tables, hero, wording and llms.txt pass`);
