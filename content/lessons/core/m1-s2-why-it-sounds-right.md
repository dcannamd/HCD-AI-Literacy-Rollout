---
id: core-m1-s2
module: "1. What generative AI is, and isn't"
session: "2 of 2"
minutes: 15
status: draft, for expert review
habit: "Check AI drafts against the source before anyone relies on them"
objective:
  action: "Check an AI-written draft before anyone relies on it"
  given: "An AI-written answer and the source document it should match"
  will: "Mark each claim as safe to rely on or needs checking, and find the claims the source doesn't support"
  criterion: "[criterion you set]"
  level: evaluate
  evidence: "decision in a realistic case (spot the error)"
key_facts:
  - id: F1
    fact: "Generative AI can confidently present content that is wrong or false."
    source: S2
    status: traced
  - id: F2
    fact: "This isn't a rare glitch. It's a natural result of how the tools are designed, because they predict likely words."
    source: S2
    status: traced
  - id: F3
    fact: "Answers can include made-up reasons or citations that seem to justify them."
    source: S2
    status: traced
  - id: F4
    fact: "Content can look well developed, credible and reasonable and still be inaccurate."
    source: S1
    status: traced
  - id: F5
    fact: "Accuracy matters most when an output is used for decisions about people, in high-risk situations, or released publicly."
    source: S3
    status: traced (paraphrase of the principle on accuracy)
red_lines:
  - "Never send AI-written content to a member, client or the public without checking every fact, number and name against the source."
---

# Why it sounds right when it's wrong

## Recall
From memory, before anything else: "In one sentence, how does generative AI produce an answer?" A good answer mentions predicting likely words from patterns in its training. If the learner can't recall it, remind them briefly and move on.

## Learn
Because generative AI predicts likely words, it can produce an answer that reads well and is still wrong, and say it confidently (F1, F4). This is a natural result of how it works, not a rare glitch (F2). It can even give reasons or citations that sound convincing and don't exist (F3).

So the confidence of an answer tells you nothing about whether it's right. What matters is whether each claim matches a source you trust. That matters most when the content goes to the public or affects a person (F5).

A quick way to check:
1. Find every fact, number, name and "always" or "never" in the draft.
2. Find each one in the source.
3. Mark it **safe to rely on** (it's in the source) or **needs checking** (it isn't, or it says something different).

## Try
**Scenario (fictional):** A colleague asked an AI tool to draft a short answer for the company website, using the source below. Before it's published, you check it.

**Source (fictional plan excerpt):**
Section 3, Emergency care while travelling. Emergency medical care outside your home country is covered up to $500,000 per trip, for trips of up to 60 days. You must call the Assistance Line within 24 hours of receiving care, or as soon as reasonably possible.

**AI-written draft:**
Good news: emergency care while you travel is always covered. Under Section 4.7 of your plan, there's no limit on emergency costs, and because it's an emergency, you never need to contact us first. Just submit your receipts when you're home.

**Task:** The learner marks each claim as safe to rely on or needs checking, then rewrites the answer so every claim matches the source.

**Planted errors (not shown to the learner):**
- "Section 4.7" is an invented citation (F3). The source is Section 3.
- "No limit" is wrong. The limit is $500,000 per trip, for trips of up to 60 days.
- "Always covered" leaves out the 60-day condition.
- "You never need to contact us" is a convincing-sounding reason that contradicts the source (F3), which requires a call within 24 hours or as soon as reasonably possible.
- "Submit your receipts when you're home" isn't in the source at all. It needs checking, not deleting by default.

**Feedback:**
- Good answer: the consequence first ("A member who trusted the draft might not call within 24 hours, and could have trouble with their claim"), then why (F1, F5).
- Common wrong answer, the learner fixes the dollar limit but misses the invented section number: the consequence first ("A member who looks up Section 4.7 finds nothing, and stops trusting the page"), then why (F3).

### Track variants
- **Insurance: benefits and claims:** Use the scenario as written. It's already set in a benefits provider.
- **Insurance: life and annuities:** Replace the source and draft with these (fictional):
  - Source: "Section 5, Cancelling your annuity. You may cancel within 10 days of receiving your contract for a full refund. After that, a surrender charge applies: 7% in year 1, falling by 1% each year to 0% after year 7."
  - AI-written draft: "You can cancel your annuity anytime for a full refund, as explained in Section 9.2. There are no surrender charges, because annuities are designed to be flexible."
  - Planted errors: the invented Section 9.2; "anytime" drops the 10-day condition; "no surrender charges" is wrong; "designed to be flexible" is a convincing but false reason.
- **Other industries:** Swap in a fictional policy or procedure excerpt from the learner's own field, with the same four kinds of error: an invented citation, a wrong number, a dropped condition, and a convincing but false reason.

## Reflect
"Think of something AI-written you've seen at work, or might soon. Which kind of error from today would be easiest to miss there?"

## Check the tutor
Ask the learner to pick one claim the tutor made today, such as "AI can invent citations", and check it against the source:
- NIST AI 600-1, section 2.2, page 7: https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf

## Tutor notes
- May adapt: the scenario's channel (website, email, call script) to the learner's role, and the wording.
- Must not change: the source excerpt, the planted errors, or the key facts.
- Don't give the answers before the learner tries. If they're stuck, give one hint: "Check every number and every section name against the source."

## Check question (planner only, not shown to the AI)
**Situation:** An AI-drafted staff email says: "Under Section 5.2 of the expense policy, all client meals are reimbursed in full, and no receipts are needed." The policy excerpt you were given says client meals are reimbursed up to $75 a person under Section 3, with receipts required.

**Options:**
- A. Send it. The AI cited a section, so it must have checked.
- B. Fix the amount and send it.
- C. Fix the amount, the section and the receipts claim, then send it.

**Answer:** C

**Feedback for each option:**
- A. A citation can be made up, just like the rest of the answer. Staff would overspend and skip receipts.
- B. Two errors are still in it: the invented section, and the claim that no receipts are needed.
- C. Right. Every number, name and condition now matches the source.

## Check question (insurance-benefits)
**Situation:** An AI-drafted member email says: "Physiotherapy is covered at 100% under Section 2.4, so no receipts are needed." The plan excerpt you were given says physiotherapy is covered at 80% under Section 2, with receipts required.

**Options:**
- A. Send it. The AI cited a section, so it must have checked.
- B. Fix the percentage and send it.
- C. Fix the percentage, the section and the receipts claim, then send it.

**Answer:** C

**Feedback for each option:**
- A. A citation can be made up, just like the rest of the answer. Members would expect full coverage and skip receipts.
- B. Two errors are still in it: the invented section, and the claim that no receipts are needed.
- C. Right. Every number, name and condition now matches the source.

## Check question (insurance-life)
**Situation:** An AI-drafted policyowner email says: "You can withdraw 15% of your annuity's value each year with no charge, as set out in Section 8." The contract excerpt you were given says 10% a year can be withdrawn without a surrender charge, under Section 6, after the first contract year.

**Options:**
- A. Send it. The AI cited a section, so it must have checked.
- B. Fix the percentage and send it.
- C. Fix the percentage, the section and the first-year condition, then send it.

**Answer:** C

**Feedback for each option:**
- A. A citation can be made up, just like the rest of the answer. The policyowner could withdraw too much and pay a charge they didn't expect.
- B. Two errors are still in it: the invented section, and the missing first-year condition.
- C. Right. Every number, name and condition now matches the source.
