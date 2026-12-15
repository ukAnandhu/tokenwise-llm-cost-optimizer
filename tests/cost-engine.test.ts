import {describe,it,expect} from 'vitest';
import {calculateLine,calculateReport} from '../src/lib/cost-engine';
import type {Workload} from '../src/types/workload';
const sample:Workload={id:'1',name:'Support bot',provider:'OpenAI',model:'gpt-4o',requestsPerMonth:40000,inputTokens:1200,outputTokens:350,taskType:'chat',qualityRequirement:'balanced',repeatedPrefixPercentage:30,batchPercentage:20};
describe('cost engine',()=>{
 it('calculates a positive current monthly cost',()=>expect(calculateLine(sample).currentMonthly).toBeGreaterThan(0));
 it('does not recommend a more expensive baseline as savings',()=>expect(calculateLine(sample).recommendedMonthly).toBeLessThanOrEqual(calculateLine(sample).currentMonthly));
 it('returns at most three model options',()=>expect(calculateLine(sample).topOptions.length).toBeLessThanOrEqual(3));
 it('never returns negative optimized cost',()=>expect(calculateLine(sample).optimisedMonthly).toBeGreaterThanOrEqual(0));
 it('adds monthly savings across workloads',()=>{const r=calculateReport([sample,sample]);expect(r.currentMonthly).toBeCloseTo(2*calculateLine(sample).currentMonthly)});
 it('calculates annual savings as twelve months',()=>{const r=calculateReport([sample]);expect(r.annualSavings).toBeCloseTo(r.monthlySavings*12)});
 it('keeps routing at zero until a split is evidence-based',()=>expect(calculateLine(sample).routingSavings).toBe(0));
 it('does not apply batch savings to more than the non-cached share',()=>{const w={...sample,repeatedPrefixPercentage:80,batchPercentage:100};const line=calculateLine(w);expect(line.batchSavings).toBeLessThanOrEqual(line.recommendedMonthly*.2)});
});
