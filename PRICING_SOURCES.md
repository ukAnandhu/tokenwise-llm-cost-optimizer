# Pricing sources

**Status: NOT VERIFIED — demo data only.** The application currently reads illustrative values from `src/lib/models.ts`. Do not treat them as published prices. For the final assignment, open each official provider pricing page on the date you submit, record exact model IDs, input/output prices, cache read/write prices, batch discounts and relevant limits, then update the code and this document together.

## Official provider pricing pages to verify

- OpenAI: https://openai.com/api/pricing/
- Anthropic: https://www.anthropic.com/pricing#api
- Google Gemini API: https://ai.google.dev/gemini-api/docs/pricing
- Mistral: https://mistral.ai/pricing
- DeepSeek: https://api-docs.deepseek.com/quick_start/pricing
- Groq: https://groq.com/pricing/

For every model, add: exact API model ID; input USD / 1M tokens; output USD / 1M tokens; cache write/read prices if supported; batch discount if supported; official URL; date checked (YYYY-MM-DD). Do not assume discounts or cache support are identical across providers.
