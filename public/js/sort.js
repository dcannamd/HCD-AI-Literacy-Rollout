// A two-choice sorting activity with feedback on every item. Nothing is saved or sent.
(function (root) {
  const el = (tag, text, cls) => {
    const n = document.createElement(tag);
    if (text !== undefined) n.textContent = text;
    if (cls) n.className = cls;
    return n;
  };

  // choices: [[value, label], [value, label]]
  function render(container, items, choices) {
    const picks = {};
    container.textContent = '';
    const results = el('div', undefined, 'feedback');
    results.setAttribute('aria-live', 'polite');
    const rows = items.map((item) => {
      const row = el('div', undefined, 'sort-item');
      row.setAttribute('role', 'group');
      row.setAttribute('aria-label', item.text);
      const buttons = el('div', undefined, 'actions');
      choices.forEach(([value, label]) => {
        const b = el('button', label, 'sentence');
        b.type = 'button';
        b.setAttribute('aria-pressed', 'false');
        b.addEventListener('click', () => {
          picks[item.id] = value;
          buttons.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b));
          // A changed answer makes the old feedback stale.
          rows.forEach((r) => { r.note.textContent = ''; });
          results.textContent = '';
          results.className = 'feedback';
        });
        buttons.append(b);
      });
      const note = el('p', '', 'sort-note');
      row.append(el('p', item.text), buttons, note);
      container.append(row);
      return { item, note };
    });

    const check = el('button', 'Check my answers');
    check.type = 'button';
    check.addEventListener('click', () => {
      const r = HCDSandbox.scoreSort(items, picks);
      results.textContent = '';
      if (r.unanswered.length) {
        results.className = 'feedback warn';
        results.append(el('p', `Answer all ${r.total} first: ${r.unanswered.length} to go.`, 'summary'));
        return;
      }
      rows.forEach(({ item, note }) => {
        const label = choices.find(([v]) => v === item.answer)[1];
        const verdict = picks[item.id] === item.answer ? '✓ Yes.' : `✗ Better answer: ${label}.`;
        note.textContent = `${verdict} ${item.why}`;
      });
      results.className = r.wrong.length ? 'feedback warn' : 'feedback ok';
      results.append(el('p', `${r.right.length} of ${r.total} right. See why under each one.`, 'summary'));
    });
    const again = el('button', 'Start again', 'secondary');
    again.type = 'button';
    again.addEventListener('click', () => render(container, items, choices));
    const actions = el('div', undefined, 'actions');
    actions.append(check, again);
    container.append(actions, results);
  }

  root.HCDSort = { render };
})(window);
