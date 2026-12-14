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

app.use(express.static(PUBLIC_DIR));
// PDF library for the certificate, served from the installed package (no outside CDN).
app.get('/vendor/jspdf.umd.min.js', (req, res) => res.sendFile(require.resolve('jspdf/dist/jspdf.umd.min.js')));
// Lesson specs and role paths are read-only content, written by the course designer.
app.use('/lesson-specs', express.static(path.join(__dirname, 'content', 'lessons')));
app.get('/paths.json', (req, res) => res.sendFile(path.join(__dirname, 'content', 'paths.json')));

// Admins make a company link here.
app.get('/admin', (req, res) => res.sendFile(path.join(PUBLIC_DIR, 'admin.html')));
app.get('/privacy', (req, res) => res.sendFile(path.join(PUBLIC_DIR, 'privacy.html')));
app.get('/terms', (req, res) => res.sendFile(path.join(PUBLIC_DIR, 'terms.html')));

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
