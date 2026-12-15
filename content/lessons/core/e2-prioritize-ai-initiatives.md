---
id: core-e2
module: "Prioritize AI initiatives"
session: "1 of 1"
minutes: 20
status: draft, for expert review
habit: "Weigh value and feasibility before funding an AI initiative"
objective:
  action: "Choose which AI initiatives to fund, and in what order"
  given: "Five fictional AI initiatives with notes on business impact, technical feasibility, dependencies and team capacity"
  will: "Decide whether to authorize, invest in prerequisites first, pilot with conditions, or decline each initiative"
  criterion: "Agreed with Dana Cannam, Dec. 13, 2026, for the client sponsor to confirm: the right decision for at least 4 of the 5, with a one-line reason each"
  level: evaluate
  evidence: "decisions in a realistic case"
key_facts:
  - id: F1
    fact: "Score each initiative on two dimensions, business impact and technical feasibility, using weights your leadership team agrees for your own organization rather than generic benchmarks."
    source: S14 (Prioritization Matrix reading)
    status: traced (paraphrased)
  - id: F2
    fact: "Each quadrant maps to a decision: high impact and high feasibility, authorize; high impact and low feasibility, invest in prerequisites first; low impact and high feasibility, pilot with conditions; low impact and low feasibility, decline or defer."
    source: S14 (Prioritization Matrix reading)
    status: traced (paraphrased)
  - id: F3
    fact: "Put foundational work, such as data cleanup and security upgrades, on the list as initiatives in its own right, and map dependencies before fixing the order."
    source: S14 (Prioritization Matrix reading)
    status: traced (paraphrased)
  - id: F4
    fact: "Three sequencing checks: is the data and security foundation in place first; can teams absorb another change right now; and can the decision be reversed if it underperforms. Hard-to-reverse initiatives start as a cautious pilot."
    source: S14 (Sequencing reading)
    status: traced (paraphrased)
  - id: F5
    fact: "Common sequencing errors: authorizing because of competitive pressure, building on data that isn't ready, and approving more change than teams can absorb."
    source: S14 (Sequencing reading)
    status: traced (paraphrased)
  - id: F6
    fact: "Record each decision with its reason, so the organization can see why things were funded in that order."
    source: S14 (Prioritization Matrix reading)
    status: traced (paraphrased)
red_lines:
  - "Never put a real person's information, or business information that isn't public, into an AI tool your workplace hasn't approved for it."
---

# Prioritize AI initiatives

## Recall
Ask from memory: "From your last session: what's your AI north star, as close to word for word as you can?" If they can't recall it, ask for its measured outcome. Today's decisions get weighed against it.

## Learn
The best AI portfolio isn't the most exciting list; it's the right order (F4). Score each idea on business impact and on technical feasibility, with weights your leadership team sets (F1). Where it lands gives the decision (F2):
- **High impact, high feasibility:** authorize.
- **High impact, low feasibility:** invest in prerequisites first.
- **Low impact, high feasibility:** pilot with conditions.
- **Low impact, low feasibility:** decline or defer.

Before you fix the order, run three checks (F4): is the foundation in place, can teams absorb this now, and can you reverse it if it fails? Put the foundation work on the list too, or it never gets funded (F3). And write down why (F6).

## Try
**Scenario (fictional):** You're reviewing five AI proposals for next year.

Show one at a time:
**Initiative [n] of 5:** [initiative]
1 · Authorize
2 · Invest in prerequisites first
3 · Pilot with conditions
4 · Decline

Initiatives (fictional):
1. An AI pricing engine like the one your competitor just launched. High impact, but your pricing data sits in three systems and has never been cleaned.
2. A customer data cleanup program. High impact, high feasibility, and the pricing engine can't work without it.
3. An AI agent that issues customer refunds automatically. High impact and technically ready, but its decisions move money and are hard to undo.
4. An AI scheduling tool for the operations team. High impact and ready, but that team is in the middle of two other system rollouts.
5. AI-written social media posts. Low impact, and brand review has no process for them yet.

After each answer, ask for a one-line reason, then give one or two sentences of feedback, consequence first.

