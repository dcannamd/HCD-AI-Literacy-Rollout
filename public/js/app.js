// The app: intro, a three-step setup window, then the lesson.
// Everything is kept in this browser (localStorage). Nothing is sent anywhere.
(async function () {
  const $ = (id) => document.getElementById(id);
  const L = HCDLessonPrompt;
  const P = HCDPaths;
  const KEY = 'hcd-ai-literacy-v1';

  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage blocked */ } };
  let state = Object.assign({ done: {} }, load());

  // A company link sets the organization's choices and locks them.
  const fromLink = P.readOrgLink(location.search);
  if (fromLink) { state.org = fromLink; save(); }
  const org = state.org || {};
  if (org.tool) state.tool = org.tool;
  if (org.country) state.country = org.country;
  state.industry = org.industry || 'general';
  if (org.name) $('org-name').textContent = `· ${org.name}`;

  const paths = await fetch('/paths.json').then((r) => r.json());
  const roleOf = (id) => paths.roles.find((r) => r.id === id);
  let spec = null;

  // The tutor's last message links here with ?done=<session>, which marks that session complete.
  const doneSlug = new URLSearchParams(location.search).get('done');
  const doneFile = doneSlug && P.sessionFiles(paths).includes(`${doneSlug}.md`) ? `${doneSlug}.md` : null;
  if (doneFile) {
    if (!state.done[doneFile]) state.done[doneFile] = new Date().toISOString();
    const at = P.findSession(paths, state.role, doneFile);
    if (at) state.session = at;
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

  const val = (name) => (dlg.querySelector(`input[name=${name}]:checked`) || {}).value;
  const pick = (name, v) => { const r = dlg.querySelector(`input[name=${name}][value="${v}"]`); if (r) r.checked = true; };

  function show(n) {
    step = n;
    dlg.querySelectorAll('[data-step]').forEach((d) => { d.hidden = Number(d.dataset.step) !== n; });
    $('setup-step').textContent = `Step ${n} of 3`;
    $('setup-back').hidden = n === 1;
    $('setup-next').textContent = n === 3 ? 'Create my lesson' : 'Next';
    $('setup-error').textContent = '';
  }

  function openSetup(n) {
    pick('tool', state.tool); pick('country', state.country); pick('role', state.role);
    $('task').value = state.task || '';
    checkTask();
    renderSessionPick();
    show(n);
    dlg.showModal();
  }

  function checkTask() {
    const lines = HCDRedLines.detectRedLines($('task').value, { country: val('country') || state.country || 'US' });
    $('task-warning').textContent = lines.length
      ? `This looks like real information (${[...new Set(lines.map((l) => l.kind))].join(', ')}). Replace it with made-up details.`
      : '';
  }
  $('task').addEventListener('input', checkTask);

  // Step 3: the chosen role's path, with each session to pick from.
  // A role's path as rows: a status mark, the session's name, and what state it's in.
  function sessionList(roleId, current, asRadios) {
    let n = 0;
    return P.pathFor(paths, roleId).map((t) => {
      const items = t.sessions.map((s) => {
        n += 1;
        if (!s.file) return `<li class="row-s soon"><span class="mark" aria-hidden="true">${n}</span><span class="s-label">${s.label}</span><span class="s-meta">Coming soon</span></li>`;
        const done = !!state.done[s.file];
        const on = !!(current && current.file === s.file && current.topic === t.id);
        const cls = `row-s${done ? ' done' : ''}${on ? ' current' : ''}`;
        const mark = `<span class="mark" aria-hidden="true">${done ? '✓' : n}</span>`;
        const meta = done ? 'Done' : on && !asRadios ? 'Current' : '';
        const label = `<span class="s-label">${s.label}</span><span class="s-meta">${meta}</span>`;
        return asRadios
          ? `<li class="${cls}"><label><input type="radio" name="session" value="${t.id}|${s.file}"${on ? ' checked' : ''}>${mark}${label}</label></li>`
          : `<li class="${cls}"><button type="button" data-session="${t.id}|${s.file}"${on ? ' aria-current="step"' : ''}>${mark}${label}</button></li>`;
      }).join('');
      return `<div class="topic"><h3 class="topic-h">${t.label}</h3><ul>${items}</ul></div>`;
    }).join('');
  }

  function renderSessionPick() {
    const roleId = val('role');
    if (!roleId) return;
    $('pick-role').textContent = `· ${roleOf(roleId).label}`;
    const keep = state.role === roleId && state.session;
    $('session-options').innerHTML = sessionList(roleId, keep || P.firstOpenSession(paths, roleId, state.done), true);
  }

  $('setup-cancel').addEventListener('click', () => dlg.close());
  $('setup-back').addEventListener('click', () => show(step - 1));
  $('setup-next').addEventListener('click', async () => {
    const err = (t) => { $('setup-error').textContent = t; };
    if (step === 1) {
      if (!org.tool && !val('tool')) return err('Choose your AI tool.');
      return show(2);
    }
    if (step === 2) {
      if (!org.country && !val('country')) return err('Choose Canada or the United States.');
      if (!val('role')) return err('Choose your role.');
      renderSessionPick();
      return show(3);
    }
    if ($('task-warning').textContent) return err('Replace the real details in your task first.');
    const s = val('session');
    if (!s) return err('Choose a session.');
    const [topic, file] = s.split('|');
    Object.assign(state, {
      tool: org.tool || val('tool'), country: org.country || val('country'),
      task: $('task').value.trim(), role: val('role'), session: { topic, file },
    });
    save();
    dlg.close();
    await renderLesson();
    $('lesson').scrollIntoView({ block: 'start' });
  });

  // ---------- The lesson ----------
  async function renderLesson() {
    const role = roleOf(state.role);
    const topic = paths.topics[state.session.topic];
    const s = topic.sessions.find((x) => x.file === state.session.file);
    const md = await fetch(`/lesson-specs/core/${s.file}`).then((r) => r.text());
    spec = L.parse(md, state.industry);
    const tool = L.TOOLS[state.tool];

    $('l-where').textContent = topic.label;
    $('l-title').textContent = s.label;
    $('prompt-out').value = L.buildPrompt(spec, {
      country: state.country, track: state.industry, roleLabel: role.label, task: state.task,
      doneUrl: `${location.origin}/?done=${encodeURIComponent(s.file.replace(/\.md$/, ''))}`,
    });
    $('open-tool').href = tool.url;
    $('open-tool').textContent = `Open ${tool.label}`;
    $('copy-status').textContent = '';
    updateDone();
    renderPath();
    renderCert();

    showIntro(false);
    $('how-btn').hidden = false;
    $('lesson').hidden = false;
  }

  function renderPath() {
    const role = roleOf(state.role);
    $('path-role').textContent = `· ${role.label}`;
    $('path-list').innerHTML = sessionList(state.role, state.session, false);
  }
  $('path-list').addEventListener('click', async (e) => {
    const b = e.target.closest('[data-session]');
    if (!b) return;
    const [topic, file] = b.dataset.session.split('|');
    state.session = { topic, file }; save();
    await renderLesson();
    $('lesson').scrollIntoView({ block: 'start' });
  });
  $('change-btn').addEventListener('click', () => openSetup(1));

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

  function updateDone() {
    const isDone = !!state.done[state.session.file];
    $('done-btn').textContent = isDone ? 'Undo' : 'Mark it done here';
    $('done-hint').hidden = isDone;
    $('done-status').textContent = isDone ? '✓ You finished this session.' : '';
  }
  $('done-btn').addEventListener('click', () => {
    const f = state.session.file;
    if (state.done[f]) delete state.done[f]; else state.done[f] = new Date().toISOString();
    save(); updateDone(); renderPath(); renderCert();
  });

  // ---------- Certificate ----------
  function certData() {
    return HCDCertificate.certificateData(state, paths, { toolLabel: L.TOOLS[state.tool].label, url: location.origin });
  }
  function renderCert() {
    const d = certData();
    $('cert-count').textContent = d.completedCount
      ? `${d.completedCount} of ${d.availableCount} sessions done in your path. Download it any time; it lists what you've finished.`
      : 'Finish at least one session to get your certificate.';
    $('cert-btn').disabled = !d.completedCount;
    $('cert-name').value = state.name || '';
  }
  $('cert-name').addEventListener('input', () => { state.name = $('cert-name').value; save(); });
  $('cert-btn').addEventListener('click', () => {
    if (!$('cert-name').value.trim()) { $('cert-status').textContent = 'Add your name first.'; $('cert-name').focus(); return; }
    if (!window.jspdf) { $('cert-status').textContent = 'The certificate couldn\'t load. Refresh the page and try again.'; return; }
    const d = certData();
    HCDCertificate.drawCertificate(window.jspdf.jsPDF, d).save(HCDCertificate.fileName(d.name));
    $('cert-status').textContent = 'Downloaded.';
  });

  // Returning learners go straight to their lesson.
  if (state.tool && state.role && state.session && roleOf(state.role)) await renderLesson();

  // Arriving from the tutor's completion link: say so, and point to the certificate.
  if (doneFile) {
    const banner = $('done-banner');
    banner.hidden = false;
    if (state.role && roleOf(state.role)) {
      banner.textContent = 'Session complete. Your certificate is ready below.';
      $('h-cert').scrollIntoView({ block: 'center' });
    } else {
      banner.textContent = 'Session marked complete in this browser. To see your path and certificate, open this link in the browser where you set up your lessons.';
    }
  }
})();
