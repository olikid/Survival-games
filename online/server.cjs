'use strict';
// Multiplayer prototype: same-origin HTTPS-capable HTTP API, no dependencies.
// The server accepts intent only; coordinates, health and match results are authoritative.
const http=require('node:http'), fs=require('node:fs'), path=require('node:path'), vm=require('node:vm'), crypto=require('node:crypto');
const ROOT=path.resolve(__dirname,'..'), STEP=1000/30, MAX_ROOMS=100;
const source=fs.readFileSync(path.join(ROOT,'game.js'),'utf8');
const ctx=vm.createContext({console,Math,Number,Map});
vm.runInContext(source.slice(0,source.indexOf('let engine;')),ctx);
const shared=vm.runInContext(`(()=>{
const layout=makeValleyLayout(),walls=[];
const block=(x,y,width,height)=>walls.push({body:{x,y,width,height,enable:true}});
for(const h of layout.houses)block(h.x,h.y,h.w,h.h);
for(const p of layout.landmarks)for(const b of p.bodies)block(...b);
for(const f of layout.farms)for(const p of f.parts)for(const b of p.bodies)block(...b);
for(const p of layout.pools)for(const b of p.bodies)block(...b);
for(const t of layout.trees)block(t.x-9,t.y+3,18,20);
for(const b of layout.riverPlan.bodies)block(...b);
for(let i=0;i<8;i++){const a=i*Math.PI/4;block(...chestFootprint(1800+Math.cos(a)*72,1800+Math.sin(a)*72));}
for(let i=0;i<4;i++){const a=Math.PI/4+i*Math.PI/2;block(...pillarFootprint(1800+Math.cos(a)*144,1800+Math.sin(a)*144));}
for(const s of monumentStations(layout.center))block(...(s.kind==='fire'?monumentFireFootprint(s.x,s.y):monumentBannerFootprint(s.x,s.y)));
for(const c of layout.outerChests)block(...chestFootprint(c.x,c.y));
block(TRAINING_SPOT.x-9,TRAINING_SPOT.y-3,18,14);
const nav=buildRivalNavigation(walls,layout);
return {layout,nav,walls,spawns:survivalSpawns(),finals:ZONE_FINAL_SITES,rules:survivalRules,combat:combatRules,
 terrainVelocity,terrainReach,terrainSurface,cardinalFacing,attackSpec,isAttackTarget,crossesBox,tickActorStamina,
 campHealActor,zoneStateAt,zoneContains,spendStamina:survivalMethods.spendStamina};
})()`,ctx);
const sword={kind:'Sword',name:'Wood Sword'}, spec=shared.attackSpec(sword);
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v)), finite=v=>typeof v==='number'&&Number.isFinite(v);
const codeOf=()=>crypto.randomBytes(4).toString('hex').slice(0,6).toUpperCase();
const tokenOf=()=>crypto.randomBytes(24).toString('hex');
const nameOf=v=>String(v||'').trim().replace(/[^\p{L}\p{N}_ -]/gu,'').slice(0,18)||'Survivor';
function createGame(){
 const rooms=new Map(),tokens=new Map();
 function add(room,name,now){
  const id=room.players.length,spawn=shared.spawns[id*6],token=tokenOf();
  const p={id,name:nameOf(name),token,x:spawn.x,y:spawn.y,facing:spawn.facing,angle:id?Math.PI/2:-Math.PI/2,
   survival:{health:100,stamina:100,still:0,exhausted:false},input:{x:0,y:0,sprint:false},ready:false,lastSeen:now,
   inputAt:now,seq:-1,attackSeq:0,attack:null,nextAttack:0,sprinting:false,kills:0};
  room.players.push(p);tokens.set(token,{room,p});return {token,id,code:room.code};
 }
 function create(name,now=Date.now()){
  if(rooms.size>=MAX_ROOMS)throw Error('Server full');
  let code;do{code=codeOf()}while(rooms.has(code));
  const room={code,players:[],phase:'lobby',created:now,elapsed:0,countdown:3000,final:shared.finals[crypto.randomInt(shared.finals.length)],winner:null,reason:null,finishedAt:0};
  rooms.set(code,room);return add(room,name,now);
 }
 function join(code,name,now=Date.now()){
  const room=rooms.get(String(code||'').trim().toUpperCase());
  if(!room||room.phase!=='lobby'||room.players.length!==1)throw Error('Room unavailable or full');
  return add(room,name,now);
 }
 function finish(room,winner,reason,now){
  if(room.phase==='ended')return;
  room.phase='ended';room.winner=winner?.id??null;room.reason=reason;room.finishedAt=now;
  for(const p of room.players){p.input={x:0,y:0,sprint:false};p.attack=null;p.sprinting=false;}
 }
 function erase(room){rooms.delete(room.code);for(const p of room.players)tokens.delete(p.token);}
 function leave(token,now=Date.now()){
  const entry=tokens.get(token);if(!entry)return;
  const {room,p}=entry;
  if(room.phase==='lobby'){erase(room);return;}
  if(room.phase!=='ended')finish(room,room.players.find(q=>q!==p),'disconnect',now);
  tokens.delete(token);
 }
 function state(room,p){
  return {code:room.code,you:p.id,phase:room.phase,countdown:Math.ceil(room.countdown),elapsed:Math.round(room.elapsed),zone:shared.zoneStateAt(room.final,room.elapsed),winner:room.winner,reason:room.reason,
   players:room.players.map(q=>({id:q.id,name:q.name,x:q.x,y:q.y,facing:q.facing,hp:q.survival.health,stamina:q.survival.stamina,still:q.survival.still,exhausted:q.survival.exhausted,sprinting:q.sprinting,kills:q.kills,
   attack:q.attack?{angle:q.attack.angle,age:Math.max(0,room.elapsed-q.attack.start)}:null,cooldown:Math.max(0,q.nextAttack-room.elapsed),ready:q.ready}))};
 }
 function input(token,data,now=Date.now()){
  const entry=tokens.get(token);if(!entry)throw Error('Session expired');
  const {room,p}=entry;p.lastSeen=now;
  if(data.ready===true)p.ready=true;
  if(Number.isSafeInteger(data.seq)&&data.seq>p.seq){
   p.seq=data.seq;p.inputAt=now;
   const x=finite(data.x)?clamp(data.x,-1,1):0,y=finite(data.y)?clamp(data.y,-1,1):0,d=Math.max(1,Math.hypot(x,y));
   p.input={x:x/d,y:y/d,sprint:data.sprint===true};
   if(Number.isSafeInteger(data.attack)&&data.attack>p.attackSeq){
    p.attackSeq=data.attack;
    if(room.phase==='playing'&&p.survival.health>0&&room.elapsed>=p.nextAttack&&!p.attack&&shared.terrainSurface(shared.layout,p).kind!=='drop'){
     // Aim is direction only; the server decides range, timing, line of sight and damage.
     const angle=finite(data.angle)?Math.atan2(Math.sin(data.angle),Math.cos(data.angle)):p.angle;
     const normal=shared.spendStamina.call(p,spec.cost);
     p.nextAttack=room.elapsed+(normal?shared.combat.cooldown:shared.combat.exhaustedCooldown);
     p.attack={start:room.elapsed,angle,hit:false};p.angle=angle;p.facing=shared.cardinalFacing(Math.cos(angle),Math.sin(angle),p.facing);
    }
   }
  }
  return state(room,p);
 }
 function tick(now=Date.now()){
  for(const room of rooms.values()){
   if(room.phase==='ended'){if(now-room.finishedAt>90000)erase(room);continue;}
   if(room.phase==='lobby'){
    if(now-room.created>300000||room.players.some(p=>now-p.lastSeen>60000)){erase(room);continue;}
    if(room.players.length===2&&room.players.every(p=>p.ready)){room.phase='countdown';room.countdown=3000;}
    continue;
   }
   const missing=room.players.find(p=>now-p.lastSeen>20000);
   if(missing){finish(room,room.players.find(p=>p!==missing),'disconnect',now);continue;}
   if(room.phase==='countdown'){room.countdown=Math.max(0,room.countdown-STEP);if(room.countdown<=0){room.phase='playing';room.elapsed=0;}continue;}
   room.elapsed+=STEP;
   const zone=shared.zoneStateAt(room.final,room.elapsed);
   for(const p of room.players){
    if(now-p.inputAt>350)p.input={x:0,y:0,sprint:false};
    const {x,y,sprint}=p.input,d=Math.hypot(x,y),moving=d>.12;
    if(moving&&!p.attack){p.angle=Math.atan2(y,x);p.facing=shared.cardinalFacing(x,y,p.facing);}
    p.sprinting=!!(sprint&&moving&&!p.attack&&p.survival.stamina>0&&!p.survival.exhausted);
    const speed=p.attack?shared.rules.walkSpeed*.9:p.sprinting?shared.rules.sprintSpeed:shared.rules.walkSpeed;
    const v=shared.terrainVelocity(shared.layout,p,x*speed,y*speed,STEP/1000);
    const dx=v.x*STEP/1000,dy=v.y*STEP/1000,old={x:p.x,y:p.y};
    const other=room.players.find(q=>q!==p);
    const allowed=q=>shared.nav.segment(p,q,true)&&(!other||Math.hypot(q.x-other.x,q.y-other.y)>=22||Math.hypot(q.x-other.x,q.y-other.y)>Math.hypot(p.x-other.x,p.y-other.y));
    for(const delta of [[dx,dy],[dx,0],[0,dy]]){const q={x:p.x+delta[0],y:p.y+delta[1]};if(allowed(q)){p.x=q.x;p.y=q.y;break;}}
    shared.tickActorStamina(p,Math.hypot(p.x-old.x,p.y-old.y),STEP,p.sprinting,!!p.attack,moving);
   }
   // Resolve attacks after both movements. Never accept damage claims from clients.
   const hits=[];
   for(const p of room.players){
    const a=p.attack;if(!a)continue;const age=room.elapsed-a.start;
    if(!a.hit&&age>=shared.combat.impact){
     a.hit=true;const other=room.players.find(q=>q!==p);
     if(other&&shared.isAttackTarget(p,{...other,hp:other.survival.health,radius:12},a.angle,spec.range)&&shared.terrainReach(shared.layout,p,other)&&!shared.walls.some(o=>shared.crossesBox(p.x,p.y,other.x,other.y,o.body)))hits.push({p,other});
    }
    if(age>=shared.combat.duration)p.attack=null;
   }
   for(const {p,other} of hits){other.survival.health=Math.max(0,other.survival.health-spec.damage);if(other.survival.health===0)p.kills++;}
   for(const p of room.players)if(p.survival.health>0){
    if(!shared.zoneContains(zone.current,p))p.survival.health=Math.max(0,p.survival.health-zone.dps*STEP/1000);
    if(p.survival.health>0)shared.campHealActor(p,p,shared.layout.healingCamps,STEP/1000);
   }
   const alive=room.players.filter(p=>p.survival.health>0);
   if(alive.length<2)finish(room,alive[0],alive.length?'elimination':'draw',now);
  }
 }
 return {rooms,tokens,create,join,input,leave,tick};
}
const MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.webmanifest':'application/manifest+json','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.jpeg':'image/jpeg','.svg':'image/svg+xml','.mp3':'audio/mpeg','.ogg':'audio/ogg','.wav':'audio/wav','.woff2':'font/woff2'};
function makeServer(game=createGame()){
 const server=http.createServer(async(req,res)=>{
  res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Referrer-Policy','no-referrer');
  const send=(status,obj)=>{res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify(obj));};
  let url;try{url=new URL(req.url,'http://local');}catch{return send(400,{error:'Bad URL'});}
  if(url.pathname.startsWith('/api/online/')){
   if(req.method==='GET'&&url.pathname==='/api/online/health')return send(200,{online:true,protocol:1,mode:'duel'});
   if(req.method!=='POST')return send(405,{error:'Use POST'});
   // Require same-origin requests; API has no cross-origin credentials or CORS.
   if(req.headers.origin){try{if(new URL(req.headers.origin).host!==req.headers.host)return send(403,{error:'Origin not allowed'});}catch{return send(403,{error:'Origin not allowed'});}}
   if(!String(req.headers['content-type']||'').startsWith('application/json'))return send(415,{error:'JSON required'});
   try{
    let raw='';for await(const chunk of req){raw+=chunk;if(raw.length>2048){return send(413,{error:'Request too large'});}}
    const data=JSON.parse(raw||'{}');if(!data||typeof data!=='object'||Array.isArray(data))throw Error('Bad request');
    const token=String(req.headers.authorization||'').replace(/^Bearer /,'');
    if(url.pathname==='/api/online/create')return send(200,game.create(data.name));
    if(url.pathname==='/api/online/join')return send(200,game.join(data.code,data.name));
    if(url.pathname==='/api/online/input')return send(200,game.input(token,data));
    if(url.pathname==='/api/online/leave'){game.leave(token);return send(200,{ok:true});}
    return send(404,{error:'Unknown endpoint'});
   }catch(e){return send(400,{error:e instanceof SyntaxError?'Invalid JSON':e.message});}
  }
  if(req.method!=='GET'&&req.method!=='HEAD')return send(405,{error:'Method not allowed'});
  let rel;try{rel=decodeURIComponent(url.pathname).replace(/^\/+/, '')||'index.html';}catch{return send(400,{error:'Bad path'});}
  const file=path.resolve(ROOT,rel),ext=path.extname(file).toLowerCase();
  if(!file.startsWith(ROOT+path.sep)||rel.split('/').some(s=>s.startsWith('.'))||!MIME[ext]||rel.startsWith('tests/')||rel==='package.json'||rel.startsWith('online/')&&rel!=='online/client.js')return send(404,{error:'Not found'});
  fs.stat(file,(err,stat)=>{if(err||!stat.isFile())return send(404,{error:'Not found'});res.writeHead(200,{'Content-Type':MIME[ext],'Content-Length':stat.size,'Cache-Control':'no-cache'});if(req.method==='HEAD')res.end();else fs.createReadStream(file).pipe(res);});
 });
 const timer=setInterval(()=>game.tick(),STEP);timer.unref();server.on('close',()=>clearInterval(timer));return server;
}
if(require.main===module){const port=Number(process.env.PORT)||8080;makeServer().listen(port,'0.0.0.0',()=>console.log('Survival Games multiplayer listening on '+port));}
module.exports={createGame,makeServer,shared,STEP};
