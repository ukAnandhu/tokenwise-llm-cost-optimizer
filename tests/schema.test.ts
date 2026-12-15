import {describe,it,expect} from 'vitest';
import {workloadsSchema} from '../src/lib/schema';
const valid={id:'x',name:'Test',provider:'OpenAI',model:'gpt-4o',requestsPerMonth:100,inputTokens:10,outputTokens:10,taskType:'chat',qualityRequirement:'balanced',repeatedPrefixPercentage:20,batchPercentage:10};
describe('workload validation',()=>{
 it('accepts valid workload output',()=>expect(workloadsSchema.safeParse([valid]).success).toBe(true));
 it('rejects unsupported providers',()=>expect(workloadsSchema.safeParse([{...valid,provider:'Unknown'}]).success).toBe(false));
 it('rejects negative request counts',()=>expect(workloadsSchema.safeParse([{...valid,requestsPerMonth:-1}]).success).toBe(false));
});
