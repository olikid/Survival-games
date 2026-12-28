'use strict';
const assert=require('node:assert/strict');
const {createGame,shared,STEP}=require('../online/server.cjs');
const g=createGame(),a=g.create('A',0),b=g.join(a.code,'B',0),room=g.rooms.get(a.code);
let seq=[0,0],actionSeq=[0,0],now=0;
function send(i,action,extra={}){return JSON.parse(JSON.stringify(g.input([a,b][i].token,{seq:++seq[i],...(action?{action:{seq:++actionSeq[i],...action}}:{}),...extra},now)));}
function tick(n){for(let i=0;i<n;i++){now+=STEP;g.tick(now);}}
let initial=send(0,null,{ready:true});send(1,null,{ready:true});
assert.equal(initial.chests.length,52);assert(initial.chests.every(c=>!c.opened&&c.items.length===0));
assert.equal(initial.players[0].equipment.Sword.name,'Wood Sword');
assert.equal(send(0,null,{lootRev:initial.lootRev}).chests,undefined);
tick(Math.floor(shared.matchCountdownMs/STEP)-1);assert.equal(room.phase,'countdown');assert.equal(room.elapsed,0);
tick(3);assert.equal(room.phase,'playing');
const p=room.players[0],q=room.players[1],c=room.chests[0];
function approach(c){for(let a=0;a<32;a++){const angle=a*Math.PI/16,pt={x:c.x+Math.cos(angle)*48,y:c.y+Math.sin(angle)*48};if(shared.nav.segment(pt,pt)&&shared.terrainReach(shared.layout,pt,c)&&!shared.walls.some(o=>o!==c.zone&&shared.crossesBox(pt.x,pt.y,c.x,c.y,o.body)))return pt;}throw Error('no legal approach');}
assert.equal(send(0,{type:'open',chest:0}).actionResult.ok,false,'remote chest must fail');
Object.assign(p,approach(c));Object.assign(q,approach(c));
const item=(kind,name)=>shared.initCondition({id:room.nextItem++,kind,name});
c.items=[item('Sword','Iron Sword'),item('Healing Potion','Healing Potion'),item('Helmet','Iron Helmet')];
const [iron,potion,helmet]=c.items;
let s=send(0,{type:'open',chest:c.id});
assert(s.actionResult.ok);assert(s.chests[0].opened);assert.equal(s.chests[0].items.length,3);
assert.equal(send(1,null).chests[0].items[0].id,iron.id);
s=send(0,{type:'take',chest:c.id,item:iron.id,toBag:true});
assert(s.actionResult.ok);assert.equal(s.players[0].equipment.Sword.name,'Wood Sword');assert(s.bag.some(i=>i.id===iron.id));
s=send(0,{type:'equip',item:iron.id});
assert(s.actionResult.ok);assert.equal(s.players[0].equipment.Sword.name,'Iron Sword');assert.equal(s.bag[0].name,'Wood Sword');
let other=send(1,{type:'take',chest:c.id,item:iron.id});
assert.equal(other.actionResult.ok,false);assert.equal(other.players[1].equipment.Sword.name,'Wood Sword');
assert.equal(other.chests[0].items.length,2);
const replay={seq:actionSeq[0],type:'take',chest:c.id,item:potion.id};
s=send(0,null,{action:replay});assert.equal(c.items.length,2,'replay must not change chest');
s=send(0,{type:'all',chest:c.id});assert(s.actionResult.ok);assert.equal(c.items.length,0);assert.equal(s.actionResult.items.length,2);
assert.equal(s.players[0].equipment.Helmet.name,'Iron Helmet');assert(s.bag.some(i=>i.kind==='Healing Potion'));
p.survival.health=40;s=send(0,{type:'potion',kind:'Healing Potion'});assert.equal(s.players[0].hp,65);assert(!s.bag.some(i=>i.kind==='Healing Potion'));
s=send(0,{type:'swap'});assert.equal(s.players[0].equipment.Sword.name,'Wood Sword');assert(s.bag.some(i=>i.id===iron.id));
s=send(0,{type:'equip',item:iron.id});assert.equal(s.players[0].equipment.Sword.name,'Iron Sword');
s=send(0,{type:'unequip',item:helmet.id});assert(!s.players[0].equipment.Helmet);assert(s.bag.some(i=>i.id===helmet.id));
s=send(0,{type:'drop',item:helmet.id});assert(s.actionResult.ok);assert.equal(s.drops.length,1);assert(!s.bag.some(i=>i.id===helmet.id));
Object.assign(q,{x:s.drops[0].x,y:s.drops[0].y});s=send(1,{type:'pickup',drop:s.drops[0].id});assert(s.actionResult.ok);assert.equal(s.players[1].equipment.Helmet.name,'Iron Helmet');assert.equal(s.drops.length,0);
assert(!('bag' in s.players[0]),'opponent backpack stays private');
// Both can access same chest but gear/damage remain authoritative.
assert.equal(shared.attackSpec(p.equipment.Sword).damage,20);
assert.equal(shared.armorDamage(q.equipment,q.bag,20).damage,18);
assert.equal(q.equipment.Helmet.durability,155);
console.log('PASS all 52 shared chests, hidden contents, authorized reach, concurrent loot, replay guard, auto-equip, take-all, potion, swap/equip/unequip, drop/pickup, armor damage, private inventory and revision deltas');
