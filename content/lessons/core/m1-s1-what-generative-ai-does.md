---
id: core-m1-s1
module: "1. What generative AI is, and isn't"
session: "1 of 2"
minutes: 15
status: draft, for expert review
habit: "Use AI on tasks that suit it, and keep it off tasks that don't"
objective:
  action: "Decide which work tasks to try with generative AI"
  given: "A short list of real tasks from the learner's own job"
  will: "Sort each task into good fit for AI, use AI with care, or not a fit for AI"
  criterion: "[criterion you set]"
  level: apply
  evidence: "decision in a realistic case (sorting)"
key_facts:
  - id: F1
    fact: "Generative AI is a type of AI that produces new content, such as text, images, audio and code."
    source: S1
    status: traced
  - id: F2
    fact: "It works by predicting the next word, or piece of a word, based on patterns in the data it was trained on. It is not looking up a verified answer."
    source: S2
    status: traced
  - id: F3
    fact: "Its content can be out of date, depending on the period its training data covers."
    source: S1
    status: traced
  - id: F4
    fact: "Where an AI output is used to make or help make a decision about a person, accuracy matters most."
    source: S3
    status: traced (matches S3, Principle 8, checked Dec. 12, 2026)
  - id: F5
    fact: "Accountability for decisions rests with the organization, not with any automated system. People affected should be able to ask for a human review."
    source: S3
    status: traced (S3, Principle 5)
  - id: F6
    fact: "US, insurance: benefits and claims track only. Health plans, including health, dental and vision insurers and employer group health plans, must protect members' health information under the HIPAA Privacy Rule, and limit its use to the minimum necessary for the task."
    source: S5
    status: traced
  - id: F7
    fact: "US, insurance: life and annuities track only. Insurers count as financial institutions under the Gramm-Leach-Bliley Act and must protect customers' nonpublic personal information. State insurance regulators enforce this, and many states also require insurers to keep a written information security program."
    source: S6, S7
    status: traced
red_lines:
  - "Don't put personal information into a generative AI tool your workplace hasn't approved for it."
  - "A person, not the AI, makes and stays accountable for any decision about a person, such as approving or denying a claim."
---

# What generative AI does, and where it fits

## Recall
Start with the task the learner already gave (see LEARNER). Don't ask for a new one. Name it back in one sentence, for example: "You said you often [task]. We'll use that today." Make clear nothing they say is reported to anyone, then go straight to Learn.

Only if no task was given, ask: "What's one task you do often that you'd like help with?"

## Learn
Generative AI produces new content, such as text, images, audio and code (F1). It does this by predicting the next word, based on patterns in its training data (F2). That makes it good at drafting, rewording, summarizing and brainstorming. It also explains its limits: it isn't looking up a verified answer, and what it learned can be out of date (F3).

A simple rule of thumb follows:
- **Good fit for AI:** a first draft you'll review, where you know the subject well enough to spot a mistake.
- **Use AI with care:** anything that depends on current or company-specific information. Give it the document, and check the result against it.
- **Not a fit for AI:** a decision about a person, or anything you can't check (F4).

## Try
**Scenario (fictional):** You're on a small operations team. Your manager asks which tasks the team should try with the company's approved AI tool.

**Task:** Build a list of four tasks: the learner's own task (from LEARNER) first, then the three below (or the track variant's three). Don't ask the learner for more tasks.

Show ONE task at a time, with these quick replies, so the learner can answer with just a number:

**Task 1 of 4:** [task]
Should you use AI for this?
1 · Good fit for AI
2 · Use AI with care
3 · Not a fit for AI

After each answer, give one or two sentences of feedback (consequence first), then show the next task. The learner can add a reason, but don't require one.

**Tasks the tutor can add:**
- Draft a friendly reminder email about a team deadline.
- Summarize this year's updated policy document.
- Decide which of two job applicants to interview.

**Real mistake behind the planted task:** People treat "summarize the updated policy" as a good fit for AI. It's use AI with care: the tool may not have the current version (F3), so the learner must give it the document and check the summary against it.

