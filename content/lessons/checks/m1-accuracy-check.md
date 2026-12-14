# Accuracy check: Module 1, sessions 1 and 2

Draft: core-m1-s1 and core-m1-s2, version 1 | Trace run: Dec. 10, 2026 | Flags decided by: Dana Cannam, course designer and expert | Approved sources, and nothing else counts: S1, S2, S3 in `../sources.md`

## Claim trace

| No. | Claim as written | Place | Supporting quote | Source and place | Status |
|---|---|---|---|---|---|
| C1 | Generative AI produces new content, such as text, images, audio and code | m1-s1 F1 | "Generative AI is a type of AI that produces content such as text, audio, code, videos and images." | S1, "What is generative AI?" | Traced |
| C2 | It works by predicting the next word, based on patterns in its training data | m1-s1 F2 | "LLMs ... predict the next token or word in a sentence or phrase." Outputs "approximate the statistical distribution of their training data." | S2, section 2.2, p. 7 | Traced |
| C3 | Content can be out of date, depending on the training period | m1-s1 F3 | "Content might be out of date, depending on the time period the training data covers." | S1, "Potential issues and best practices", c. Quality | Traced |
| C4 | Accuracy matters most for decisions about people, high-risk uses, or public release | m1-s1 F4, m1-s2 F5 | Principle 8 (Accuracy): outputs should be accurate enough for their purpose, especially when used to make or assist decisions about individuals, in high-risk contexts, or released publicly | S3, Principle 8 | Traced (paraphrase: confirm the exact wording on the page) |
| C5 | Generative AI can confidently present wrong or false content | m1-s2 F1 | "generate and confidently present erroneous or false content in response to prompts" | S2, section 2.2, p. 7 | Traced |
| C6 | This is a natural result of how the tools are designed | m1-s2 F2 | "a natural result of the way generative models are designed" | S2, section 2.2, p. 7 | Traced |
| C7 | Answers can include made-up reasons or citations | m1-s2 F3 | "GAI outputs may also include confabulated logic or citations that purport to justify or explain the system's answer." | S2, section 2.2, p. 7 | Traced |
| C8 | Content can look credible and still be inaccurate | m1-s2 F4 | "can produce content that appears to be well developed, credible and reasonable but that is in fact inaccurate" | S1, "Potential issues and best practices", c. Quality | Traced |
| C9 | Don't put personal information into an unapproved tool | m1-s1 red lines | "Public servants must not input personal information into publicly available online generative AI tools." S3, Principle 7, says to use de-identified information in prompts where possible | S1, "Privacy considerations"; S3, Principle 7 | Traced, adapted for private-sector clients |
| C10 | Don't let generative AI make a decision about a person | m1-s1 red lines | No direct quote. S3, Principle 8, stresses accuracy for decisions about individuals; S3, Principle 4, says people should be told when AI is part of a decision | S3, Principles 4 and 8 | **Untraced as a rule.** It's a program design choice, not a quote. The expert confirms it, or the client's AI use guide states it |

## Examples, cases, names and figures

| Item | Place | Real or fictional | Flag |
|---|---|---|---|
| Operations team scenario and tasks | m1-s1 Try | Fictional | None |
| Group benefits team and dental coverage change | m1-s1 track variant | Fictional | None |
| Priya, member services | m1-s1 check question | Fictional | None |
| Plan excerpt: Section 3, $500,000 per trip, 60 days, 24-hour call | m1-s2 Try | Fictional | Marked fictional in the lesson. Keep it clearly invented so no one mistakes it for a real plan |
| Physiotherapy 80%, Section 2 | m1-s2 check question | Fictional | None |

## Flags for the expert

| Flag | Why | Decision (confirm / correct / remove) | Decided on |
|---|---|---|---|
| C4 | Paraphrase of S3. Confirm the wording on the page | Confirm. Checked against S3, Principle 8: decisions about individuals, high-risk contexts, public release | Dec. 12, 2026 |
| C10 | A program rule, not a sourced fact | Correct. Reworded to "A person, not the AI, makes and stays accountable for any decision about a person", traced to S3, Principle 5 (accountability rests with the organization, not an automated system) and Principle 8. New fact F5. Same change to m0 L6 | Dec. 12, 2026 |
| Health insurance in the US | S1 and S3 are Canadian. The US track needs its own privacy source (for example, HIPAA guidance) before launch | Correct. Sources by track: S5 (HIPAA) for benefits and claims, S6 (GLBA) and S7 (NAIC #668) for life and annuities. New facts F6 and F7, US learners only | Dec. 12, 2026 |

## Decision
Trace run on Dec. 10, 2026, version 1. All three flags decided by Dana Cannam on Dec. 12, 2026. Changed passages (m1-s1 F4 to F7 and red lines, m0 red lines) traced again the same day. No open flags.

## Addendum: leader session (core-m0-leaders), Dec. 11, 2026

| No. | Claim as written | Place | Supporting quote | Source and place | Status |
|---|---|---|---|---|---|
| L1 | Generative AI can confidently present wrong or false content | m0 F1 | As C5 | S2, section 2.2, p. 7 | Traced |
| L2 | Answers can include made-up reasons or citations | m0 F2 | As C7 | S2, section 2.2, p. 7 | Traced |
| L3 | Accuracy matters most for decisions about people, high-risk uses, or public release | m0 F3 | As C4 | S3, Principle 8 | Traced (paraphrase) |
| L4 | Insurers are expected to maintain a written AI program | m0 F4 | Insurers "are expected to develop, implement, and maintain a written program (an "AIS Program")" | S4, section 3, Regulatory Guidance and Expectations | Traced. Applies where a state has adopted the bulletin |
| L5 | The program includes ongoing training and supervision of staff, with senior management accountable to the board | m0 F5 | "Development and implementation of ongoing training and supervision of personnel." "with senior management accountable to the board or an appropriate committee of the board" | S4, AIS Program Guidelines 2.3(e) and 1.3 | Traced |
| L6 | Never let AI-assisted work drive a decision about a person without a named person accountable | m0 red lines | No direct quote | S3, Principles 4 and 8; S4, 1.3 (accountability) | **Program rule**, as C10. Expert to confirm |
