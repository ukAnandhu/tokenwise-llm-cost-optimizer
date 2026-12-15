# Automated tests

Run all tests with `npm test`.

| File | Coverage |
|---|---|
| `tests/cost-engine.test.ts` | Positive current spend |
| `tests/cost-engine.test.ts` | Recommended baseline never costs more than current baseline |
| `tests/cost-engine.test.ts` | Maximum of three comparison options |
| `tests/cost-engine.test.ts` | Optimized cost is never negative |
| `tests/cost-engine.test.ts` | Multi-line report totals |
| `tests/cost-engine.test.ts` | Annual savings equals 12 × monthly savings |
| `tests/cost-engine.test.ts` | Routing savings remain zero without evidence |
| `tests/cost-engine.test.ts` | Batch lever is constrained to non-cached share |
| `tests/schema.test.ts` | Valid extracted workload accepted |
| `tests/schema.test.ts` | Unsupported provider rejected |
| `tests/schema.test.ts` | Negative request count rejected |

These are starter tests. Add tests for provider-specific cache/batch pricing, task-specific tier eligibility, malformed LLM JSON, timeout behavior, rate limits, report privacy, and public share URLs before submission.
