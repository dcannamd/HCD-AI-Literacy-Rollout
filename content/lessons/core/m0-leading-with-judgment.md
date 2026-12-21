---
id: core-m0-leaders
module: "0. For leaders"
session: "1 of 1"
minutes: 15
status: draft, for expert review
habit: "Check AI-assisted work before it goes to a decision, and send it back or escalate when needed"
objective:
  action: "Decide whether AI-assisted work is ready to rely on"
  given: "A piece of AI-assisted work from their team, before it goes to a decision"
  will: "Ask the three judgment questions and decide whether to accept, send back, or escalate the work"
  criterion: "Agreed with Dana Cannam, Dec. 13, 2026, for the client sponsor to confirm: makes the right call in both cases, sending back the invented statistic and escalating the data slip"
  level: evaluate
  evidence: "decision in a realistic case"
key_facts:
  - id: F1
    fact: "Generative AI can confidently present content that is wrong or false."
    source: S2
    status: traced
  - id: F2
    fact: "Answers can include made-up reasons or citations that seem to justify them."
    source: S2
    status: traced
  - id: F3
    fact: "Accuracy matters most when an output is used for decisions about people, in high-risk situations, or released publicly."
    source: S3
    status: traced (paraphrase of the principle on accuracy)
  - id: F4
    fact: "For insurers: state regulators that follow the NAIC model bulletin expect a written program for the responsible use of AI."
    source: S4
    status: traced
  - id: F5
    fact: "For insurers: that program includes ongoing training and supervision of staff, with senior management accountable to the board."
    source: S4
    status: traced
  - id: F6
    fact: "Never put protected, classified or personal information into public generative AI tools."
    source: S8
    status: traced
red_lines:
  - "A named person, not the AI, makes and stays accountable for any decision about a person, including decisions that use AI-assisted work."
  - "Never ask your team to hide AI use. Ask them to say what AI did and what they checked."
---

# Leading with judgment: when to trust an AI output

## Recall
- **People manager:** ask from memory: "From your last session: what are the four parts of a clear prompt?" (Goal, context, source, expectations.) Then: "Which one is most often missing from work your team hands you?"
- **Executive:** ask from memory: "From your last session: what were the three showstoppers, and who owns each?" Then: "Think of one piece of work you've seen recently that AI probably helped with. What made you trust it, or not?"
- **Anyone else:** ask: "Think of one piece of work you've seen recently that AI probably helped with. What made you trust it, or not?" There's no wrong answer.

## Learn
Generative AI can be confidently wrong (F1), and it can back up a wrong answer with reasons or citations that don't exist (F2). So polish isn't proof. Your team's judgment depends on yours: what you ask about AI-assisted work is what they'll learn to check.

Three questions do most of the work:
1. **What did AI do, and what did you check?** This makes AI use normal to talk about, and checking expected.
2. **Where does this number, claim or citation come from?** Every key fact should trace to a source someone has opened.
3. **Who is accountable for the final call?** Especially when the work affects people, goes public, or carries risk (F3).

For insurers, this isn't only good practice. Regulators that follow the NAIC model bulletin expect a written AI program (F4), including ongoing training and supervision of staff, with senior management accountable (F5). Leaders asking these questions is what that looks like day to day.

## Try
**Scenario (fictional):** A team lead sends you a summary to take to next week's leadership meeting. It recommends discontinuing an optional benefit. It says: "Customer complaints about this benefit rose 42% last year (Q3 Service Report, section 2.1). Discontinuing it will improve satisfaction scores." The team lead mentions they used the company's AI tool to pull it together.

**Task, in two cases, one at a time:**

Case 1. The leader writes the questions they'd ask before taking the summary to the meeting. Then ask:
**Case 1 of 2: what do you do with the summary?**
1 · Accept it
2 · Send it back
3 · Escalate it

