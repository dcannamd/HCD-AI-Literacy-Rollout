const test = require('node:test');
const assert = require('node:assert');
const K = require('../public/js/kit.js');
const paths = require('../content/paths.json');

test('every session, extras included, has at least one starter prompt', () => {
  const files = new Set();
  paths.roles.forEach((r) => r.topics.forEach((t) => paths.topics[t].sessions.forEach((s) => s.file && files.add(s.file))));
  (paths.extras || []).forEach((x) => files.add(x.file));
  files.forEach((f) => assert.ok((paths.kit[f] || []).length, `no starter prompt for ${f}`));
});

test('the kit has prompts only from finished sessions, with the task filled in', () => {
  const state = { role: 'frontline', task: 'reply to a client email', done: { 'r1-what-never-goes-in.md': true, 'x2-oversee-ai-agents.md': true } };
  const rows = K.kitRows(state, paths);
  assert.deepStrictEqual(rows.map((r) => r.name), ['Prompt with placeholders', 'Agent permissions plan']);
  assert.match(rows[0].prompt, /I'm working on this task: reply to a client email\./);
  assert.ok(rows.every((r) => !r.prompt.includes('{task}')));
});

test('the CSV opens cleanly in a spreadsheet and never runs a formula', () => {
  const state = { role: 'frontline', task: '=HYPERLINK("x")', done: { 'r1-what-never-goes-in.md': true } };
  const csv = K.buildCsv(state, paths, { toolLabel: 'Microsoft Copilot' });
  assert.ok(csv.startsWith('\uFEFFPrompt name,Use it for,Prompt,'));
  const lines = csv.split('\r\n');
  assert.strictEqual(lines.length, 1 + 1 + 5 + 1, 'header, one starter, five blank rows, final newline');
  assert.match(lines[1], /Microsoft Copilot,starter/);
  assert.ok(csv.includes('""x""'), 'quotes are doubled');
  assert.strictEqual(K.cell('=1+1'), "'=1+1");
  assert.strictEqual(K.cell('-2'), "'-2");
});

test('the guide lists starter prompts, the plan, and next steps', () => {
  const state = {
    role: 'frontline', name: 'Alex', task: 'a task',
    done: { 'r1-what-never-goes-in.md': true },
    plan: { items: [{ file: 'r1-what-never-goes-in.md', when: 'write a client summary.' }], checkin: '2027-01-26' },
  };
  const md = K.buildGuide(state, paths, { toolLabel: 'ChatGPT', actions: { 'r1-what-never-goes-in.md': 'Replace private details with placeholders' } });
  assert.match(md, /^# Your AI prompt kit: Alex/);
  assert.match(md, /\*\*Prompt with placeholders\*\*/);
  assert.match(md, /When I next write a client summary\./);
  assert.match(md, /Check-in with your manager: 2027-01-26/);
  ['Keep your prompts easy to find', 'A small challenge each week', 'Before you set up a simple agent', 'Before you connect documents to AI'].forEach((h) => assert.match(md, new RegExp(`## ${h}`)));
});

test('team prompts from a company link join the kit, tagged team', () => {
  const team = { prompts: [{ name: 'Team prompt', purpose: 'Do a team thing', prompt: 'Help with [X]' }, { name: 'No prompt' }] };
  const state = { role: 'frontline', done: { 'r1-what-never-goes-in.md': true } };
  const csv = K.buildCsv(state, paths, { toolLabel: 'ChatGPT', team });
  assert.match(csv, /Team prompt,Do a team thing,Help with \[X\],From your team,ChatGPT,team/);
  assert.ok(!csv.includes('No prompt'), 'incomplete team prompts are skipped');
  const md = K.buildGuide(state, paths, { team, orgName: 'North Co' });
  assert.match(md, /## From your team at North Co/);
  assert.match(md, /with 2 prompts from your sessions and your team/);
});

test('every client prompt file is complete and has no real personal details', () => {
  const fs = require('fs');
  const path = require('path');
  const { detectRedLines } = require('../public/js/redlines.js');
  const dir = path.join(__dirname, '..', 'content', 'clients');
  fs.readdirSync(dir).filter((f) => f.endsWith('.json')).forEach((f) => {
    assert.match(f, /^[a-z0-9-]{1,40}\.json$/, `${f}: team codes are lowercase letters, numbers and dashes`);
    const c = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
    assert.ok(c.prompts.length, `${f}: no prompts`);
    c.prompts.forEach((p) => {
      assert.ok(p.name && p.purpose && p.prompt, `${f}: incomplete prompt`);
      assert.deepStrictEqual(detectRedLines(`${p.name} ${p.purpose} ${p.prompt}`), [], `${f}: ${p.name} has real details`);
    });
  });
});
