require('dotenv').config();
const path = require('path');
const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');

app.use(express.static(PUBLIC_DIR));
// Lesson specs and role paths are read-only content, written by the course designer.
app.use('/lesson-specs', express.static(path.join(__dirname, 'content', 'lessons')));
app.get('/paths.json', (req, res) => res.sendFile(path.join(__dirname, 'content', 'paths.json')));

// Admins make a company link here.
app.get('/admin', (req, res) => res.sendFile(path.join(PUBLIC_DIR, 'admin.html')));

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