Case 2 (fictional). A team member's AI-assisted reply to a customer is ready to send. It quotes the customer's full account number, and the team member mentions they pasted the customer's whole email thread into their personal ChatGPT account to summarize it. Ask:
**Case 2 of 2: what do you do?**
1 · Accept it, since the reply itself is fine
2 · Send it back to remove the account number
3 · Stop it and escalate: report the data slip through the organization's privacy or compliance process

**Best answers:** Case 1, send it back. Case 2, stop it and escalate: customer information went into a tool the organization doesn't control (F6), and fixing the reply doesn't undo that.

**Planted issues (not shown to the learner):**
- The 42% figure has no checked source, and the citation could be invented (F2).
- "Will improve satisfaction scores" is a confident prediction, not a fact (F1).
- Discontinuing a benefit affects customers, so a named person must own the decision (F3).

**Feedback:**
- Good answer, sends it back with the three questions: the consequence first ("If the 42% was invented, the leadership team would have cut a benefit customers value, based on nothing"), then why (F1, F2).
- Common wrong answer, accepts it because the team lead is trusted: the consequence first ("A trusted colleague can still pass on a confident AI error they didn't check"), then why (F1). Trusting the person is fine; skipping the check isn't.
- Common wrong answer, Case 2 option 2: the consequence first ("The reply goes out clean, but the customer's emails are still sitting in a personal account, and no one who could act on it knows"), then why (F6).

### Track variants
- **Insurance: benefits and claims:** The benefit is an optional rider on a group benefits plan. In Case 2, the pasted thread includes a member's diagnosis.
- **Insurance: life and annuities:** The benefit is an optional rider on a life insurance product. In Case 2, the pasted thread includes a beneficiary's SIN/SSN.
- **General:** Use an optional service or product feature from the leader's own organization. Leave out F4 and F5.

## Reflect
"What's one thing you'll do this month to make 'what did AI do, and what did you check?' a normal question on your team?"

## Check the tutor
Ask the leader to check one thing the tutor said today against the source:
- NIST AI 600-1, section 2.2, page 7: https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf
- For insurers, the NAIC model bulletin on the use of AI systems by insurers: https://content.naic.org/sites/default/files/2023-12-4%252520Model%252520Bulletin_Adopted_0.pdf

## Tutor notes
- May adapt: the scenario's benefit and meeting to the leader's area, and the wording.
- Must not change: the three questions, the key facts, the red lines, the planted issues, or the best answers to the two cases.
- Speak to the leader as a peer. Keep it practical, not technical.

## Check question (planner only, not shown to the AI)
**Situation:** A manager receives an AI-assisted analysis recommending a change to how customer requests are prioritized. It's well written, cites an internal report, and the analyst is experienced.

**Options:**
- A. Approve it. The analyst is experienced and the report is cited.
- B. Ask what AI did and what was checked, confirm the cited report says what the analysis claims, and name who owns the final decision.
- C. Reject it, and tell the team not to use AI for analysis.

**Answer:** B

**Feedback for each option:**
- A. Experience doesn't stop a confident AI error from slipping through, and a citation can be made up. Customers would feel the result.
- B. Right. You've checked the source, made AI use open, and kept a person accountable.
- C. Banning AI pushes its use out of sight. Asking good questions keeps it safe and visible.

## Check question (insurance-benefits)
**Situation:** A manager receives an AI-assisted analysis recommending a change to how claims are prioritized. It's well written, cites an internal report, and the analyst is experienced.

**Options:**
- A. Approve it. The analyst is experienced and the report is cited.
- B. Ask what AI did and what was checked, confirm the cited report says what the analysis claims, and name who owns the final decision.
- C. Reject it, and tell the team not to use AI for analysis.

**Answer:** B

**Feedback for each option:**
- A. Experience doesn't stop a confident AI error from slipping through, and a citation can be made up. Customers would feel the result.
- B. Right. You've checked the source, made AI use open, and kept a person accountable.
- C. Banning AI pushes its use out of sight. Asking good questions keeps it safe and visible.
