import { NextRequest,NextResponse } from 'next/server';
import { z } from 'zod';
import { workloadsSchema } from '@/lib/schema';
import { models } from '@/lib/models';
const bodySchema=z.object({description:z.string().trim().min(10).max(3000)});
export async function POST(req:NextRequest){
 const body=bodySchema.safeParse(await req.json().catch(()=>null)); if(!body.success)return NextResponse.json({error:'Enter a description between 10 and 3,000 characters.'},{status:400});
 if(!process.env.OPENAI_API_KEY)return NextResponse.json({error:'AI intake is not configured. Add OPENAI_API_KEY to .env.local or use the manual form.'},{status:503});
 const controller=new AbortController(); const timeout=setTimeout(()=>controller.abort(),12000);
 try{
  const prompt=`Extract one or more LLM workloads from this text. Return ONLY JSON with key workloads. Each workload must include id, name, provider (OpenAI, Anthropic, Google, Mistral, DeepSeek, Groq), model (choose only from this allowed list: ${models.map(m=>`${m.provider}:${m.id}`).join(', ')}), requestsPerMonth, inputTokens, outputTokens, taskType (chat, classification, summarisation, code-generation, rag, agentic), qualityRequirement (frontier, balanced, cheapest), repeatedPrefixPercentage, batchPercentage. Use conservative estimates only when a value is missing and mark those fields in inferredFields array per workload. Never claim inferred values were explicitly stated. If a critical value is unknown use a reasonable conservative default and mark inferred. Input: ${body.data.description}`;
  const response=await fetch('https://api.openai.com/v1/chat/completions',{method:'POST',headers:{Authorization:`Bearer ${process.env.OPENAI_API_KEY}`,'Content-Type':'application/json'},body:JSON.stringify({model:process.env.OPENAI_MODEL||'gpt-4o-mini',temperature:0,response_format:{type:'json_object'},messages:[{role:'system',content:'You extract workload data. Do not calculate costs. Output valid JSON only.'},{role:'user',content:prompt}]}),signal:controller.signal});
  if(!response.ok)throw new Error('AI provider request failed. Continue with the manual form.');
  const payload=await response.json(); const raw=JSON.parse(payload.choices?.[0]?.message?.content||'{}');
  const parsed=workloadsSchema.safeParse(raw.workloads); if(!parsed.success)throw new Error('AI returned data that failed validation. Continue with the manual form.');
  return NextResponse.json({workloads:parsed.data});
 }catch(e){return NextResponse.json({error:e instanceof Error?e.message:'AI intake failed. Continue manually.'},{status:502});}finally{clearTimeout(timeout)}
}
