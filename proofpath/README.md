# Proofpath

Static site, no build step. Data is stored in the browser (localStorage).

## Deploy
- Vercel dashboard: import the repo/folder, Framework Preset "Other", leave build command and output directory empty.
- CLI: `npm i -g vercel && vercel --prod` from this folder.

## Prototype limits
Accounts, stakes, mentor review and the roadmap planner are simulated in the browser.
Real accounts, payments and AI need a backend (Vercel Functions + a database).
