# Architecture

## System diagram

```mermaid
flowchart TD
  A[Visitor] --> B[Next.js workload form]
  B --> C{Plain-English intake?}
  C -->|Yes| D[POST /api/intake]
  D --> E[LLM provider]
  E --> F[Zod validation]
  F -->|Valid| G[Editable workload draft]
  F -->|Invalid / timeout / unavailable| H[Manual form fallback]
  C -->|No| H
  G --> I[User reviews and edits]
  H --> I
  I --> J[Deterministic TypeScript cost engine]
  J --> K[Results UI]
```

## Data flow

1. The visitor enters workload lines manually or describes them in plain English.
2. The server intake route enforces a 3,000-character maximum and a 12-second timeout. It calls the configured LLM only on the server.
3. The response is parsed as JSON and validated against the Zod workload schema. A failed request returns a clear error and leaves manual entry available.
4. The visitor reviews and edits all extracted values before requesting a calculation.
5. The cost engine calculates current and illustrative optimized cost deterministically. No LLM is used in arithmetic.
6. The browser persists the current form in local storage.

## Stack choice

Next.js App Router, React, TypeScript, Zod and Vitest. This keeps the project small, provides a server-only API route for secrets, and allows the same repository to deploy to Vercel.

## LLM cost and latency bounds

The intake text is capped at 3,000 characters, requests time out after 12 seconds, temperature is zero, and the response is constrained to JSON. The manual workflow does not need an LLM key. **Production work still required:** IP-based rate limiting, a hard daily $5 provider spend cap, monitoring/alerts, and provider-side budget enforcement. A client-side limit is not security.

## Scaling to 10,000 reports/day

Move report data to Postgres/Supabase with indexed report IDs, use a queue for email and OG-image generation, cache immutable pricing snapshots, apply distributed IP/user rate limits, and isolate AI extraction behind a budget-aware service. Add structured logs, tracing, error budgets, backups, and load tests. Keep calculations deterministic and version each pricing snapshot used by a report.

## Important trade-off

This prototype uses illustrative values in `src/lib/models.ts`; they must not be presented as live provider pricing. The model tier mapping is also a placeholder pending benchmark research.
