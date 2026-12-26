const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const src=fs.readFileSync(path.join(__dirname,'..','game.js'),'utf8'),code=src.slice(0,src.indexOf('let engine;'));
const elements=new Map();const $=id=>{if(!elements.has(id))elements.set(id,{hidden:true,textContent:'',style:{},dataset:{},setAttribute(){},classList:{toggle(){},add(){},remove(){}}});return elements.get(id)};
const ctx=vm.createContext({console,Math,assert,$});vm.runInContext(code,ctx);
console.log(vm.runInContext(`
const duration=ZONE_PHASES.reduce((n,p)=>n+p.wait+p.close,0);
assert.equal(duration,150000);
let states=0;
for(const final of ZONE_FINAL_SITES){
 const start=zoneStateAt(final,0);
 for(const [t,r] of [[0,2600],[20000,1950],[45000,1300],[70000,780],[95000,390],[120000,130],[150000,0]])assert.equal(zoneStateAt(final,t).current.r,r);
 for(const [x,y] of [[0,0],[3600,0],[0,3600],[3600,3600]])assert(zoneContains(start.current,{x,y}));
 assert.equal(zoneStateAt(final,7999).mode,'waiting');
 assert.equal(zoneStateAt(final,8000).mode,'closing');
 assert.equal(zoneStateAt(final,20000).phase,2);
 let previous=start.current;
 for(let t=0;t<=duration;t+=500){
  const s=zoneStateAt(final,t),c=s.current,n=s.next;
  assert(c.r<=previous.r+1e-8,'growing circle');
  assert(Math.hypot(previous.x-c.x,previous.y-c.y)+c.r<=previous.r+1e-7,'non-nested moving circle');
  assert(Math.hypot(n.x-c.x,n.y-c.y)+n.r<=c.r+1e-7,'next circle outside current');
  assert(c.r>=0);assert(Number.isFinite(s.remaining)&&s.remaining>=0);
  previous=c;states++;
 }
 const end=zoneStateAt(final,duration);assert.equal(end.mode,'final');assert.equal(end.current.r,0);assert(!zoneContains(end.current,final));
}
const final=ZONE_FINAL_SITES[0],early=zoneStateAt(final,5000),late=zoneStateAt(final,100000);
assert.equal(zoneRivalGoal(early,{x:1800,y:1800}),null);
const far={x:100,y:100};
const flee=zoneRivalGoal(late,far);assert(flee&&flee.reach<flee.circle.r);
assert(zoneCanLoot(late,late.next));assert(!zoneCanLoot(late,far));
assert.equal(zoneRivalGoal(late,late.next),null);
const create=(playerHP=100,rivalHP=100)=>({
 player:{x:50,y:50},playerDead:false,matchEnded:false,kills:0,
 zone:{tieSeed:0,elapsed:0,damageClock:0},roundStartAt:3000,time:{now:3000},
 survival:{health:playerHP},equipment:{Helmet:{name:'Iron Helmet',durability:170}},
 rivals:[{id:1,alive:true,hp:rivalHP,survival:{health:rivalHP},bodySprite:{x:50,y:60},equipment:{Helmet:{name:'Iron Helmet',durability:170}}}],
 refreshSurvivalHUD(){},finishPlayerDeath(){this.playerDead=true;this.matchEnded=true;this.won=false;},
 defeatRival(b,attacker){assert.equal(attacker,null);b.alive=false;if(this.rivals.every(q=>!q.alive)){this.matchEnded=true;this.won=true;}},
});
const state={...late,current:{x:1800,y:1800,r:300},dps:4};
const scene=create();
applyZoneDamage(scene,state,.25);assert.equal(scene.survival.health,99);assert.equal(scene.rivals[0].hp,99);
assert.equal(scene.equipment.Helmet.durability,170);assert.equal(scene.rivals[0].equipment.Helmet.durability,170);assert.equal(scene.kills,0);
scene.player={x:1800,y:1800};applyZoneDamage(scene,state,1);assert.equal(scene.survival.health,99);assert.equal(scene.rivals[0].hp,95);
const winner=create(2,1);applyZoneDamage(winner,state,1);assert(winner.matchEnded&&winner.won&&!winner.playerDead);
const loser=create(1,2);applyZoneDamage(loser,state,1);assert(loser.matchEnded&&loser.playerDead&&!loser.won);
const tie=create(1,1);tie.zone.tieSeed=11;applyZoneDamage(tie,state,1);assert(tie.won); // ordered equal-time resolution
// Match time and health advance only during active play, even across a
// long background / pause delta or an ended match.
const timing=create();timing.zone.final=final;timing.zone.elapsed=25000;
updateClosingZone(timing,2999,100);assert.equal(timing.zone.elapsed,25000);
updateClosingZone(timing,1000000,600000);assert.equal(timing.zone.elapsed,25100);
for(let i=0;i<9;i++)updateClosingZone(timing,1000100+i*100,100);
assert.equal(timing.zone.elapsed,26000);assert.equal(timing.zone.damageClock,0);
assert.equal(timing.survival.health,97);assert.equal(timing.rivals[0].hp,97); // phase 2 = 3 HP/s
timing.matchEnded=true;updateClosingZone(timing,2000000,100);assert.equal(timing.zone.elapsed,26000);
// AI must flee relevant storm instead of beginning another melee attack.
const p={x:100,y:100,setVelocity(x,y){this.vx=x;this.vy=y;}};
const b={id:6,x:p.x,y:p.y,bodySprite:p,alive:true,hp:100,survival:{health:100,stamina:100,still:0},bag:[],equipment:{Sword:{name:'Wood Sword'}},facing:'south',attackState:null,seenAt:-Infinity,travelIntent:false,nextAttackAt:0};
const rivalScene=Object.assign({},rivalMethods,{zone:{state:late},time:{now:5000},player:{x:105,y:100,alpha:1},survival:{health:100},equipment:{Sword:{name:'Wood Sword'}},chests:[],rivals:[b],
 drawRival(){},attackLineClear(){return true;},rivalRouteDirection(bot,goal,now,reach,accept,key){assert(key.startsWith('zone:'));assert(accept(goal));assert(reach<goal.r);this.zoneRoute=true;return{x:1,y:0};},
 rivalLootPlan(){throw Error('outside bot opted for loot');}
});
rivalScene.updateRival(5000,16,b);assert(rivalScene.zoneRoute&&!b.attackState&&p.vx>0);
// A local orphan sample must not mask a nearby connected navigation
// start. Multi-source A* considers actual access rather than nearest only.
const W=rivalNavWidth,cell=(x,y)=>y*W+x,free=new Uint8Array(W*W);
const orphan=cell(30,30),entry=cell(31,30),middle=cell(32,30),end=cell(35,30);
for(const id of [orphan,entry,middle,end])free[id]=1;
const nav={free,cell:()=>orphan,point:id=>({x:(id%W+.5)*rivalNavStep,y:(Math.floor(id/W)+.5)*rivalNavStep}),segment:()=>true,
 neighbors(id){return id===entry?[[middle,1]]:id===middle?[[entry,1],[end,3]]:id===end?[[middle,3]]:[];}};
const route=findRivalPath(nav,nav.point(orphan),nav.point(end),1,()=>true);
assert(route&&route.length&&route.at(-1).x===nav.point(end).x);
'PASS '+states+' nested circle states, countdown, full collapse, zone HP and fair lethal order, pause-safe time, loot filter and AI escape priority'
`,ctx));
