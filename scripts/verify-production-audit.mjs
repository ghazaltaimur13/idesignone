import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';
const base=process.env.TEST_BASE_URL || 'http://localhost:3100';
let failures=0;
async function check(name,fn){try{await fn();console.log('PASS '+name);}catch(e){failures++;console.error('FAIL '+name+': '+e.message);}}
const transport={'Content-Type':'application/json',Accept:'application/json, text/event-stream'};
const post=(body,headers={})=>fetch(base+'/api/mcp',{method:'POST',headers:{...transport,...headers},body:JSON.stringify(body)});
await check('MCP invalid messages, arguments, version, origin and media types',async()=>{
 for(const body of [[],null,{jsonrpc:'2.0',id:null,method:'ping'},{jsonrpc:'2.0',id:1,method:'ping',params:[]}]) assert.equal((await post(body)).status,400);
 for(const args of [[],null,'',1,{secret:'value'}]){const r=await post({jsonrpc:'2.0',id:1,method:'tools/call',params:{name:'get_company',arguments:args}});assert.equal((await r.json()).error.code,-32602);assert.equal(r.headers.get('cache-control'),'no-store');}
 assert.equal((await post({},{Origin:'https://invalid.example'})).status,403);
 assert.equal((await post({}, {'MCP-Protocol-Version':'invalid'})).status,400);
 assert.equal((await post({}, {Accept:'text/html'})).status,406);
 assert.equal((await post({}, {'Content-Type':'text/plain'})).status,415);
 assert.equal((await post({jsonrpc:'2.0',method:'notifications/initialized'})).status,202);
 assert.equal((await fetch(base+'/api/mcp')).status,405);
});
await check('Markdown quality values, HEAD, POST and cache isolation',async()=>{
 for(const [accept,type] of [['text/markdown;q=0, text/html','text/html'],['text/markdown;q=0.2, */*;q=1','text/html'],['text/markdown, text/html;q=0.5','text/markdown'],['TEXT/MARKDOWN','text/markdown']]){
 const r=await fetch(base+'/pricing',{headers:{Accept:accept}});assert(r.headers.get('content-type').includes(type));assert(r.headers.get('vary').toLowerCase().includes('accept'));}
 const head=await fetch(base+'/pricing.md',{method:'HEAD'});assert.equal(await head.text(),'');assert(head.headers.get('cache-control').includes('must-revalidate'));
 assert(!(await fetch(base+'/pricing.md',{method:'POST'})).headers.get('content-type')?.includes('text/markdown'));
});
await check('Public discovery caching and canonical links',async()=>{for(const path of ['/llms.txt','/robots.txt','/.well-known/mcp/server-card.json']){const r=await fetch(base+path);assert(r.headers.get('cache-control').includes('max-age=300'));}const r=await fetch(base+'/pricing.md');assert(r.headers.get('link').includes('rel="canonical"'));});
await check('WebMCP registration, execution and cleanup on all supported APIs',async()=>{
 const source=readFileSync('src/components/webmcp.tsx','utf8').replace(/^import .*;$/gm,'').replace('export function WebMCP','function WebMCP');
 const js=ts.transpile(source,{target:ts.ScriptTarget.ES2022});
 for(const kind of ['modern','document','legacy','absent','reject']){
  const calls=[];const removed=[];let cleanup;
  const context={registerTool(tool,options){calls.push(tool);if(options)options.signal.addEventListener('abort',()=>removed.push(tool.name));return kind==='reject'?Promise.reject(new Error('unsupported')):undefined;},unregisterTool(name){removed.push(name);}};
  const sandbox={AbortController,JSON,tools:['company','features','pricing','contact'].map(name=>({name:'get_'+name,description:name,inputSchema:{type:'object'},annotations:{readOnlyHint:true}})),toolResult:name=>({content:[{type:'text',text:name}]}),useEffect:fn=>{cleanup=fn();},window:kind==='modern'?{toolManager:context}:{},document:kind==='document'||kind==='reject'?{modelContext:context}:{},navigator:kind==='legacy'?{modelContext:context}:{}};
  vm.runInNewContext(js+';WebMCP();',sandbox);await new Promise(resolve=>setImmediate(resolve));
  assert.equal(calls.length,kind==='absent'?0:4);
  for(const tool of calls){assert.equal(typeof tool.execute,'function');const result=await tool.execute();assert(kind==='modern'?JSON.parse(result).content:result.content);assert(kind==='modern'?tool.naturalLanguageProperties.annotations.readOnlyHint:tool.annotations.readOnlyHint);}
  cleanup?.();if(!['absent','reject'].includes(kind))assert.equal(new Set(removed).size,4);
 }
});
await check('Existing forms reject malformed input, accept honeypots and enforce rate limits without sending mail',async()=>{
 for(const path of ['/api/contact','/api/demo']){
 const send=body=>fetch(base+path,{method:'POST',headers:{'Content-Type':'application/json'},body});
 assert.equal((await send('{')).status,400);assert.equal((await send('{}')).status,400);
 for(let i=0;i<3;i++)assert.deepEqual(await(await send('{"website":"audit-bot"}')).json(),{ok:true});
 const limited=await send('{}');assert.equal(limited.status,429);assert(Number(limited.headers.get('retry-after'))>0);
 }
});
await check('Public output contains no environment access or private module imports',()=>{for(const path of ['src/lib/agent-content.ts','src/components/webmcp.tsx','src/app/api/mcp/route.ts','src/proxy.ts']){const source=readFileSync(path,'utf8');assert(!/process\.env|@\/lib\/(mailer|form-validation|rate-limit)|cookies\(/.test(source));}});
process.exitCode=failures?1:0;
