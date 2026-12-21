const vm=require('vm'),fs=require('fs'),assert=require('assert');const src=fs.readFileSync('game.js','utf8');
const els=new Map();const $=id=>{if(!els.has(id))els.set(id,{hidden:id==='bagPanel'||id==='lootPanel',textContent:'',style:{},setAttribute(){},classList:{toggle(){},add(){},remove(){}}});return els.get(id);};
const ctx=vm.createContext({console,Map,Math,Number,$,assert});vm.runInContext(src.slice(0,src.indexOf('let engine;')),ctx);
console.log(vm.runInContext(`
const mk=(kind,name)=>initCondition({kind,name});
const sprite=(x,y)=>({x,y,alpha:1,body:{enable:true,setSize(){return this},setOffset(){return this}},setDepth(){return this},setVisible(){return this},setScale(){return this},setCollideWorldBounds(){return this},setVelocity(x,y){this.vx=x;this.vy=y;return this}});
const graphics=()=>({setDepth(){return this},clear(){},fillStyle(){},fillCircle(){},lineStyle(){},strokeCircle(){},setPosition(){}});
const label=()=>({setOrigin(){return this},setDepth(){return this},setVisible(){return this}});
const walls={getChildren(){return []}},sounds=[],scene=Object.assign({},lootMethods,survivalMethods,combatMethods,rivalMethods,{
 time:{now:0},player:sprite(700,700),survival:{health:100,stamina:100,still:0},equipment:{},bag:[],chests:[],drops:[],combatTargets:[],combatWalls:walls,
 physics:{add:{sprite,collider(){}}},add:{image:sprite,graphics,text:label},tweens:{add(){}},sound(kind){sounds.push(kind)},notice(){},refreshSurvivalHUD(){},updateCombatHUD(){},drawRival(){},spawnDrop(){},releaseSprint(){},drawAttackSlash(){},drawRivalWarning(){},renderBag(){},renderLoot(){}
});
scene.setupRival(walls);
const [a,b]=scene.rivals;
a.bodySprite.x=a.x=715;a.bodySprite.y=a.y=700;
b.bodySprite.x=b.x=734;b.bodySprite.y=b.y=700;
const potion=mk('Healing Potion','Healing Potion'),sword=mk('Sword','Wood Sword');
scene.pickupFx(potion,715,700,a.bodySprite);
scene.pickupFx(sword,715,700,a.bodySprite);
scene.impactFeedback(b,a,5,false,true,true);
scene.startRivalAttack(a,0,'east');
assert.deepEqual(sounds,[],'nearby other-player loot, hit and windup must be silent');
a.attackState=null;scene.explorationMode=true;
a.survival.health=a.hp=20;a.survival.stamina=10;a.bag=[mk('Healing Potion','Healing Potion'),mk('Stamina Potion','Stamina Potion')];
scene.time.now=100;scene.updateRival(100,16,a);
assert(a.survival.health>20&&a.survival.stamina>10,'bot must still use potions');
assert.deepEqual(sounds,[],'rival potion must be silent');
scene.pickupFx(sword,700,700);scene.pickupFx(potion,700,700);
scene.impactFeedback(b,scene.player,10,false,true);
scene.impactFeedback(scene.player,a,5,true,false);
assert.deepEqual(sounds,['pickup','potion','bladeHit','hurt']);
'PASS local-only effects: adjacent rival looting, potions, warnings, and rival-v-rival hits silent; own loot and incoming/outgoing hits audible'
`,ctx));
