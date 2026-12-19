// Picks which checks a CI job runs from the files a pull request changes (Skill Forge ci-gates).
// The map is .github/path-gates.json: groups of paths, each with the checks it may skip. A check
// is skipped only when every changed file is in a group that may skip it. Everything runs when a
// file is in no group, the map is missing or broken, the base can't be diffed, or the diff is empty.
//
//   node .github/path-gates.mjs <base-ref>   # e.g. origin/dev; empty means "not a PR": run all
//
// Prints each file's groups and the decision, and writes <check>=run|skip to $GITHUB_OUTPUT.
// No dependencies: it runs before any install step.
import { execFileSync } from 'node:child_process';
import { appendFileSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export const MAP_PATH = new URL('./path-gates.json', import.meta.url);

// '**' matches across path segments, '*' within one, '?' one character; nothing else is special.
export function globToRegExp(glob) {
  let re = '';
  for (let i = 0; i < glob.length; i++) {
    const c = glob[i];
    if (c === '*' && glob[i + 1] === '*') {
      i++;
      if (glob[i + 1] === '/') {
        i++;
        re += '(?:.*/)?';
      } else {
        re += '.*';
      }
    } else if (c === '*') re += '[^/]*';
    else if (c === '?') re += '[^/]';
    else re += c.replace(/[.+^${}()|[\]\\]/g, '\\$&');
  }
  return new RegExp(`^${re}$`);
}

// Throws on a map that isn't usable; the caller then runs everything.
export function loadMap(text) {
  const map = JSON.parse(text);
  const checks = map.checks;
  if (!Array.isArray(checks) || checks.length === 0 || !checks.every((c) => typeof c === 'string')) {
    throw new Error('map: "checks" must list the check names');
  }
  if (!Array.isArray(map.groups) || map.groups.length === 0) throw new Error('map: "groups" is empty');
  const strings = (v) => Array.isArray(v) && v.every((s) => typeof s === 'string' && s !== '');
  for (const g of map.groups) {
    if (typeof g.name !== 'string' || !strings(g.paths) || g.paths.length === 0 || !strings(g.skip)) {
      throw new Error(`map: group ${JSON.stringify(g.name)} needs a name, paths and skip`);
    }
    if (g.except !== undefined && !strings(g.except)) throw new Error(`map: group ${g.name}: bad except`);
    const unknown = g.skip.filter((c) => !checks.includes(c));
    if (unknown.length) throw new Error(`map: group ${g.name} skips unknown checks: ${unknown.join(', ')}`);
    g.match = g.paths.map(globToRegExp);
    g.unmatch = (g.except ?? []).map(globToRegExp);
  }
  return map;
}

export function groupsOf(map, file) {
  return map.groups.filter((g) => g.match.some((r) => r.test(file)) && !g.unmatch.some((r) => r.test(file)));
}

// Returns { skip: [check...], files: [{ file, groups: [name...] }], reason } ; reason is set when
// everything runs for a reason other than the map.
export function decide(map, files) {
  const listed = files.map((file) => ({ file, groups: groupsOf(map, file) }));
  const out = { skip: [], files: listed.map((f) => ({ file: f.file, groups: f.groups.map((g) => g.name) })) };
  if (files.length === 0) return { ...out, reason: 'empty diff' };
  const orphans = listed.filter((f) => f.groups.length === 0).map((f) => f.file);
  if (orphans.length) return { ...out, reason: `in no group: ${orphans.join(', ')}` };
  out.skip = map.checks.filter((c) => listed.every((f) => f.groups.some((g) => g.skip.includes(c))));
  return out;
}

function changedFiles(base) {
  const out = execFileSync('git', ['diff', '--name-only', '--no-renames', `${base}...HEAD`], { encoding: 'utf8' });
  return out.split('\n').filter(Boolean);
}

function main(base) {
  let checks = [];
  let result;
  try {
    const map = loadMap(readFileSync(MAP_PATH, 'utf8'));
    checks = map.checks;
    if (!base) result = { skip: [], files: [], reason: 'not a pull request' };
    else result = decide(map, changedFiles(base));
  } catch (err) {
    result = { skip: [], files: [], reason: `error: ${err.message}` };
  }
  for (const f of result.files) console.log(`${f.file}: ${f.groups.length ? f.groups.join(', ') : '(no group)'}`);
  if (result.reason) console.log(`Running every check (${result.reason}).`);
  else console.log(result.skip.length ? `Skipping: ${result.skip.join(', ')}.` : 'Running every check.');
  const lines = checks.map((c) => `${c}=${result.skip.includes(c) ? 'skip' : 'run'}`);
  console.log(lines.join('\n'));
  if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, lines.join('\n') + '\n');
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main(process.argv[2] ?? '');
