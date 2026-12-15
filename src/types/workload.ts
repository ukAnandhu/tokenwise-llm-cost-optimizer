export const providers = ['OpenAI','Anthropic','Google','Mistral','DeepSeek','Groq'] as const;
export type Provider = typeof providers[number];
export type TaskType = 'chat'|'classification'|'summarisation'|'code-generation'|'rag'|'agentic';
export type QualityRequirement = 'frontier'|'balanced'|'cheapest';
export interface Workload {
  id: string; name: string; provider: Provider; model: string;
  requestsPerMonth: number; inputTokens: number; outputTokens: number;
  taskType: TaskType; qualityRequirement: QualityRequirement;
  repeatedPrefixPercentage: number; batchPercentage: number;
}
export interface ModelInfo { provider: Provider; id: string; label: string; tier: 1|2|3; inputPerMillion: number; outputPerMillion: number; cacheReadPerMillion?: number; batchDiscount?: number; note: string; }
