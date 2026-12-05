// "Can I do it?": a private end-of-plan check where the learner does each task and gets feedback.
// Nothing is saved, scored against a person or sent anywhere.
(function () {
  const box = document.getElementById('doit-body');
  const el = (tag, text, cls) => {
    const n = document.createElement(tag);
    if (text !== undefined) n.textContent = text;
    if (cls) n.className = cls;
    return n;
  };

  function writeTask(section, task) {
    const label = el('label', 'Your instructions for the AI', 'field');
    const input = el('textarea');
    input.rows = 5;
    label.append(input);
    const button = el('button', 'Check my instructions');
    button.type = 'button';
    const out = el('div', undefined, 'feedback');
    out.setAttribute('aria-live', 'polite');
    input.addEventListener('input', () => { out.textContent = ''; out.className = 'feedback'; });
    button.addEventListener('click', () => {
      out.textContent = '';
      const value = input.value.trim();
      if (!value) { out.append(el('p', 'Write your instructions first.', 'summary')); return; }
      const country = HCDCountry.get() || undefined;
      const lines = HCDSandbox.detectRedLines(value, { country, names: task.names });
      const result = HCDSandbox.checkPrompt(value);
      out.className = lines.length ? 'feedback warn' : 'feedback ok';
      out.append(el('p', lines.length ? 'Remove these first:' : 'No red lines found. This check cannot catch everything.', 'summary'));
      lines.forEach((l) => out.append(el('p', `${l.kind}: ${l.text}. ${l.why}`)));
      const missing = result.parts.filter((p) => !p.present).map((p) => `${p.label} (${p.tip})`);
      out.append(el('p', missing.length ? `Consider adding: ${missing.join(' ')}` : 'All five parts seem to be there.'));
      out.append(el('p', `Compare with one good answer: ${task.model}`, 'hint'));
    });
    section.append(el('div'), label, button, out);
  }

  fetch('/sandbox/check.json').then((r) => r.json()).then((data) => {
    data.tasks.forEach((task, i) => {
      const section = el('section', undefined, 'doit-task');
      section.append(el('h3', `${i + 1}. ${task.title}`), el('p', task.situation));
      if (task.source) section.append(el('p', task.source, 'notes'));
      if (task.type === 'write') writeTask(section, task);
      else {
        const items = el('div');
        section.append(items);
        HCDSort.render(items, task.items, task.choices);
      }
      box.append(section);
    });
  });
})();
