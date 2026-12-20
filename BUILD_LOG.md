# Build Log

> This file records the implementation and build verification of TokenWise. Build output below is transcribed as a summary of the terminal results observed during local development on 20 December 2026. Keep this file updated with the exact commit hash and any later CI output before submitting.

## Project environment

|Item|Value|
|-|-|
|Project|TokenWise|
|Framework|Next.js 16.5.3|
|Build tool|Turbopack|
|Runtime used during development|Node.js 24.14.1|
|Package manager|npm 11.11.0|
|Operating environment|Windows / PowerShell|
|Local project directory|`B:\\\\Internship\\\\tokenwise`|
|Local development URL|`http://localhost:3000`|

## Implemented application routes

|Route|Type shown by Next.js build|Purpose|
|-|-|-|
|`/`|Static|Landing page|
|`/\_not-found`|Static|Not-found page|
|`/analyze`|Static|Workload analyzer|
|`/api/test-model`|Dynamic|Simulated Playground API|
|`/compare`|Static|Model comparison|
|`/evaluate`|Static|Manual quality evaluation|
|`/playground`|Static|Demo Playground|
|`/results`|Static|Results and report exports|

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

|Feature|Recorded result|
|-|-|
|Multiple workload entry|Exercised with two workloads|
|Results calculations|Displayed totals and per-workload estimates|
|Model comparison|Displayed 18 configured model entries|
|Recommendation aggregation|Repeated recommendations grouped across matching workloads|
|Evaluation tracking|Manually recorded statuses displayed|
|JSON export|Downloaded and opened; report fields checked|
|CSV export|Downloaded and opened; values matched results|
|PDF report|Print report displayed; Save as PDF flow used|
|Production build|Passed locally|

Manual verification is not a substitute for automated tests or a CI pipeline.

## Known warnings and limitations

* The development server warned that the LAN origin `172.20.10.6` was not in `allowedDevOrigins`. Localhost was used for normal development testing.
* No evidence of a configured CI pipeline is recorded in this log. Verify the repository's CI status separately.
* No live production deployment or incognito check is confirmed by this local build log.
* Playground responses are simulated.
* Pricing and optimization calculations are illustrative.

## Submission evidence to append

Before submission, append:

* Git commit hash: **\[ADD ACTUAL COMMIT HASH]**
* GitHub Actions / CI run URL and result: **\[ADD ACTUAL RESULT OR STATE THAT CI WAS NOT SET UP]**
* Deployed URL and incognito test date: **\[ADD AFTER VERIFYING]**
* Any additional build commands and exact output from the final commit.







Final Deployment Verification



Date: 20 December 2026



&#x20;GitHub

\- Repository: https://github.com/ptlbhumi/tokenwise

\- Branch: main

\- Commit: `023875e0c51ec7e8c1b2876e3b1ba9202ef45b58`

\- Visibility: Public



Production Deployment

\- Platform: Vercel

\- Project: tokenwise

\- Production URL: https://tokenwise-lovat.vercel.app/

\- Deployment status: Successful

\- Build duration: 36 seconds



&#x20;Production Testing

\- Incognito access: Verified

\- Homepage: Working

\- Analyze: Working

\- Results: Working

\- Compare: Working

\- Evaluate: Working

\- Playground: Working



&#x20;Build Verification

\- Command: `npm run build`

\- Next.js version: 16.5.3

\- TypeScript: Passed

\- Static page generation: Passed

\- Production build: Successful



&#x20;CI Status

\- GitHub Actions CI: Not configured yet.

\- CI result: Not applicable.



&#x20;Notes

The Playground uses simulated model responses. Pricing and savings are illustrative estimates, and quality evaluations are manually recorded. No paid API integration is configured.









GitHub Actions CI Verification



\- Workflow: TokenWise CI

\- Status: Passed

\- Run number: #1

\- Branch: main

\- Commit: `416d3d654ce19bdfa8b80a163338e38b616c8a3b`

\- Duration: 35 seconds

\- Workflow run: https://github.com/ptlbhumi/tokenwise/actions/runs/50597420457

\- Dependency installation: Successful

\- Production build: Successful



Latest Source Commit



`416d3d654ce19bdfa8b80a163338e38b616c8a3b`



GitHub Actions CI is now configured to run on pushes and pull requests targeting main.

