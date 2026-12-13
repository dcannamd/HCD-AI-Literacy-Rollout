# AI Literacy: learn inside your AI tool

Short AI literacy lessons that run inside the AI tool a workplace already approves (Microsoft Copilot, ChatGPT, Google Gemini or Claude). No logins, no tracking: everything stays in the learner's browser.

## How it works
1. **Pick your tool.** An admin can preset it with a company link.
2. **Tell us about your work.** Country, and one task you do often (checked for real personal details before it's used).
3. **Your role.** Frontline, knowledge worker, people manager or executive. Each role has its own path (see `content/paths.json`, mapped from Devlin Peck's role tiers).

The app builds a lesson prompt from a designer-written spec in `content/lessons/core`. The learner pastes it into a new chat, the AI tool tutors them, and they come back to answer one check question, which is never shown to the AI.

## Company links
Admins make one at `/admin`, for example `/?tool=copilot&country=US&industry=insurance-benefits&org=Acme`. Preset values are locked for learners.

## Run it
```
npm install
npm start     # http://localhost:3000
npm test
```
Render: Web Service, build `npm install`, start `npm start`.

## Adding content
- New session: add a spec to `content/lessons/core` (see `content/lessons/_template.md`), then set its `file` in `content/paths.json`. Sessions without a file show as "Coming soon".
- `designNotes` and `execSources` in `paths.json` are notes for the course designer and aren't shown to learners.
