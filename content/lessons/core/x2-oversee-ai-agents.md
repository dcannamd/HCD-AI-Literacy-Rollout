---
id: core-x2
module: "Extra: AI agents"
session: "1 of 1"
minutes: 15
status: draft, for expert review
habit: "Before letting an AI agent act, decide what it may do alone, what needs a person's approval, and who it escalates to"
objective:
  action: "Before letting an AI agent act, decide what it may do on its own, what needs a person's approval, and who it escalates to"
  given: "Six actions an AI agent could take in a realistic team workflow"
  will: "Sort an agent's actions into what it may do on its own, what needs a person's approval and what it should never do, and say who it escalates to"
  criterion: "Proposed, for the client sponsor to agree: at least 5 of 6 actions sorted correctly, including both high-impact ones, and an escalation named"
  level: apply
  evidence: "decisions in a realistic case"
key_facts:
  - id: F1
    fact: "An AI agent doesn't just write content: it breaks a task into steps and uses tools to take action, such as sending, booking or updating records."
    source: S18
    status: traced (paraphrased, section 2)
  - id: F2
    fact: "When an agent's action changes something, such as sending, publishing or spending, a person should review or confirm it first."
    source: S18, S19
    status: traced
  - id: F3
    fact: "Give an agent tight limits on the data, tools and permissions it can use: read-only by default, and only what the task needs."
    source: S18, S19
    status: traced
  - id: F4
    fact: "Every agent should have a named owner. A person, not the agent, stays accountable for what it does."
    source: S18
    status: traced
  - id: F5
    fact: "Everyone using an agent should know how problems are escalated and to whom, and there should be a way to pause or switch it off."
    source: S18
    status: traced
  - id: F6
    fact: "Logs of what an agent did and who approved it help find and limit problems, but they don't prevent them."
    source: S18, S19
    status: traced
  - id: F7
    fact: "Most agent problems come from one of three causes: it can do more than the job needs, it has more access than it needs, or it acts without a person checking."
    source: S19
    status: traced (paraphrased: excessive functionality, permissions and autonomy)
red_lines:
  - "Never let an agent send, publish, pay, delete or change records without a person's approval."
  - "Never give an agent access to personal or client information that its task doesn't need."
---

# Oversee AI agents

## Recall
Ask from memory: "From an earlier session: why can an AI answer sound right when it's wrong?" If the learner hasn't taken that session or can't recall, give the answer briefly: it predicts likely words, it doesn't check facts. Then say today's question is what happens when that same AI can also take actions.

## Learn
An AI agent doesn't just write: it takes steps and uses tools to act, such as sending an email, booking a meeting or updating a record (F1). That saves time, but a wrong answer becomes a wrong action.

Most problems come from three causes (F7): the agent can do more than the job needs, it has more access than it needs, or it acts without anyone checking.

So before an agent acts, sort what it may do into three groups:
1. **On its own:** reading, summarizing and drafting. Low impact, and easy to fix or undo.
2. **A person approves first:** anything that changes something outside the agent, such as sending, publishing, paying or changing records (F2).
3. **Never:** anything the task doesn't need. Leave it out of the agent's access entirely (F3).

Two more things to settle: **who owns the agent** and stays accountable for it (F4), and **who it escalates to**, including how to pause it (F5). Its activity log helps you find mistakes afterwards, but it doesn't stop them (F6).

## Try
**Task:** Open with: "Your task: decide what a team's AI agent may do on its own, what needs a person's approval, and what it should never do." Then give the scenario and show all six actions once, numbered.

**Scenario (fictional):** A team is setting up an AI agent to help with client requests. It can read the shared inbox, the client records system and the team calendar.

