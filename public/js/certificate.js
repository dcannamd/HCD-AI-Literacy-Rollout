// Certificate of completion. Built in the browser from what's saved in this browser:
// nothing is sent anywhere. certificateData() is pure (tested in Node); drawCertificate()
// needs jsPDF, loaded from /vendor/jspdf.umd.min.js.
(function (root) {
  const COUNTRY = { CA: 'Canada', US: 'United States' };

  function fmtDate(iso) {
    // A plain date (from a date box) is a local date, not midnight UTC.
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
    const d = m ? new Date(+m[1], +m[2] - 1, +m[3]) : new Date(iso);
    if (Number.isNaN(d.getTime())) return '';
    return d.toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric' });
  }

  // Everything the certificate shows, worked out from the saved state and the role paths.
  function certificateData(state, paths, opts) {
    const o = opts || {};
    const role = paths.roles.find((r) => r.id === state.role);
    const done = state.done || {};
    const rows = [];
    let available = 0;
    if (role) {
      role.topics.forEach((tid) => {
        const t = paths.topics[tid];
        t.sessions.forEach((s) => {
          if (!s.file) return;
          available += 1;
          if (!done[s.file]) return;
          rows.push({
            session: s.label,
            topic: t.label,
            completed: typeof done[s.file] === 'string' ? fmtDate(done[s.file]) : 'Date not recorded',
          });
        });
      });
    }
    // The learner's plan for using it at work (Kirkpatrick level 3): 1 to 3 behaviours,
    // each the real-work action of a session they finished, with when they'll next do it.
    const plan = state.plan || {};
    const actions = o.actions || {};
    const commitments = (plan.items || [])
      .filter((it) => it && done[it.file] && actions[it.file] && (it.when || '').trim())
      .slice(0, 3)
      .map((it) => ({ action: actions[it.file], when: it.when.trim() }));
    return {
      name: (state.name || '').trim(),
      practised: (plan.practised || '').trim(),
      commitments,
      checkin: plan.checkin ? fmtDate(plan.checkin) : '',
      org: (state.org && state.org.name) || '',
      role: role ? role.label : '',
      tool: o.toolLabel || '',
      country: COUNTRY[state.country] || '',
      rows,
      completedCount: rows.length,
      availableCount: available,
      issued: fmtDate(o.now || new Date().toISOString()),
      url: o.url || '',
    };
  }

  function fileName(name) {
    const slug = (name || 'learner').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'learner';
    return `ai-literacy-certificate-${slug}.pdf`;
  }

  function drawCertificate(jsPDF, d) {
    const doc = new jsPDF({ unit: 'pt', format: 'letter' });
    const W = doc.internal.pageSize.getWidth();
    const H = doc.internal.pageSize.getHeight();
    const M = 56;
    const accent = [47, 91, 234];
    const ink = [29, 29, 31];
    const muted = [95, 99, 104];

    doc.setDrawColor(...accent); doc.setLineWidth(2); doc.rect(28, 28, W - 56, H - 56);
    doc.setLineWidth(0.5); doc.rect(34, 34, W - 68, H - 68);

    let y = 96;
    doc.setFont('helvetica', 'bold'); doc.setFontSize(11); doc.setTextColor(...accent);
    doc.text(`AI LITERACY${d.org ? `  ·  ${d.org.toUpperCase()}` : ''}`, W / 2, y, { align: 'center' });
    y += 40;
    doc.setFontSize(30); doc.setTextColor(...ink);
    doc.text('Certificate of completion', W / 2, y, { align: 'center' });
    y += 44;
    doc.setFont('helvetica', 'normal'); doc.setFontSize(12); doc.setTextColor(...muted);
    doc.text('This certifies that', W / 2, y, { align: 'center' });
    y += 34;
    doc.setFont('helvetica', 'bold'); doc.setFontSize(24); doc.setTextColor(...ink);
    doc.text(d.name || 'Learner', W / 2, y, { align: 'center' });
    doc.setDrawColor(...muted); doc.setLineWidth(0.5); doc.line(W / 2 - 160, y + 10, W / 2 + 160, y + 10);
    y += 36;
    doc.setFont('helvetica', 'normal'); doc.setFontSize(12); doc.setTextColor(...muted);
    const plural = d.completedCount === 1 ? 'session' : 'sessions';
    doc.text(`completed ${d.completedCount} of ${d.availableCount} AI literacy ${plural} in the ${d.role} path.`, W / 2, y, { align: 'center' });
    y += 18;
    const ctx = [d.tool && `Learned in ${d.tool}`, d.country].filter(Boolean).join('  ·  ');
    if (ctx) doc.text(ctx, W / 2, y, { align: 'center' });
    if (d.practised) {
      y += 18;
      const pl = doc.splitTextToSize(`Practised on their own work: ${d.practised}`, W - 2 * M - 40);
      doc.text(pl, W / 2, y, { align: 'center' });
      y += (pl.length - 1) * 14;
    }

    // Sessions table
    y += 40;
    const cols = [{ h: 'Session', x: M, w: 250 }, { h: 'Topic', x: M + 260, w: 140 }, { h: 'Completed', x: M + 410, w: W - 2 * M - 410 }];
    doc.setFont('helvetica', 'bold'); doc.setFontSize(9.5); doc.setTextColor(...muted);
    cols.forEach((c) => doc.text(c.h.toUpperCase(), c.x, y));
    y += 8; doc.setDrawColor(220, 220, 220); doc.line(M, y, W - M, y);
    doc.setFont('helvetica', 'normal'); doc.setFontSize(10); doc.setTextColor(...ink);
    d.rows.forEach((r) => {
      y += 16;
      const cells = [r.session, r.topic, r.completed].map((v, i) => doc.splitTextToSize(v, cols[i].w));
      cells.forEach((lines, i) => doc.text(lines, cols[i].x, y));
      y += (Math.max(...cells.map((l) => l.length)) - 1) * 12 + 6;
      doc.line(M, y, W - M, y);
    });

    // Footer
    doc.setFontSize(9); doc.setTextColor(...muted);
    doc.text(`Issued ${d.issued}`, M, H - 92);
    doc.text(doc.splitTextToSize('Completion is recorded by the learner in their own browser. Lessons are delivered inside the learner\'s approved AI tool, with key facts traced to published sources.', W - 2 * M), M, H - 78);
    if (d.url) doc.text(d.url, M, H - 52);
    if (d.commitments.length) drawPlan(doc, d, { W, H, M, accent, ink, muted });
    return doc;
  }

  // Page 2: the learner's plan, and a check-in for their manager (Kirkpatrick level 3).
  function drawPlan(doc, d, k) {
    const { W, H, M, accent, ink, muted } = k;
    const box = (x, yy) => { doc.setDrawColor(...muted); doc.setLineWidth(0.8); doc.rect(x, yy - 9, 10, 10); };
    doc.addPage();
    doc.setDrawColor(...accent); doc.setLineWidth(2); doc.rect(28, 28, W - 56, H - 56);
    doc.setLineWidth(0.5); doc.rect(34, 34, W - 68, H - 68);

    let y = 84;
    doc.setFont('helvetica', 'bold'); doc.setFontSize(11); doc.setTextColor(...accent);
    doc.text('PUTTING IT INTO PRACTICE', M, y);
    y += 26;
    doc.setFontSize(20); doc.setTextColor(...ink);
    doc.text(`${d.name || 'Learner'}'s AI goals`, M, y);
    y += 20;
    doc.setFont('helvetica', 'normal'); doc.setFontSize(10.5); doc.setTextColor(...muted);
    const intro = doc.splitTextToSize(`The learner chose ${d.commitments.length === 1 ? 'this AI goal' : 'these AI goals'} for their real work. At the check-in, the manager looks for each one in the learner's recent work and marks what they see.`, W - 2 * M);
    doc.text(intro, M, y);
    y += intro.length * 13 + 6;
    if (d.checkin) {
      doc.setFont('helvetica', 'bold'); doc.setTextColor(...ink);
      doc.text(`Check-in with manager: ${d.checkin}`, M, y);
      y += 22;
    }

    d.commitments.forEach((c, i) => {
      doc.setDrawColor(220, 220, 220); doc.setLineWidth(0.5); doc.line(M, y - 8, W - M, y - 8);
      y += 8;
      doc.setFont('helvetica', 'bold'); doc.setFontSize(11.5); doc.setTextColor(...ink);
      const a = doc.splitTextToSize(`${i + 1}. ${c.action}`, W - 2 * M);
      doc.text(a, M, y); y += a.length * 14;
      doc.setFont('helvetica', 'normal'); doc.setFontSize(10.5); doc.setTextColor(...ink);
      const w = doc.splitTextToSize(`When I next ${c.when.replace(/^when i next\s*/i, '')}`, W - 2 * M - 14);
      doc.text(w, M + 14, y + 2); y += w.length * 13 + 10;
      doc.setTextColor(...muted);
      box(M + 14, y); doc.text('Seen', M + 30, y);
      box(M + 74, y); doc.text('Not yet', M + 90, y);
      doc.text('Notes:', M + 150, y);
      doc.line(M + 186, y + 2, W - M, y + 2);
      y += 28;
    });

    doc.setDrawColor(220, 220, 220); doc.line(M, y - 8, W - M, y - 8);
    y += 14;
    doc.setFont('helvetica', 'bold'); doc.setFontSize(11); doc.setTextColor(...ink);
    doc.text('Questions for the check-in', M, y);
    y += 16;
    doc.setFont('helvetica', 'normal'); doc.setFontSize(10.5);
    [
      'Show me a time you used one of these since the training. What happened?',
      'What got in the way, or made it harder than expected?',
      'What would help you keep doing it: time, tools, rules or support?',
    ].forEach((q, i) => {
      const ql = doc.splitTextToSize(`${i + 1}. ${q}`, W - 2 * M - 14);
      doc.text(ql, M + 14, y); y += ql.length * 13 + 4;
    });

    y = Math.max(y + 30, H - 150);
    doc.setDrawColor(...muted); doc.setTextColor(...muted); doc.setFontSize(9.5);
    doc.line(M, y, M + 220, y); doc.line(W - M - 140, y, W - M, y);
    doc.text('Manager', M, y + 13); doc.text('Date', W - M - 140, y + 13);
    doc.setFontSize(9);
    doc.text(doc.splitTextToSize('This plan is the learner\'s own. The certificate shows the sessions were completed; whether the AI goals are in practice is shown by the manager\'s check-in, not by the course.', W - 2 * M), M, H - 78);
    return doc;
  }

  const api = { certificateData, drawCertificate, fileName };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.HCDCertificate = api;
})(typeof window !== 'undefined' ? window : globalThis);
