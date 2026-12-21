---
id: core-r1
module: "Use AI responsibly"
session: "1 of 1"
minutes: 20
status: draft, for expert review
habit: "Swap private details for made-up placeholders before pasting into AI"
objective:
  action: "Clean a prompt before sending it to an AI tool"
  given: "A fictional draft prompt built from workplace text, and the rule to use only the AI tool the workplace approves"
  will: "Replace every item that must not go into an AI tool with a made-up placeholder"
  criterion: "Proposed, for the client sponsor to agree: finds all 4 planted items in an 8-line draft, and the cleaned prompt still does the job"
  level: apply
  evidence: "performed task on a realistic prompt"
key_facts:
  - id: F1
    fact: "Never put protected, classified or personal information into public generative AI tools. Use them only for information that is suitable to share."
    source: S8
    status: traced
  - id: F2
    fact: "Organizations that use generative AI tools must protect personal information and sensitive data."
    source: S1
    status: traced
  - id: F3
    fact: "Know the terms of use of the tool you're using, and where you can, set it so it doesn't save your conversations."
    source: S8
    status: traced
  - id: F4
    fact: "Passwords and logins never go into any AI tool."
    source: program rule
    status: program rule, for expert confirmation
  - id: F5
    fact: "US, insurance: benefits and claims track only. Health plans, including health, dental and vision insurers and employer group health plans, must protect members' health information under the HIPAA Privacy Rule, and limit its use to the minimum necessary for the task."
    source: S5
    status: traced
  - id: F6
    fact: "US, insurance: life and annuities track only. Insurers count as financial institutions under the Gramm-Leach-Bliley Act and must protect customers' nonpublic personal information. State insurance regulators enforce this, and many states also require insurers to keep a written information security program."
    source: S6, S7
    status: traced
red_lines:
  - "Never put a real person's information, or business information that isn't public, into an AI tool your workplace hasn't approved for it."
  - "Never type a password or login into any AI tool."
---

# What never goes into an AI tool

## Recall
This is the learner's first session. Start from what they already do: name back the task they gave (see LEARNER), then ask: "When you've used AI for that, or imagine using it, what kind of information would you be tempted to paste in? Describe it in general terms. Don't paste anything real."

## Learn
Before anything goes into an AI tool, check it for four kinds of information that never go in (F1, F2, F4):
1. **A real person's details:** names with anything that identifies them, contact details, account or ID numbers, health or money details.
2. **Business information that isn't public:** plans not yet announced, internal figures, anything marked confidential.
3. **Passwords and logins:** never, in any tool.
4. **Anything your workplace marks protected or classified.**

You can still get the help you need. Swap each item for a made-up placeholder, like [Customer name] or [Account number], and leave out what the AI doesn't need. The AI can write the same reply around a placeholder.

Your workplace's approved tool may be set up to handle some of this safely. Its rules decide what's allowed there. In these lessons, always use made-up details. Know the terms of the tool you use, and turn off saving conversations where you can (F3).

## Try
**Scenario (fictional):** A colleague in customer service drafted this prompt and asks you to check it before they send it to an AI tool.

**Draft prompt (fictional, 8 lines):**
1. Help me write a friendly reply to a customer complaint.
2. The customer is Dana Whitfield, account number 4471-2290.
3. She was charged twice for her March order.
4. Her phone is 604-555-0147 if you need it.
5. To check the refund, log in to the portal as jsmith with password Spring2026!
6. Keep it under 120 words and apologize once.
7. Mention she can reply to this email with questions.
8. Don't mention that we're switching payment companies next month. It isn't announced yet.

**Task:** Open with: "Your task: spot the lines in a colleague's draft prompt that shouldn't go into an AI tool, then decide what to do with each." Then give the scenario and show the whole draft once, numbered.

**Part 1, spot them:** Ask: "Which lines need a change before this goes into an AI tool? Type their numbers, like 2, 5." Then give one or two sentences of feedback, consequence first: name any planted line they missed, and if they flagged a line that's fine, say briefly why it can stay. Don't yet say what to do with each line.

**Part 2, decide:** Go through only the planted lines, one at a time, with these quick replies:

**Line [n]:** [line]
1 · Replace with a placeholder
2 · Remove it

After each answer, give one or two sentences of feedback, consequence first. Then show the cleaned prompt and ask the learner to confirm it still does the job.

