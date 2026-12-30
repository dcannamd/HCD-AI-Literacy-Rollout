// The app: intro, a three-step setup window, then the lesson.
// Everything is kept in this browser (localStorage). Nothing is sent anywhere.
(async function () {
  const $ = (id) => document.getElementById(id);
  const L = HCDLessonPrompt;
  const P = HCDPaths;
  const KEY = 'hcd-ai-literacy-v1';

  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage blocked */ } };
  const state = Object.assign({ done: {} }, load());

  // Company links (phase 2) can still preset the tool, country and industry.
  const fromLink = P.readOrgLink(location.search);
  if (fromLink) { state.org = fromLink; save(); }
  const org = state.org || {};
  if (org.tool) state.tool = org.tool;
  if (org.country) state.country = org.country;
  if (org.name) $('org-name').textContent = `· ${org.name}`;
  const industryNow = () => P.industryInfo(state.industry, state.industryText);
  const trackNow = () => org.industry || industryNow().track;

  const paths = await fetch('/paths.json').then((r) => r.json());
  const roleOf = (id) => paths.roles.find((r) => r.id === id);
  const statesNow = () => P.sessionStates(paths, state.role, state.done);
  // The session to open: the first unfinished one, or the last one once all are done.
  function nextSession() {
    const st = statesNow();
    const files = Object.keys(st);
    const file = files.find((f) => st[f] === 'next') || files[files.length - 1];
    return file ? P.findSession(paths, state.role, file) : null;
  }

  // The tutor's last message links here with ?done=<session>, which completes that session.
  const doneSlug = new URLSearchParams(location.search).get('done');
  const doneFile = doneSlug && P.sessionFiles(paths).includes(`${doneSlug}.md`) ? `${doneSlug}.md` : null;
  if (doneFile) {
    if (!state.done[doneFile]) state.done[doneFile] = new Date().toISOString();
    const isExtra = (paths.extras || []).some((x) => x.file === doneFile);
    if (state.role && roleOf(state.role)) state.session = nextSession();
    save();
    const q = new URLSearchParams(location.search); q.delete('done');
    history.replaceState(null, '', `${location.pathname}${q.toString() ? `?${q}` : ''}`);
  }

  // ---------- Intro ----------
  const intro = $('intro');
  function showIntro(open) {
    intro.hidden = !open;
    $('how-btn').setAttribute('aria-expanded', String(open));
    $('how-btn').textContent = open ? 'Hide how this works' : 'How this works';
  }
  $('how-btn').addEventListener('click', () => showIntro(intro.hidden));
  $('start-btn').addEventListener('click', () => openSetup(1));

  // ---------- Setup window ----------
  const dlg = $('setup');
  let step = 1;

  $('tool-options').innerHTML = P.TOOL_IDS
    .map((k) => `<label class="choice"><input type="radio" name="tool" value="${k}"> ${L.TOOLS[k].label}</label>`).join('');
  $('role-options').innerHTML = paths.roles
    .map((r) => `<label class="choice role"><input type="radio" name="role" value="${r.id}"><span><strong>${r.label}</strong><span class="hint">${r.hint}</span></span></label>`).join('');

  function lockedLine(box, text) {
    box.hidden = !text;
    box.textContent = '';
    if (!text) return;
    const v = document.createElement('strong'); v.textContent = text;
    const h = document.createElement('span'); h.className = 'hint'; h.textContent = 'Set by your organization';
    box.append(v, h);
  }
  lockedLine($('tool-locked'), org.tool && L.TOOLS[org.tool].label);
  $('tool-pick').hidden = !!org.tool;
  lockedLine($('country-locked'), org.country && (org.country === 'CA' ? 'Canada' : 'United States'));
  $('country-pick').hidden = !!org.country;
  lockedLine($('industry-locked'), org.industry && org.industry !== 'general' && L.TRACKS[org.industry]);
  $('industry-pick').hidden = !!(org.industry && org.industry !== 'general');
  $('industry-select').insertAdjacentHTML('beforeend', P.INDUSTRY_LIST.map((i) => `<option value="${i.id}">${i.label}</option>`).join(''));
  const showOther = () => { $('industry-other-box').hidden = $('industry-select').value !== 'other'; };
  $('industry-select').addEventListener('change', showOther);

  const val = (name) => (dlg.querySelector(`input[name=${name}]:checked`) || {}).value;
  const pick = (name, v) => { const r = dlg.querySelector(`input[name=${name}][value="${v}"]`); if (r) r.checked = true; };

  function show(n) {
    step = n;
    dlg.querySelectorAll('[data-step]').forEach((d) => { d.hidden = Number(d.dataset.step) !== n; });
    $('setup-step').textContent = `Step ${n} of 3`;
    $('setup-back').hidden = n === 1;
    $('setup-next').textContent = n === 3 ? (state.session ? 'Save and continue' : 'Start my first lesson') : 'Next';
    $('setup-error').textContent = '';
  }

  function openSetup(n) {
    pick('tool', state.tool); pick('country', state.country); pick('role', state.role); pick('experience', state.experience);
    $('industry-select').value = state.industry || '';
    $('industry').value = state.industryText || '';
    showOther();
    $('task').value = state.task || '';
    $('interest').value = state.interest || '';
    checkText();
    show(n);
    dlg.showModal();
  }

  // Both free-text boxes are checked for anything that looks like real personal information.
  function checkText() {
    const text = `${$('task').value}\n${$('interest').value}`;
    const lines = HCDRedLines.detectRedLines(text, { country: val('country') || state.country || 'US' });
    $('task-warning').textContent = lines.length
      ? `This looks like real information (${[...new Set(lines.map((l) => l.kind))].join(', ')}). Replace it with made-up details.`
      : '';
  }
  $('task').addEventListener('input', checkText);
  $('interest').addEventListener('input', checkText);

  $('setup-cancel').addEventListener('click', () => dlg.close());
  $('setup-back').addEventListener('click', () => show(step - 1));
  $('setup-next').addEventListener('click', async () => {
    const err = (t) => { $('setup-error').textContent = t; };
    if (step === 1) {
      if (!org.tool && !val('tool')) return err('Choose your AI tool.');
      if (!val('experience')) return err('Choose how much you use AI tools now.');
      if (!org.country && !val('country')) return err('Choose Canada or the United States.');
      return show(2);
    }
    if (step === 2) {
      if (!val('role')) return err('Choose your role.');
      return show(3);
    }
    if ($('task-warning').textContent) return err('Replace the real details first.');
    const roleChanged = state.role !== val('role');
    Object.assign(state, {
      tool: org.tool || val('tool'), country: org.country || val('country'), role: val('role'), experience: val('experience'),
      industry: $('industry-select').value, industryText: $('industry-select').value === 'other' ? $('industry').value.trim() : '',
      task: $('task').value.trim(), interest: $('interest').value.trim(),
    });
    if (roleChanged || !state.session) state.session = nextSession();
    save();
    dlg.close();
    await renderLesson();
    $('lesson').scrollIntoView({ block: 'start' });
  });

  // ---------- The lesson ----------
  // Where a session sits: a topic in the path, or an extra session outside it.
  function sessionMeta(sess) {
    if (sess.topic === 'extra') {
      const x = P.extrasFor(paths, state.tool).find((e) => e.file === sess.file);
      return x ? { topic: { label: 'Extra session' }, s: x } : null;
    }
    const topic = paths.topics[sess.topic];
    const s = topic && topic.sessions.find((x) => x.file === sess.file);
    return s ? { topic, s } : null;
  }

  async function renderLesson() {
    const role = roleOf(state.role);
    if (!sessionMeta(state.session)) { state.session = nextSession(); save(); }
    const { topic, s } = sessionMeta(state.session);
    const md = await fetch(`/lesson-specs/core/${s.file}`).then((r) => r.text());
    const spec = L.parse(md, trackNow());
    const tool = L.TOOLS[state.tool];

    $('l-where').textContent = topic.label;
    $('l-title').textContent = s.label;
    $('prompt-out').value = L.buildPrompt(spec, {
      country: state.country, track: trackNow(), industry: industryNow().name, roleLabel: role.label,
      task: state.task, interest: state.interest, experience: state.experience,
      doneUrl: `${location.origin}/?done=${encodeURIComponent(s.file.replace(/\.md$/, ''))}`,
    });
    $('open-tool').href = tool.url;
    $('open-tool').textContent = `Open ${tool.label}`;
    $('copy-status').textContent = '';
    updateDone();
    renderPath();
    await renderCert();

    showIntro(false);
    $('how-btn').hidden = false;
    $('lesson').hidden = false;
  }

  function updateDone() {
    const isDone = !!state.done[state.session.file];
    $('done-hint').hidden = isDone;
    $('done-status').textContent = isDone ? '✓ You finished this session.' : '';
  }

  // The path, in order. Every session is open, in any order; the first unfinished one is suggested.
  function renderPath() {
    const role = roleOf(state.role);
    const st = statesNow();
    let n = 0;
    $('path-role').textContent = `· ${role.label}`;
    $('path-list').innerHTML = P.pathFor(paths, state.role).map((t) => {
      const items = t.sessions.map((s) => {
        n += 1;
        const k = s.file ? st[s.file] : 'soon';
        const on = state.session && state.session.file === s.file;
        const cls = `row-s ${k}${on ? ' current' : ''}`;
        const mark = `<span class="mark" aria-hidden="true">${k === 'done' ? '✓' : n}</span>`;
        const meta = { done: 'Done', next: on ? 'Current' : 'Suggested next', open: on ? 'Current' : 'Not started', soon: 'Coming soon' }[k];
        const inner = `${mark}<span class="s-label">${s.label}</span><span class="s-meta">${meta}</span>`;
        if (k === 'soon') {
          return `<li class="${cls}"><button type="button" disabled>${inner}</button></li>`;
        }
        return `<li class="${cls}"><button type="button" data-session="${t.id}|${s.file}"${on ? ' aria-current="step"' : ''}>${inner}</button></li>`;
      }).join('');
      return `<div class="topic"><h3 class="topic-h">${t.label}</h3><ul>${items}</ul></div>`;
    }).join('');

    // Extra sessions: open any time, not part of the path or the certificate.
    const extras = P.extrasFor(paths, state.tool);
    $('extras').hidden = !extras.length;
    $('extras').innerHTML = extras.length ? `<h3 class="topic-h">Extra sessions <span class="hint">Open any time. Not needed for your certificate. Each one you finish adds prompts to your kit.</span></h3><ul>${extras.map((x) => {
      const done = !!state.done[x.file];
      const on = state.session && state.session.file === x.file;
      return `<li class="row-s${done ? ' done' : ''}${on ? ' current' : ''}"><button type="button" data-session="extra|${x.file}"${on ? ' aria-current="step"' : ''}><span class="mark" aria-hidden="true">${done ? '✓' : '+'}</span><span class="s-label">${x.label}</span><span class="s-meta">${done ? 'Done' : on ? 'Current' : 'Optional'}</span></button></li>`;
    }).join('')}</ul>` : '';
  }
  $('extras').addEventListener('click', async (e) => {
    const b = e.target.closest('[data-session]');
    if (!b) return;
    state.session = { topic: 'extra', file: b.dataset.session.split('|')[1] }; save();
    await renderLesson();
    $('lesson').scrollIntoView({ block: 'start' });
  });
  $('path-list').addEventListener('click', async (e) => {
    const b = e.target.closest('[data-session]');
    if (!b) return;
    const [topic, file] = b.dataset.session.split('|');
    state.session = { topic, file }; save();
    await renderLesson();
    $('lesson').scrollIntoView({ block: 'start' });
  });
  $('change-btn').addEventListener('click', () => openSetup(1));

  // Start over: clears everything this app saved in the browser, including any company settings.
  $('reset-btn').addEventListener('click', () => {
    if (!window.confirm('Start over? This clears your setup, your progress, your AI goals, your certificate name and your prompt kit from this browser.')) return;
    try { localStorage.removeItem(KEY); } catch (e) { /* storage blocked */ }
    location.replace(location.pathname);
  });

  $('copy-btn').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText($('prompt-out').value);
      $('copy-status').textContent = 'Copied. Now open your tool and paste it into a new chat.';
      flash($('copy-btn'), 'Copied ✓');
    } catch (e) {
      $('copy-status').textContent = 'Copy didn\'t work here. Open "See the lesson" and copy it from there.';
    }
  });

  function flash(btn, text) {
    const was = btn.textContent;
    btn.textContent = text; btn.classList.add('flash');
    setTimeout(() => { btn.textContent = was; btn.classList.remove('flash'); }, 1800);
  }

  // ---------- Certificate: unlocked when every session in the path is done ----------
  // Each session's AI goal (its habit line, or its objective's real-work action) is something the learner can choose.
  const actions = {};
  async function loadActions() {
    const files = Object.keys(statesNow()).filter((f) => !actions[f]);
    await Promise.all(files.map(async (f) => {
      try {
        const spec = L.parse(await fetch(`/lesson-specs/core/${f}`).then((r) => r.text()), trackNow());
        actions[f] = spec.habit || spec.action;
      } catch (e) { /* skip */ }
    }));
  }
  function certData() {
    return HCDCertificate.certificateData(state, paths, { toolLabel: L.TOOLS[state.tool].label, url: location.origin, actions });
  }
  const pathComplete = (d) => d.availableCount > 0 && d.completedCount === d.availableCount;
  const MAX_HABITS = 3;
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const localDate = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

  function plan() {
    if (!state.plan) {
      const d = new Date(); d.setDate(d.getDate() + 30);
      state.plan = { practised: state.task || '', items: [], checkin: localDate(d) };
    }
    return state.plan;
  }

  async function renderCert() {
    const d = certData();
    const ready = pathComplete(d);
    $('cert-count').textContent = ready
      ? 'You finished every session in your path. Choose your AI goals, add your name and download your certificate, then download your prompt kit.'
      : `${d.completedCount} of ${d.availableCount} sessions done. Finish your path to unlock your certificate and prompt kit.`;
    $('cert-btn').disabled = !ready;
    $('cert-name').value = state.name || '';
    $('plan').hidden = !ready;
    if (ready) await renderPlan();
    renderKit(ready);
  }

  async function renderPlan() {
    await loadActions();
    const p = plan();
    $('plan-practised').value = p.practised;
    $('plan-checkin').value = p.checkin;
    const chosen = Object.fromEntries(p.items.map((it) => [it.file, it.when]));
    const files = Object.keys(statesNow()).filter((f) => actions[f]);
    $('plan-items').innerHTML = files.map((f, i) => {
      const on = f in chosen;
      return `<div class="plan-item"><label><input type="checkbox" data-file="${esc(f)}" ${on ? 'checked' : ''}> <span>${esc(actions[f])}</span></label>`
        + `<div class="when" ${on ? '' : 'hidden'}><label for="when-${i}">When I next…</label>`
        + `<input type="text" id="when-${i}" data-when="${esc(f)}" maxlength="160" placeholder="e.g. write a client summary" value="${esc(chosen[f] || '')}"></div></div>`;
    }).join('');
    limitHabits();
    checkPlan();
  }

  // At most three habits: the rest are disabled once three are picked.
  function limitHabits() {
    const boxes = [...$('plan-items').querySelectorAll('input[type=checkbox]')];
    const n = boxes.filter((b) => b.checked).length;
    boxes.forEach((b) => { b.disabled = !b.checked && n >= MAX_HABITS; });
  }

  function savePlan() {
    const p = plan();
    p.practised = $('plan-practised').value;
    p.checkin = $('plan-checkin').value;
    p.items = [...$('plan-items').querySelectorAll('input[type=checkbox]:checked')].map((b) => ({
      file: b.dataset.file,
      when: $('plan-items').querySelector(`input[data-when="${CSS.escape(b.dataset.file)}"]`).value,
    }));
    save();
  }

  // The plan goes on a PDF the manager sees, so it gets the same check as the setup boxes.
  function checkPlan() {
    const p = plan();
    const text = [p.practised, ...p.items.map((it) => it.when)].join('\n');
    const lines = HCDRedLines.detectRedLines(text, { country: state.country || 'US' });
    $('plan-warning').textContent = lines.length
      ? `This looks like real information (${[...new Set(lines.map((l) => l.kind))].join(', ')}). Replace it with made-up details.`
      : '';
  }

  $('plan-items').addEventListener('change', (e) => {
    const b = e.target.closest('input[type=checkbox]');
    if (!b) return;
    const when = b.closest('.plan-item').querySelector('.when');
    when.hidden = !b.checked;
    if (b.checked) when.querySelector('input').focus();
    limitHabits(); savePlan(); checkPlan();
  });
  $('plan-items').addEventListener('input', () => { savePlan(); checkPlan(); });
  $('plan-practised').addEventListener('input', () => { savePlan(); checkPlan(); });
  $('plan-checkin').addEventListener('change', savePlan);

  $('cert-name').addEventListener('input', () => { state.name = $('cert-name').value; save(); });
  $('cert-btn').addEventListener('click', () => {
    const status = (t, el) => { $('cert-status').textContent = t; if (el) el.focus(); };
    if (!pathComplete(certData())) return;
    const p = plan();
    if (!p.items.length) return status('Pick at least one AI goal.', $('plan-items').querySelector('input'));
    const blank = p.items.find((it) => !it.when.trim());
    if (blank) return status('Say when you\'ll next do each one.', $('plan-items').querySelector(`input[data-when="${CSS.escape(blank.file)}"]`));
    if ($('plan-warning').textContent) return status('Replace the real details in your plan first.', $('plan-practised'));
    if (!$('cert-name').value.trim()) return status('Add your name first.', $('cert-name'));
    if (!window.jspdf) return status('The certificate couldn\'t load. Refresh the page and try again.');
    const d = certData();
    HCDCertificate.drawCertificate(window.jspdf.jsPDF, d).save(HCDCertificate.fileName(d.name));
    status('Downloaded. Share it with your manager and book your check-in.');
  });

  // ---------- Prompt kit (unlocks with the certificate) ----------
  // Team prompts, when the company link names a team the course designer set up.
  let team = null;
  async function loadTeam() {
    if (team !== null || !org.team) return team;
    try {
      const r = await fetch(`/clients/${encodeURIComponent(org.team)}.json`);
      team = r.ok ? await r.json() : {};
    } catch (e) { team = {}; }
    return team;
  }
  async function renderKit(ready) {
    await loadTeam();
    const preview = ready ? HCDKit.kitRows(state, paths) : HCDKit.kitRows(Object.assign({}, state, { done: Object.fromEntries(Object.keys(statesNow()).map((f) => [f, true])) }), paths);
    const mine = HCDKit.teamRows(team);
    const n = preview.length + mine.length;
    const from = mine.length ? 'your sessions and your team' : 'your sessions';
    $('kit-lead').textContent = ready
      ? `Your ${n} prompts from ${from}, plus space to save your own and next steps for going further.`
      : `Finish your path to unlock ${n} ready-to-use prompts from ${from}, plus space to save your own and next steps for going further.`;
    const li = (r) => `<li><strong>${esc(r.name)}</strong> <span class="hint">${esc(r.purpose)}</span></li>`;
    $('kit-list').innerHTML = preview.map(li).join('')
      + (mine.length ? `<li class="kit-group">From your team${org.name ? ` at ${esc(org.name)}` : ''}</li>${mine.map(li).join('')}` : '');
    $('kit-list').classList.toggle('locked', !ready);
    $('kit-csv-btn').disabled = !ready;
    $('kit-md-btn').disabled = !ready;
    $('kit-how').hidden = !ready;
  }
  function download(text, name, type) {
    const url = URL.createObjectURL(new Blob([text], { type }));
    const a = document.createElement('a');
    a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  const kitOpts = () => ({ toolLabel: L.TOOLS[state.tool].label, actions, team, orgName: org.name });
  $('kit-csv-btn').addEventListener('click', async () => {
    if (!pathComplete(certData())) return;
    await loadTeam();
    download(HCDKit.buildCsv(state, paths, kitOpts()), 'ai-prompt-kit.csv', 'text/csv;charset=utf-8');
    $('kit-status').textContent = 'Downloaded your prompt table.';
  });
  $('kit-md-btn').addEventListener('click', async () => {
    if (!pathComplete(certData())) return;
    await Promise.all([loadActions(), loadTeam()]);
    download(HCDKit.buildGuide(state, paths, kitOpts()), 'ai-prompt-kit-guide.md', 'text/markdown;charset=utf-8');
    $('kit-status').textContent = 'Downloaded your next-steps guide.';
  });

  // ---------- Feedback to the course designer ----------
  // Sent through this app's server to the designer's form; nothing is kept here or there by the app.
  const fb = $('feedback');
  const fbStatus = (t, ok) => { $('fb-status').textContent = t; $('fb-status').classList.toggle('ok', !!ok); };
  const fbCat = () => (fb.querySelector('input[name=fb-cat]:checked') || {}).value || '';
  function fbContext() {
    return { session: (state.session && state.session.file || '').replace(/\.md$/, ''), tool: state.tool || '', role: state.role || '', country: state.country || 'US' };
  }
  function mailFallback(body) {
    const c = fbContext();
    const text = `${body.comment}\n\n(Session: ${c.session || 'none'} · Tool: ${c.tool || 'none'} · Role: ${c.role || 'none'})`;
    return `mailto:info@danacannamdesign.com?subject=${encodeURIComponent('AI Literacy Tutor feedback: ' + (fb.querySelector('input[name=fb-cat]:checked').parentElement.textContent.trim()))}&body=${encodeURIComponent(text)}`;
  }
  document.querySelectorAll('[data-feedback]').forEach((b) => b.addEventListener('click', () => {
    $('fb-form').reset(); fbStatus('');
    const pre = fb.querySelector(`input[name=fb-cat][value="${b.dataset.feedback}"]`);
    if (pre) pre.checked = true;
    fb.showModal();
    (pre ? $('fb-comment') : fb.querySelector('input[name=fb-cat]')).focus();
  }));
  $('fb-cancel').addEventListener('click', () => fb.close());
  $('fb-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const body = Object.assign({ category: fbCat(), comment: $('fb-comment').value.trim(), email: $('fb-email').value.trim() }, fbContext());
    if (!body.category) return fbStatus('Choose what your feedback is about.');
    if (body.comment.length < 3) { fbStatus('Add a short comment.'); return $('fb-comment').focus(); }
    const lines = HCDRedLines.detectRedLines(body.comment, { country: body.country });
    if (lines.length) {
      fbStatus(`This looks like real information (${[...new Set(lines.map((l) => l.kind))].join(', ')}). Remove it before sending.`);
      return $('fb-comment').focus();
    }
    $('fb-send').disabled = true; fbStatus('Sending…', true);
    try {
      const r = await fetch('/api/feedback', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      const j = await r.json().catch(() => ({}));
      if (r.ok) { fbStatus('Thank you. Your feedback was sent.', true); setTimeout(() => fb.open && fb.close(), 1800); return; }
      if (r.status === 400 || r.status === 429) return fbStatus(j.error || 'That didn\'t send. Try again.');
      // Not set up, or the form couldn't be reached: offer email instead.
      fbStatus('');
      $('fb-status').innerHTML = `We couldn't send it from here. <a href="${mailFallback(body)}">Send it by email instead</a>.`;
    } catch (err) {
      $('fb-status').innerHTML = `We couldn't send it from here. <a href="${mailFallback(body)}">Send it by email instead</a>.`;
    } finally {
      $('fb-send').disabled = false;
    }
  });

  // Returning learners go straight to their lesson.
  if (state.tool && state.role && state.session && roleOf(state.role)) await renderLesson();

  // Arriving from the tutor's completion link: say what's unlocked.
  if (doneFile) {
    const banner = $('done-banner');
    banner.hidden = false;
    const isExtra = (paths.extras || []).some((x) => x.file === doneFile);
    if (state.role && roleOf(state.role) && isExtra) {
      banner.textContent = `Extra session complete. Back to your path: ${sessionMeta(state.session).s.label}.`;
    } else if (state.role && roleOf(state.role)) {
      if (pathComplete(certData())) {
        banner.textContent = 'You finished your path. Your certificate and prompt kit are unlocked below.';
        $('h-cert').scrollIntoView({ block: 'center' });
      } else {
        banner.textContent = `Session complete. Next up: ${sessionMeta(state.session).s.label}.`;
      }
    } else {
      banner.textContent = 'Session marked complete in this browser. To see your path and certificate, open this link in the browser where you set up your lessons.';
    }
  }
})();
