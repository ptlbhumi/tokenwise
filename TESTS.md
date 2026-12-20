# Tests and Verification

## Manual test record

The following flows were manually exercised in the local development environment.

| ID | Area | Test | Observed result |
|---|---|---|---|
| T01 | Analyzer | Open `/analyze` | Page loaded |
| T02 | Analyzer | Enter two workloads | Two workload cards were displayed |
| T03 | Results | Continue with two workloads | Both workloads appeared in the results breakdown |
| T04 | Results | Review totals | Current, optimized, savings, and percentage values displayed |
| T05 | Compare | Open `/compare` | Configured model comparison table displayed |
| T06 | Recommendations | Review repeated workload recommendations | Matching recommendations were aggregated |
| T07 | Evaluation | Record model evaluation statuses | Recorded statuses appeared in evaluation summary |
| T08 | JSON export | Download and open JSON | Report data was readable |
| T09 | CSV export | Download and open CSV | Columns and values matched the results view |
| T10 | PDF export | Open print report | Report content and workload table appeared |
| T11 | Build | Run `npm run build` | Completed successfully |

## Example calculation output checked

For one test workload using OpenAI GPT-5.2 with the recorded inputs, the Results page displayed:

- Current estimated monthly cost: USD 1,105.00
- Optimized estimated monthly cost: USD 836.55
- Potential estimated monthly savings: USD 268.45
- Estimated savings percentage: 24.29%

These are outputs from the project's illustrative pricing and optimization assumptions, not provider quotes.

## Build verification

Command:

```bash
npm run build
```

Observed result on 20 December 2026: successful compilation, TypeScript checking, page-data collection, generation of 10 static pages, and final optimization.

## Not yet verified / recommended tests

- Automated unit tests for every pricing formula and invalid input.
- Automated browser tests for all routes and navigation.
- Mobile and tablet layout checks on real devices.
- Accessibility checks (keyboard navigation, labels, contrast, screen reader behavior).
- Cross-browser tests.
- Large workload and unusual token-volume edge cases.
- Persistence behavior after closing and reopening the browser.
- Production deployment and incognito access.
- CI status on the latest public GitHub commit.

Do not mark an unrun test as passed. Update this file when those tests are completed.
