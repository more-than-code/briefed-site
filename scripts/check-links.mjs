// Fails the build when a built page links to a path this site does not serve.
// The app lives on https://app.briefed.cv: a relative link to an app page here
// would only bounce through the 308, so every way into the app must be absolute.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = process.argv[2] ?? 'build';
const own = [/^\/$/, /^\/docs$/, /^\/privacy$/, /^\/terms$/, /^\/_app\//, /^\/brand\//, /^\/marketing\//, /^\/robots\.txt$/, /^\/sitemap\.xml$/, /^\/llms\.txt$/];
const allowedAbsolute = /^(https:\/\/(briefed\.cv|app\.briefed\.cv)(\/|$)|https:\/\/github\.com\/more-than-code\/briefed-site$|mailto:|#)/;

function pages(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return name === '_app' ? [] : pages(path);
    return name.endsWith('.html') ? [path] : [];
  });
}

const bad = [];
for (const file of pages(root)) {
  const html = readFileSync(file, 'utf8');
  for (const [, attr, value] of html.matchAll(/\s(href|src|action)="([^"]*)"/g)) {
    const v = value.replace(/&amp;/g, '&');
    if (v.startsWith('/') && !v.startsWith('//')) {
      if (!own.some((re) => re.test(v.split(/[?#]/)[0]))) bad.push(`${file}: ${attr}="${v}"`);
    } else if (/^[a-z]+:/i.test(v) || v.startsWith('//')) {
      if (!allowedAbsolute.test(v)) bad.push(`${file}: ${attr}="${v}" (unexpected origin)`);
    } else if (v && !v.startsWith('#') && !v.startsWith('./') && !v.startsWith('../')) {
      bad.push(`${file}: ${attr}="${v}" (relative)`);
    }
  }
}
if (bad.length) {
  console.error(`Links to paths this site does not serve:\n${bad.join('\n')}`);
  process.exit(1);
}
console.log(`check-links: ${pages(root).length} pages, every link is this site's or the app's`);
