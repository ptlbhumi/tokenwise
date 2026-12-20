# Unit Economics

## Current prototype economics

TokenWise is currently a local/demo web application. It does not currently make live model API calls or charge customers.

| Cost / revenue item | Current status |
|---|---|
| User subscription revenue | None implemented |
| Model inference cost | None for simulated Playground responses |
| Hosting cost | Depends on future deployment provider and plan |
| Database cost | No hosted database configured in the described architecture |
| Payment processing | Not implemented |
| Customer support cost | Not measured |

## Cost-estimation model inside the product

For a workload:

- Monthly input tokens = requests per month × average input tokens per request.
- Monthly output tokens = requests per month × average output tokens per request.
- Base estimated cost = input token cost + output token cost.
- Demo cache savings = eligible input cost × repeated-input share × 90%.
- Demo batch savings = post-cache cost × batchable share × 50%.
- Optimized estimated cost = base cost − demo cache savings − demo batch savings.

These are simplified assumptions implemented in `lib/pricing.ts`. They are not provider billing rules and must not be used as a financial forecast.

## Future commercial hypotheses

Possible models to validate, not current offerings:
- Free tier for manual workload estimation.
- Paid team tier for shared workspaces and saved reports.
- Usage-based tier for verified live pricing or provider usage integrations.
- Enterprise offering for governance and team-level cost reporting.

## Metrics needed before a business forecast

- Active users and retention
- Workloads analyzed per user
- Conversion rate by plan
- Average revenue per paying account
- Hosting and infrastructure cost per active account
- Support cost per account
- Customer acquisition cost
- Gross margin and churn

No revenue, conversion, CAC, LTV, or margin figures are claimed because no paid customer data has been collected.
