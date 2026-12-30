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
  assert.match(prompt, /Then ask the Recall question in the same message/);
});

test('missing learner details fall back to safe wording', () => {
  const spec = L.parse(fs.readFileSync(path.join(dir, files[0]), 'utf8'));
  const prompt = L.buildPrompt(spec, {});
  assert.match(prompt, /General \(any workplace\)/);
  assert.match(prompt, /A task they do \(made-up details\): not given/);
  assert.match(prompt, /Mark this session complete here: the AI Literacy app/);
});

test('the prompt reuses the learner\'s task, uses numbered quick replies, and links back to the app', () => {
  const spec = L.parse(fs.readFileSync(path.join(dir, 'm1-s1-what-generative-ai-does.md'), 'utf8'));
  const prompt = L.buildPrompt(spec, { task: 'Indexing data', doneUrl: 'https://app.test/?done=m1-s1-what-generative-ai-does' });
  assert.match(prompt, /Don't ask them for a new task/);
  assert.match(prompt, /1 · Good fit for AI/);
  assert.match(prompt, /Mark this session complete here: https:\/\/app\.test\/\?done=m1-s1-what-generative-ai-does/);
  assert.match(prompt, /Never put items, questions or options in a block quote/);
  assert.match(prompt, /say what the learner should do before you show the item/);
  assert.doesNotMatch(prompt, /^> /m, 'no block quotes left in the lesson');
});

test('a track-specific check question is used when it exists, the default otherwise', () => {
  const md = fs.readFileSync(path.join(dir, 'm1-s2-why-it-sounds-right.md'), 'utf8');
  assert.match(L.parse(md, 'insurance-life').check.situation, /annuity/);
  assert.match(L.parse(md, 'insurance-benefits').check.situation, /Physiotherapy/);
  assert.match(L.parse(md).check.situation, /expense policy/);
  const prompt = L.buildPrompt(L.parse(md, 'insurance-life'), { track: 'insurance-life' });
  assert.ok(!prompt.includes('withdraw 15%'), 'track check question leaked into the prompt');
});

test('the General track check questions use everyday workplace situations, not insurance', () => {
  for (const f of files) {
    const c = L.parse(fs.readFileSync(path.join(dir, f), 'utf8'), 'general').check;
    const text = [c.situation, ...c.options.map((o) => o.text)].join(' ').replace(/team members?/gi, 'colleague');
    assert.doesNotMatch(text, /insur|annuit|policyowner|coverage|\bmembers?\b|benefit/i, `${f}: ${text}`);
  }
});

test('every session has a complete check question on every track', () => {
  for (const f of files) {
    for (const track of Object.keys(L.TRACKS)) {
      const c = L.parse(fs.readFileSync(path.join(dir, f), 'utf8'), track).check;
      assert.ok(c.situation, `${f} ${track}: no situation`);
      assert.strictEqual(c.options.length, 3, `${f} ${track}: options`);
      assert.ok(c.options.some((o) => o.key === c.answer), `${f} ${track}: answer`);
      c.options.forEach((o) => assert.ok(c.feedback[o.key], `${f} ${track}: feedback ${o.key}`));
    }
  }
});

test('the lesson text sent to the AI never contains the check question', () => {
  for (const f of files) {
    const spec = L.parse(fs.readFileSync(path.join(dir, f), 'utf8'), 'insurance-life');
    const prompt = L.buildPrompt(spec, { task: 'x', appUrl: 'https://a.test/' });
    assert.ok(!prompt.includes(spec.check.situation.slice(0, 40)), f);
  }
});

test('every session file can be reached by a completion link', () => {
  const P = require('../public/js/paths.js');
  const paths = require('../content/paths.json');
  const all = P.sessionFiles(paths);
  for (const f of files) assert.ok(all.includes(f), `${f} isn't in any path`);
  assert.deepStrictEqual(P.findSession(paths, 'exec', 'e1-set-your-ai-north-star.md'), { topic: 'north-star', file: 'e1-set-your-ai-north-star.md' });
  assert.strictEqual(P.findSession(paths, 'frontline', 'e1-set-your-ai-north-star.md'), null);
});

test('every Try step opens with a "Your task:" line', () => {
  const spec = L.parse(fs.readFileSync(path.join(dir, 'r1-what-never-goes-in.md'), 'utf8'));
  const prompt = L.buildPrompt(spec, {});
  assert.match(prompt, /Open every Try step with one line that starts "Your task:"/);
  assert.match(prompt, /Your task: spot the lines in a colleague's draft prompt/);
});

test('the tutor opens with a short welcome built on the session goal, and knows the learner\'s industry and interest', () => {
  const spec = L.parse(fs.readFileSync(path.join(dir, 'd1-give-clear-instructions.md'), 'utf8'));
  const prompt = L.buildPrompt(spec, { industry: 'Retail', interest: 'How to spot made-up answers' });
  assert.match(prompt, /Session goal: by the end, the learner can rewrite the prompt with a goal, context, source and expectations\./);
  assert.match(prompt, /Your first message is a short welcome/);
  assert.match(prompt, /Industry, in their words: Retail/);
  assert.match(prompt, /What they want to learn about generative AI: How to spot made-up answers/);
});

test('specs give their real-work action, and the tutor asks where the learner will use it next', () => {
  const fs = require('node:fs');
  const Lp = require('../public/js/lesson-prompt.js');
  const spec = Lp.parse(fs.readFileSync(require('node:path').join(__dirname, '../content/lessons/core/r1-what-never-goes-in.md'), 'utf8'), 'general');
  assert.strictEqual(spec.action, 'Clean a prompt before sending it to an AI tool');
  assert.match(spec.habit, /placeholders before pasting/);
  assert.match(Lp.buildPrompt(spec, {}), /Where will you use this next in your work\?/);
});

test('the tutor offers a friction note the learner can share with their organization', () => {
  const fs = require('node:fs');
  const Lp = require('../public/js/lesson-prompt.js');
  const spec = Lp.parse(fs.readFileSync(require('node:path').join(__dirname, '../content/lessons/core/r1-what-never-goes-in.md'), 'utf8'), 'general');
  const p = Lp.buildPrompt(spec, {});
  assert.match(p, /did anything slow you down today/i);
  assert.match(p, /Friction note/);
});

test('sessions show progress, keep reflection to one reply, and end clearly', () => {
  const p = L.buildPrompt(L.parse(fs.readFileSync(path.join(dir, 'r1-what-never-goes-in.md'), 'utf8')), { doneUrl: 'https://example.org/?done=r1' });
  assert.match(p, /Step 3 of 5 · Practice/);
  assert.match(p, /The Reflect step is one message and one reply/);
  assert.match(p, /1 · It matches/);
  assert.match(p, /"Session complete"; one line that starts "You can now"/);
  assert.match(p, /Mark this session complete here: https:\/\/example\.org\/\?done=r1/);
  assert.match(p, /unlock your certificate and your prompt kit/);
  assert.match(p, /Type their numbers, like 2, 5/, 'the first lesson spots risky lines first');
});

test('the tutor matches the learner\'s AI experience without skipping content', () => {
  const L = require('../public/js/lesson-prompt.js');
  const fs = require('fs');
  const spec = L.parse(fs.readFileSync(require('path').join(__dirname, '..', 'content', 'lessons', 'core', 'r1-what-never-goes-in.md'), 'utf8'), 'general');
  const daily = L.buildPrompt(spec, { experience: 'daily' });
  assert.match(daily, /- AI experience: Uses it most days/);
  assert.match(daily, /Never skip a step, a planted error or the check/);
  assert.match(L.buildPrompt(spec, {}), /- AI experience: not given/);
  assert.match(L.buildPrompt(spec, { experience: 'bogus' }), /- AI experience: not given/);
});
