require('dotenv').config();
const path = require('path');
const express = require('express');
const helmet = require('helmet');

const app = express();
const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');

// Standard security headers (content security policy, no framing by other sites, HTTPS only, and so on).
// Scripts and styles may only come from this app. To embed the app in an iframe on another site,
// add that site to frame-ancestors below.
app.disable('x-powered-by');
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'"],
      styleSrc: ["'self'"],
      imgSrc: ["'self'", 'data:'],
      connectSrc: ["'self'"],
      frameAncestors: ["'self'", 'https://danacannamdesign.com', 'https://www.danacannamdesign.com', 'https://*.framer.app', 'https://*.framer.website'],
      formAction: ["'self'"],
      objectSrc: ["'none'"],
      baseUri: ["'self'"],
    },
  },
  // Allow framing per frame-ancestors above instead of blocking all framing.
  frameguard: false,
  referrerPolicy: { policy: 'no-referrer' },
}));

app.set('trust proxy', 1); // Render sits behind one proxy
app.use(express.static(PUBLIC_DIR));
// PDF library for the certificate, served from the installed package (no outside CDN).
app.get('/vendor/jspdf.umd.min.js', (req, res) => res.sendFile(require.resolve('jspdf/dist/jspdf.umd.min.js')));
// Lesson specs and role paths are read-only content, written by the course designer.
app.use('/lesson-specs', express.static(path.join(__dirname, 'content', 'lessons')));
// Team prompts for each client, reviewed by the course designer (content/clients/<team>.json).
app.use('/clients', express.static(path.join(__dirname, 'content', 'clients'), { extensions: false, index: false }));
app.get('/paths.json', (req, res) => res.sendFile(path.join(__dirname, 'content', 'paths.json')));

// Admins make a company link here.
app.get('/admin', (req, res) => res.sendFile(path.join(PUBLIC_DIR, 'admin.html')));
app.get('/privacy', (req, res) => res.sendFile(path.join(PUBLIC_DIR, 'privacy.html')));
app.get('/terms', (req, res) => res.sendFile(path.join(PUBLIC_DIR, 'terms.html')));

// Feedback to the course designer: checked here, passed on to a Google Form, never stored.
const feedback = require('./lib/feedback');
const FEEDBACK_FORM = feedback.readFormUrl(process.env.FEEDBACK_FORM_URL);
const recent = new Map(); // ip -> times, to limit each visitor to a few reports in 10 minutes
app.post('/api/feedback', express.json({ limit: '8kb' }), async (req, res) => {
  if (!FEEDBACK_FORM) return res.status(503).json({ error: 'not-configured' });
  const now = Date.now();
  const times = (recent.get(req.ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  if (times.length >= 5) return res.status(429).json({ error: 'Thanks, we have your feedback. Try again in a few minutes.' });
  const check = feedback.validate(req.body, req.body && req.body.country);
  if (!check.ok) return res.status(400).json({ error: check.error });
  check.data.VERSION = require('./package.json').version;
  try {
    const r = await fetch(FEEDBACK_FORM.action, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: feedback.formBody(FEEDBACK_FORM, check.data),
      redirect: 'manual',
      signal: AbortSignal.timeout(8000),
    });
    if (r.status >= 400) throw new Error(`form ${r.status}`);
    times.push(now); recent.set(req.ip, times);
    res.json({ ok: true });
  } catch (e) {
    console.error('feedback send failed:', e.message);
    res.status(502).json({ error: 'not-sent' });
  }
});

// Render uses this to check the app is up.
app.get('/health', (req, res) => {
  res.json({ status: 'ok', version: require('./package.json').version });
});

app.use((req, res) => {
  res.status(404).sendFile(path.join(PUBLIC_DIR, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`AI Literacy app running on http://localhost:${PORT}`);
});