**Feedback:**
- Good answer: the consequence first ("If you hadn't given it the new policy, the summary could have described last year's rules"), then why (F3).
- Common wrong answer, applicant decision as "use AI with care": the consequence first ("A person's job chance would rest on a tool predicting words"), then why (F4). Drafting interview questions would be a good fit for AI; the decision isn't.

### Track variants
- **Insurance: benefits and claims:** You're on a group benefits team. The tasks the tutor can add are:
  - Draft a plain-language explanation of a change to dental coverage, for members.
  - Summarize this year's updated plan booklet.
  - Decide whether a member's claim should be paid.

  The claim decision is not a fit for AI (F4). The booklet summary is use AI with care (F3).
- **Insurance: life and annuities:** You're on a policy service team. The tasks the tutor can add are:
  - Draft a plain-language explanation of how to update a beneficiary, for policyowners.
  - Summarize this year's updated product guide.
  - Decide whether an applicant should be approved for coverage.

  The coverage decision is not a fit for AI (F4). The product guide summary is use AI with care (F3).

## Reflect
First show a short recap of the sort, one line per task, so the learner doesn't have to scroll back:

**Your four tasks**
1. [task]: [best category]
2. [task]: [best category]
3. [task]: [best category]
4. [task]: [best category]

Then ask: "Which of these would you try first this week, and what would you check before using the result?"

## Check the tutor
Ask the learner to check one thing the tutor said today, such as how generative AI produces its answers, against the source:
- NIST AI 600-1, section 2.2, page 7: https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf

## Tutor notes
- May adapt: the scenario's team and tasks to the learner's role, and the wording.
- Must not change: the key facts, the red lines, or the three categories and their wording.
- If the learner mentions real names, client details or personal information, stop and ask them to replace those with made-up details.
- For a learner in the United States on an insurance track, explain the personal-information red line with F6 (benefits and claims) or F7 (life and annuities). Don't use F6 or F7 for anyone else.
- When explaining why a decision about a person is not a fit for AI, use F4 and F5.

## Check question (planner only, not shown to the AI)
**Situation:** Sam works on an operations team (fictional). He wants to use the company's approved AI tool to save time this week.

**Options:**
- A. Ask it to decide which of two job applicants to interview, then review its pick.
- B. Ask it to draft a friendly reminder email about a team deadline, then review it before sending.
- C. Ask it to summarize this year's updated travel policy from memory, without giving it the policy.

**Answer:** B

**Feedback for each option:**
- A. A person's job chance would rest on predicted words, and reviewing its pick doesn't change who decided. Decisions about people stay with people.
- B. Right. It's a first draft on a topic he knows, and he reviews it before it goes out.
- C. The tool may not have this year's policy, so it could describe old rules confidently. Give it the policy, then check the summary against it.

## Check question (insurance-benefits)
**Situation:** Priya works in member services for a benefits provider (fictional). She wants to use the company's approved AI tool to save time this week.

**Options:**
- A. Ask it to decide which of today's claims to approve, then spot-check a few.
- B. Ask it to draft a reply to a member's general question about how to submit a claim, then review it before sending.
- C. Ask it to explain this month's new coverage rules from memory, without giving it the rules.

**Answer:** B

**Feedback for each option:**
- A. A decision about a person rests on predicted words, and a spot-check won't catch every wrong one. Claim decisions stay with people.
- B. Right. It's a first draft on a topic she knows, and she reviews it before it goes out.
- C. The tool may not have this month's rules, so it could describe old ones confidently. Give it the document, then check the answer against it.

## Check question (insurance-life)
**Situation:** Marcus works on a policy service team at a life insurer (fictional). He wants to use the company's approved AI tool to save time this week.

**Options:**
- A. Ask it to decide which pending applications to approve, then review the ones it flags.
- B. Ask it to draft a reply to a policyowner's general question about how to update a beneficiary, then review it before sending.
- C. Ask it to explain this year's new product rules from memory, without giving it the product guide.

**Answer:** B

**Feedback for each option:**
- A. A coverage decision about a person would rest on predicted words, and reviewing only the flagged ones misses the rest. Those decisions stay with people.
- B. Right. It's a first draft on a process he knows, and he reviews it before it goes out.
- C. The tool may not have this year's rules, so it could describe old ones confidently. Give it the guide, then check the answer against it.
