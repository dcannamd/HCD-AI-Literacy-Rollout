# Lesson specs

Each file in this folder is one 20-minute session, written once by the course designer and delivered by the learner's own approved generative AI tool (Claude, ChatGPT, Microsoft Copilot or Google Gemini).

**The rule that holds everything together:** the designer writes the lesson; the AI only delivers it. The AI may adapt examples to the learner's role and task, coach, and give feedback. It may not add facts, rules, numbers or red lines that are not in the spec.

## Folders

| Folder | What's in it |
|---|---|
| `core/` | The 15 core sessions every learner takes, in order |
| `tracks/` | Industry tracks (first: health insurance), added after the core is tested |
| `checks/` | The accuracy check for each module: every fact traced word for word to an approved source |
| `sources.md` | The approved sources. Nothing else counts as a source, including what an AI "knows" |
| `_template.md` | Copy this to write a new session |

## How a session is built

Every session has the same five parts, in this order:

1. **Recall (2 min):** a question about the last session, answered from memory before anything new is shown. Session 1 recalls what the learner already does.
2. **Learn (5 min):** one new idea, using only the key facts listed in the spec.
3. **Try (10 min):** a practice task with made-up details, built around a real mistake. Most include a planted error.
4. **Reflect (3 min):** one question about the learner's own work.
5. **Check the tutor:** the learner checks one thing the AI said against the source link. This is built into every session on purpose.

The **check question** at the bottom of each spec is not shown to the AI. It's answered in the planner, which keeps progress and the certificate.

## Editing a session

- Change the words freely, but keep the headings: the planner reads them.
- Every key fact needs a source from `sources.md` and a line in the module's accuracy check. A fact without a source is marked `[to confirm with the expert]` and stays out of the lesson until it's confirmed.
- Every scenario is fictional and says so. Never use a real person, company, claim or member.
- Leave `[criterion you set]` until the criterion is agreed with the client or the expert.
