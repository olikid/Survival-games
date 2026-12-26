'use strict';
const assert=require('node:assert/strict');
const {createGame,makeServer,shared,STEP}=require('../online/server.cjs');
const delay=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 const game=createGame(),server=makeServer(game);
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 try{
  const base='http://127.0.0.1:'+server.address().port+'/api/online/';
  async function send(route,body={},token){
   const r=await fetch(base+route,{method:'POST',headers:{'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},body:JSON.stringify(body)});
   return {status:r.status,...await r.json()};
  }
  const health=await (await fetch(base+'health')).json();assert.equal(health.protocol,2);
  const a=await send('create',{name:'MARKUS'}),b=await send('join',{name:'NORA',code:a.code});
  assert.equal(a.status,200);assert.equal(b.status,200);assert.notEqual(a.token,b.token);
  assert.equal((await send('join',{name:'Third',code:a.code})).status,400);
  assert.equal((await send('input',{seq:0},'invalid')).status,400);
  const s1=await send('input',{ready:true,seq:0},a.token),s2=await send('input',{ready:true,seq:0},b.token);
  assert.equal(s1.players.length,2);assert.equal(s2.you,1);assert.equal(s1.players[0].name,'MARKUS');
  assert(!JSON.stringify(s1).includes(a.token)&&!JSON.stringify(s1).includes(b.token));
  const room=game.rooms.get(a.code);
  assert.equal(shared.matchCountdownMs,5000);assert.equal(s2.countdown,shared.matchCountdownMs);
  await delay(shared.matchCountdownMs+330);
  let state=await send('input',{seq:1,x:1,y:0,sprint:false,position:{x:1,y:1},health:999},a.token);
  assert.equal(state.phase,'playing');assert.equal(state.players[0].hp,100);
  await delay(220);state=await send('input',{seq:2,x:0,y:0},a.token);
  assert(state.players[0].x>s1.players[0].x+5,'server moves real client');
  const other=await send('input',{seq:1},b.token);
  assert.equal(other.players[0].x,state.players[0].x,'other client observes movement');
  assert.equal(other.players[0].y,state.players[0].y);
  const old=state.players[0].x;
  await delay(500);state=await send('input',{seq:1,x:-1},a.token);assert.equal(state.players[0].x,old,'stale input rejected');
  // Arrange two actors in the same legal clearing to test the real input API,
  // not a client-provided position. Camp and damage are server-owned.
  const camp=shared.layout.healingCamps[4],p=room.players[0],q=room.players[1];
  let pair=null;
  for(let i=0;i<32&&!pair;i++){
   const ang=i*Math.PI/16,from={x:camp.x+Math.cos(ang)*55,y:camp.y+Math.sin(ang)*55};
   const to={x:from.x+Math.cos(ang)*32,y:from.y+Math.sin(ang)*32};
   if(shared.nav.segment(from,to)&&shared.terrainReach(shared.layout,from,to)&&!shared.walls.some(o=>shared.crossesBox(from.x,from.y,to.x,to.y,o.body)))pair={from,to,ang};
  }
  assert(pair,'legal combat test area');
  Object.assign(p,pair.from);Object.assign(q,pair.to);p.survival.health=40;q.survival.health=100;
  const hp=p.survival.health;await delay(200);assert(p.survival.health>hp,'camp heals on server');
  await send('input',{seq:3,x:0,y:0,attack:1,angle:pair.ang,damage:10000},a.token);
  await delay(160);assert.equal(q.survival.health,85,'authoritative 15 damage');
  const hitState=await send('input',{seq:3},a.token);assert.equal(hitState.combatEvents.length,1);const hit=hitState.combatEvents[0];assert.equal(hit.attacker,0);assert.equal(hit.victim,1);assert.equal(hit.damage,15);assert.equal(hit.sword,true);
  await send('input',{seq:4,attack:1,angle:pair.ang},a.token);await delay(450);assert.equal(q.survival.health,85,'duplicate attack not replayed');assert.equal(room.combatEvents.length,1);
  q.survival.health=10;
  await send('input',{seq:5,attack:2,angle:pair.ang},a.token);await delay(180);
  state=await send('input',{seq:6},a.token);const result=await send('input',{seq:2},b.token);
  assert.equal(state.phase,'ended');assert.equal(state.winner,0);assert.equal(result.winner,0);assert.equal(state.players[0].kills,1);assert.equal(result.players[1].hp,0);
  const c=await send('create',{name:'C'}),d=await send('join',{name:'D',code:c.code});
  await send('input',{seq:0,ready:true},c.token);await send('input',{seq:0,ready:true},d.token);await delay(60);
  await send('leave',{},d.token);const gone=await send('input',{seq:1},c.token);assert.equal(gone.reason,'disconnect');assert.equal(gone.winner,0);
  // Static server must not expose source server files or implementation secrets.
  const root=base.replace('/api/online/','/');assert.equal((await fetch(root)).status,200);assert.equal((await fetch(root+'online/client.js')).status,200);
  assert.equal((await fetch(root+'online/server.cjs')).status,404);
  const foreign=await fetch(base+'create',{method:'POST',headers:{'Content-Type':'application/json',Origin:'https://example.com'},body:'{}'});assert.equal(foreign.status,403);
  console.log('PASS real HTTP clients, private room, authorization, countdown, shared movement, server HP and damage, camp healing, replay protection, shared match result, disconnect, static serving');
 }finally{await new Promise(r=>server.close(r));}
})().catch(e=>{console.error(e);process.exitCode=1;});
