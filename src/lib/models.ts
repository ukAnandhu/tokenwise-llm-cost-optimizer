import type { ModelInfo, Provider } from '@/types/workload';
// DEMO ESTIMATES ONLY. Replace every value with a dated, verified official price before submission.
// The assignment requires current model coverage and official citations in PRICING_SOURCES.md.
export const models: ModelInfo[] = [
 {provider:'OpenAI',id:'gpt-4o',label:'GPT-4o (demo)',tier:1,inputPerMillion:2.5,outputPerMillion:10,cacheReadPerMillion:1.25,batchDiscount:.5,note:'General-purpose frontier-class example'},
 {provider:'OpenAI',id:'gpt-4o-mini',label:'GPT-4o mini (demo)',tier:2,inputPerMillion:.15,outputPerMillion:.6,cacheReadPerMillion:.075,batchDiscount:.5,note:'Lower-cost general-purpose example'},
 {provider:'Anthropic',id:'claude-3-5-sonnet-latest',label:'Claude Sonnet (demo)',tier:1,inputPerMillion:3,outputPerMillion:15,cacheReadPerMillion:.3,batchDiscount:.5,note:'Reasoning and coding example'},
 {provider:'Anthropic',id:'claude-3-5-haiku-latest',label:'Claude Haiku (demo)',tier:3,inputPerMillion:.8,outputPerMillion:4,cacheReadPerMillion:.08,batchDiscount:.5,note:'Fast, lower-cost example'},
 {provider:'Google',id:'gemini-1.5-pro',label:'Gemini Pro (demo)',tier:1,inputPerMillion:1.25,outputPerMillion:5,batchDiscount:.5,note:'Long-context example'},
 {provider:'Google',id:'gemini-1.5-flash',label:'Gemini Flash (demo)',tier:2,inputPerMillion:.075,outputPerMillion:.3,batchDiscount:.5,note:'Fast lower-cost example'},
 {provider:'Mistral',id:'mistral-large-latest',label:'Mistral Large (demo)',tier:1,inputPerMillion:2,outputPerMillion:6,batchDiscount:.5,note:'Flagship example'},
 {provider:'Mistral',id:'mistral-small-latest',label:'Mistral Small (demo)',tier:2,inputPerMillion:.2,outputPerMillion:.6,batchDiscount:.5,note:'Smaller model example'},
 {provider:'DeepSeek',id:'deepseek-chat',label:'DeepSeek Chat (demo)',tier:2,inputPerMillion:.27,outputPerMillion:1.1,note:'General chat example'},
 {provider:'DeepSeek',id:'deepseek-reasoner',label:'DeepSeek Reasoner (demo)',tier:1,inputPerMillion:.55,outputPerMillion:2.19,note:'Reasoning example'},
 {provider:'Groq',id:'llama-3.1-8b-instant',label:'Llama 3.1 8B on Groq (demo)',tier:3,inputPerMillion:.05,outputPerMillion:.08,note:'Hosted open-weight example'},
 {provider:'Groq',id:'llama-3.3-70b-versatile',label:'Llama 3.3 70B on Groq (demo)',tier:2,inputPerMillion:.59,outputPerMillion:.79,note:'Hosted open-weight example'}
];
export const getModels = (provider: Provider) => models.filter(m=>m.provider===provider);
