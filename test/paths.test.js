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

test('every session is open; the first unfinished one is suggested', () => {
  const first = P.firstOpenSession(paths, 'manager', {});
  let st = P.sessionStates(paths, 'manager', {});
  const files = Object.keys(st);
  assert.strictEqual(st[files[0]], 'next');
  assert.ok(files.slice(1).every((f) => st[f] === 'open'), 'nothing is locked');
  st = P.sessionStates(paths, 'manager', { [first.file]: '2026-12-14T00:00:00Z' });
  assert.strictEqual(st[files[0]], 'done');
  assert.strictEqual(st[files[1]], 'next');
  assert.strictEqual(st[files[2]], 'open');
});

test('the typed industry picks the closest lesson track', () => {
  assert.strictEqual(P.trackFromIndustry('Life insurance and annuities'), 'insurance-life');
  assert.strictEqual(P.trackFromIndustry('Group benefits'), 'insurance-benefits');
  assert.strictEqual(P.trackFromIndustry('health insurance claims'), 'insurance-benefits');
  assert.strictEqual(P.trackFromIndustry('Retail'), 'general');
  assert.strictEqual(P.trackFromIndustry(''), 'general');
});

test('the industry list has 15 choices, and each maps to a lesson version and a name for the tutor', () => {
  assert.strictEqual(P.INDUSTRY_LIST.length, 15);
  assert.deepStrictEqual(P.industryInfo('insurance-life'), { name: 'Insurance: life and annuities', track: 'insurance-life' });
  assert.deepStrictEqual(P.industryInfo('construction'), { name: 'Construction and trades', track: 'general' });
  assert.deepStrictEqual(P.industryInfo('other', 'Group benefits'), { name: 'Group benefits', track: 'insurance-benefits' });
  assert.deepStrictEqual(P.industryInfo('other', 'Mining'), { name: 'Mining', track: 'general' });
  assert.deepStrictEqual(P.industryInfo(''), { name: '', track: 'general' });
});

test('extra sessions sit outside the paths: hidden for tools that cannot do them, and not on the certificate', () => {
  assert.ok(P.sessionFiles(paths).includes('x1-create-images-responsibly.md'));
  assert.strictEqual(P.extrasFor(paths, 'claude').length, 1, 'only the agents extra shows for Claude');
  assert.strictEqual(P.extrasFor(paths, 'gemini').length, 2);
  paths.roles.forEach((r) => assert.ok(!Object.keys(P.sessionStates(paths, r.id, {})).includes('x1-create-images-responsibly.md'), `${r.id} path includes the extra`));
});

test('company links carry a team code, and ignore unsafe ones', () => {
  const P = require('../public/js/paths.js');
  assert.strictEqual(P.readOrgLink('?team=acme-claims').team, 'acme-claims');
  assert.strictEqual(P.readOrgLink('?team=../secret'), null);
  assert.match(P.makeOrgLink('https://x/', { team: 'acme', name: 'Acme' }), /team=acme&org=Acme/);
});

test('sessions can be finished out of order, and the path still needs every one', () => {
  const P = require('../public/js/paths.js');
  const files = Object.keys(P.sessionStates(paths, 'manager', {}));
  const last = files[files.length - 1];
  const st = P.sessionStates(paths, 'manager', { [last]: true });
  assert.strictEqual(st[last], 'done');
  assert.strictEqual(st[files[0]], 'next', 'the first unfinished one is still suggested');
  assert.ok(Object.values(st).filter((v) => v === 'done').length < files.length, 'one done is not the whole path');
});
