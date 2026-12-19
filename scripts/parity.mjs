// Compares this site's theme tokens and brand files with the app's, byte for byte.
// Usage: pnpm parity <path-to-app>, where the app root holds src/app.css and
// static/brand/ (bfd-webapp today; bfd-backend's web/ after the repo move).
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const app = process.argv[2];
if (!app) {
  console.error('Usage: pnpm parity <path-to-app-root>');
  process.exit(2);
}
const files = ['src/app.css', ...readdirSync('static/brand').map((f) => `static/brand/${f}`)];
const appBrand = readdirSync(join(app, 'static/brand'));
const differ = files.filter((f) => {
  try {
    return !readFileSync(f).equals(readFileSync(join(app, f)));
  } catch {
    return true;
  }
});
const missing = appBrand.filter((f) => !files.includes(`static/brand/${f}`)).map((f) => `static/brand/${f} (only in the app)`);
if (differ.length || missing.length) {
  console.error(`Differs from ${app}:\n${[...differ, ...missing].join('\n')}`);
  process.exit(1);
}
console.log(`parity: ${files.length} files match ${app}`);
