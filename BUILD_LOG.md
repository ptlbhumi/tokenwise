# Build Log

> This file records the implementation and build verification of TokenWise. Build output below is transcribed as a summary of the terminal results observed during local development on 20 December 2026. Keep this file updated with the exact commit hash and any later CI output before submitting.

## Project environment

| Item | Value |
|---|---|
| Project | TokenWise |
| Framework | Next.js 16.5.3 |
| Build tool | Turbopack |
| Runtime used during development | Node.js 24.14.1 |
| Package manager | npm 11.11.0 |
| Operating environment | Windows / PowerShell |
| Local project directory | `B:\\Internship\\tokenwise` |
| Local development URL | `http://localhost:3000` |

## Implemented application routes

| Route | Type shown by Next.js build | Purpose |
|---|---|---|
| `/` | Static | Landing page |
| `/_not-found` | Static | Not-found page |
| `/analyze` | Static | Workload analyzer |
| `/api/test-model` | Dynamic | Simulated Playground API |
| `/compare` | Static | Model comparison |
| `/evaluate` | Static | Manual quality evaluation |
| `/playground` | Static | Demo Playground |
| `/results` | Static | Results and report exports |

## Build command

```bash
npm run build
```

## Latest recorded build result

The latest recorded run completed with the following successful stages:

```text
▲ Next.js 16.5.3 (Turbopack)
Creating an optimized production build ...
✓ Compiled successfully in 40s
Running TypeScript ...
Finished TypeScript in 18.5s
✓ Collecting page data using 3 workers in 6.0s
✓ Generating static pages using 3 workers (10/10) in 1376ms
✓ Finalizing page optimization in 103ms
```

The build listed the application routes shown above and completed without a reported TypeScript or compilation error.

Earlier runs on the same day also completed successfully, with compilation times of approximately 22.6–31.6 seconds and successful TypeScript, page-data, static-generation, and optimization stages.

## Manual feature verification

| Feature | Recorded result |
|---|---|
| Multiple workload entry | Exercised with two workloads |
| Results calculations | Displayed totals and per-workload estimates |
| Model comparison | Displayed 18 configured model entries |
| Recommendation aggregation | Repeated recommendations grouped across matching workloads |
| Evaluation tracking | Manually recorded statuses displayed |
| JSON export | Downloaded and opened; report fields checked |
| CSV export | Downloaded and opened; values matched results |
| PDF report | Print report displayed; Save as PDF flow used |
| Production build | Passed locally |

Manual verification is not a substitute for automated tests or a CI pipeline.

## Known warnings and limitations

- The development server warned that the LAN origin `172.20.10.6` was not in `allowedDevOrigins`. Localhost was used for normal development testing.
- No evidence of a configured CI pipeline is recorded in this log. Verify the repository's CI status separately.
- No live production deployment or incognito check is confirmed by this local build log.
- Playground responses are simulated.
- Pricing and optimization calculations are illustrative.

## Submission evidence to append

Before submission, append:
- Git commit hash: **[ADD ACTUAL COMMIT HASH]**
- GitHub Actions / CI run URL and result: **[ADD ACTUAL RESULT OR STATE THAT CI WAS NOT SET UP]**
- Deployed URL and incognito test date: **[ADD AFTER VERIFYING]**
- Any additional build commands and exact output from the final commit.
