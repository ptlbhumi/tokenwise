# TokenWise

TokenWise is a web-based AI workload cost analysis and model comparison demo. It lets users describe AI workloads, estimate monthly token costs, explore illustrative optimization scenarios, compare model costs, and record their own quality evaluations.

> **Important:** TokenWise currently uses illustrative demo pricing and simulated AI Playground responses. It does not fetch live provider prices, call real model APIs, or independently benchmark model quality. Cost and savings figures are estimates for demonstration, not provider quotes or guaranteed savings.

## Features

- Multiple AI workload inputs
- Estimated monthly input/output token cost calculations
- Illustrative prompt-caching and batch-processing savings
- Results dashboard with cost charts and workload breakdown
- Cost comparison across 18 configured model entries
- Recommendations informed by locally recorded evaluation statuses
- Manual Pass/Fail quality evaluation
- Simulated AI Playground responses
- JSON, CSV and print-to-PDF report export
- Browser-based persistence for workloads and evaluations

## Technology

- Next.js 16.5.3 App Router
- React
- TypeScript
- Tailwind CSS
- Recharts
- Lucide React
- Browser localStorage and sessionStorage

## Run locally

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Create a production build with:

```bash
npm run build
```

Run the production server locally with:

```bash
npm start
```

## Main routes

| Route | Purpose |
|---|---|
| `/` | Landing page |
| `/analyze` | Workload entry |
| `/results` | Cost analysis and exports |
| `/compare` | Model cost comparison and recommendations |
| `/evaluate` | Manual quality evaluation |
| `/playground` | Simulated model playground |
| `/api/test-model` | Demo response API route |

## Data and privacy

Workloads and evaluation results are stored in the browser using localStorage and sessionStorage. The application does not currently provide a server-side user account or cloud synchronization. Clearing browser storage can remove locally saved data.

Do not enter confidential customer data or secrets into the demo.

## Pricing and calculation notes

Configured model prices are illustrative values in `lib/pricing.ts`, expressed as USD per million tokens. Caching and batch savings use simplified assumptions in the calculation engine. See [PRICING_SOURCES.md](PRICING_SOURCES.md) for limitations and [MODEL_TIERS.md](MODEL_TIERS.md) for the configured model list.

## Quality evaluation notes

Pass/Fail statuses are manually recorded by the user. They are not official benchmarks, independent model evaluations, or a guarantee of future performance.

## Project documentation

See `ARCHITECTURE.md`, `BUILD_LOG.md`, `DEVLOG.md`, `TESTS.md`, `RETRO.md`, `PRICING_SOURCES.md`, `MODEL_TIERS.md`, `PROMPTS.md`, `GTM.md`, `UNIT_ECONOMICS.md`, `CUSTOMER_CONVERSATIONS.md`, `LANDING_COPY.md`, and `METRICS.md`.

## Current status

The production build completed successfully during local verification on 20 December 2026. Core user flows and report exports were manually exercised in the local development environment. Public GitHub access, production deployment, incognito access, and CI status must be verified separately before submission.
