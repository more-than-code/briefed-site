// Tests for the path map and its classifier: node --test .github/path-gates.test.mjs
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { MAP_PATH, decide, globToRegExp, groupsOf, loadMap } from './path-gates.mjs';

const map = loadMap(readFileSync(MAP_PATH, 'utf8'));
const tracked = execFileSync('git', ['ls-files'], { encoding: 'utf8' }).split('\n').filter(Boolean);
const all = ['check', 'test', 'build'];

test('every tracked file belongs to a group', () => {
  const orphans = tracked.filter((f) => groupsOf(map, f).length === 0);
  assert.deepEqual(orphans, [], 'add these files to a group in .github/path-gates.json');
});

test('every glob in the map matches a tracked file', () => {
  const stale = map.groups.flatMap((g) =>
    [...g.paths, ...(g.except ?? [])]
      .filter((glob) => !tracked.some((f) => globToRegExp(glob).test(f)))
      .map((glob) => `${g.name}: ${glob}`)
  );
  assert.deepEqual(stale, []);
});

test('globs: ** crosses segments, * stays in one, brackets are literal', () => {
  assert.ok(globToRegExp('docs/**').test('docs/a/b.md'));
  assert.ok(globToRegExp('functions/**').test('functions/[[path]].ts'));
  assert.ok(globToRegExp('functions/[[path]].ts').test('functions/[[path]].ts'));
  assert.ok(!globToRegExp('*.md').test('docs/a.md'));
});

test('a docs-only change skips every check', () => {
  assert.deepEqual(decide(map, ['docs/hosting.md', 'AGENTS.md', 'README.md']).skip, all);
});

test('site code, legal text and the brand run every check', () => {
  for (const f of ['src/lib/legal/privacy.md', 'src/app.css', 'static/brand/favicon.svg', 'functions/redirect.ts', 'scripts/check-links.mjs']) {
    assert.deepEqual(decide(map, [f]).skip, [], f);
  }
});

test('a mixed change runs every check', () => {
  assert.deepEqual(decide(map, ['docs/hosting.md', 'src/routes/+page.svelte']).skip, []);
});

test('manifests, the workflow and the map run every check', () => {
  for (const f of ['package.json', 'pnpm-lock.yaml', '.github/workflows/checks.yml', '.github/path-gates.json']) {
    assert.deepEqual(decide(map, [f]).skip, [], f);
  }
});

test('a file in no group runs every check', () => {
  const d = decide(map, ['docs/hosting.md', 'Makefile']);
  assert.deepEqual(d.skip, []);
  assert.match(d.reason, /Makefile/);
});

test('an empty diff runs every check', () => {
  const d = decide(map, []);
  assert.deepEqual(d.skip, []);
  assert.equal(d.reason, 'empty diff');
});

test('a broken map is refused', () => {
  assert.throws(() => loadMap('{'));
  assert.throws(() => loadMap(JSON.stringify({ checks: ['check'], groups: [{ name: 'x', paths: ['a'], skip: ['nope'] }] })));
});
