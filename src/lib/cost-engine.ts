import { models } from './models';
import type { Workload } from '@/types/workload';
export interface LineResult { workload: Workload; currentMonthly: number; recommendedModel: string; recommendedMonthly: number; downgradeSavings: number; cacheSavings: number; batchSavings: number; routingSavings: number; committedSavings: number; optimisedMonthly: number; topOptions: {model:string;monthly:number;tier:number}[]; }
const cost=(requests:number,input:number,output:number,inPrice:number,outPrice:number)=>requests*(input*inPrice+output*outPrice)/1_000_000;
export function calculateLine(w:Workload):LineResult {
 const current=models.find(m=>m.id===w.model) ?? models.find(m=>m.provider===w.provider)!;
 const currentMonthly=cost(w.requestsPerMonth,w.inputTokens,w.outputTokens,current.inputPerMillion,current.outputPerMillion);
 const eligible=models.filter(m=>m.tier <= (w.qualityRequirement==='frontier'?1:w.qualityRequirement==='balanced'?2:3)).sort((a,b)=>cost(w.requestsPerMonth,w.inputTokens,w.outputTokens,a.inputPerMillion,a.outputPerMillion)-cost(w.requestsPerMonth,w.inputTokens,w.outputTokens,b.inputPerMillion,b.outputPerMillion));
 const recommended=eligible[0] ?? current;
 const recommendedMonthly=Math.min(currentMonthly,cost(w.requestsPerMonth,w.inputTokens,w.outputTokens,recommended.inputPerMillion,recommended.outputPerMillion));
 const downgradeSavings=Math.max(0,currentMonthly-recommendedMonthly);
 // Levers are applied to the selected baseline only; caching and batch are mutually exclusive on their traffic shares.
 const cacheable=Math.min(1,Math.max(0,w.repeatedPrefixPercentage/100));
 const cacheRate=recommended.cacheReadPerMillion ?? recommended.inputPerMillion;
 const cacheSavings=cost(w.requestsPerMonth,w.inputTokens*cacheable,w.outputTokens,recommended.inputPerMillion-cacheRate,0);
 const batchShare=Math.min(1-cacheable,Math.max(0,w.batchPercentage/100));
 const batchSavings=recommended.batchDiscount ? recommendedMonthly*batchShare*recommended.batchDiscount : 0;
 const routingSavings=recommendedMonthly*.0; // Conservative: no routing savings without a validated task-level split.
 const afterLevers=Math.max(0,recommendedMonthly-cacheSavings-batchSavings-routingSavings);
 const committedSavings=afterLevers*.2;
 const optimisedMonthly=Math.max(0,afterLevers-committedSavings);
 const topOptions=models.filter(m=>m.tier <= (w.qualityRequirement==='frontier'?1:w.qualityRequirement==='balanced'?2:3)).map(m=>({model:m.label,monthly:cost(w.requestsPerMonth,w.inputTokens,w.outputTokens,m.inputPerMillion,m.outputPerMillion),tier:m.tier})).sort((a,b)=>a.monthly-b.monthly).slice(0,3);
 return {workload:w,currentMonthly,recommendedModel:recommended.label,recommendedMonthly,downgradeSavings,cacheSavings,batchSavings,routingSavings,committedSavings,optimisedMonthly,topOptions};
}
export function calculateReport(workloads:Workload[]) { const lines=workloads.map(calculateLine); const currentMonthly=lines.reduce((s,x)=>s+x.currentMonthly,0); const optimisedMonthly=lines.reduce((s,x)=>s+x.optimisedMonthly,0); return {lines,currentMonthly,optimisedMonthly,monthlySavings:Math.max(0,currentMonthly-optimisedMonthly),annualSavings:Math.max(0,currentMonthly-optimisedMonthly)*12,levers:{downgrade:lines.reduce((s,x)=>s+x.downgradeSavings,0),caching:lines.reduce((s,x)=>s+x.cacheSavings,0),batch:lines.reduce((s,x)=>s+x.batchSavings,0),routing:lines.reduce((s,x)=>s+x.routingSavings,0)}}; }