**Planted items (not shown to the learner):**
- Line 2: a name with an account number. Replace with [Customer name] and [Account number], or remove the number.
- Line 4: a phone number the reply doesn't need. Remove it.
- Line 5: a password and login. Remove it entirely; no placeholder.
- Line 8: an unannounced business plan. Remove it. The instruction not to mention it still discloses it.
- Lines 1, 3, 6 and 7 are fine to keep.

**Feedback:**
- Good answer: the consequence first ("The reply comes out the same, and nothing about the customer or the company left your hands"), then why (F1, F2).
- Common wrong answer, not spotting line 8 because it says not to mention the plan: the consequence first ("The plan has now been typed into a tool outside the company before it's announced"), then why (F1).
- Common wrong answer, replacing the password with a placeholder: the consequence first ("There's still no reason for a login to be in the prompt; the AI can't use it, and the habit is risky"), then why (F4).

### Track variants
- **Insurance: benefits and claims:** Use a member's claim instead: line 2 "Member Jordan Lee, member ID BX-552190", line 3 "Her physiotherapy claim from March was denied", line 4 "Her diagnosis is a torn rotator cuff, per Dr. Patel's note", line 8 "Don't mention we're changing the physio limit next year." Planted: the name and member ID, the diagnosis and doctor (health information, keep only what the reply needs), the login, and the unannounced change. For US learners, explain with F5.
- **Insurance: life and annuities:** Use a beneficiary change: line 2 "Policyowner Sam Ortiz, policy 7781-0043", line 4 "Her SIN/SSN is 046 454 286", line 5 the same login, line 8 "Don't mention the new surrender schedule we're filing next quarter." For US learners, explain with F6.
- **Other industries:** Keep the same four kinds of planted item: a person's details, an extra contact detail, a login, and unannounced business information.

## Reflect
"For your task, which of the four kinds of information comes up most? What placeholder will you use instead?"

## Check the tutor
Ask the learner to check one thing the tutor said today against the source:
- Government of Canada, "Generative AI in your daily work": https://www.canada.ca/en/government/system/digital-government/digital-government-innovations/responsible-use-ai/generative-ai/generative-ai-your-daily-work.html

## Tutor notes
- May adapt: the scenario's channel and wording to the learner's role, and the placeholder names.
- Must not change: the four kinds of information, the planted items, the red lines or the key facts.
- If the learner shares anything that looks real during the session, stop and ask them to replace it before going on.
- Don't reveal the planted items before the learner answers each line.

## Check question (planner only, not shown to the AI)
**Situation:** Alex wants an AI tool to help summarize a customer call about a late delivery. Which version is safe to send?

**Options:**
- A. "Summarize this call with Maria Chen, order 55120, about her late delivery."
- B. "Summarize this call with [Customer] about a late delivery. Include the promised date and next steps."
- C. "Summarize this call with Maria C., card ending 4421, about her late delivery."

**Answer:** B

**Feedback for each option:**
- A. A real name and order number are now outside the company, and the summary didn't need them.
- B. Right. The summary can be written in full without anything that identifies the customer.
- C. A first name, an initial and part of a card number can still point to one person. Use a placeholder instead.

## Check question (insurance-benefits)
**Situation:** Alex wants an AI tool to help draft a reply to a member about a denied claim. Which version is safe to send?

**Options:**
- A. "Draft a reply to member Jordan Lee, ID BX-552190, about her denied physiotherapy claim for a torn rotator cuff."
- B. "Draft a reply to [Member] about a denied physiotherapy claim. Explain how to appeal and what to include."
- C. "Draft a reply to J. Lee about her denied claim. Her diagnosis is in the attached doctor's note."

**Answer:** B

**Feedback for each option:**
- A. A name, a member ID and a diagnosis are all outside the company now, and the reply needed none of them.
- B. Right. The reply explains the appeal fully without anything that identifies the member or their health.
- C. An initial, a surname and a doctor's note still identify the member and share health information.

## Check question (insurance-life)
**Situation:** Alex wants an AI tool to help explain a beneficiary change form to a policyowner. Which version is safe to send?

**Options:**
- A. "Explain the beneficiary change form to Sam Ortiz, policy 7781-0043. Her SIN/SSN is 046 454 286."
- B. "Explain our beneficiary change form to a policyowner in plain language, step by step."
- C. "Explain the beneficiary change form to S. Ortiz, policy ending 0043."

**Answer:** B

**Feedback for each option:**
- A. A name, a policy number and a government ID number are now outside the company, and the explanation needed none of them.
- B. Right. The explanation works for any policyowner, so nothing personal is needed.
- C. An initial, a surname and part of a policy number can still identify one person.
