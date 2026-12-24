# Accuracy check: "What never goes into an AI tool" (r1) and "Give clear instructions" (d1)

Trace run on Dec. 13, 2026, draft version 1, quote first: each claim is tied to a short word-for-word quote from an approved source (see `../sources.md`). What an AI tool says, including the tutor, is never a source. Quotes are kept short; follow the link for the full passage.

## r1: What never goes into an AI tool

| Claim | Fact | Source and place | Quote | Status |
|---|---|---|---|---|
| R1-C1 | F1 | S8, "Attention!" box | "Never input protected, classified or personal information into public generative AI tools." | Traced |
| R1-C2 | F1 | S8, "Attention!" box | "Use these tools only for suitable unclassified information." | Traced |
| R1-C3 | F2 | S1, Overview | "they must protect personal information and sensitive data" | Traced |
| R1-C4 | F3 | S8, do's list | "Understand the terms of use of the tool" | Traced |
| R1-C5 | F3 | S8, do's list | "Set the tool so it does not save your conversations" | Traced |
| R1-C6 | F4 | None | Passwords and logins never go into any AI tool | Program rule: flag |
| R1-C7 | Learn, kind 2 | S8, S1 | "sensitive data" (S1); "protected, classified" (S8). Unannounced plans and internal figures are given as examples of non-public business information | Traced in principle; examples are the program's: flag |
| R1-C8 | F5 | S5 | Same as m1-s1 F6, traced Dec. 12, 2026 | Traced |
| R1-C9 | F6 | S6, S7 | Same as m1-s1 F7, traced Dec. 12, 2026 | Traced |
| R1-C10 | Learn: "a first name and part of a card number can still point to one person" (check question C) | None | Program guidance | Program rule: flag |

Fictional: every name, account number, phone number, member ID, policy number, ID number, login and business plan in the Try step and check questions. The SIN/SSN example 046 454 286 is a widely used sample number, not a real person's.

## d1: Give clear instructions

| Claim | Fact | Source and place | Quote | Status |
|---|---|---|---|---|
| D1-C1 | F1 | S9, support article | "Prompts can include four parts:" goal, context, source, expectations | Traced |
| D1-C2 | F2 | S9, support article | "all that's required is a clear goal" | Traced |
| D1-C3 | F2 | S9, Learn "Write an effective prompt" | "adding context, expectations, and sources can make Copilot's responses more accurate" | Traced |
| D1-C4 | F3 | S10, prompting guide PDF; S12, OpenAI Academy; S13, Anthropic docs | "Persona Task Context Format" (S10); "Outline what you want, who it's for, and why it matters" (S12); "Provide context upfront" (S13) | Traced |
| D1-C5 | F3 | S10, prompting guide PDF | the verb or command "is the most important part of a prompt" | Traced |
| D1-C6 | F4 | S9, Learn "Use effective prompts" | "Iterate based on previous prompts and responses to refine the result." | Traced |
| D1-C7 | F5 | S2 | Same as m1-s2 F1, traced Dec. 10, 2026 | Traced |
| D1-C8 | F6 | S8 | Same as R1-C1 | Traced |
| D1-C9 | Learn: "Without one, the AI fills gaps with confident guesses" | S2 (F5) | Inferred from F5; the example (a date, a phone number) is the program's | Traced in principle: flag |
| D1-C10 | "This works in any tool" | S9, S10, S12, S13 | All four vendors give the same advice in their own words | Traced |

Fictional: the office hours, dates, claims-line hours, statement timing, meeting and plan details.

## Flags for the expert

| Flag | Why | Decision (confirm / correct / remove) | Decided on |
|---|---|---|---|
| R1-C6 | Passwords rule is a program rule with no quote in S1 to S10 | Confirm: keep as program rule | Dec. 13, 2026 |
| R1-C7 | The examples of non-public business information are the program's | Confirm: keep as the program's examples | Dec. 13, 2026 |
| R1-C10 | Partial identifiers guidance is the program's | Confirm: keep as program rule | Dec. 13, 2026 |
| D1-C9 | Example of invented details is inferred from S2, not quoted | Confirm: traced in principle to S2; example is the program's | Dec. 13, 2026 |
| D1-C10 | "Works in any tool": only Microsoft and Google sources traced so far | Correct: OpenAI (S12) and Anthropic (S13) traced and added | Dec. 13, 2026 |

