const test = require('node:test');
const assert = require('node:assert');
const C = require('../public/js/certificate.js');
const paths = require('../content/paths.json');

const state = {
  name: 'Alex Rivera', role: 'frontline', country: 'CA', org: { name: 'North Co' },
  done: { 'm1-s1-what-generative-ai-does.md': '2026-12-10T18:00:00Z', 'm1-s2-why-it-sounds-right.md': true },
  checks: { 'm1-s1-what-generative-ai-does.md': { first: true, right: true }, 'm1-s2-why-it-sounds-right.md': { first: false, right: true } },
};

test('the certificate lists finished sessions with their dates', () => {
  const d = C.certificateData(state, paths, { toolLabel: 'Microsoft Copilot', now: '2026-12-12T12:00:00Z' });
  assert.strictEqual(d.name, 'Alex Rivera');
  assert.strictEqual(d.org, 'North Co');
  assert.strictEqual(d.role, 'Frontline');
  assert.strictEqual(d.completedCount, 2);
  assert.strictEqual(d.availableCount, 3);
  assert.match(d.rows[0].completed, /December 10, 2026/);
  assert.strictEqual(d.rows[1].completed, 'Date not recorded');
  assert.ok(!('check' in d.rows[0]), 'no check results on the certificate');
});

test('unfinished sessions are left off, and file names are safe', () => {
  const d = C.certificateData({ role: 'manager', done: {} }, paths, {});
  assert.strictEqual(d.completedCount, 0);
  assert.ok(d.availableCount >= 3);
  assert.strictEqual(C.fileName('Zoë O\'Neil / Team'), 'ai-literacy-certificate-zo-o-neil-team.pdf');
});

test('the PDF draws without errors', () => {
  const { jsPDF } = require('jspdf');
  const d = C.certificateData(state, paths, { toolLabel: 'Claude', url: 'https://app.test' });
  const pdf = C.drawCertificate(jsPDF, d).output();
  assert.match(pdf, /^%PDF-/);
  assert.ok(pdf.includes('Alex Rivera'));
});

test('the plan lists 1 to 3 AI goals from finished sessions, with when the learner will next do them', () => {
  const actions = { 'm1-s1-what-generative-ai-does.md': 'Decide which work tasks to try with generative AI', 'r1-what-never-goes-in.md': 'Clean a prompt before sending it to an AI tool' };
  const s = Object.assign({}, state, {
    plan: {
      practised: 'Answering customer questions by email',
      checkin: '2027-01-13',
      items: [
        { file: 'm1-s1-what-generative-ai-does.md', when: 'sort my weekly tasks' },
        { file: 'r1-what-never-goes-in.md', when: 'paste an email' }, // not finished: left off
        { file: 'm1-s2-why-it-sounds-right.md', when: '  ' }, // no action or when: left off
      ],
    },
  });
  const d = C.certificateData(s, paths, { actions });
  assert.strictEqual(d.practised, 'Answering customer questions by email');
  assert.deepStrictEqual(d.commitments, [{ action: 'Decide which work tasks to try with generative AI', when: 'sort my weekly tasks' }]);
  assert.strictEqual(d.checkin, 'January 13, 2027', 'a date-box date is read as a local date');
});

test('with a plan, the PDF has a second page for the manager check-in', () => {
  const { jsPDF } = require('jspdf');
  const s = Object.assign({}, state, { plan: { practised: 'Email replies', checkin: '2027-01-13', items: [{ file: 'm1-s1-what-generative-ai-does.md', when: 'plan my week' }] } });
  const d = C.certificateData(s, paths, { actions: { 'm1-s1-what-generative-ai-does.md': 'Decide which work tasks to try with generative AI' } });
  const doc = C.drawCertificate(jsPDF, d);
  assert.strictEqual(doc.getNumberOfPages(), 2);
  const pdf = doc.output();
  assert.ok(pdf.includes('Questions for the check-in'));
  assert.ok(pdf.includes('When I next plan my week'));
  const noPlan = C.drawCertificate(jsPDF, C.certificateData(state, paths, {}));
  assert.strictEqual(noPlan.getNumberOfPages(), 1);
});
