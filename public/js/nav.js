// Shared helpers: remember which steps were visited (this browser only),
// and briefly confirm a button press, e.g. "Copied ✓".
(function (root) {
  const KEY = 'hcd-visited-v1';
  function visited() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; }
  }
  function markVisited(slug) {
    try { const v = visited(); v[slug] = true; localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) { /* storage blocked: skip */ }
  }
  function flash(btn, text, ms) {
    if (!btn) return;
    if (!btn.dataset.label) btn.dataset.label = btn.textContent;
    btn.textContent = text;
    btn.classList.add('done-flash');
    clearTimeout(btn._flash);
    btn._flash = setTimeout(() => { btn.textContent = btn.dataset.label; btn.classList.remove('done-flash'); }, ms || 2000);
  }
  root.HCDNav = { visited, markVisited, flash };
})(window);

// Previous / next links at the bottom of every step, within the same path
// (leader or employee), in the order of modules.json.
(function () {
  const slug = location.pathname.replace(/^\/|\/$/g, '');
  const main = document.querySelector('main');
  if (!slug || !main) return;
  HCDNav.markVisited(slug);
  fetch('/modules.json')
    .then((r) => r.json())
    .then((all) => {
      const current = all.find((m) => m.slug === slug);
      if (!current) return;
      const modules = all.filter((m) => m.path === current.path);
      const i = modules.indexOf(current);
      const nav = document.createElement('nav');
      nav.className = 'step-nav no-print';
      nav.setAttribute('aria-label', 'Steps');
      const link = (m, dir) => {
        const a = document.createElement('a');
        a.href = '/' + m.slug;
        a.className = 'step-' + dir;
        const small = document.createElement('span');
        small.textContent = dir === 'next' ? 'Next' : 'Previous';
        const title = document.createElement('strong');
        title.textContent = dir === 'next' ? `${m.title} →` : `← ${m.title}`;
        a.append(small, title);
        return a;
      };
      if (modules[i - 1]) nav.append(link(modules[i - 1], 'prev'));
      if (modules[i + 1]) nav.append(link(modules[i + 1], 'next'));
      if (nav.children.length) main.append(nav);
    });
})();
