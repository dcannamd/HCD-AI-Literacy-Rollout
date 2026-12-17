const test = require('node:test');
const assert = require('node:assert');
const F = require('../lib/feedback.js');

const URL_OK = 'https://docs.google.com/forms/d/e/1FAIpQLSabc/viewform?usp=pp_url&entry.11=CATEGORY&entry.22=COMMENT&entry.33=EMAIL&entry.44=SESSION&entry.55=TOOL&entry.66=ROLE&entry.77=VERSION';

test('the pre-filled link gives the send address and which entry holds which answer', () => {
  const f = F.readFormUrl(URL_OK);
  assert.strictEqual(f.action, 'https://docs.google.com/forms/d/e/1FAIpQLSabc/formResponse');
  assert.strictEqual(f.fields.COMMENT, 'entry.22');
  assert.strictEqual(F.readFormUrl(''), null);
  assert.strictEqual(F.readFormUrl('https://evil.example/forms/d/e/x/viewform?entry.1=CATEGORY&entry.2=COMMENT'), null, 'only Google Forms');
  assert.strictEqual(F.readFormUrl('https://docs.google.com/forms/d/e/x/viewform?entry.1=CATEGORY'), null, 'needs a comment field');
});

test('reports are checked before they are passed on', () => {
  assert.strictEqual(F.validate({ category: 'nope', comment: 'hello' }).ok, false);
  assert.strictEqual(F.validate({ category: 'idea', comment: '' }).ok, false);
  assert.strictEqual(F.validate({ category: 'idea', comment: 'Nice', email: 'not-an-email' }).ok, false);
  const blocked = F.validate({ category: 'tutor', comment: 'The tutor used my client Jane at 604-555-0199' }, 'CA');
  assert.strictEqual(blocked.ok, false, 'real-looking details are refused');
  const ok = F.validate({ category: 'tutor', comment: 'In the Try step it skipped line 3.', session: 'r1-what-never-goes-in', tool: 'copilot', role: 'frontline', name: 'ignored' });
  assert.ok(ok.ok);
  assert.strictEqual(ok.data.CATEGORY, 'The tutor got something wrong');
  assert.ok(!('name' in ok.data));
  const body = new URLSearchParams(F.formBody(F.readFormUrl(URL_OK), ok.data));
  assert.strictEqual(body.get('entry.22'), 'In the Try step it skipped line 3.');
  assert.strictEqual(body.get('entry.33'), null, 'an empty email is left out');
});
