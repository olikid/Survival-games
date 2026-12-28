'use strict';
// Xethia Royale: same-origin and explicitly allowlisted GitHub Pages API, no dependencies.
// The server accepts intent only; coordinates, health and match results are authoritative.
const http=require('node:http'), fs=require('node:fs'), path=require('node:path'), vm=require('node:vm'), crypto=require('node:crypto');
const ROOT=path.resolve(__dirname,'..'), STEP=1000/30, MAX_ROOMS=100;
const source=fs.readFileSync(path.join(ROOT,'game.js'),'utf8');
const ctx=vm.createContext({console,Math,Number,Map});
vm.runInContext(source.slice(0,source.indexOf('let engine;')),ctx);
const shared=vm.runInContext(`(()=>{
const layout=makeValleyLayout(),walls=[],chests=[];
const block=(x,y,width,height)=>{const o={body:{x,y,width,height,enable:true}};walls.push(o);return o;};
const chest=(x,y)=>chests.push({id:chests.length,x,y,zone:block(...chestFootprint(x,y))});
for(const h of layout.houses)block(h.x,h.y,h.w,h.h);
for(const p of layout.landmarks)for(const b of p.bodies)block(...b);
for(const f of layout.farms)for(const p of f.parts)for(const b of p.bodies)block(...b);
for(const p of layout.pools)for(const b of p.bodies)block(...b);
for(const t of layout.trees)block(t.x-9,t.y+3,18,20);
for(const b of layout.riverPlan.bodies)block(...b);
for(let i=0;i<8;i++){const a=i*Math.PI/4;chest(1800+Math.cos(a)*monumentLayout.chestRadius,1800+Math.sin(a)*monumentLayout.chestRadius);}
for(let i=0;i<4;i++){const a=Math.PI/4+i*Math.PI/2;block(...pillarFootprint(1800+Math.cos(a)*144,1800+Math.sin(a)*144));}
for(const s of monumentStations(layout.center))block(...(s.kind==='fire'?monumentFireFootprint(s.x,s.y):monumentBannerFootprint(s.x,s.y)));
for(const c of layout.outerChests)chest(c.x,c.y);
block(TRAINING_SPOT.x-9,TRAINING_SPOT.y-3,18,14);
const nav=buildRivalNavigation(walls,layout);
return {matchCountdownMs:MATCH_COUNTDOWN_MS,layout,nav,walls,chests,spawns:survivalSpawns(),finals:ZONE_FINAL_SITES,rules:survivalRules,combat:combatRules,
 terrainVelocity,terrainReach,terrainSurface,cardinalFacing,attackSpec,isAttackTarget,crossesBox,tickActorStamina,
 campHealActor,chooseMatchWeather,campsActive,zoneStateAt,zoneContains,spendStamina:survivalMethods.spendStamina,initCondition,lootMethods,depositChestItem,placeInventoryItem,sortBackpack,moveBackpackItem,actorPotion,armorDamage,bestSpareSword:survivalMethods.bestSpareSword};
})()`,ctx);
const sword={kind:'Sword',name:'Wood Sword'};
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v)), finite=v=>typeof v==='number'&&Number.isFinite(v);
const codeOf=()=>crypto.randomBytes(4).toString('hex').slice(0,6).toUpperCase();
const tokenOf=()=>crypto.randomBytes(24).toString('hex');
const nameOf=v=>String(v||'').trim().replace(/[^\p{L}\p{N}_ -]/gu,'').slice(0,18)||'Survivor';
function createGame({chooseWeather=()=> 'clear'}={}){
 const rooms=new Map(),tokens=new Map();
 function add(room,name,now){
  const id=room.players.length,spawn=shared.spawns[id*6],token=tokenOf();
  const p={id,name:nameOf(name),token,x:spawn.x,y:spawn.y,facing:spawn.facing,angle:id?Math.PI/2:-Math.PI/2,
   survival:{health:100,stamina:100,still:0,exhausted:false},input:{x:0,y:0,sprint:false},ready:false,lastSeen:now,
   inputAt:now,seq:-1,attackSeq:0,attack:null,nextAttack:0,sprinting:false,kills:0,equipment:{Sword:{...sword,id:room.nextItem++}},bag:[],actionSeq:0,actionResult:null};
  for(const key of ['rank','store','canStore','canLoot','loot','equip'])p[key]=shared.lootMethods[key];
  p.sound=()=>{};p.notice=()=>{};
  room.players.push(p);tokens.set(token,{room,p});return {token,id,code:room.code,weather:room.weather};
 }
 function create(name,now=Date.now()){
  if(rooms.size>=MAX_ROOMS)throw Error('Server full');
  let code;do{code=codeOf()}while(rooms.has(code));
  const room={code,weather:chooseWeather()==='rain'?'rain':'clear',players:[],phase:'lobby',created:now,elapsed:0,countdown:shared.matchCountdownMs,final:shared.finals[crypto.randomInt(shared.finals.length)],winner:null,reason:null,finishedAt:0};
  room.nextItem=1;room.lootRev=0;room.drops=[];room.nextDrop=1;room.nextCombatEvent=1;room.combatEvents=[];
  room.chests=shared.chests.map(c=>({...c,opened:false,items:Array.from({length:crypto.randomInt(1,4)},()=>{
   const roll=crypto.randomInt(10000)/10000,central=Math.hypot(c.x-1800,c.y-1800)<100,material=roll<(central?.85:.65)?'Wood':roll<(central?.99:.93)?'Iron':'Gold';
   const kind=['Sword','Helmet','Chestplate','Healing Potion','Stamina Potion'][crypto.randomInt(5)];
   return shared.initCondition({id:room.nextItem++,kind,name:kind.includes('Potion')?kind:(kind==='Sword'?material:material==='Wood'?'Leather':material)+' '+kind});
  })}));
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
 function state(room,p,knownRev){
  return {code:room.code,you:p.id,weather:room.weather,phase:room.phase,countdown:Math.ceil(room.countdown),elapsed:Math.round(room.elapsed),zone:shared.zoneStateAt(room.final,room.elapsed),winner:room.winner,reason:room.reason,lootRev:room.lootRev,actionAck:p.actionSeq,actionResult:p.actionResult,combatEvents:room.combatEvents,
   ...(knownRev!==room.lootRev?{chests:room.chests.map(c=>({id:c.id,opened:c.opened,items:c.opened?c.items:[]})),drops:room.drops}:{}),
   bag:p.bag,
   players:room.players.map(q=>({id:q.id,name:q.name,x:q.x,y:q.y,facing:q.facing,hp:q.survival.health,stamina:q.survival.stamina,still:q.survival.still,exhausted:q.survival.exhausted,sprinting:q.sprinting,kills:q.kills,
   equipment:q.equipment,attack:q.attack?{id:q.attack.id,angle:q.attack.angle,age:Math.max(0,room.elapsed-q.attack.start),equipment:q.attack.equipment}:null,cooldown:Math.max(0,q.nextAttack-room.elapsed),ready:q.ready}))};
 }
 function reach(p,c){
  return Math.hypot(p.x-c.x,p.y-c.y)<=65&&shared.terrainReach(shared.layout,p,c)&&!shared.walls.some(o=>o!==c.zone&&shared.crossesBox(p.x,p.y,c.x,c.y,o.body));
 }
 function action(room,p,a){
  if(room.phase!=='playing'||p.survival.health<=0||shared.terrainSurface(shared.layout,p).kind==='drop')return {ok:false,message:'NOT AVAILABLE'};
  const ok=(message,item,x,y)=>({ok:true,message,item,x,y}),fail=message=>({ok:false,message});
  const chest=Number.isSafeInteger(a.chest)?room.chests[a.chest]:null;
  if(a.type==='inventoryDrag'){
   if(p.attack)return fail('FINISH ATTACK FIRST');
   const touchesChest=a.from==='chest'||a.to==='chest';
   if(touchesChest&&(!chest||!reach(p,chest)))return fail('MOVE CLOSER');
   if(touchesChest&&!chest.opened)return fail('OPEN CHEST FIRST');
   const source=a.from==='chest'?chest?.items:a.from==='bag'?p.bag:a.from==='gear'?Object.values(p.equipment):null;
   const item=source?.find(i=>i.id===a.item);
   const error=shared.placeInventoryItem(p,chest,item,a.from,a.to,a.index,a.kind);
   if(error)return fail(error);
   if(touchesChest)room.lootRev++;
   return {...ok('ITEM MOVED'),movedId:item.id,selectedId:a.to==='bag'&&item.kind.includes('Potion')?p.bag.find(q=>q.kind===item.kind&&q.name===item.name)?.id:item.id};
  }
  if(['open','take','all','deposit'].includes(a.type)){
   if(!chest||!reach(p,chest))return fail('MOVE CLOSER');
   if(a.type==='open'){const openedNew=!chest.opened;if(openedNew){chest.opened=true;room.lootRev++;}return {...ok('CHEST OPENED'),openedNew,chest:chest.id};}
   if(!chest.opened)return fail('OPEN CHEST FIRST');
   if(a.type==='deposit'){
    if(p.attack)return fail('FINISH ATTACK FIRST');
    const item=p.bag.find(i=>i.id===a.item);
    const error=shared.depositChestItem(p.bag,chest,item);if(error)return fail(error);
    room.lootRev++;return ok('STORED '+item.name.toUpperCase());
   }
   const targets=a.type==='all'?[...chest.items]:chest.items.filter(i=>i.id===a.item);
   if(!targets.length)return fail('ALREADY TAKEN');
   let count=0,last;const collected=[];
   for(const item of targets)if(a.toBag===true?p.store(item):p.loot(item)){chest.items.splice(chest.items.indexOf(item),1);count++;last=item;collected.push(item);}
   if(!count)return fail('BACKPACK FULL');
   room.lootRev++;
   return {...ok(a.type==='all'?'LOOTED '+count:last.name.toUpperCase(),last,chest.x,chest.y),items:collected};
  }
  if(a.type==='sort'){
   return shared.sortBackpack(p.bag,a.mode)?ok('BACKPACK SORTED'):fail('INVALID SORT');
  }
  if(a.type==='move'){
   const item=p.bag.find(i=>i.id===a.item);
   return shared.moveBackpackItem(p.bag,item,a.direction)?ok('ITEM MOVED'):fail('INVALID MOVE');
  }
  if(a.type==='pickup'){
   const d=room.drops.find(d=>d.id===a.drop);if(!d||!reach(p,d))return fail('ITEM UNAVAILABLE');
   if(!p.loot(d.item))return fail('BACKPACK FULL');
   room.drops.splice(room.drops.indexOf(d),1);room.lootRev++;return ok(d.item.name.toUpperCase(),d.item,d.x,d.y);
  }
  if(a.type==='potion'){
   if(!['Healing Potion','Stamina Potion'].includes(a.kind))return fail('INVALID ITEM');
   const amount=shared.actorPotion(p,a.kind);
   return amount>0?ok('+'+Math.round(amount)+(a.kind==='Healing Potion'?' HP':' STAMINA')):fail('NOT AVAILABLE');
  }
  if(p.attack)return fail('FINISH ATTACK FIRST');
  if(a.type==='swap'){
   const next=shared.bestSpareSword.call(p);if(!next)return fail('NO SPARE SWORD');
   const slot=p.bag.indexOf(next),old=p.equipment.Sword;if(old)p.bag[slot]=old;else p.bag.splice(slot,1);
   p.equipment.Sword=next;return ok(next.name.toUpperCase());
  }
  const inBag=p.bag.find(i=>i.id===a.item),equipped=Object.values(p.equipment).find(i=>i.id===a.item),item=inBag||equipped;
  if(!item)return fail('ITEM UNAVAILABLE');
  if(a.type==='equip'&&inBag&&!item.kind.includes('Potion')){p.equip(item,p.bag);return ok(item.name.toUpperCase());}
  if(a.type==='unequip'&&equipped){if(!p.store(item))return fail('BACKPACK FULL');delete p.equipment[item.kind];return ok('UNEQUIPPED');}
  if(a.type==='drop'){
   if(room.drops.length>=240)return fail('TOO MANY ITEMS');
   if(inBag)p.bag.splice(p.bag.indexOf(item),1);else delete p.equipment[item.kind];
   // Drop at a legal nearby point; use actor position if blocked.
   let x=p.x+Math.cos(p.angle)*31,y=p.y+Math.sin(p.angle)*31;
   if(!shared.nav.segment(p,{x,y},true)){x=p.x;y=p.y;}
   room.drops.push({id:room.nextDrop++,x,y,item});room.lootRev++;return ok('DROPPED');
  }
  return fail('INVALID ACTION');
 }
 function input(token,data,now=Date.now()){
  const entry=tokens.get(token);if(!entry)throw Error('Session expired');
  const {room,p}=entry;p.lastSeen=now;
  if(data.ready===true)p.ready=true;
  if(Number.isSafeInteger(data.seq)&&data.seq>p.seq){
   p.seq=data.seq;p.inputAt=now;
   const x=finite(data.x)?clamp(data.x,-1,1):0,y=finite(data.y)?clamp(data.y,-1,1):0,d=Math.max(1,Math.hypot(x,y));
   p.input={x:x/d,y:y/d,sprint:data.sprint===true};
   const a=data.action;if(a&&Number.isSafeInteger(a.seq)&&a.seq===p.actionSeq+1){p.actionSeq=a.seq;p.actionResult={seq:a.seq,...action(room,p,a)};}
   if(Number.isSafeInteger(data.attack)&&data.attack>p.attackSeq){
    p.attackSeq=data.attack;
    if(room.phase==='playing'&&p.survival.health>0&&room.elapsed>=p.nextAttack&&!p.attack&&shared.terrainSurface(shared.layout,p).kind!=='drop'){
     // Aim is direction only; the server decides range, timing, line of sight and damage.
     const angle=finite(data.angle)?Math.atan2(Math.sin(data.angle),Math.cos(data.angle)):p.angle;
     const spec=shared.attackSpec(p.equipment.Sword),normal=shared.spendStamina.call(p,spec.cost);
     p.nextAttack=room.elapsed+(normal?shared.combat.cooldown:shared.combat.exhaustedCooldown);
     p.attack={id:p.attackSeq,start:room.elapsed,angle,hit:false,spec,equipment:{...p.equipment}};p.angle=angle;p.facing=shared.cardinalFacing(Math.cos(angle),Math.sin(angle),p.facing);
    }
   }
  }
  return state(room,p,data.lootRev);
 }
 function tick(now=Date.now()){
  for(const room of rooms.values()){
   if(room.phase==='ended'){if(now-room.finishedAt>90000)erase(room);continue;}
   if(room.phase==='lobby'){
    if(now-room.created>300000||room.players.some(p=>now-p.lastSeen>60000)){erase(room);continue;}
    if(room.players.length===2&&room.players.every(p=>p.ready)){room.phase='countdown';room.countdown=shared.matchCountdownMs;}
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
     if(other&&shared.isAttackTarget(p,{...other,hp:other.survival.health,radius:12},a.angle,a.spec.range)&&shared.terrainReach(shared.layout,p,other)&&!shared.walls.some(o=>shared.crossesBox(p.x,p.y,other.x,other.y,o.body)))hits.push({p,other,damage:a.spec.damage,sword:a.spec.sword});
    }
    if(age>=shared.combat.duration)p.attack=null;
   }
   for(const {p,other,damage,sword} of hits){
    const before=other.survival.health,actual=shared.armorDamage(other.equipment,other.bag,damage).damage;other.survival.health=Math.max(0,before-actual);
    if(before>0&&other.survival.health===0)p.kills++;
    const loss=before-other.survival.health;
    if(loss>0){room.combatEvents.push({id:room.nextCombatEvent++,at:room.elapsed,attacker:p.id,victim:other.id,damage:loss,sword:!!sword,x:other.x,y:other.y,fromX:p.x,fromY:p.y});if(room.combatEvents.length>12)room.combatEvents.shift();}
   }
   for(const p of room.players)if(p.survival.health>0){
    if(!shared.zoneContains(zone.current,p))p.survival.health=Math.max(0,p.survival.health-zone.dps*STEP/1000);
    if(p.survival.health>0&&shared.campsActive(room.weather))shared.campHealActor(p,p,shared.layout.healingCamps,STEP/1000);
   }
   const alive=room.players.filter(p=>p.survival.health>0);
   if(alive.length<2)finish(room,alive[0],alive.length?'elimination':'draw',now);
  }
 }
 return {rooms,tokens,create,join,input,leave,tick};
}
const MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.webmanifest':'application/manifest+json','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.jpeg':'image/jpeg','.svg':'image/svg+xml','.mp3':'audio/mpeg','.ogg':'audio/ogg','.wav':'audio/wav','.woff2':'font/woff2'};
function makeServer(game=createGame({chooseWeather:shared.chooseMatchWeather})){
 const server=http.createServer(async(req,res)=>{
  res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Referrer-Policy','no-referrer');
  const send=(status,obj)=>{res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify(obj));};
  let url;try{url=new URL(req.url,'http://local');}catch{return send(400,{error:'Bad URL'});}
  if(url.pathname.startsWith('/api/online/')){
   // Browser clients are restricted to our GitHub Pages origin and same-origin local/legacy clients.
   // No wildcard origins, credential cookies, or cross-origin session persistence.
   const origin=req.headers.origin;
   res.setHeader('Vary','Origin');
   if(origin){
    let allowed=false;
    try{const source=new URL(origin);allowed=origin===source.origin&&['http:','https:'].includes(source.protocol)&&(origin==='https://olikid.github.io'||source.host===req.headers.host);}catch{}
    if(!allowed)return send(403,{error:'Origin not allowed'});
    res.setHeader('Access-Control-Allow-Origin',origin);
   }
   if(req.method==='OPTIONS'){
    const method=String(req.headers['access-control-request-method']||'').toUpperCase();
    const headers=String(req.headers['access-control-request-headers']||'').toLowerCase().split(',').map(h=>h.trim()).filter(Boolean);
    if(!origin||!['GET','POST'].includes(method)||headers.some(h=>!['authorization','content-type'].includes(h)))return send(403,{error:'Preflight not allowed'});
    res.writeHead(204,{'Access-Control-Allow-Methods':'GET, POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type, Authorization','Access-Control-Max-Age':'600','Vary':'Origin, Access-Control-Request-Method, Access-Control-Request-Headers'});
    return res.end();
   }
   if(req.method==='GET'&&url.pathname==='/api/online/health')return send(200,{online:true,protocol:2,mode:'duel',loot:true,unified:true});
   if(req.method!=='POST')return send(405,{error:'Use POST'});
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
if(require.main===module){const port=Number(process.env.PORT)||8080;makeServer().listen(port,'0.0.0.0',()=>console.log('Xethia Royale multiplayer listening on '+port));}
module.exports={createGame,makeServer,shared,STEP};
