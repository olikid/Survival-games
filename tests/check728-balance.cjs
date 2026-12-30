'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {shared,createGame}=require('../online/server.cjs');
const source=fs.readFileSync(require('node:path').join(__dirname,'../game.js'),'utf8');
const ctx=vm.createContext({console,Math,Number,Map});
vm.runInContext(source.split('let engine;')[0]+';this.priority=rivalLootPriority;this.optimize=rivalOptimizeGear;this.sprint=rivalShouldSprint;this.loot=lootMethods;this.condition=initCondition;',ctx);
const rng=seed=>()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
let totals={clear:[0,0],rain:[0,0]};
for(const weather of ['clear','rain'])for(let seed=1;seed<=200;seed++){
  const plan=shared.makeMatchLoot(shared.layout,rng(seed),weather);
  assert.equal(plan.length,52);
  assert.equal(plan.slice(0,8).flat().filter(q=>q.kind==='Sword').length,6);
  assert(plan.slice(0,8).every(c=>c.length===2&&c.every(i=>!i.name.startsWith('Gold'))));
  assert(plan.every(c=>c.length>=1&&c.length<=3&&new Set(c.map(q=>q.kind)).size===c.length&&c.some(q=>!q.kind.includes('Potion'))));
  const gold=plan.flat().filter(q=>q.name.startsWith('Gold')).length;assert(gold>=1&&gold<=5);
  for(const region of new Set(shared.layout.outerChests.map(q=>q.region))){
    assert(shared.layout.outerChests.some((q,i)=>q.region===region&&plan[i+8].some(item=>item.kind==='Sword')));
  }
  for(const i of plan.flat()){
    if(i.kind==='Healing Potion')totals[weather][0]++;
    if(i.kind==='Stamina Potion')totals[weather][1]++;
    if(['Helmet','Chestplate'].includes(i.kind))assert.equal(i.durability,i.maxDurability);
  }
}
assert(totals.rain[0]/(totals.rain[0]+totals.rain[1])>totals.clear[0]/(totals.clear[0]+totals.clear[1])+.05);
const g=createGame({chooseWeather:()=> 'rain'}),u=g.create('A',0),room=g.rooms.get(u.code);
assert.equal(room.chests.length,52);assert.equal(new Set(room.chests.flatMap(c=>c.items.map(i=>i.id))).size,room.chests.flatMap(c=>c.items).length);
const actor={equipment:{},bag:[],survival:{health:50,stamina:80,exhausted:false},sound(){},notice(){}};
for(const key of ['rank','canStore','store','loot','equip'])actor[key]=ctx.loot[key];
const sword={kind:'Sword',name:'Wood Sword'},hp={kind:'Healing Potion',name:'Healing Potion'},sta={kind:'Stamina Potion',name:'Stamina Potion'};
assert(ctx.priority(actor,sword)>ctx.priority(actor,hp));assert(ctx.priority(actor,hp)>ctx.priority(actor,sta));
actor.bag.push({...hp,qty:3});assert.equal(ctx.priority(actor,hp),0);
const worn=ctx.condition({kind:'Helmet',name:'Iron Helmet',durability:15}),fresh=ctx.condition({kind:'Helmet',name:'Iron Helmet'});
actor.equipment.Helmet=worn;assert(ctx.priority(actor,fresh)>0);
actor.bag.push(fresh);ctx.optimize(actor);assert.equal(actor.equipment.Helmet,fresh);assert(actor.bag.includes(worn));
actor.survival.stamina=40;assert(!ctx.sprint(actor,200,false,false));assert(ctx.sprint(actor,200,false,true));assert(ctx.sprint(actor,200,true,false));
actor.survival.stamina=10;assert(!ctx.sprint(actor,200,true,true));
assert.match(source,/!c\.opened\|\|c\.items\.some/);
assert.match(source,/q\.opened\?Math\.min\(50/);
assert.match(source,/scene\.online\?null:makeMatchLoot/);
console.log('PASS 400 seeded loot plans, six center swords, regional access, rare gold cap, rain potion mix, unique server IDs, AI gear choice and stamina reserve',totals);
