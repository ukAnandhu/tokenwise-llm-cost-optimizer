# TokenWise — LLM Cost Optimizer

TokenWise is a free prototype for engineers and founders who want to estimate LLM API spend and explore model, caching, batching and committed-capacity savings. It supports multiple workload lines, browser-local persistence, optional AI-assisted intake, and a deterministic cost calculation path.

> **Important prototype notice:** the included model catalog contains illustrative demo prices and simplified tier assumptions. It is not a verified current pricing database. Replace and cite every value before presenting this as a real savings calculator. Do not use the demo estimates for purchasing decisions.
##live link == https://tokenwise-llm-cost-optimizer-beige.vercel.app/
## Screenshots and demo

- Screenshot 1 — add a screenshot of the landing/input page here.
![Demo screenshot](public/imGG1.png)
![Demo screenshot](public/imGG2.png)
![Demo screenshot](public/imGG3.png)

- Screenshot 2 — add a screenshot of the workload form here.
- Screenshot 3 — add a screenshot of the results page here.
- Demo video: add your recorded demo URL here.

## Quick start

Requirements: Node.js 20+ and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. The manual form works without an API key. To enable AI intake, add `OPENAI_API_KEY` to `.env.local`; optionally set `OPENAI_MODEL`. Never commit `.env.local`.

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

## Deploy

Push the repository to GitHub and import it into Vercel. Set `OPENAI_API_KEY` and `OPENAI_MODEL` in the Vercel project environment settings if AI intake is enabled. Deploy and paste the public URL here: **TODO — add deployed URL**.

## Decisions

1. **Next.js App Router + TypeScript:** one codebase for the UI and server-side intake endpoint; TypeScript catches data-shape errors.
2. **Deterministic cost engine:** the LLM only extracts structured workload data. Arithmetic and savings are implemented in TypeScript, so model output cannot invent the final cost.
3. **Zod validation:** untrusted AI output is validated before it reaches the UI; errors return a manual-entry fallback message.
4. **Local storage before account creation:** form state survives reloads without asking for an email or forcing a login. This prototype does not yet persist reports in a hosted database.
5. **Conservative routing lever:** routing savings are set to zero until a defensible per-task split and benchmark evidence are implemented. This avoids manufacturing savings.

## Current scope and known gaps

This ZIP is a runnable local prototype, not a claim that every assignment acceptance criterion is complete. Before submission you must: verify current model IDs and prices from official provider pages; document benchmark-backed model tiers; implement/report persistent share URLs, public redaction, dynamic OG images, lead storage, transactional email and production rate limiting; validate pricing math with provider-specific cache and batch rules; complete the customer conversations with three real people; deploy; add screenshots/video; and maintain your own honest six-day build log and Git history.
