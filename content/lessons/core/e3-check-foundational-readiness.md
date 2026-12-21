---
id: core-e3
module: "Check foundational readiness"
session: "1 of 1"
minutes: 15
status: draft, for expert review
habit: "Ask for evidence that the prerequisites are met before approving the next AI phase"
objective:
  action: "Check prerequisites before authorizing an AI rollout"
  given: "A fictional organization's description before a large AI rollout"
  will: "Identify the showstopper gaps and name a role to own each, and set gate criteria that can be checked"
  criterion: "Agreed with Dana Cannam, Dec. 13, 2026, for the client sponsor to confirm: finds all 3 planted showstoppers, names a role to own each, and picks the measurable gate criterion"
  level: analyze
  evidence: "decisions in a realistic case"
key_facts:
  - id: F1
    fact: "A readiness roadmap is a leadership commitment about what must be true of data, security and governance before a large AI rollout is authorized. It is not a task list."
    source: S14 (Readiness roadmap reading)
    status: traced (paraphrased)
  - id: F2
    fact: "Focus on showstoppers in three areas: data (clean, accessible, classified), security (access permissions fit for AI), and culture and leadership (leaders ready to model responsible use and enforce the rules)."
    source: S14 (Readiness roadmap reading)
    status: traced (paraphrased)
  - id: F3
    fact: "Turn each showstopper into a hard requirement: a measurable condition that must be met before moving from planning to execution."
    source: S14 (Readiness roadmap reading)
    status: traced (paraphrased)
  - id: F4
    fact: "Govern by quality gates, not dates: each phase has pass-or-fail criteria that can be measured, and a feeling such as 'users find it helpful' is not one."
    source: S14 (Readiness roadmap reading)
    status: traced (paraphrased)
  - id: F5
    fact: "At a gate review, ask for evidence that each criterion is met. 'Percent complete' is not evidence; without it, don't release the next phase or its funding."
    source: S14 (Readiness roadmap reading)
    status: traced (paraphrased)
  - id: F6
    fact: "Details about specific products' readiness settings change quickly; check them against the vendor's latest documentation."
    source: S14 (Readiness roadmap reading)
    status: traced (paraphrased)
red_lines:
  - "Never put a real person's information, or business information that isn't public, into an AI tool your workplace hasn't approved for it."
---

# Check foundational readiness

## Recall
Ask from memory: "From your last session: which initiative did you decide to authorize first, and what made it ready?" If they can't recall, ask what "invest in prerequisites first" means. Today is about checking those prerequisites.

## Learn
Before a large AI rollout, decide what must be true first (F1). Look for showstoppers, not every flaw, in three areas (F2):
- **Data:** is the important data clean, accessible and labelled, or would the AI surface years of duplicates and sensitive files?
- **Security:** do access permissions stop people, and the AI, from reaching what they shouldn't?
- **Culture and leadership:** are leaders ready to use it responsibly and hold others to the rules?

Turn each showstopper into a measurable requirement (F3). Then govern by gates, not dates: each phase passes only on criteria you can check (F4), and you ask for evidence, not "percent complete" (F5).

## Try
**Scenario (fictional):** Your company plans to roll out an AI assistant to 2,000 staff next quarter. Your team lists six open issues.

**Part 1, spot the showstoppers:** Show all six, numbered. Ask: "Which of these are showstoppers you must fix before rollout? Type their numbers, like 1, 4." Then give one or two sentences of feedback, consequence first, on any they got wrong.

Issues (fictional):
1. Ten years of shared files have never been labelled; the assistant could surface salary spreadsheets. (Showstopper: data)
2. Staff access permissions haven't been reviewed since 2019; many people can open folders they shouldn't. (Showstopper: security)
3. Half the leadership team hasn't signed the AI acceptable use policy. (Showstopper: culture and leadership)
4. The assistant's welcome screen colours haven't been chosen. (Can wait)
5. Training videos aren't recorded yet; live sessions are booked instead. (Can wait)
6. Some staff would prefer a different AI tool. (Can wait: the team agreement handles it)

