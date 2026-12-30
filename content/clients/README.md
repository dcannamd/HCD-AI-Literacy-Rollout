# Team prompts for each client

Each client in the custom edition gets one file here, named by its team code: `acme.json` is loaded by a company link with `team=acme`. Use lowercase letters, numbers and dashes only.

```json
{
  "name": "Acme Insurance",
  "reviewed": "2027-01-15",
  "prompts": [
    { "name": "Short name that says the job", "purpose": "What it's for, in one line", "prompt": "The prompt, with [PLACEHOLDERS] for any details" }
  ]
}
```

Before adding prompts, check each one:

- It uses placeholders, never real names, numbers or client details. The tests reject email addresses, phone numbers, card numbers and ID numbers.
- It says what to use as the source, and what to do if something isn't in it.
- The client's risk or IT contact approved it (week 3 of the 30-day rollout).

Two review rounds are typical: before launch, from the managers' suggestions, and after the week 3 workshop. Learners download their kit in week 4, so prompts added before then reach everyone. `demo.json` is a sample.
