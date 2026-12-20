# Development Log

This log records the development and verification work known for the current TokenWise project. It avoids assigning dates to work when an exact date was not recorded.

## Project implementation

- Set up a Next.js App Router project using TypeScript and Tailwind CSS.
- Added charting and icon dependencies (`recharts` and `lucide-react`).
- Built the landing page and multi-workload analyzer.
- Added workload fields for provider, model, requests, token counts, task, quality requirement, repeated input, and batchable traffic.
- Added a pricing calculation module with illustrative model price assumptions.
- Built the results dashboard with totals, charts, per-workload savings, and optimization explanations.
- Added model comparison across the configured model list.
- Updated recommendation aggregation to avoid repeating the same model recommendation for multiple matching workloads.
- Added manual quality evaluation with browser persistence.
- Added a demo Playground and a local API route returning simulated responses.
- Added JSON and CSV report exports.
- Added a print-friendly report flow for saving a PDF through the browser print dialog.

## Local verification recorded on 20 December 2026

- The analyzer was opened at `http://localhost:3000/analyze`.
- Two workloads were submitted and displayed separately in the results report.
- Results displayed current cost, optimized cost, potential savings, and workload-level breakdowns.
- The comparison page displayed the configured model cost table and recommendations.
- The evaluation page displayed recorded Pass/Fail/Not tested statuses.
- JSON export was opened and checked.
- CSV export was opened and checked against the results values.
- The PDF print report was reviewed for its report content and table.
- `npm run build` completed successfully multiple times. The output showed successful compilation, TypeScript checking, page-data collection, static-page generation, and final optimization.

## Known development observations

- Accessing the development server through a LAN IP produced a Next.js `allowedDevOrigins` warning. Localhost access worked; this warning does not itself indicate a production build failure.
- The Playground is intentionally simulated because no paid API key or live provider integration is configured.
- Pricing and optimization outputs are demo estimates, not live quotes.
- The project still requires public repository setup, deployment verification, CI verification, and final documentation review before submission.

## Evidence to add before submission

Add screenshots or links to the final repository commit for:
- Analyzer with multiple workloads
- Results dashboard
- Model comparison
- Quality evaluation
- Playground demo disclosure
- Successful production build / CI run
- Deployed application opened in an incognito window
