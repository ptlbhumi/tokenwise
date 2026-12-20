# Product Metrics

## Current measurement status

No production analytics platform or verified user telemetry is documented as configured. The values below describe product metrics to instrument; they are not achieved results.

## Suggested funnel

1. Landing page viewed
2. User starts workload analysis
3. User adds or edits a workload
4. User completes analysis
5. User opens model comparison
6. User records a quality evaluation
7. User exports a report
8. User returns for another analysis

## Metric definitions

| Metric | Definition |
|---|---|
| Landing-to-analysis rate | Analysis starts ÷ landing visits |
| Analysis completion rate | Completed analyses ÷ analysis starts |
| Workloads per analysis | Total workloads submitted ÷ completed analyses |
| Comparison engagement | Users opening comparison ÷ completed analyses |
| Evaluation adoption | Users recording at least one evaluation ÷ users completing analysis |
| Export rate | Users exporting a report ÷ completed analyses |
| Return rate | Users returning within a defined period ÷ eligible users |

## Quality and reliability metrics

- Build success rate
- Automated test pass rate
- Client-side error rate
- Page load performance
- Export success rate
- Form validation failure rate

## Cost and business metrics for a future live product

- Verified provider cost per workload
- Estimated versus actual cost variance
- Cost savings confirmed after model switch
- Paid conversion rate
- Monthly recurring revenue
- Customer acquisition cost
- Retention and churn

## Instrumentation and privacy

If analytics are added, collect only the minimum necessary data, disclose analytics use, and avoid sending prompts, secrets, or sensitive workload content to analytics systems. Do not claim a metric is measured until instrumentation is deployed and data has been collected.
