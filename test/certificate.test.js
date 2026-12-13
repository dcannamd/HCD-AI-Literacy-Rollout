const test = require('node:test');
const assert = require('node:assert');
const C = require('../public/js/certificate.js');
const paths = require('../content/paths.json');

const state = {
  name: 'Alex Rivera', role: 'frontline', country: 'CA', org: { name: 'North Co' },
  done: { 'm1-s1-what-generative-ai-does.md': '2026-12-10T18:00:00Z', 'm1-s2-why-it-sounds-right.md': true },
  checks: { 'm1-s1-what-generative-ai-does.md': { first: true, right: true }, 'm1-s2-why-it-sounds-right.md': { first: false, right: true } },
};

test('the certificate lists finished sessions with dates and check results', () => {
  const d = C.certificateData(state, paths, { toolLabel: 'Microsoft Copilot', now: '2026-12-12T12:00:00Z' });
  assert.strictEqual(d.name, 'Alex Rivera');
  assert.strictEqual(d.org, 'North Co');
  assert.strictEqual(d.role, 'Frontline');
  assert.strictEqual(d.completedCount, 2);
  assert.strictEqual(d.availableCount, 2);
  assert.match(d.rows[0].completed, /December 10, 2026/);
  assert.strictEqual(d.rows[0].check, 'Correct, first try');
  assert.strictEqual(d.rows[1].completed, 'Date not recorded');
  assert.strictEqual(d.rows[1].check, 'Correct after review');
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