## High-stakes passages to read in full
- r1 Learn step and all three check questions: they set what learners will and won't paste at work.
- r1 track variants: health and government ID examples.

## Decision
All flags decided by Dana Cannam on Dec. 13, 2026. Changed passages (d1 F3 and Learn, n1 F2) traced again the same day. No open flags.

## n1: Agree on how your team uses AI

Trace run on Dec. 13, 2026, draft version 1. Practice built from Dana Cannam's expert input on real mistakes: tool rules that arrive after people already use their own tools, and checks skipped because they feel too slow.

| Claim | Fact | Source and place | Quote | Status |
|---|---|---|---|---|
| N1-C1 | F1 | S11, main release | "78% of AI users are bringing their own tools to work" | Traced |
| N1-C2 | F1 | S11, main release | "putting company data at risk" | Traced |
| N1-C3 | F2 | S11, as reported by CNBC and Fox Business | 52% "reluctant to admit they use them for their most important tasks"; 53% worried it makes them "look replaceable" | Traced; corrected from the regional release, which overstated it |
| N1-C4 | F3 | S8 | Same as R1-C1 | Traced |
| N1-C5 | F4 | S2 | Same as m1-s2 F1 | Traced |
| N1-C6 | F5 | S3, Principle 5 | Same as m1-s1 F5 | Traced |
| N1-C7 | F6 | None | Match the check to the stakes | Expert guidance (Dana): flag |
| N1-C8 | Learn: "People follow rules they helped make" | None | Expert guidance (Dana) | Expert guidance: flag |

The 2024 figures are dated in the lesson as 2024 research. Fictional: the team, its tasks and the draft agreements.

| Flag | Why | Decision | Decided on |
|---|---|---|---|
| N1-C3 | Figure comes from a regional release; confirm against the full Work Trend Index report | Correct: figure fixed to 52% (important tasks) and 53% (look replaceable) | Dec. 13, 2026 |
| N1-C7 | Program rule from expert input, no published source | Confirm: keep as Dana Cannam's expert guidance | Dec. 13, 2026 |
| N1-C8 | Program rule from expert input, no published source | Confirm: keep as Dana Cannam's expert guidance | Dec. 13, 2026 |

## c1: Talk openly about AI with your team

Trace run on Dec. 13, 2026, draft version 1. Built from Dana Cannam's expert input: the productivity paradox, and an open team dialogue that weighs business impact against technical and cultural feasibility. Wrong options confirmed by Dana the same day.

| Claim | Fact | Source and place | Quote | Status |
|---|---|---|---|---|
| C1-C1 | F1 | S11 | Same as N1-C3 (52% and 53%) | Traced |
| C1-C2 | F2 | S2 | Same as m1-s2 F1 | Traced |
| C1-C3 | F3 | S3, Principle 5 | Same as m1-s1 F5 | Traced |
| C1-C4 | F4 | None | The productivity paradox, in Dana's words | Expert guidance: confirmed by Dana, Dec. 13, 2026 |
| C1-C5 | F5 | None | Open dialogue weighing impact against feasibility, in Dana's words | Expert guidance: confirmed by Dana, Dec. 13, 2026 |
| C1-C6 | F6 | None | Say only what's known; find out rather than guess | Program rule: flag |

The lesson never states what any organization has said about AI and jobs; the tutor uses only what the learner reports, or "nothing official yet". Fictional: Sam, the team and the letters.

| Flag | Why | Decision | Decided on |
|---|---|---|---|
| C1-C6 | Program rule with no published source | Confirm: keep as program rule | Dec. 13, 2026 |

## e1 to e3: the executive path

Trace run on Dec. 13, 2026, draft version 1. Built from four Microsoft AB-731 course readings provided by Dana Cannam (S14): North Star vision, AI Initiative Prioritization Matrix, sequencing guardrails, foundational readiness roadmap. Wrong options come from the readings' own lists of executive pitfalls and sequencing errors, confirmed by Dana.

