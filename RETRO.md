# Retrospective

## What went well

- The project was divided into clear user-facing pages for analysis, results, comparison, evaluation, and the Playground.
- The analyzer supports more than one workload.
- Cost calculations are centralized in a pricing module rather than duplicated across pages.
- Results include both aggregate and workload-level estimates.
- Recommendation aggregation avoids showing duplicate entries for matching workloads.
- JSON, CSV, and print-to-PDF report options are available.
- The production build completed successfully during local verification.

## What could be improved

- Replace illustrative prices with verified, timestamped provider pricing and a maintenance process.
- Integrate real model providers only when secure credentials, usage controls, and budget safeguards are available.
- Add automated unit and end-to-end tests.
- Add a CI workflow and protect the main branch with checks.
- Add a backend database and authentication if multi-device or team usage is required.
- Improve validation and accessibility testing.
- Add robust HTML escaping and export edge-case tests.
- Separate transient UI errors from page-level fatal error states.
- Validate recommendations with real task-specific model outputs before presenting them as production guidance.

## Key lessons

- Cost estimates need transparent assumptions and clear disclaimers.
- A low-cost model is not automatically suitable; quality and task fit matter.
- Manual user evaluations must not be described as independent benchmarks.
- A successful local build does not prove that deployment, CI, or production configuration is correct.

## Next improvements

1. Verify provider pricing sources and add a last-checked date.
2. Add automated tests for pricing formulas and input validation.
3. Add CI for linting, type checking, and production builds.
4. Deploy and verify in an incognito browser.
5. Collect genuine user feedback before making product-market-fit claims.
