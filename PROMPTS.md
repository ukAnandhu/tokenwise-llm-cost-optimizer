# LLM prompts

## Workload extraction prompt

The server currently constructs this prompt in `src/app/api/intake/route.ts`:

```text
Extract one or more LLM workloads from this text. Return ONLY JSON with key workloads. Each workload must include id, name, provider, model, requestsPerMonth, inputTokens, outputTokens, taskType, qualityRequirement, repeatedPrefixPercentage, batchPercentage. Use only the provider/model IDs supplied in the allowed list. Use conservative estimates only when a value is missing and mark those fields in inferredFields array per workload. Never claim inferred values were explicitly stated. If a critical value is unknown use a reasonable conservative default and mark inferred.

Input: [USER DESCRIPTION]
```

System message: `You extract workload data. Do not calculate costs. Output valid JSON only.`

## Output schema

The current server validates each workload with `workloadsSchema` in `src/lib/schema.ts`. Fields include a string ID/name, provider enum, model ID, positive request/input/output counts, task and quality enums, and percentages from 0 to 100.

## Design rationale

The model is restricted to extraction. It must not calculate prices or savings. The route validates the output before returning it; the user can edit the resulting form. If the API key is absent, the provider fails, the request times out, or the schema rejects the output, the UI displays a message and manual entry remains available.

## Known improvement before submission

Add per-field provenance metadata to the API response and render an explicit “inferred” marker beside each inferred field. The present prototype prompt asks the model for `inferredFields`, but the current Zod output schema validates only workload rows; do not claim provenance display is complete until this is implemented and tested. Also add prompt-injection tests and an explicit per-IP rate limiter plus provider-enforced daily spend cap.
