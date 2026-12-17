// Feedback to the course designer. The app's server passes each report on to a Google Form and
// keeps nothing. Set FEEDBACK_FORM_URL to the form's pre-filled link, with these words as the
// pre-filled answers: CATEGORY, COMMENT, EMAIL, SESSION, TOOL, ROLE, VERSION.
const { detectRedLines } = require('../public/js/redlines.js');

const CATEGORIES = {
  tutor: 'The tutor got something wrong',
  confusing: 'Something was confusing',
  bug: "Something didn't work",
  idea: 'An idea',
};
const KEYS = ['CATEGORY', 'COMMENT', 'EMAIL', 'SESSION', 'TOOL', 'ROLE', 'VERSION'];
const clip = (v, n) => String(v == null ? '' : v).replace(/[\u0000-\u0008\u000b-\u001f]/g, '').trim().slice(0, n);

// Reads the pre-filled link into the form's send address and which entry holds which answer.
function readFormUrl(url) {
  if (!url) return null;
  let u;
  try { u = new URL(url); } catch (e) { return null; }
  if (u.hostname !== 'docs.google.com' || !/\/forms\/d\/e\/[^/]+\//.test(u.pathname)) return null;
  const fields = {};
  for (const [k, v] of u.searchParams) if (k.startsWith('entry.') && KEYS.includes(v)) fields[v] = k;
  if (!fields.CATEGORY || !fields.COMMENT) return null;
  return { action: `https://docs.google.com${u.pathname.replace(/\/viewform$/, '/formResponse')}`, fields };
}

// Checks a report. Returns { ok, data } or { ok: false, error }.
function validate(body, country) {
  const b = body && typeof body === 'object' ? body : {};
  if (!CATEGORIES[b.category]) return { ok: false, error: 'Choose what your feedback is about.' };
  const comment = clip(b.comment, 1000);
  if (comment.length < 3) return { ok: false, error: 'Add a short comment.' };
  const email = clip(b.email, 200);
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, error: 'Check the email address, or leave it empty.' };
  if (detectRedLines(comment, { country: country || 'US' }).length) {
    return { ok: false, error: 'Your comment looks like it has real personal or client details. Remove them and try again.' };
  }
  return {
    ok: true,
    data: {
      CATEGORY: CATEGORIES[b.category], COMMENT: comment, EMAIL: email,
      SESSION: clip(b.session, 80), TOOL: clip(b.tool, 40), ROLE: clip(b.role, 40), VERSION: clip(b.version, 20),
    },
  };
}

function formBody(form, data) {
  const p = new URLSearchParams();
  for (const k of KEYS) if (form.fields[k] && data[k]) p.set(form.fields[k], data[k]);
  return p.toString();
}

module.exports = { CATEGORIES, readFormUrl, validate, formBody };
