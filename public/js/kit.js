// The prompt kit: a download that unlocks with the certificate when a learner
// finishes their path. Two files: a CSV prompt table (opens in Excel and Google
// Sheets, imports into Notion) and a Markdown guide for what to do next.
// Pure functions, shared by the browser (window.HCDKit) and the tests in Node.
(function (root) {
  const COLUMNS = ['Prompt name', 'Use it for', 'Prompt', 'From session', 'Tool', 'Tags', 'Last used', 'Works well?', 'Notes'];
  const BLANK_ROWS = 5;

  // Sessions the learner finished, in path order, then finished extras.
  function finishedSessions(state, paths) {
    const done = state.done || {};
    const role = paths.roles.find((r) => r.id === state.role);
    const out = [];
    if (role) {
      role.topics.forEach((tid) => {
        (paths.topics[tid].sessions || []).forEach((s) => { if (s.file && done[s.file]) out.push(s); });
      });
    }
    (paths.extras || []).forEach((s) => { if (s.file && done[s.file] && !out.some((o) => o.file === s.file)) out.push(s); });
    return out;
  }

  // The team's prompts, from the client file the company link names.
  function teamRows(team) {
    return ((team && team.prompts) || []).filter((k) => k && k.name && k.prompt)
      .map((k) => ({ name: k.name, purpose: k.purpose || '', prompt: k.prompt, session: 'From your team', team: true }));
  }

  // The starter prompts for the sessions the learner finished, with their task filled in.
  function kitRows(state, paths) {
    const task = (state.task || '').trim() || '[your task]';
    const rows = [];
    finishedSessions(state, paths).forEach((s) => {
      ((paths.kit || {})[s.file] || []).forEach((k) => {
        rows.push({ name: k.name, purpose: k.purpose, prompt: k.prompt.split('{task}').join(task), session: s.label });
      });
    });
    return rows;
  }

  // One CSV cell. A leading = + - @ is neutralized so a spreadsheet never runs it as a formula.
  function cell(v) {
    let t = String(v == null ? '' : v);
    if (/^[=+\-@\t\r]/.test(t)) t = `'${t}`;
    return /[",\r\n]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t;
  }

  function buildCsv(state, paths, opts) {
    const tool = (opts && opts.toolLabel) || '';
    const lines = [COLUMNS.map(cell).join(',')];
    kitRows(state, paths).concat(teamRows(opts && opts.team)).forEach((r) => {
      lines.push([r.name, r.purpose, r.prompt, r.session, tool, r.team ? 'team' : 'starter', '', '', ''].map(cell).join(','));
    });
    for (let i = 0; i < BLANK_ROWS; i += 1) lines.push(['', '', '', '', tool, '', '', '', ''].map(cell).join(','));
    // A byte-order mark so Excel reads accents and dashes correctly.
    return `\uFEFF${lines.join('\r\n')}\r\n`;
  }

  function buildGuide(state, paths, opts) {
    const o = opts || {};
    const tool = o.toolLabel || 'your AI tool';
    const name = (state.name || '').trim();
    const rows = kitRows(state, paths);
    const team = teamRows(o.team);
    const all = rows.length + team.length;
    const items = (state.plan && state.plan.items) || [];
    const actions = o.actions || {};
    const habits = items.filter((it) => actions[it.file] && (it.when || '').trim());
    const L = [];
    L.push(`# Your AI prompt kit${name ? `: ${name}` : ''}`);
    L.push('');
    L.push(`You finished your AI literacy path in ${tool}. This kit helps you keep using what you learned: the prompts from your sessions, a place to save new ones, and next steps when you're ready to go further.`);
    L.push('');
    L.push('## What\'s in your kit');
    L.push('');
    L.push(`- **ai-prompt-kit.csv**: your prompt table, with ${all} prompt${all === 1 ? '' : 's'} from your sessions${team.length ? ' and your team' : ''} and empty rows for your own. Open it in Excel or Google Sheets, or import it into Notion as a database.`);
    L.push('- **This guide**: how to keep your prompts organized, small weekly challenges, and checklists for agents and connected documents. It opens in Notion, or any text editor, and you can paste it into Word.');
    L.push('');
    L.push('Before you use a starter prompt, replace anything in [square brackets] with made-up or approved details.');
    L.push('');
    L.push('## Your starter prompts');
    L.push('');
    rows.forEach((r) => { L.push(`- **${r.name}** (${r.session}): ${r.purpose}.`); });
    if (!rows.length) L.push('- Your starter prompts appear here once you finish your sessions.');
    L.push('');
    if (team.length) {
      L.push(`## From your team${o.orgName ? ` at ${o.orgName}` : ''}`);
      L.push('');
      L.push('Prompts your team uses and has approved. They\'re in your table, tagged "team".');
      L.push('');
      team.forEach((r) => { L.push(`- **${r.name}**${r.purpose ? `: ${r.purpose}.` : ''}`); });
      L.push('');
    }
    if (habits.length) {
      L.push('## Your AI goals');
      L.push('');
      habits.forEach((it) => { L.push(`- ${actions[it.file]}. When I next ${it.when.trim().replace(/\.$/, '')}.`); });
      if (state.plan.checkin) L.push(`- Check-in with your manager: ${state.plan.checkin}.`);
      L.push('');
    }
    L.push('## Keep your prompts easy to find');
    L.push('');
    L.push('- **Save a prompt when it works.** If a prompt gave you a good result, add it to your table the same day, before you forget what made it work.');
    L.push('- **Name it by the job it does.** Start with a verb and say what it\'s for, like "Summarize a claim for a client" or "Check a draft against its source".');
    L.push('- **Use a few tags.** Tag by task type (write, summarize, check, plan) or by audience. Keep the list short so you use it.');
    L.push('- **Leave placeholders in.** Save prompts with [CLIENT], [AMOUNT] and other placeholders, never the real details.');
    L.push('- **Update "Last used" and "Works well?".** Once a month, delete or fix prompts you no longer use.');
    L.push('- **Share what works.** If your team has a shared prompt list, add your best ones there.');
    L.push('');
    L.push('## A small challenge each week');
    L.push('');
    L.push('1. **Week 1:** Use one starter prompt on a real task. Note in your table how it went.');
    L.push('2. **Week 2:** Change a prompt to fit your work better, and save it as a new row.');
    L.push('3. **Week 3:** Ask your AI tool to improve one of your prompts: "Ask me questions that would make this prompt better."');
    L.push('4. **Week 4:** Share one prompt that works with a colleague or your team.');
    L.push('');
    L.push('## Going further: save prompts in your AI tool');
    L.push('');
    L.push('Most AI tools let you save instructions you reuse, so you don\'t paste the same prompt every time. Examples include agents in Microsoft Copilot, custom GPTs and projects in ChatGPT, Gems in Gemini, and projects in Claude. Ask your IT team which ones your workplace allows, then check your tool\'s help for how to set one up.');
    L.push('');
    L.push('## Before you set up a simple agent');
    L.push('');
    L.push('An agent can take actions for you, like sending, updating or deleting. Decide these first, and write them down:');
    L.push('');
    L.push('- [ ] What it may do on its own, like summarizing or drafting.');
    L.push('- [ ] What needs a person\'s approval first, like sending messages or changing records.');
    L.push('- [ ] What it must never do, like deleting records or giving itself more access.');
    L.push('- [ ] Who owns it, and who it goes to when it\'s unsure or something goes wrong.');
    L.push('- [ ] That your workplace allows it, and what information it can see.');
    L.push('');
    L.push('## Before you connect documents to AI');
    L.push('');
    L.push('Some tools can answer questions from your team\'s documents. The answers are only as good as the documents. Check these first:');
    L.push('');
    L.push('- [ ] The documents are current, and old versions are removed.');
    L.push('- [ ] Each document has an owner who keeps it up to date.');
    L.push('- [ ] Nothing in them should be kept from the people who will ask questions.');
    L.push('- [ ] Personal or confidential information is removed, unless your workplace approves it.');
    L.push('- [ ] You have a few test questions you already know the answers to, to check the results.');
    L.push('');
    L.push('## What never goes into an AI tool');
    L.push('');
    L.push('Keep following your workplace\'s rules. Never put in real personal information, like names with health, financial or account details, or confidential plans, unless your workplace has approved it for that tool.');
    L.push('');
    return L.join('\n');
  }

  const api = { COLUMNS, finishedSessions, kitRows, teamRows, buildCsv, buildGuide, cell };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.HCDKit = api;
})(typeof window !== 'undefined' ? window : this);
