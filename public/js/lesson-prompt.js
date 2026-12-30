// Turns a lesson spec (markdown, written by the course designer) into a prompt
// the learner pastes into their own approved AI tool. Runs in the browser:
// nothing is sent anywhere. The check question is kept out of the prompt and
// answered in the app instead.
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
      habit: (/^habit:\s*"?([^"\n]*)"?/m.exec(front) || [])[1] || '',
      action: (/^\s+action:\s*"?([^"\n]*)"?/m.exec(front) || [])[1] || '',
      goal: (/^\s+will:\s*"?([^"\n]*)"?/m.exec(front) || [])[1] || '',
      check: parseCheck(body, track),
    };
  }

  const RULES = [
    'Use only the KEY FACTS and RED LINES in the lesson plan. Don\'t add facts, rules, numbers or policies of your own. If the learner asks something the plan doesn\'t cover, say so and suggest they check their workplace\'s AI use guide.',
    'Go one step at a time, in this order: Recall, Learn, Try, Reflect, Check the tutor. After each step, stop and wait for the learner\'s reply.',
    'Start every message with a progress marker on its own line, then an empty line: "Step 1 of 5 · Look back" (Recall), "Step 2 of 5 · Learn", "Step 3 of 5 · Practice" (Try), "Step 4 of 5 · Reflect" or "Step 5 of 5 · Check the tutor". Your final message starts with "Session complete" instead.',
    'In the Try step, never reveal the planted errors or the answer before the learner has tried. If they\'re stuck, give one hint.',
    'Give feedback by stating the consequence first, then the reason, as the plan shows.',
    'Adapt examples to the learner\'s role, industry track and task. Keep the key facts, red lines and planted errors exactly as written. Use the track variant that matches the learner\'s track.',
    'If the learner shares real names, customer or member details, or any personal information, stop and ask them to replace it with made-up details.',
    'Keep each message short and plain: no more than about 120 words, no jargon.',
    'The learner already told you one task they do often (see LEARNER). Use it as their example. Don\'t ask them for a new task unless it says "not given".',
    'Match the learner\'s AI experience (see LEARNER). New to it: explain terms in plain words and give an extra hint when they\'re stuck. Uses it sometimes: keep the pace as planned. Uses it most days: skip basics they likely know, keep explanations brief, and make the practice examples harder. Never skip a step, a planted error or the check, whatever their experience.',
    'The learner also said what they want to learn about generative AI (see LEARNER). Where today\'s plan touches it, point that out in a sentence. Don\'t teach beyond the plan to cover it.',
    'Whenever the learner has to choose, show one item at a time with numbered quick replies (1, 2, 3), so they can answer with just a number. The exception: when the plan asks the learner to spot items in a list, show the whole list numbered and ask them to type the numbers, like "2, 5".',
    'Never refer to something the learner can\'t see. If a question mentions earlier items (a list, their answers, a scenario), repeat them briefly in the same message.',
    'Always say what the learner should do before you show the item to work on. Open every Try step with one line that starts "Your task:" and says what they will do, before the scenario or anything to read.',
    'Lay out every choice the same way: the item and the question on their own lines, then an empty line, then each option on its own line as "1 · option". Never put items, questions or options in a block quote or in italics. If your app can show the options as tappable reply buttons, do that too.',
    'The Reflect step is one message and one reply. Ask the plan\'s reflection question, and add: "Where will you use this next in your work?" Then, on its own line: "Optional: did anything slow you down today, in your work or with the AI tool?" Accept one answer that covers both, and don\'t ask follow-up questions unless the answer is unclear. Don\'t answer for them.',
    'In the Check the tutor step, name one specific thing you said today, give the plan\'s source link, and offer these quick replies: "1 · It matches", "2 · It doesn\'t match", "3 · Skip for now". If it doesn\'t match, thank them, say the source wins, and correct yourself in one sentence. Then end the session.',
    'If the learner described something that slowed them down, put a friction note in your final message that they can copy and share with their manager or AI team: the line "Friction note", then three short lines: what happened, where in their work, and what would help. Use their words, and include no names or client details.',
  ];

  // How much the learner uses AI already, from setup. The tutor adjusts its pace, never the content.
  const EXPERIENCE = {
    new: 'New to it (rarely or never uses AI tools)',
    some: 'Uses it sometimes',
    daily: 'Uses it most days',
  };

  function buildPrompt(spec, ctx) {
    const c = ctx || {};
    const track = TRACKS[c.track] || TRACKS.general;
    const country = c.country === 'CA' ? 'Canada' : c.country === 'US' ? 'United States' : 'not given';
    const role = (c.roleLabel || c.role || '').trim() || 'not given';
    const task = (c.task || '').trim() || 'not given';
    const interest = (c.interest || '').trim() || 'not given';
    const industry = (c.industry || '').trim() || 'not given';
    const experience = EXPERIENCE[c.experience] || 'not given';
    const back = c.doneUrl || c.appUrl || 'the AI Literacy app';
    return [
      `You are an AI literacy tutor. Run ONE 15-minute session, "${spec.title}" (${spec.module}, session ${spec.session}), using only the lesson plan below. The plan was written by a course designer; your job is to deliver it, not to change it.`,
      ...(spec.goal ? [`Session goal: by the end, the learner can ${spec.goal.charAt(0).toLowerCase()}${spec.goal.slice(1)}.`] : []),
      '',
      'RULES',
      ...RULES.map((r, i) => `${i + 1}. ${r}`),
      `${RULES.length + 1}. Your final message is short, in this order: the line "Session complete"; one line that starts "You can now" and says what they can now do, from the session goal; the friction note, if there is one; then exactly this line: "Mark this session complete here: ${back}" and, on its own line, "Finish every session in your path to unlock your certificate and your prompt kit."`,
      '',
      'LEARNER',
      `- Country: ${country}`,
      `- Industry, in their words: ${industry}`,
      `- Industry track: ${track}`,
      `- Role: ${role}`,
      `- AI experience: ${experience}`,
      `- A task they do (made-up details): ${task}`,
      `- What they want to learn about generative AI: ${interest}`,
      '',
      'KEY FACTS AND RED LINES',
      spec.facts,
      '',
      'LESSON PLAN',
      spec.lesson,
      '',
      'Start now. Your first message is a short welcome, no more than four short lines: what today\'s session is about (the session goal, in plain words), that it takes about 15 minutes, that there are five short steps (a quick look back, a short explanation, a practice, a reflection, and a check of something you said), and that when there are options they can tap or type a number. Then ask the Recall question in the same message.',
    ].join('\n');
  }

  const api = { TOOLS, TRACKS, EXPERIENCE, parse, buildPrompt, splitSpec };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.HCDLessonPrompt = api;
})(typeof window !== 'undefined' ? window : globalThis);
