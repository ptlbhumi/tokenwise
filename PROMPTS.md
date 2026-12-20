# Prompts

## Scope

The current Playground is a simulated demonstration. It does not send prompts to real AI model APIs. The API route returns fixed demo text for supported model identifiers and echoes the user's prompt.

## Playground behavior

- User enters a prompt.
- User selects one of the supported demo model identifiers.
- The browser sends the prompt and model identifier to `/api/test-model`.
- The route validates the prompt and model selection.
- The route returns a simulated response with a clear demo disclaimer.
- The user may manually record a Pass or Fail evaluation.

## Example evaluation prompt template

The following is a suggested prompt for a human-led comparison exercise. It is not currently executed automatically by the application.

```text
You are being evaluated for the task: [TASK TYPE].

User request:
[INSERT THE SAME TEST REQUEST FOR EACH MODEL]

Expected answer requirements:
- [REQUIREMENT 1]
- [REQUIREMENT 2]
- [REQUIREMENT 3]

Respond clearly and do not invent facts. If information is missing, state what is missing.
```

## Suggested evaluation rubric

Score each real model response against the same rubric:
- Correctness: Does it answer the task accurately?
- Completeness: Does it cover the required points?
- Instruction following: Does it follow the prompt?
- Clarity: Is the response understandable?
- Latency: How long did the response take?
- Cost: What was the actual token usage and provider charge?

Only record a Pass when the response meets the team's defined criteria. Keep the prompt, model version, date, and result together for reproducibility.

## Security

Never put API secrets in client-side code or commit them to Git. Use server-side environment variables and provider-approved secure integrations if live inference is added later.
