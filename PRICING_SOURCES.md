# Pricing Sources and Assumptions

## Current implementation

The application uses an illustrative model price table defined in `lib/pricing.ts`. Values are configured in USD per million input and output tokens.

**These values have not been verified as current official provider prices for this submission.** They are demo inputs used to exercise the cost calculator and comparison interface.

## Configured illustrative values

| Model | Input USD / 1M tokens | Output USD / 1M tokens |
|---|---:|---:|
| GPT-5.2 | 2.00 | 14.00 |
| GPT-5 mini | 0.25 | 2.00 |
| GPT-5 nano | 0.05 | 0.40 |
| Claude Opus 4.5 | 5.00 | 25.00 |
| Claude Sonnet 4.5 | 3.00 | 15.00 |
| Claude Haiku 4.5 | 1.00 | 5.00 |
| Gemini 3 Pro | 2.00 | 12.00 |
| Gemini 2.5 Flash | 0.30 | 2.50 |
| Gemini 2.5 Flash-Lite | 0.10 | 0.40 |
| Mistral Large | 2.00 | 6.00 |
| Mistral Small | 0.20 | 0.60 |
| Ministral 3B | 0.04 | 0.04 |
| DeepSeek V3.2 | 0.28 | 0.42 |
| DeepSeek Chat | 0.28 | 0.42 |
| DeepSeek Reasoner | 0.28 | 0.42 |
| Llama 4 Maverick | 0.20 | 0.60 |
| Llama 3.3 70B | 0.59 | 0.79 |
| Llama 3.1 8B | 0.05 | 0.08 |

## Calculation assumptions

- Input and output tokens are estimated from user-entered average tokens per request multiplied by monthly request volume.
- Repeated input percentage is used as an assumed cache-eligible share.
- The current demo calculation estimates cache savings as 90% of the eligible input-token cost.
- Batch savings are estimated as 50% of the post-cache cost for the user-entered batchable request share.
- These percentages are simplified assumptions, not guaranteed provider discounts or actual measured savings.

## Official pricing research required before production

Before using TokenWise for purchasing or production decisions, verify each model against the provider's official pricing documentation. Record:
- Official provider pricing URL
- Model identifier and version
- Input and output rates
- Cached input rates, if applicable
- Batch rates and eligibility
- Context and usage limits
- Currency and billing unit
- Date checked

No official live pricing source is currently wired into the application. Do not cite this demo table as an official pricing source.
