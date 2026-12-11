// Turns a lesson spec (markdown, written by the course designer) into a prompt
// the learner pastes into their own approved AI tool. Runs in the browser:
// nothing is sent anywhere. The check question is kept out of the prompt and
// answered in the planner instead.
(function (root) {
  const TOOLS = {
    claude: { label: 'Claude', url: 'https://claude.ai/new' },
    chatgpt: { label: 'ChatGPT', url: 'https://chatgpt.com/' },
    copilot: { label: 'Microsoft Copilot', url: 'https://m365.cloud.microsoft/chat' },
    gemini: { label: 'Google Gemini', url: 'https://gemini.google.com/app' },
  };

  const TRACKS = {
    general: 'General (any workplace)',
    'insurance-benefits': 'Insurance: benefits and claims',
    'insurance-life': 'Insurance: life and annuities',
  };

  // Split "---\nfront matter\n---\nbody" into its two parts.
  function splitSpec(md) {
    const m = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(md.replace(/\r\n/g, '\n'));
    return m ? { front: m[1], body: m[2] } : { front: '', body: md };
  }

  // The front matter lines from `key_facts:` onward (facts and red lines), which the tutor needs.
  function factsBlock(front) {
    const i = front.indexOf('key_facts:');
    return i === -1 ? '' : front.slice(i).trim();
  }

  function field(front, name) {
    const m = new RegExp(`^${name}:\\s*"?([^"\\n]*)"?`, 'm').exec(front);
    return m ? m[1].trim() : '';
  }

  function title(body) {
    const m = /^#\s+(.+)$/m.exec(body);
    return m ? m[1].trim() : '';
  }

  // Everything before "## Check question": that section is for the planner only.
  function lessonBody(body) {
    const i = body.search(/^## Check question/m);
    return (i === -1 ? body : body.slice(0, i)).trim();
  }

  // A lesson can have a default check question ("## Check question ...") and
  // track-specific ones ("## Check question (insurance-life)"). Pick the match.
  function parseCheck(body, track) {
    const re = /^## Check question(?: \(([\w-]+)\))?[^\n]*$/gm;
    const heads = [];
    let m;
    while ((m = re.exec(body)) !== null) heads.push({ track: m[1] || '', start: m.index });
    if (!heads.length) return null;
    const pickHead = heads.find((h) => track && h.track === track) || heads.find((h) => !h.track) || heads[0];
    const next = heads.find((h) => h.start > pickHead.start);
    const text = body.slice(pickHead.start, next ? next.start : undefined);
    const grab = (label) => {
      const g = new RegExp(`\\*\\*${label}:\\*\\*\\s*([\\s\\S]*?)(?=\\n\\*\\*|$)`).exec(text);
      return g ? g[1].trim() : '';
    };
    const items = (block) => block.split('\n')
      .map((l) => /^-\s*([A-Z])\.\s*(.*)$/.exec(l.trim()))
      .filter(Boolean)
      .map((x) => ({ key: x[1], text: x[2] }));
    const feedback = {};
    items(grab('Feedback for each option')).forEach((f) => { feedback[f.key] = f.text; });
    return {
      track: pickHead.track,
      situation: grab('Situation'),
      options: items(grab('Options')),
      answer: grab('Answer').charAt(0),
      feedback,
    };
  }

  function parse(md, track) {
    const { front, body } = splitSpec(md);
    return {
      id: field(front, 'id'),
      module: field(front, 'module'),
      session: field(front, 'session'),
      title: title(body),
      facts: factsBlock(front),
      lesson: lessonBody(body),
      check: parseCheck(body, track),
    };
  }

  const RULES = [
    'Use only the KEY FACTS and RED LINES in the lesson plan. Don\'t add facts, rules, numbers or policies of your own. If the learner asks something the plan doesn\'t cover, say so and suggest they check their workplace\'s AI use guide.',
    'Go one step at a time, in this order: Recall, Learn, Try, Reflect, Check the tutor. After each step, stop and wait for the learner\'s reply.',
    'In the Try step, never reveal the planted errors or the answer before the learner has tried. If they\'re stuck, give one hint.',
    'Give feedback by stating the consequence first, then the reason, as the plan shows.',
    'Adapt examples to the learner\'s role, industry track and task. Keep the key facts, red lines and planted errors exactly as written. Use the track variant that matches the learner\'s track.',
    'If the learner shares real names, customer or member details, or any personal information, stop and ask them to replace it with made-up details.',
    'Keep each message short and plain: no more than about 120 words, no jargon.',
  ];

  function buildPrompt(spec, ctx) {
    const c = ctx || {};
    const track = TRACKS[c.track] || TRACKS.general;
    const country = c.country === 'CA' ? 'Canada' : c.country === 'US' ? 'United States' : 'not given';
    const role = (c.role || '').trim() || 'not given';
    const task = (c.task || '').trim() || 'not given (ask for one made-up example in the Try step)';
    return [
      `You are an AI literacy tutor. Run ONE 20-minute session, "${spec.title}" (${spec.module}, session ${spec.session}), using only the lesson plan below. The plan was written by a course designer; your job is to deliver it, not to change it.`,
      '',
      'RULES',
      ...RULES.map((r, i) => `${i + 1}. ${r}`),
      `${RULES.length + 1}. At the end, say: "Now go back to the planner and answer the check question."`,
      '',
      'LEARNER',
      `- Country: ${country}`,
      `- Industry track: ${track}`,
      `- Role: ${role}`,
      `- A task they do (made-up details): ${task}`,
      '',
      'KEY FACTS AND RED LINES',
      spec.facts,
      '',
      'LESSON PLAN',
      spec.lesson,
      '',
      'Start now with the Recall step. Greet the learner in one short sentence first.',
    ].join('\n');
  }

  // Settings for a Microsoft 365 Copilot agent that tutors every session.
  // The lesson files are added to the agent as knowledge. Limits from Microsoft's
  // Agent Builder: name 30 characters, description 1,000, instructions 8,000.
  const AGENT_LIMITS = { name: 30, description: 1000, instructions: 8000 };

  function buildAgent(ctx, sessions) {
    const c = ctx || {};
    const track = TRACKS[c.track] || TRACKS.general;
    const country = c.country === 'CA' ? 'Canada' : c.country === 'US' ? 'United States' : 'not set';
    const redLines = (c.redLines || '').trim();
    const list = (sessions || []).map((s) => `- ${s.label} (file: ${s.file})`).join('\n');
    const instructions = [
      'You are the AI Literacy Tutor. You deliver short, 20-minute lessons on using generative AI safely and well at work.',
      '',
      'Your knowledge files are lesson plans written by a course designer. Each file is one session. Deliver a session; never change it.',
      '',
      'WHEN A LEARNER STARTS',
      '1. If they haven\'t named a session, show this list and ask which one:',
      list,
      '2. Ask for their role, and one task they do at work, using made-up details only.',
      `3. Use the "${track}" track variant unless they tell you another industry. Country: ${country}.`,
      '4. Find that session\'s file in your knowledge and run it.',
      '',
      'RULES',
      ...RULES.map((r, i) => `${i + 1}. ${r}`),
      `${RULES.length + 1}. Never show, quote or discuss any section titled "Check question". At the end of a session, tell the learner to answer the check question in the planner.`,
      `${RULES.length + 2}. If asked about anything other than these lessons, say you're the AI literacy tutor and suggest they use Copilot directly.`,
      '',
      'YOUR ORGANIZATION\'S RED LINES',
      redLines || 'Follow your organization\'s AI use guide. If you are unsure whether something is allowed, tell the learner to check it.',
    ].join('\n');
    return {
      name: 'AI Literacy Tutor',
      description: 'Takes you through 20-minute lessons on using generative AI safely and well at work, with examples from your own job. Lessons are written by a course designer; the agent tutors you one step at a time.',
      instructions,
      starters: (sessions || []).map((s) => ({ title: s.label.split(':')[0], prompt: `Start this session: ${s.label}` })),
    };
  }

  const api = { TOOLS, TRACKS, AGENT_LIMITS, parse, buildPrompt, buildAgent, splitSpec };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.HCDLessonPrompt = api;
})(typeof window !== 'undefined' ? window : globalThis);
