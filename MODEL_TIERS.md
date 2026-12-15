# Model tiers

**Status: provisional placeholders — not benchmark validated.** The tiers in `src/lib/models.ts` are demo labels only and must not be used as defensible production recommendations.

For the final submission, create a table for each task type (chat, classification/extraction, summarisation, code generation, RAG/Q&A, agentic/multi-step). For each model placement, include:

- Provider and exact model ID
- Quality tier and why it meets the user's selected requirement
- Public benchmark or leaderboard URL (for example a task-relevant benchmark, not a generic claim)
- Provider documentation link and date checked
- Known trade-offs: latency, context window, tool use, structured output, reliability and cost
- A short note where human judgment was required

Do not infer that a model is suitable for every task merely because it is cheap or scores well on a general leaderboard.