Then ask the executive to name a role to own each showstopper (for example, the data owner or CIO, the security lead or CISO, the CEO or executive sponsor).

**Part 2:**
**Which gate criterion should end the pilot?**
1 · "Pilot users feel the tool is helpful."
2 · "The project is 80% complete."
3 · "Passed only when Legal and the security lead sign off the privacy assessment for the pilot group, and an audit shows no unauthorized data access."

**Part 3:**
**At the gate review, the project lead says: "We're on schedule and 90% done. Can we start the full rollout?"**
1 · Approve: it's on schedule.
2 · Ask for evidence that each gate criterion is met before releasing the next phase.
3 · Pause the project indefinitely.

**Best answers (from AB-731, not shown to the learner):** Part 1, issues 1 to 3 are showstoppers. Part 2, option 3 (F4). Part 3, option 2 (F5).

**Feedback:**
- Good answer: the consequence first ("The rollout starts a few weeks later, and nobody finds their manager's salary in an AI answer"), then why.
- Common wrong answer, issue 1 as "can wait": the consequence first ("On day one, the assistant answers a question with someone's salary file"), then why (F2).
- Common wrong answer, Part 3 option 1: the consequence first ("'90% done' can mean the hardest 10% is the security audit"), then why (F5).

### Track variants
- **Insurance: benefits and claims:** Issue 1 becomes unlabelled member files, including health information. Owners include the privacy officer.
- **Insurance: life and annuities:** Issue 1 becomes unlabelled policyowner files, including beneficiary details and government ID numbers.
- **Other industries:** Keep the same three showstoppers in the executive's own setting.

## Reflect
"Which showstopper would you find first in your own organization, and who owns it?" Then: "What's one way you'll visibly follow the AI use policy yourself this month?"

## Check the tutor
Ask the executive to check one thing the tutor said today against the source: Microsoft's AB-731 course reading on drafting a foundational readiness roadmap (in their course materials, if their organization uses it).

## Tutor notes
- May adapt: the company and issues to the executive's sector, keeping the same three showstoppers.
- Must not change: the three areas, the best answers, the red line or the key facts.
- Product-specific readiness settings change quickly; don't name them as current (F6).

## Check question (planner only, not shown to the AI)
**Situation:** At a gate review before a company-wide AI rollout, the project lead reports: "The pilot is 90% complete and on schedule. Can we start the rollout?"

**Options:**
- A. Approve it: the project is on schedule.
- B. Ask for evidence that each gate criterion is met before releasing the next phase and its funding.
- C. Pause the project until next year to be safe.

**Answer:** B

**Feedback for each option:**
- A. "On schedule" says nothing about whether the security and privacy criteria were met.
- B. Right. Gates are passed on evidence, not progress reports.
- C. Pausing without checking the evidence wastes the pilot's work and teaches teams nothing.

## Check question (insurance-benefits)
**Situation:** At a gate review before an AI rollout across claims, the project lead reports: "The pilot is 90% complete and on schedule. Can we start the rollout?"

**Options:**
- A. Approve it: the project is on schedule.
- B. Ask for evidence that each gate criterion is met, including the privacy assessment for member health information, before releasing the next phase.
- C. Pause the project until next year to be safe.

**Answer:** B

**Feedback for each option:**
- A. "On schedule" says nothing about whether member health information is protected.
- B. Right. Gates are passed on evidence, not progress reports.
- C. Pausing without checking the evidence wastes the pilot's work and teaches teams nothing.

## Check question (insurance-life)
**Situation:** At a gate review before an AI rollout across policy services, the project lead reports: "The pilot is 90% complete and on schedule. Can we start the rollout?"

**Options:**
- A. Approve it: the project is on schedule.
- B. Ask for evidence that each gate criterion is met, including the privacy assessment for policyowner data, before releasing the next phase.
- C. Pause the project until next year to be safe.

**Answer:** B

**Feedback for each option:**
- A. "On schedule" says nothing about whether policyowner data is protected.
- B. Right. Gates are passed on evidence, not progress reports.
- C. Pausing without checking the evidence wastes the pilot's work and teaches teams nothing.
