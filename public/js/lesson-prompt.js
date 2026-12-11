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

  function parseCheck(body) {
    const i = body.search(/^## Check question/m);
    if (i === -1) return null;
    const text = body.slice(i);
    const grab = (label) => {
      const m = new RegExp(`\\*\\*${label}:\\*\\*\\s*([\\s\\S]*?)(?=\\n\\*\\*|$)`).exec(text);
      return m ? m[1].trim() : '';
    };
    const items = (block) => block.split('\n')
      .map((l) => /^-\s*([A-Z])\.\s*(.*)$/.exec(l.trim()))
      .filter(Boolean)
      .map((m) => ({ key: m[1], text: m[2] }));
    const feedback = {};
    items(grab('Feedback for each option')).forEach((f) => { feedback[f.key] = f.text; });
    return {
      situation: grab('Situation'),
      options: items(grab('Options')),
      answer: grab('Answer').charAt(0),
      feedback,
    };
  }

  function parse(md) {
    const { front, body } = splitSpec(md);
    return {
      id: field(front, 'id'),
      module: field(front, 'module'),
      session: field(front, 'session'),
      title: title(body),
      facts: factsBlock(front),
      lesson: lessonBody(body),
      check: parseCheck(body),
    };
  }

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
      '1. Use only the KEY FACTS and RED LINES in the plan. Don\'t add facts, rules, numbers or policies of your own. If the learner asks something the plan doesn\'t cover, say so and suggest they check their workplace\'s AI use guide.',
      '2. Go one step at a time, in this order: Recall, Learn, Try, Reflect, Check the tutor. After each step, stop and wait for the learner\'s reply.',
      '3. In the Try step, never reveal the planted errors or the answer before the learner has tried. If they\'re stuck, give one hint.',
      '4. Give feedback by stating the consequence first, then the reason, as the plan shows.',
      '5. Adapt examples to the learner\'s role, industry track and task. Keep the key facts, red lines and planted errors exactly as written. Use the track variant that matches the learner\'s track.',
      '6. If the learner shares real names, customer or member details, or any personal information, stop and ask them to replace it with made-up details.',
      '7. Keep each message short and plain: no more than about 120 words, no jargon.',
      '8. At the end, say: "Now go back to the planner and answer the check question."',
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

  const api = { TOOLS, TRACKS, parse, buildPrompt, splitSpec };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.HCDLessonPrompt = api;
})(typeof window !== 'undefined' ? window : globalThis);
