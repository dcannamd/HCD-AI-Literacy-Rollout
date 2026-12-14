// Role paths and company links. Pure functions, shared by the browser
// (window.HCDPaths) and the tests in Node.
(function (root) {
  const TOOL_IDS = ['copilot', 'chatgpt', 'gemini', 'claude'];
  const COUNTRIES = ['CA', 'US'];
  const INDUSTRIES = ['general', 'insurance-benefits', 'insurance-life'];

  // A company link presets the tool, country and industry, for example
  // /?tool=copilot&country=US&industry=insurance-benefits&org=Acme
  // Anything not recognized is ignored.
  function readOrgLink(search) {
    const p = new URLSearchParams(search || '');
    const org = {};
    if (TOOL_IDS.includes(p.get('tool'))) org.tool = p.get('tool');
    if (COUNTRIES.includes(p.get('country'))) org.country = p.get('country');
    if (INDUSTRIES.includes(p.get('industry'))) org.industry = p.get('industry');
    const name = (p.get('org') || '').trim().slice(0, 60);
    if (name) org.name = name;
    return Object.keys(org).length ? org : null;
  }

  function makeOrgLink(base, org) {
    const p = new URLSearchParams();
    ['tool', 'country', 'industry', 'org'].forEach((k) => {
      const v = k === 'org' ? (org.name || '').trim() : org[k];
      if (v) p.set(k, v);
    });
    const q = p.toString();
    return q ? `${base}?${q}` : base;
  }

  // The topics and sessions for a role, in order.
  function pathFor(paths, roleId) {
    const role = paths.roles.find((r) => r.id === roleId);
    if (!role) return [];
    return role.topics.map((id) => Object.assign({ id }, paths.topics[id]));
  }

  // The first written session the learner hasn't finished, else the first written one.
  function firstOpenSession(paths, roleId, done) {
    const d = done || {};
    const all = [];
    pathFor(paths, roleId).forEach((t) => t.sessions.forEach((s) => { if (s.file) all.push({ topic: t.id, file: s.file }); }));
    return all.find((s) => !d[s.file]) || all[0] || null;
  }

  // Every written session file, across all roles.
  function sessionFiles(paths) {
    const out = [];
    Object.values(paths.topics).forEach((t) => t.sessions.forEach((s) => { if (s.file) out.push(s.file); }));
    return out;
  }

  // Where a session sits in a role's path, as { topic, file }, or null.
  function findSession(paths, roleId, file) {
    const t = pathFor(paths, roleId).find((x) => x.sessions.some((s) => s.file === file));
    return t ? { topic: t.id, file } : null;
  }

  // The industry a learner types picks the closest lesson track. Anything else gets
  // the general track, and the tutor adapts examples to the words they typed.
  function trackFromIndustry(text) {
    const t = (text || '').toLowerCase();
    if (/\b(life insurance|annuit|life and annuit|policyowner)/.test(t)) return 'insurance-life';
    if (/insur|benefit|claims?\b|health plan|underwrit/.test(t)) return 'insurance-benefits';
    return 'general';
  }

  // Sessions open in order: every finished one, plus the first unfinished one.
  function sessionStates(paths, roleId, done) {
    const d = done || {};
    let open = true;
    const out = {};
    pathFor(paths, roleId).forEach((t) => t.sessions.forEach((s) => {
      if (!s.file) return;
      if (d[s.file]) out[s.file] = 'done';
      else if (open) { out[s.file] = 'next'; open = false; }
      else out[s.file] = 'locked';
    }));
    return out;
  }

  const api = { trackFromIndustry, sessionStates, TOOL_IDS, COUNTRIES, INDUSTRIES, readOrgLink, makeOrgLink, pathFor, firstOpenSession, sessionFiles, findSession };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.HCDPaths = api;
})(typeof window !== 'undefined' ? window : globalThis);
