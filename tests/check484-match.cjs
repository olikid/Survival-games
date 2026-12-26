const vm=require('vm'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
const src=fs.readFileSync(path.join(__dirname,'..','game.js'),'utf8'),code=src.slice(0,src.indexOf('let engine;'));
const elements=new Map();const $=id=>{if(!elements.has(id))elements.set(id,{hidden:id==='bagPanel'||id==='lootPanel',textContent:'',style:{},dataset:{},setAttribute(){},classList:{toggle(){},add(){},remove(){}}});return elements.get(id)};
const cx=vm.createContext({console,Map,Math,Number,$,assert});vm.runInContext(code,cx);
console.log(vm.runInContext(`
const mk=(kind,name)=>initCondition({kind,name});
const sprite=(x,y)=>({x,y,alpha:1,body:{enable:true,setSize(){return this},setOffset(){return this}},setDepth(){return this},setVisible(){return this},setScale(){return this},setCollideWorldBounds(){return this},setVelocity(x,y){this.vx=x;this.vy=y;return this}});
const graphics=()=>({setDepth(){return this},clear(){}});
const label=()=>({setOrigin(){return this},setDepth(){return this},setVisible(){return this}});
const walls={getChildren(){return []}},collisions=[];
function create(){
 const scene=Object.assign({},lootMethods,survivalMethods,combatMethods,rivalMethods,{
  time:{now:0,delayedCall(delay,fn){return{delay,fn,removed:false,remove(){this.removed=true}}}},roundStartAt:3000,player:sprite(1800,1953),survival:{health:100,stamina:100,still:0},equipment:{},bag:[],chests:[],drops:[],combatTargets:[],combatWalls:walls,
  physics:{add:{sprite,collider(a,b){collisions.push([a,b])}}},add:{image:sprite,graphics,text:label},tweens:{add(){}},sound(){},notice(){},refreshSurvivalHUD(){},updateCombatHUD(){},drawRival(){},spawnDrop(item,x,y,a){this.drops.push(item);},releaseSprint(){},impactFeedback(){},drawAttackSlash(){},drawRivalWarning(){}
 });
 scene.setupRival(walls);return scene;
}
const scene=create();
assert.equal(scene.rivals.length,11);assert.equal(new Set(scene.rivals.map(b=>b.name)).size,11);assert(scene.rivals.every(b=>RIVAL_NAMES.includes(b.name)));assert.equal(RIVAL_NAMES.length,12);assert($('killNotice').hidden);assert.equal(scene.combatTargets.length,11);assert.equal($('playersLeft').textContent,'12 LEFT');
assert.equal(scene.rivals.filter(b=>b.openingPlan==='outer').length,6);
assert.equal(scene.rivals.filter(b=>b.openingPlan==='center').length,5);
assert.equal(collisions.length,77); // 11 walls + 11 player + 55 rival pairings
assert(scene.rivals.every(b=>!Object.keys(b.equipment).length&&!b.bag.length&&b.hp===100));
assert.equal(scene.rivals.map(b=>b.x+','+b.y).join('|'),survivalSpawns().slice(1).map(b=>b.x+','+b.y).join('|'));
const [a,b,c]=scene.rivals;
for(const q of scene.rivals.slice(2)){q.x=q.bodySprite.x=3200;q.y=q.bodySprite.y=3200;}
// Countdown prevents every bot from moving/looting.
scene.updateRivals(2999,16);assert.equal(a.bodySprite.vx,undefined);
a.bodySprite.x=a.x=700;a.bodySprite.y=a.y=700;
b.bodySprite.x=b.x=734;b.bodySprite.y=b.y=700;
a.equipment.Sword=mk('Sword','Wood Sword');b.equipment.Sword=mk('Sword','Iron Sword');
scene.time.now=3100;scene.updateRival(3100,16,a);
assert.equal(a.focus,b);assert(!a.attackState);
scene.time.now=3300;scene.updateRival(3300,16,a);
assert(a.attackState);assert.equal(a.survival.stamina,94);
scene.time.now=3609;scene.updateRival(3609,16,a);assert.equal(b.hp,100);
scene.time.now=3610;scene.updateRival(3610,16,a);
assert.equal(b.hp,85);assert.equal(scene.survival.health,100);
scene.time.now=3620;scene.updateRival(3620,16,a);assert.equal(b.hp,85);
scene.hitRival(100,b,a);
assert(!b.alive);assert.equal(scene.kills,0);assert($('killNotice').hidden);assert.equal($('playersLeft').textContent,'11 LEFT');assert.equal(scene.drops.length,1);
scene.hitRival(100,a,scene.player);
assert(!a.alive);assert.equal(scene.kills,1);assert(!$('killNotice').hidden);assert.equal($('killNoticeName').textContent,a.name);assert.equal($('killNoticeCount').textContent,'1 KILL');assert.equal(scene.killNoticeEvent.delay,2500);scene.killNoticeEvent.fn();assert($('killNotice').hidden);assert.equal($('playersLeft').textContent,'10 LEFT');
// Actual shared chest loot: two bots cannot receive the same item.
const loot=mk('Sword','Gold Sword'),chest={x:3200,y:3200,opened:true,items:[loot]};
scene.chests=[chest];scene.rivalNav=null;scene.drawChest=()=>{};scene.pickupFx=()=>{};
c.openingPlan='center';scene.rivalLootPlan(c,4000);scene.rivalLootPlan(c,4361);
assert.equal(c.equipment.Sword,loot);assert.equal(chest.items.length,0);
const d=scene.rivals[3];scene.rivalLootPlan(d,4362);assert(!d.equipment.Sword);
scene.time.now=63000;scene.finishPlayerDeath();assert.equal(scene.result.place,10);assert.equal(scene.result.seconds,60);
assert(scene.matchEnded&&scene.playerDead);assert.equal($('resultPlace').textContent,'#10 / 12');
assert.equal($('resultTime').textContent,'1:00');assert.equal($('resultTitle').textContent,'ELIMINATED');
assert(scene.rivals.filter(q=>q.alive).every(q=>q.bodySprite.vx===0&&q.attackState===null));
scene.finishMatch(true);assert(!scene.result.won);
const winner=create();winner.time.now=93000;
winner.hitRival(100,winner.rivals[0],winner.player);const firstNotice=winner.killNoticeEvent;
winner.hitRival(100,winner.rivals[1],winner.player);assert(firstNotice.removed);assert.equal($('killNoticeName').textContent,winner.rivals[1].name);assert.equal($('killNoticeCount').textContent,'2 KILLS');
for(const q of winner.rivals.slice(2))winner.hitRival(100,q,winner.player);
assert($('killNotice').hidden);assert($('resultMessage').textContent.includes(winner.rivals.at(-1).name));
assert(winner.matchEnded&&!winner.playerDead&&winner.result.won);
assert.equal(winner.result.place,1);assert.equal(winner.result.kills,11);
assert.equal($('resultTitle').textContent,'VICTORY');assert.equal($('resultTime').textContent,'1:30');
assert.equal($('playersLeft').textContent,'1 LEFT');
assert.equal(winner.hitRival(500,winner.rivals[0]),0);
assert.equal(winner.takeDamage(500),0);
const fresh=create();assert(!fresh.matchEnded&&!fresh.playerDead);assert.equal(fresh.rivals.length,11);assert.equal($('playersLeft').textContent,'12 LEFT');
// Budget-deferred search is distinguishable from an unreachable destination.
fresh.rivalPathBudget=0;assert.equal(fresh.rivalFindPath({x:700,y:700},{x:900,y:900},30,()=>false),undefined);
assert(rivalOnScreen(fresh,{x:1800+520,y:1953}));assert(!rivalOnScreen(fresh,{x:1800+800,y:1953}));
'PASS 12 independent participants, countdown, 77 collider pairs, AI attacks AI, shared loot, accurate kill credit, named elimination feedback, defeat/placement, victory, restart and path budget'
`,cx));
