---
id: core-d1
module: "Direct AI effectively"
session: "1 of 1"
minutes: 15
status: draft, for expert review
habit: "Give AI a goal, context, source and expectations when asking for a draft"
objective:
  action: "Ask an AI tool for a usable first draft"
  given: "Their own task, a vague prompt and the AI tool their workplace approves"
  will: "Rewrite the prompt with a goal, context, source and expectations"
  criterion: "Proposed, for the client sponsor to agree: the rewrite has at least 3 of the 4 parts, always including the goal, and the learner names which part fixed the weakest output"
  level: apply
  evidence: "product: the prompt and the draft it produced"
key_facts:
  - id: F1
    fact: "A prompt can include four parts: the goal (what you want), the context (why you need it and who it's for), the source (what information to use) and the expectations (how it should respond)."
    source: S9
    status: traced
  - id: F2
    fact: "Only a clear goal is required. Adding context, a source and expectations makes the response more accurate."
    source: S9
    status: traced
  - id: F3
    fact: "Google's guide for Gemini names a similar set (persona, task, context, format) and calls the verb in the task the most important part. OpenAI's guide for ChatGPT says to outline what you want, who it's for and why it matters, starting with an action verb. Anthropic's guide for Claude says to give context up front and say how the output should be formatted."
    source: S10, S12, S13
    status: traced
  - id: F4
    fact: "Refine the result by following up on earlier prompts and responses."
    source: S9
    status: traced
  - id: F5
    fact: "Generative AI can confidently present content that is wrong or false."
    source: S2
    status: traced
  - id: F6
    fact: "Never put protected, classified or personal information into public generative AI tools."
    source: S8
    status: traced
red_lines:
  - "Never put a real person's information, or business information that isn't public, into an AI tool your workplace hasn't approved for it."
---

# Give clear instructions

## Recall
Start from what the learner already does: name back the task they gave (see LEARNER), then ask: "Think of a prompt you've typed into an AI tool, or one you'd use for that task. Roughly what did you type, and how useful was the answer?"

## Learn
A vague prompt gets a vague answer. A clear prompt has up to four parts (F1):
1. **Goal:** what you want, starting with a verb. "Draft", "summarize", "list".
2. **Context:** why you need it, and who it's for.
3. **Source:** what the AI should use, such as notes or a document you paste in. Only what's allowed (F6).
4. **Expectations:** how it should respond: length, format, tone.

Only the goal is required; each part you add makes the answer more accurate (F2). Google, OpenAI and Anthropic give the same advice in their own words (F3), so this works in Copilot, Gemini, ChatGPT and Claude.

The source matters most. Without one, the AI fills gaps with confident guesses, like a date or a phone number that isn't real (F5). And the first answer is a draft: follow up to improve it (F4).

## Try
**Scenario (fictional):** Your office is changing its hours. A colleague typed this prompt and got back a generic email with a made-up start date and a made-up phone number.

**Vague prompt:** "Write an email about the new hours."

**The facts (fictional):** Hours change from 8 a.m. to 4 p.m., to 9 a.m. to 5 p.m. The change starts Monday, March 2. The email goes to customers. The phone line keeps the same number.

**Task, in three steps, one at a time:**

Step 1. Ask:
**Which part is missing that caused the made-up date and phone number?**
1 · Goal
2 · Context
3 · Source
4 · Expectations

Step 2. Ask the learner to rewrite the prompt using the facts above, with all four parts. Then run their prompt yourself, as the AI tool would, and show the draft it produces. Point out which part of their prompt shaped which part of the draft.

Step 3. Ask the learner to write a four-part prompt for their own task (see LEARNER), with made-up details only. Run it, show the draft, then ask:
**Which part made the biggest difference?**
1 · Goal
2 · Context
3 · Source
4 · Expectations

**Real mistake behind the task (not shown to the learner):** People add length or politeness ("please write a detailed email") but leave out the source, so the AI still invents the date and the number. The best answer to Step 1 is Source. Goal is present but weak; Context and Expectations help but don't stop invented facts.

**Feedback:**
- Good answer: the consequence first ("Customers get the right date and the real number, and no one has to send a correction"), then why (F2, F5).
- Common wrong answer, Expectations ("make it longer and more detailed"): the consequence first ("A longer email with the same made-up date, now sounding even more sure"), then why (F5).

### Track variants
- **Insurance: benefits and claims:** Use an email to members about new hours for the claims line. Facts: hours change from 8 to 4, to 8 to 6 on weekdays; starts Monday, March 2; the online claims portal is unchanged.
- **Insurance: life and annuities:** Use a letter to policyowners about when annual statements arrive. Facts: statements now arrive in the first week of February instead of March; they can still be viewed online; nothing else changes.
- **Other industries:** Swap in any short customer notice from the learner's field, with three facts the AI can't guess: a date, a time and a contact method.

## Reflect
Show the learner's own four-part prompt from Step 3 again, then ask: "Which part will you add first the next time you use AI for this task, and why?"

## Check the tutor
Ask the learner to check one thing the tutor said today against a source:
- Microsoft, "Get started writing prompts in Microsoft Copilot": https://support.microsoft.com/microsoft-365-copilot/get-started-writing-prompts-in-microsoft-365-copilot
- Google, "Writing effective prompts" (Gemini): https://workspace.google.com/intl/en_ph/resources/ai/writing-effective-prompts

## Tutor notes
- May adapt: the scenario's channel and wording to the learner's role, and the example facts to their track.
- Must not change: the four parts, the facts given in the scenario, the red line or the key facts.
- When you run the learner's prompt, use only what their prompt gives you. If it has no source, don't fill in the real facts: let the gap show, then point it out.
- If the learner's own prompt contains anything that looks real, stop and ask them to replace it before you run it.

## Check question (planner only, not shown to the AI)
**Situation:** Priya asked an AI tool to "Write a summary of the meeting." It returned a neat summary with action items no one agreed to. What should she change?

**Options:**
- A. Ask again with "please be accurate" added.
- B. Paste her meeting notes and ask for five bullets for her manager, listing only owners and dates that appear in the notes.
- C. Ask for a longer, more detailed summary.

**Answer:** B

**Feedback for each option:**
- A. The AI still has nothing to work from, so it will guess again, just as politely.
- B. Right. A source, an audience and a format leave the AI nothing to invent.
- C. A longer summary from no source means more invented detail, not less.

## Check question (insurance-benefits)
**Situation:** Priya asked an AI tool to "Explain the new dental limit to members." It returned a clear explanation with a dollar amount that isn't in the plan. What should she change?

**Options:**
- A. Ask again with "please be accurate" added.
- B. Paste the plan's dental section and ask for a three-sentence explanation for members, using only amounts that appear in it.
- C. Ask for a friendlier tone.

**Answer:** B

**Feedback for each option:**
- A. The AI still has nothing to work from, so it will guess the amount again.
- B. Right. With the plan text as its source, the AI has no reason to invent an amount.
- C. A friendlier tone makes a wrong amount more convincing, not correct.

## Check question (insurance-life)
**Situation:** Priya asked an AI tool to "Explain annuity surrender charges to a policyowner." It returned a clear explanation with a charge schedule that doesn't match the contract. What should she change?

**Options:**
- A. Ask again with "please be accurate" added.
- B. Paste the contract's surrender section and ask for a plain-language explanation for a policyowner, using only the charges in it.
- C. Ask for a shorter explanation.

**Answer:** B

**Feedback for each option:**
- A. The AI still has nothing to work from, so it will guess the schedule again.
- B. Right. With the contract text as its source, the AI has no reason to invent a schedule.
- C. A shorter explanation can still carry the wrong schedule.
