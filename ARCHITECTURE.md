# Architecture

## Overview

TokenWise is a Next.js App Router application. The UI is organized into route-level pages, with reusable calculation and recommendation logic in the root `lib` directory.

```text
Browser
  |
  v
Next.js App Router
  |-- /                 Landing page
  |-- /analyze          Workload input
  |-- /results          Cost report and exports
  |-- /compare          Model comparison
  |-- /evaluate         Manual quality evaluation
  |-- /playground       Simulated model playground
  |-- /api/test-model   Demo API route
  |
  v
lib/
  |-- pricing.ts          Model price table and cost calculation
  |-- comparison.ts       Candidate model cost comparison
  |-- recommendations.ts  Task-specific recommendation shaping
  |
  v
Browser storage
  |-- localStorage       Saved workloads and evaluations
  |-- sessionStorage     Workloads passed between route steps
```

## Main modules

### Workload analyzer

`app/analyze/page.tsx` collects provider, model, request volume, input/output token estimates, task type, quality requirement, repeated-input percentage, and batchable-request percentage. It validates the inputs and stores workload data in the browser before navigating to results.

### Pricing engine

`lib/pricing.ts` contains the configured illustrative price table and `calculateWorkloadCost`. The calculation estimates input and output token costs, then applies simplified cache and batch savings assumptions.

### Results

`app/results/page.tsx` reads the submitted workloads, calculates totals, displays charts and per-workload breakdowns, and exports JSON, CSV, and a print-friendly report that can be saved as PDF.

### Comparison and recommendations

`lib/comparison.ts` compares configured model costs against workload costs. `lib/recommendations.ts` prepares lower-cost candidates and evaluation context. `app/compare/page.tsx` presents the comparison and groups repeated recommendations across matching workloads.

### Evaluation

`app/evaluate/page.tsx` lets users manually record Pass, Fail, or Not tested for configured models and task types. These statuses are saved in browser storage.

### Playground

`app/playground/page.tsx` calls `/api/test-model`. The API route returns fixed demonstration text for supported demo model identifiers. It does not contact an external model provider.

## Data flow

1. User enters one or more workloads on `/analyze`.
2. Workloads are stored in browser storage.
3. `/results` calculates estimated costs from `lib/pricing.ts`.
4. `/compare` calculates comparative estimates for configured models.
5. `/evaluate` stores user-entered evaluation statuses.
6. Recommendations can use those locally recorded statuses.
7. Exports are generated in the browser.

## Current constraints

- No authentication or multi-user account system.
- No server-side database.
- No live provider pricing synchronization.
- No real model inference in Playground.
- No independently measured quality benchmark.
- Browser storage is device/browser-specific.
- Cost assumptions are illustrative and should be replaced with verified provider pricing before production use.