Every key fact in e1, e2 and e3 is a paraphrase of S14, checked against the reading's text on Dec. 13, 2026. No sentence from the readings is copied into a lesson. The readings' own examples (a wealth management firm, a professional services firm with 12 initiatives, a financial services firm's requirements) are not reused; each lesson has its own fictional company, initiatives, figures and issues.

Other sources used: S4 (NAIC model bulletin, as an example regulatory signal in the insurance variant of e1), and Microsoft Learn's "Create business value" and "Evaluate and prioritize AI investments" modules as "Check the tutor" links (checked Dec. 12, 2026).

| Flag | Why | Decision | Decided on |
|---|---|---|---|
| S14 link | The AB-731 course link is still to be added to sources.md | | |

## x1: Create images responsibly (extra session)

Trace run on Dec. 14, 2026, draft version 1. Session scope agreed with Dana Cannam the same day: an extra outside the paths, hidden for Claude (which doesn't create images).

| Claim | Fact | Source and place | Quote or paraphrase | Status |
|---|---|---|---|---|
| X1-C1 | F1 | S1, FASTER principles | "Transparent: identify content that has been produced using generative AI" | Traced |
| X1-C2 | F2 | S2 | Information integrity and intellectual property risks | Traced (paraphrased): confirm wording against the PDF |
| X1-C3 | F3 | S17 | "Users must ensure they have the appropriate rights and permissions to use any uploaded images, including permission from all individuals depicted." | Traced |
| X1-C4 | F4 | S15 | Images include C2PA metadata and SynthID watermarks; Content Credentials "can be lost through everyday actions, such as taking a screenshot"; signals are "not a guarantee that content is accurate, unedited, legally owned" | Traced |
| X1-C5 | F5 | S16 | All Gemini media includes an invisible SynthID watermark; the visible watermark is a setting | Traced |
| X1-C6 | F6 | None | No real likeness, others' brands or named artists; nothing that could pass as real | Program rule: flag |

Fictional: every request, person, product and event in the lesson.

| Flag | Why | Decision | Decided on |
|---|---|---|---|
| X1-C2 | NIST wording paraphrased from a summary; confirm against the PDF | | |
| X1-C6 | Program rule built on F2, no single source | | |

## x2: Oversee AI agents

Trace run on Dec. 23, 2026, draft version 1.

| Claim | Fact | Source and place | Quote | Status |
|---|---|---|---|---|
| X2-C1 | F1 | S18, section 2, "What is agentic AI?" | "systems composed of one or multiple coordinated AI agents" that break down tasks and use external tools | Traced (paraphrased) |
| X2-C2 | F2 | S18, section 5, "Build in resourced human checkpoints"; S19, prevention | "a review/confirmation step in the design" (S18); "fails to independently verify and approve high-impact actions" (S19, a cause) | Traced |
| X2-C3 | F3 | S18, section 4, bounded autonomy, and 5(b); S19, prevention | "tight, explicit parameters that limit data, tools, permissions and scope"; "read-only by default" (S18) | Traced |
| X2-C4 | F4 | S18, section 4 and 5(f) | "Accountability always ultimately rests with the designated human owner" | Traced |
| X2-C5 | F5 | S18, 5(c) and 5(j) | "how issues are escalated and to whom"; "pause and disable mechanism" | Traced |
| X2-C6 | F6 | S18, 5(g); S19, prevention | "Keep logs of tools used, actions taken, approvals given" (S18); logging and monitoring "will not prevent Excessive Agency, but can limit the level of damage caused" (S19) | Traced |
| X2-C7 | F7 | S19, root causes | "excessive functionality"; "excessive permissions"; "excessive autonomy" | Traced (paraphrased in plain words) |
| X2-C8 | Learn: "On its own: reading, summarizing and drafting" | S18, S19 | Read-only by default and approval for actions that change state imply that low-impact, reversible actions can run alone | Traced in principle; confirmed by the expert |

Fictional: the team, the agent, the clients, the refund, the members, the policy and the beneficiary request.

### Flags for the expert
| Flag | Question | Decision | Date |
|---|---|---|---|
| X2-C8 | The "on its own" group is the program's reading of the sources: confirm it fits your clients | Confirmed by Dana: keep | Dec. 23, 2026 |
| X2 criterion | Proposed criterion (5 of 6, both high-impact actions, an escalation named) | Agreed by Dana; still marked for each client sponsor to agree | Dec. 23, 2026 |