**Best answers and the real mistakes behind the others (from AB-731, not shown to the learner):**
- 1: Invest in prerequisites first (data). Authorizing it is the competitive pressure error (F5).
- 2: Authorize. It's the foundation the pricing engine depends on (F3).
- 3: Pilot with conditions. It scores high/high, but it's hard to reverse, so it starts small and controlled (F4).
- 4: Pilot with conditions, with a smaller group, or delay. Authorizing a full rollout ignores how much change the team can absorb (F4, F5).
- 5: Decline or defer (F2).

**Feedback:**
- Good answer: the consequence first ("The pricing engine launches on clean data next year instead of failing publicly this year"), then why.
- Common wrong answer, initiative 1 option 1: the consequence first ("You pay for the engine now and the cleanup later, and it gives customers wrong prices in between"), then why (F5).
- Common wrong answer, initiative 3 option 1: the consequence first ("One bad rule refunds thousands of orders before anyone notices"), then why (F4).

### Track variants
- **Insurance: benefits and claims:** 1, AI fraud scoring on claims, with claims data in three legacy systems; 2, claims data cleanup; 3, an AI agent that approves small claims automatically (hard to reverse, affects members: pilot, with a person accountable); 4, AI document intake for a claims team mid-way through a system migration; 5, AI-written marketing posts.
- **Insurance: life and annuities:** 1, AI lapse prediction on policy data that has never been cleaned; 2, policy data cleanup; 3, an AI agent that processes surrender payouts automatically; 4, AI letter drafting for a service team in the middle of a platform change; 5, AI-written social posts.
- **Other industries:** Use the executive's own sector; keep the same five traps.

## Reflect
"Which initiative on your real list is being pushed by competitive pressure rather than readiness? What would you ask its sponsor?"

## Check the tutor
Ask the executive to check one thing the tutor said today against the source: Microsoft's AB-731 course readings on the AI Initiative Prioritization Matrix and on sequencing (in their course materials, if their organization uses it), or Microsoft Learn's module on evaluating and prioritizing AI investments: https://learn.microsoft.com/training/modules/scale-ai/2-evaluate-prioritize-ai-investments

## Tutor notes
- May adapt: the initiatives to the executive's sector, keeping the same five traps.
- Must not change: the four decisions, the three sequencing checks, the best answers, the red line or the key facts.
- Accept "delay" for initiative 4 as a good answer if the reason is team capacity.

## Check question (planner only, not shown to the AI)
**Situation:** A proposal for an AI tool that predicts which customers will leave scores high on business impact. But customer data is spread across three systems and hasn't been cleaned. A competitor already has a similar tool.

**Options:**
- A. Authorize it now, to keep up with the competitor.
- B. Invest in prerequisites first: fund the data cleanup, then revisit the tool.
- C. Decline it.

**Answer:** B

**Feedback for each option:**
- A. The tool would learn from messy data and give confident wrong predictions, and the cleanup would still be needed.
- B. Right. High impact with low feasibility means fixing the foundation first, so the tool works when it arrives.
- C. Declining throws away a high-impact idea that only needs its foundation built.

## Check question (insurance-benefits)
**Situation:** A proposal for AI fraud scoring on claims scores high on business impact. But claims data is spread across three legacy systems and hasn't been cleaned. A competitor already has a similar tool.

**Options:**
- A. Authorize it now, to keep up with the competitor.
- B. Invest in prerequisites first: fund the claims data cleanup, then revisit the tool.
- C. Decline it.

**Answer:** B

**Feedback for each option:**
- A. The tool would flag the wrong claims from messy data, delaying honest members' payments, and the cleanup would still be needed.
- B. Right. High impact with low feasibility means fixing the foundation first.
- C. Declining throws away a high-impact idea that only needs its foundation built.

## Check question (insurance-life)
**Situation:** A proposal for AI lapse prediction scores high on business impact. But policy data has never been cleaned. A competitor already has a similar tool.

**Options:**
- A. Authorize it now, to keep up with the competitor.
- B. Invest in prerequisites first: fund the policy data cleanup, then revisit the tool.
- C. Decline it.

**Answer:** B

**Feedback for each option:**
- A. The tool would learn from messy data and give confident wrong predictions, and the cleanup would still be needed.
- B. Right. High impact with low feasibility means fixing the foundation first.
- C. Declining throws away a high-impact idea that only needs its foundation built.
