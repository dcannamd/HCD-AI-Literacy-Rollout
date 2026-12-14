const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const P = require('../public/js/paths.js');
const paths = require('../content/paths.json');

test('a company link presets known values and ignores the rest', () => {
  assert.deepStrictEqual(P.readOrgLink('?tool=copilot&country=US&industry=insurance-life&org=Acme'),
    { tool: 'copilot', country: 'US', industry: 'insurance-life', name: 'Acme' });
  assert.deepStrictEqual(P.readOrgLink('?tool=evil&country=FR'), null);
  assert.strictEqual(P.readOrgLink(''), null);
});

test('making a link and reading it back gives the same settings', () => {
  const org = { tool: 'gemini', country: 'CA', industry: 'insurance-benefits', name: 'North Co' };
  const link = P.makeOrgLink('https://x.test/', org);
  assert.deepStrictEqual(P.readOrgLink(new URL(link).search), org);
  assert.strictEqual(P.makeOrgLink('https://x.test/', {}), 'https://x.test/');
});

test('every role has a path, every topic exists, and every session file is real', () => {
  assert.deepStrictEqual(paths.roles.map((r) => r.id), ['frontline', 'knowledge', 'manager', 'exec']);
  const dir = path.join(__dirname, '..', 'content', 'lessons', 'core');
  paths.roles.forEach((r) => {
    r.topics.forEach((t) => assert.ok(paths.topics[t], `${r.id} uses missing topic ${t}`));
    assert.ok(P.firstOpenSession(paths, r.id, {}), `${r.id} has no written session yet`);
  });
  Object.values(paths.topics).forEach((t) => t.sessions.forEach((s) => {
    if (s.file) assert.ok(fs.existsSync(path.join(dir, s.file)), `missing ${s.file}`);
  }));
});

test('the first open session skips finished ones', () => {
  const first = P.firstOpenSession(paths, 'frontline', {});
  const next = P.firstOpenSession(paths, 'frontline', { [first.file]: true });
  assert.notStrictEqual(first.file, next.file);
});
