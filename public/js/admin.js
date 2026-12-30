// Builds a company link from the admin form.
(function () {
  const $ = (id) => document.getElementById(id);
  function update() {
    const link = HCDPaths.makeOrgLink(`${location.origin}/`, {
      tool: $('tool').value, country: $('country').value,
      industry: $('industry').value === 'general' ? '' : $('industry').value, name: $('org').value,
      team: $('team').value.trim().toLowerCase(),
    });
    $('link').value = link; $('try-link').href = link;
  }
  $('org-form').addEventListener('input', update);
  $('copy-link').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText($('link').value); $('copy-link').textContent = 'Copied ✓'; }
    catch (e) { $('link').select(); }
    setTimeout(() => { $('copy-link').textContent = 'Copy link'; }, 1800);
  });
  update();

  // The on-the-job behaviours for each role path, read from the session files.
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  (async function showHabits() {
    try {
      const paths = await fetch('/paths.json').then((r) => r.json());
      const habit = {};
      const load = async (f) => {
        if (habit[f] !== undefined) return;
        habit[f] = '';
        const spec = HCDLessonPrompt.parse(await fetch(`/lesson-specs/core/${f}`).then((r) => r.text()), 'general');
        habit[f] = spec.habit || spec.action;
      };
      const files = HCDPaths.sessionFiles(paths);
      await Promise.all(files.map(load));
      const rows = (sessions) => sessions.filter((s) => s.file && habit[s.file])
        .map((s) => `<li><strong>${esc(habit[s.file])}</strong><span class="hint">Session: ${esc(s.label)}</span></li>`).join('');
      const roles = paths.roles.map((r) => {
        const sessions = HCDPaths.pathFor(paths, r.id).flatMap((t) => t.sessions);
        return `<h3>${esc(r.label)}</h3><ol>${rows(sessions)}</ol>`;
      }).join('');
      const extras = (paths.extras || []).length
        ? `<h3>Extra sessions <span class="hint">Optional. Not part of the plan or certificate.</span></h3><ul>${rows(paths.extras)}</ul>` : '';
      $('habits').innerHTML = roles + extras;
    } catch (e) {
      $('habits').innerHTML = '<p class="warn-text">The behaviours couldn\'t load. Refresh the page to try again.</p>';
    }
  })();
})();
