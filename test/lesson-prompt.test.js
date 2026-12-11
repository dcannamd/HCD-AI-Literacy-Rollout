const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const L = require('../public/js/lesson-prompt.js');

const dir = path.join(__dirname, '..', 'content', 'lessons', 'core');
const files = fs.readdirSync(dir).filter((f) => f.endsWith('.md'));

test('every core lesson parses with a title, facts and a check question', () => {
  assert.ok(files.length >= 2);
  for (const f of files) {
    const spec = L.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
    assert.ok(spec.title, `${f}: title`);
    assert.match(spec.facts, /key_facts:/, `${f}: facts`);
    assert.match(spec.facts, /red_lines:/, `${f}: red lines`);
    assert.ok(spec.check && spec.check.options.length === 3, `${f}: three options`);
    assert.ok(['A', 'B', 'C'].includes(spec.check.answer), `${f}: answer`);
    for (const o of spec.check.options) assert.ok(spec.check.feedback[o.key], `${f}: feedback ${o.key}`);
  }
});

test('the prompt never contains the check question or its answer', () => {
  for (const f of files) {
    const spec = L.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
    const prompt = L.buildPrompt(spec, { country: 'US', track: 'insurance-life' });
    assert.doesNotMatch(prompt, /Check question/);
    assert.ok(!prompt.includes(spec.check.situation), `${f}: situation leaked`);
  }
});

test('the prompt carries the learner context and the delivery rules', () => {
  const spec = L.parse(fs.readFileSync(path.join(dir, files[0]), 'utf8'));
  const prompt = L.buildPrompt(spec, { country: 'CA', track: 'insurance-benefits', role: 'Claims analyst', task: 'Reply to member emails' });
  assert.match(prompt, /Country: Canada/);
  assert.match(prompt, /Insurance: benefits and claims/);
  assert.match(prompt, /Role: Claims analyst/);
  assert.match(prompt, /Reply to member emails/);
  assert.match(prompt, /never reveal the planted errors/);
  assert.match(prompt, /Start now with the Recall step/);
});

test('missing learner details fall back to safe wording', () => {
  const spec = L.parse(fs.readFileSync(path.join(dir, files[0]), 'utf8'));
  const prompt = L.buildPrompt(spec, {});
  assert.match(prompt, /General \(any workplace\)/);
  assert.match(prompt, /ask for one made-up example/);
});

test('a track-specific check question is used when it exists, the default otherwise', () => {
  const md = fs.readFileSync(path.join(dir, 'm1-s2-why-it-sounds-right.md'), 'utf8');
  assert.match(L.parse(md, 'insurance-life').check.situation, /annuity/);
  assert.match(L.parse(md, 'insurance-benefits').check.situation, /Physiotherapy/);
  assert.match(L.parse(md).check.situation, /Physiotherapy/);
  const prompt = L.buildPrompt(L.parse(md, 'insurance-life'), { track: 'insurance-life' });
  assert.ok(!prompt.includes('withdraw 15%'), 'track check question leaked into the prompt');
});

test('the Copilot agent settings fit Agent Builder limits and never expose check questions', () => {
  const sessions = JSON.parse(fs.readFileSync(path.join(dir, 'index.json'), 'utf8'));
  const longRedLines = 'Never paste customer data. '.repeat(40);
  const a = L.buildAgent({ country: 'US', track: 'insurance-life', redLines: longRedLines }, sessions);
  assert.ok(a.name.length <= L.AGENT_LIMITS.name);
  assert.ok(a.description.length <= L.AGENT_LIMITS.description);
  assert.ok(a.instructions.length <= L.AGENT_LIMITS.instructions, `instructions are ${a.instructions.length} characters`);
  assert.match(a.instructions, /Never show, quote or discuss any section titled "Check question"/);
  assert.equal(a.starters.length, sessions.length);
  for (const s of sessions) assert.ok(fs.existsSync(path.join(dir, s.file)), `${s.file} listed but missing`);
});
