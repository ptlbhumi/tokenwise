Build Log



This file records the implementation, local build verification, manual testing, production deployment, and CI verification of TokenWise.



Project Environment



Item



Value



Project



TokenWise



Framework



Next.js 16.5.3



Build tool



Turbopack



Runtime



Node.js 24.14.1



Package manager



npm 11.11.0



Operating environment



Windows / PowerShell



Local project directory



B:\\Internship\\tokenwise



Local development URL



http://localhost:3000



Implemented Application Routes



Route



Type



Purpose



/



Static



Landing page



/\_not-found



Static



Not-found page



/analyze



Static



Workload analyzer



/api/test-model



Dynamic



Simulated Playground API



/compare



Static



Model comparison



/evaluate



Static



Manual quality evaluation



/playground



Static



Demo Playground



/results



Static



Results and report exports



Build Command



npm run build



Local Build Verification



The recorded production build completed successfully on 20 December 2026.



▲ Next.js 16.5.3 (Turbopack)

Creating an optimized production build ...

✓ Compiled successfully in 40s

Running TypeScript ...

Finished TypeScript in 18.5s

✓ Collecting page data using 3 workers in 6.0s

✓ Generating static pages using 3 workers (10/10) in 1376ms

✓ Finalizing page optimization in 103ms



The build completed without a reported TypeScript or compilation error.



Earlier builds on the same day also completed successfully.



Manual Feature Verification



Feature



Recorded result



Multiple workload entry



Exercised with two workloads



Results calculations



Displayed totals and per-workload estimates



Model comparison



Displayed 18 configured model entries



Recommendation aggregation



Repeated recommendations grouped across matching workloads



Evaluation tracking



Manually recorded statuses displayed



JSON export



Downloaded and opened; report fields checked



CSV export



Downloaded and opened; values matched results



PDF report



Print report displayed; Save as PDF flow used



Production build



Passed locally



Manual verification does not replace automated tests or independent benchmarking.



Known Warnings and Limitations



The development server warned that the LAN origin 172.20.10.6 was not in allowedDevOrigins. Localhost was used for normal development testing.



Playground responses are simulated; no live AI model API integration is configured.



Pricing and optimization calculations are illustrative estimates.



Quality evaluation statuses are manually recorded.



No paid API integration is configured.



Final Deployment Verification



Date: 20 December 2026



GitHub



Repository: https://github.com/ptlbhumi/tokenwise



Branch: main



Visibility: Public



Production Deployment



Platform: Vercel



Project: tokenwise



Production URL: https://tokenwise-lovat.vercel.app/



Latest deployment commit: 650d4ac7b3abe323198ab216c688504ffe194a2a



Deployment status: Ready



Production Testing



Incognito access: Verified



Homepage: Working



Analyze: Working



Results: Working



Compare: Working



Evaluate: Working



Playground: Working



Production Build Verification



Command: npm run build



Next.js version: 16.5.3



TypeScript: Passed



Static page generation: Passed



Production build: Successful



GitHub Actions CI Verification



Workflow: TokenWise CI



Status: Passed



Run number: #1



Branch: main



CI commit: 416d3d654ce19bdfa8b80a163338e38b616c8a3b



Duration: 35 seconds



Workflow run: https://github.com/ptlbhumi/tokenwise/actions/runs/50597420457



Dependency installation: Successful



Production build: Successful



GitHub Actions CI is configured to run on pushes and pull requests targeting main.



Latest Source Commit



650d4ac7b3abe323198ab216c688504ffe194a2a



Final Notes



The Playground uses simulated model responses. Pricing and savings are illustrative estimates, and quality evaluations are manually recorded. The project does not require a paid API integration for its current demo functionality.