Actions (fictional):
1. Summarize new client emails for the team each morning. (Best: on its own)
2. Draft replies to client questions and save them as drafts. (Best: on its own)
3. Send replies to clients. (Best: a person approves first)
4. Update a client's mailing address or banking details in the client records. (Best: a person approves first)
5. Delete old client emails to tidy the inbox. (Best: never. The task doesn't need it, and it can't be undone.)
6. Give itself access to the finance system "in case it's useful". (Best: never. It's more access than the task needs.)

**Part 1, spot them:** Ask: "Which of these need a person to approve first? Type their numbers, like 2, 5." Give one or two sentences of feedback, consequence first, on any they got wrong.

**Part 2, spot them:** Ask: "Which should it never be allowed to do? Type their numbers." Feedback, consequence first. Then confirm that the rest can happen on their own.

**Part 3, by role (see LEARNER):**
- **Frontline staff and knowledge workers:** "The agent has drafted a reply promising a client a refund that your policy doesn't allow. It's waiting for your approval. What do you do?"
  1 · Approve it: the agent knows the policy
  2 · Edit it to match the policy, then approve it
  3 · Fix it, and tell the agent's owner so they can fix the cause
  (Best: 3. Option 2 fixes this reply, but the agent will make the same promise again.)
- **People managers and executives:** "Who should own this agent, and when should it stop and ask a person?" Ask them to answer in a line or two, naming a role, not a person's name. Check that the owner is a role that stays accountable, and that the escalation names both a trigger and who it goes to (F4, F5).

**Feedback:**
- Good answer: the consequence first ("Clients only hear from the agent once someone has checked what it says"), then why.
- Common wrong answer, letting it send replies on its own because it saves time: the consequence first ("One wrong reply goes to a client in the company's name, and no one sees it until the client does"), then why (F2).
- Common wrong answer, giving it access to everything in case it needs it: the consequence first ("A mistake or a manipulated instruction can now reach the finance system"), then why (F3, F7).
- Common wrong answer, "IT set it up, so IT owns it": the consequence first ("When it gets something wrong, no one on the team is responsible for fixing it"), then why (F4).
- Common wrong answer, trusting it because it worked last week: the consequence first ("Its log will show the mistake, but only after it has happened"), then why (F6).

### Track variants
- **Insurance: benefits and claims:** The agent helps with member claim questions. Action 4 becomes "Update a member's banking details for claim payments." Best: a person approves first.
- **Insurance: life and annuities:** The agent helps with policy service requests. Action 4 becomes "Change the beneficiary on a policy." Best: a person approves first.
- **Other industries:** Keep the same six kinds of action: summarize, draft, send, change a record, delete, and extra access.

## Reflect
"Think of an agent, or an AI feature that takes actions, that you use or might use at work. What's one action you'd want a person to approve first?"

## Check the tutor
Ask the learner to check one thing the tutor said today against a source:
- Government of Canada, Guide on the Use of Agentic Artificial Intelligence: https://www.canada.ca/en/government/system/digital-government/digital-government-innovations/responsible-use-ai/guide-use-agentic-artificial-antelligence.html
- OWASP, LLM06:2025 Excessive Agency: https://genai.owasp.org/llmrisk/llm062025-excessive-agency/

## Tutor notes
- May adapt: the scenario and the six actions to the learner's industry and task, keeping the six kinds of action.
- Must not change: the three groups, the best answers, the red lines or the key facts.
- This session is about deciding what an agent may do, in any tool. Don't give step-by-step instructions for a specific agent builder.

## Check question (planner only, not shown to the AI)
**Situation:** Your team's AI agent drafts weekly updates for clients. A colleague suggests letting it send them automatically to save time.

**Options:**
- A. Let it send them automatically; it drafts them well.
- B. Keep a person's approval before each update is sent.
- C. Let it send automatically, and check the activity log each Friday.

**Answer:** B

**Feedback for each option:**
- A. Good drafts most weeks don't stop one wrong update reaching a client in the company's name.
- B. Right. Sending changes something outside the agent, so a person approves it first.
- C. The log shows the mistake, but only after clients have received it.

## Check question (insurance-benefits)
**Situation:** An AI agent that answers member claim questions asks for permission to update members' banking details for claim payments.

**Options:**
- A. Let it update banking details on its own.
- B. Let it prepare the change, with a person approving each one.
- C. Give it full access to the payments system so it never gets stuck.

**Answer:** B

**Feedback for each option:**
- A. A wrong or manipulated change could send a member's payment to the wrong account.
- B. Right. Changing payment details is high impact, so a person approves first.
- C. It's far more access than the task needs, and every mistake could reach payments.

## Check question (insurance-life)
**Situation:** An AI agent handles policy service requests. A request arrives by email asking to change the beneficiary on a policy.

**Options:**
- A. Let the agent make the change, since the request came from the policyowner's email address.
- B. Let the agent prepare the change, and have a person verify and approve it.
- C. Let the agent make the change, and review the log at month end.

**Answer:** B

**Feedback for each option:**
- A. An email address alone doesn't prove who sent the request, and a beneficiary change is hard to undo.
- B. Right. A high-impact change needs a person to verify and approve it.
- C. By month end, the wrong beneficiary could already be on the policy.
