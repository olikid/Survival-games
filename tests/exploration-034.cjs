const vm=require('vm'),fs=require('fs');const src=fs.readFileSync('game.js','utf8'),code=src.slice(0,src.indexOf('let engine;'));
const elements=new Map();const $=id=>{if(!elements.has(id))elements.set(id,{hidden:id==='bagPanel'||id==='lootPanel',textContent:'',style:{},setAttribute(){},classList:{toggle(){},add(){},remove(){}}});return elements.get(id)};
const cx=vm.createContext({console,Map,Math,Number,$});vm.runInContext(code,cx);
console.log(vm.runInContext(`
const mk=(kind,name)=>initCondition({kind,name});
const sprite=(x,y)=>({x,y,body:{enable:true,setSize(){return this},setOffset(){return this}},setDepth(){return this},setVisible(){return this},setScale(){return this},setCollideWorldBounds(){return this},setVelocity(x,y){this.vx=x;this.vy=y;return this}});
const graphics=()=>({setDepth(){return this},clear(){}});
const label=()=>({setOrigin(){return this},setDepth(){return this},setVisible(){return this}});
const walls={getChildren(){return []}},collisions=[];
const scene=Object.assign({},lootMethods,survivalMethods,combatMethods,rivalMethods,{
 time:{now:0},player:sprite(1800,1953),survival:{health:100,stamina:100,still:0},equipment:{},bag:[],chests:[],drops:[],combatTargets:[],combatWalls:walls,
 physics:{add:{sprite,collider(a,b){collisions.push([a,b])}}},add:{image:sprite,graphics,text:label},tweens:{add(){}},sound(){},notice(){},refreshSurvivalHUD(){},updateCombatHUD(){},drawRival(){},spawnDrop(item,x,y,a){this.drops.push(item);},releaseSprint(){},impactFeedback(){},drawAttackSlash(){},drawRivalWarning(){}
});
scene.player.alpha=1;scene.setupRival(walls);
if(scene.rivals.length!==3||scene.combatTargets.length!==3||$('playersLeft').textContent!=='4 LEFT')throw Error('spawn count');
if(scene.rivals.map(b=>b.x+','+b.y).join('|')!=='1800,1647|1953,1800|1647,1800')throw Error('wrong new arena spawn');
if(collisions.length!==9)throw Error('collisions: '+collisions.length);
if(scene.rivals.some(b=>Object.keys(b.equipment).length||b.bag.length||b.hp!==100))throw Error('starting gear/health');
const [a,b,c]=scene.rivals;
a.bodySprite.x=a.x=700;a.bodySprite.y=a.y=700;
b.bodySprite.x=b.x=734;b.bodySprite.y=b.y=700;
c.bodySprite.x=c.x=1400;c.bodySprite.y=c.y=1400;
a.equipment.Sword=mk('Sword','Wood Sword');b.equipment.Sword=mk('Sword','Iron Sword');
scene.explorationMode=true;
scene.player.x=710;scene.player.y=700;scene.time.now=100;
a.focus=b;a.lastTarget={x:b.x,y:b.y};a.attackState={start:0,impact:1,duration:520,facing:'east',angle:0,spec:attackSpec(a.equipment.Sword),hit:false};
scene.updateRival(100,16,a);if(a.attackState||a.focus||a.lastTarget)throw Error('stale attack/target');
if(scene.startRivalAttack(a,101,'east')!==false)throw Error('attack guard');
for(let now=120;now<1500;now+=20){scene.time.now=now;scene.updateRival(now,20,a);scene.updateRival(now,20,b);}
if(scene.survival.health!==100||a.hp!==100||b.hp!==100||a.attackState||b.attackState)throw Error('peaceful rivals still fighting');
const chest={x:705,y:708,items:[mk('Sword','Gold Sword')],opened:false};scene.chests=[chest];scene.drawChest=()=>{};
a.lootGoal=null;a.route=null;a.visited.clear();scene.rivalNav=null;scene.pickupFx=()=>{};scene.renderLoot=()=>{};
for(let now=1600;now<5000;now+=100){scene.time.now=now;scene.updateRival(now,100,a);}
if(!chest.opened||chest.items.length||a.equipment.Sword.name!=='Gold Sword')throw Error('passive bot no longer loots');
'PASS peaceful rivals cancel pending attacks, never damage player/other rival, still open and loot chests'
`,cx));
