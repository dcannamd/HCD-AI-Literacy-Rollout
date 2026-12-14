// Certificate of completion. Built in the browser from what's saved in this browser:
// nothing is sent anywhere. certificateData() is pure (tested in Node); drawCertificate()
// needs jsPDF, loaded from /vendor/jspdf.umd.min.js.
(function (root) {
  const COUNTRY = { CA: 'Canada', US: 'United States' };

  function fmtDate(iso) {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '';
    return d.toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric' });
  }

  function checkLabel(c) {
    if (!c) return 'Not answered';
    if (c.first) return 'Correct, first try';
    if (c.right) return 'Correct after review';
    return 'Answered, not yet correct';
  }

  // Everything the certificate shows, worked out from the saved state and the role paths.
  function certificateData(state, paths, opts) {
    const o = opts || {};
    const role = paths.roles.find((r) => r.id === state.role);
    const done = state.done || {};
    const checks = state.checks || {};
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
            check: checkLabel(checks[s.file]),
          });
        });
      });
    }
    return {
      name: (state.name || '').trim(),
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

    // Sessions table
    y += 40;
    const cols = [{ h: 'Session', x: M, w: 186 }, { h: 'Topic', x: M + 194, w: 104 }, { h: 'Completed', x: M + 306, w: 96 }, { h: 'Check result', x: M + 408, w: W - 2 * M - 408 }];
    doc.setFont('helvetica', 'bold'); doc.setFontSize(9.5); doc.setTextColor(...muted);
    cols.forEach((c) => doc.text(c.h.toUpperCase(), c.x, y));
    y += 8; doc.setDrawColor(220, 220, 220); doc.line(M, y, W - M, y);
    doc.setFont('helvetica', 'normal'); doc.setFontSize(10); doc.setTextColor(...ink);
    d.rows.forEach((r) => {
      y += 16;
      const cells = [r.session, r.topic, r.completed, r.check].map((v, i) => doc.splitTextToSize(v, cols[i].w));
      cells.forEach((lines, i) => doc.text(lines, cols[i].x, y));
      y += (Math.max(...cells.map((l) => l.length)) - 1) * 12 + 6;
      doc.line(M, y, W - M, y);
    });

    // Footer
    doc.setFontSize(9); doc.setTextColor(...muted);
    doc.text(`Issued ${d.issued}`, M, H - 92);
    doc.text(doc.splitTextToSize('Completion and answers are recorded by the learner in their own browser. Lessons are delivered inside the learner\'s approved AI tool, with key facts traced to published sources.', W - 2 * M), M, H - 78);
    if (d.url) doc.text(d.url, M, H - 52);
    return doc;
  }

  const api = { certificateData, drawCertificate, fileName, checkLabel };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.HCDCertificate = api;
})(typeof window !== 'undefined' ? window : globalThis);
