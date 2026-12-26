'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');const path=require('node:path');
const {makeServer}=require('../online/server.cjs');
const vm=require('node:vm');
(async()=>{
 const server=makeServer(); await new Promise(r=>server.listen(0,'127.0.0.1',r));
 try{
  const base='http://127.0.0.1:'+server.address().port+'/api/online/';
  const origin='https://olikid.github.io', bad='https://untrusted.example';
  const health=await fetch(base+'health',{headers:{Origin:origin}});
  assert.equal(health.headers.get('access-control-allow-origin'),origin);assert.equal((await health.json()).unified,true);
  assert.equal((await fetch(base+'health',{headers:{Origin:bad}})).status,403);
  const preflight=async(o,method='POST',h='content-type, authorization')=>fetch(base+'input',{method:'OPTIONS',headers:{Origin:o,'Access-Control-Request-Method':method,'Access-Control-Request-Headers':h}});
  let options=await preflight(origin);assert.equal(options.status,204);assert.equal(options.headers.get('access-control-allow-origin'),origin);assert.match(options.headers.get('access-control-allow-headers'),/Authorization/i);assert.equal(options.headers.get('access-control-allow-credentials'),null);
  assert.equal((await preflight(bad)).status,403);assert.equal((await preflight(origin,'DELETE')).status,403);assert.equal((await preflight(origin,'POST','x-private')).status,403);
  async function post(route,body,token){const res=await fetch(base+route,{method:'POST',headers:{Origin:origin,'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},body:JSON.stringify(body)});assert.equal(res.headers.get('access-control-allow-origin'),origin);return {status:res.status,...await res.json()};}
  const a=await post('create',{name:'A'}),b=await post('join',{name:'B',code:a.code});assert.equal(a.status,200);assert.equal(b.status,200);
  assert.equal((await post('input',{seq:0},a.token)).players.length,2);
  assert.equal((await post('input',{seq:0},'invalid')).status,400);
  await post('leave',{},a.token);await post('leave',{},b.token);
  const root=path.join(__dirname,'..'),html=fs.readFileSync(path.join(root,'index.html'),'utf8'),client=fs.readFileSync(path.join(root,'online/client.js'),'utf8'),wake=fs.readFileSync(path.join(root,'online-launch.js'),'utf8');
  assert.match(html,/<button[^>]+id="onlineTile"/);assert.match(html,/<dialog id="onlineWake"/);assert.match(html,/<dialog id="onlineDialog"/);
  assert(!wake.includes('location.assign'));assert(!wake.includes('location.replace'));assert(!wake.includes('OPEN DIRECTLY'));
  const elements=new Map();const el=id=>{if(!elements.has(id))elements.set(id,{open:false,dataset:{},hidden:false,focus(){},showModal(){this.open=true},close(){this.open=false},addEventListener(type,fn){this[type]=fn}});return elements.get(id)};
  let received, healthCalls=0, room=0;
  const mock={URL,URLSearchParams,AbortController,AbortSignal,Date,console,location:new URL('https://olikid.github.io/Survival-games/?room=ABC123'),document:{getElementById:el},window:{addEventListener(){}},fetch:async(url)=>{received=String(url);healthCalls++;return {ok:true,json:async()=>({online:true,protocol:2,loot:true})}},setTimeout,clearTimeout};
  vm.createContext(mock);vm.runInContext(wake+'\n'+client+'\nSurvivalOnline.init()',mock);
  assert(el('onlineWake').open);await new Promise(r=>setTimeout(r,700));assert.equal(healthCalls,1);assert.match(received,/^https:\/\/survival-games-online\.onrender\.com\/api\/online\/health/);assert(el('onlineDialog').open);assert(!el('onlineWake').open);assert.equal(el('onlineCode').value,'ABC123');
  assert.match(client,/hosted\?canonical:location\.href/);
  console.log('PASS unified GitHub Pages client: CORS health, allowed preflight, foreign-origin rejection, authenticated cross-origin room API, same-page wake and invite');
 }finally{await new Promise(r=>server.close(r))}
})().catch(e=>{console.error(e);process.exitCode=1;});
