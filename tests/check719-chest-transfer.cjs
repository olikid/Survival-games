'use strict';
const assert=require('node:assert/strict');
const {createGame,shared}=require('../online/server.cjs');
const item=(id,kind,name,extra={})=>shared.initCondition({id,kind,name,...extra});
// Shared Solo transfer primitive: preserve the entire object and never mutate
// either collection on failure (including full, unopened and repeated clicks).
const worn=item(1,'Helmet','Iron Helmet',{durability:31}),potion=item(2,'Healing Potion','Healing Potion',{qty:4});
const bag=[worn,potion],chest={opened:true,items:[]};
assert.equal(shared.depositChestItem(bag,chest,worn),null);
assert.equal(chest.items[0],worn);assert.equal(chest.items[0].durability,31);
assert.equal(shared.depositChestItem(bag,chest,worn),'ITEM UNAVAILABLE');
assert.equal(shared.depositChestItem(bag,chest,potion),null);assert.equal(chest.items[1].qty,4);assert.equal(bag.length,0);
const full={opened:true,items:Array.from({length:6},(_,i)=>item(i+3,'Sword','Wood Sword'))};
bag.push(worn);assert.equal(shared.depositChestItem(bag,full,worn),'CHEST FULL');assert.equal(bag.length,1);assert.equal(full.items.length,6);
assert.equal(shared.depositChestItem(bag,{opened:false,items:[]},worn),'OPEN CHEST FIRST');
// Authoritative online transfer and visibility to a second player.
const g=createGame(),a=g.create('A',0),b=g.join(a.code,'B',0),room=g.rooms.get(a.code);
room.phase='playing';const p=room.players[0],q=room.players[1],c=room.chests[0];
let seq=[0,0],actionSeq=[0,0];
function send(i,action,extra={}){return JSON.parse(JSON.stringify(g.input([a,b][i].token,{seq:++seq[i],...(action?{action:{seq:++actionSeq[i],...action}}:{}),...extra},0)));}
function approach(c){for(let i=0;i<32;i++){const ang=i*Math.PI/16,pt={x:c.x+Math.cos(ang)*48,y:c.y+Math.sin(ang)*48};if(shared.nav.segment(pt,pt)&&shared.terrainReach(shared.layout,pt,c)&&!shared.walls.some(o=>o!==c.zone&&shared.crossesBox(pt.x,pt.y,c.x,c.y,o.body)))return pt;}throw Error('no approach');}
const scrap=item(room.nextItem++,'Helmet','Iron Helmet',{durability:42}),pots=item(room.nextItem++,'Healing Potion','Healing Potion',{qty:3});p.bag.push(scrap,pots);
assert.equal(send(0,{type:'deposit',chest:c.id,item:scrap.id}).actionResult.message,'MOVE CLOSER');
Object.assign(p,approach(c));Object.assign(q,approach(c));
assert.equal(send(0,{type:'deposit',chest:c.id,item:scrap.id}).actionResult.message,'OPEN CHEST FIRST');
send(0,{type:'open',chest:c.id});c.items=[];const rev=room.lootRev;
assert.equal(send(0,{type:'deposit',chest:c.id,item:p.equipment.Sword.id}).actionResult.message,'ITEM UNAVAILABLE');
assert.equal(send(1,{type:'deposit',chest:c.id,item:scrap.id}).actionResult.message,'ITEM UNAVAILABLE');
const r=send(0,{type:'deposit',chest:c.id,item:scrap.id});
assert(r.actionResult.ok);assert.equal(room.lootRev,rev+1);assert(!r.bag.some(i=>i.id===scrap.id));assert.equal(r.chests[0].items[0].durability,42);
assert.equal(send(1,null,{lootRev:rev}).chests[0].items[0].id,scrap.id);
const retry={seq:actionSeq[0],type:'deposit',chest:c.id,item:scrap.id};
send(0,null,{action:retry});assert.equal(c.items.length,1);
assert.equal(send(0,{type:'deposit',chest:c.id,item:scrap.id}).actionResult.ok,false);
assert(send(1,{type:'take',chest:c.id,item:scrap.id}).actionResult.ok);
assert.equal(q.equipment.Helmet.durability,42);assert.equal(c.items.length,0);
assert(send(0,{type:'deposit',chest:c.id,item:pots.id}).actionResult.ok);
assert.equal(c.items[0].qty,3);assert(send(0,{type:'take',chest:c.id,item:pots.id}).actionResult.ok);
assert.equal(p.bag.find(i=>i.id===pots.id).qty,3);assert.equal(c.items.length,0);
c.items=full.items.slice();const before=room.lootRev;
assert.equal(send(0,{type:'deposit',chest:c.id,item:pots.id}).actionResult.message,'CHEST FULL');
assert.equal(room.lootRev,before);assert(p.bag.some(i=>i.id===pots.id));
p.attack={id:1,start:0,angle:0,equipment:{}}; // cannot move loot mid-attack
assert.equal(send(0,{type:'deposit',chest:c.id,item:pots.id}).actionResult.message,'FINISH ATTACK FIRST');
p.attack=null;p.survival.health=0;
assert.equal(send(0,{type:'deposit',chest:c.id,item:pots.id}).actionResult.message,'NOT AVAILABLE');
console.log('PASS shared Solo chest transfer, online ownership/reach, unopened/full/attack/death protections, replay, two-player visibility, durability, quantity and retrieval');

// Exercise the actual unified UI callbacks with a small DOM stand-in, not a
// separate implementation: rows, counts, transfer direction and refresh.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'../game.js'),'utf8');
class Element{
 constructor(){this.children=[];this.classList={toggle(){},add(){}};this.disabled=false;this.textContent='';this.style={setProperty(k,v){this[k]=v}};}
 append(...els){this.children.push(...els);}
 replaceChildren(){this.children=[];}
 setAttribute(key,value){this[key]=value;}
}
const ids={};const context=vm.createContext({console,Math,document:{createElement:()=>new Element()},$:id=>ids[id]??=new Element()});
vm.runInContext(source.split('let engine;')[0]+';this.methods=lootMethods;',context);
const stash={...c,opened:true,items:[item(901,'Healing Potion','Healing Potion',{qty:2})]},pos=approach(c);
const local={...context.methods,activeChest:stash,bag:[item(902,'Sword','Wood Sword')],equipment:{},player:pos,valleyLayout:shared.layout,
 tile:()=>new Element(),drawChest(){},canControl:()=>true,notice(){},sound(){},refreshSurvivalHUD(){},pickupFx(){}};
local.renderLoot();
assert.equal(ids.lootBagCount.textContent,'1/6');assert.equal(ids.lootChestCount.textContent,'1/6');
assert.equal(ids.lootEquipped.children.length,3);
ids.lootBagItems.children[0].children[0].onclick();assert.equal(ids.lootBagCount.textContent,'0/6');assert.equal(ids.lootChestCount.textContent,'2/6');
ids.lootItems.children[0].children[0].onclick();assert.equal(ids.lootBagCount.textContent,'1/6');assert.equal(ids.lootChestCount.textContent,'1/6');assert.equal(local.bag[0].qty,2);assert.equal(local.selectedInventoryItem(),local.bag[0]);
ids.lootItems.children[0].children[0].onclick();assert.equal(local.bag[1].name,'Wood Sword');assert(!local.equipment.Sword);assert.equal(local.selectedInventoryItem(),local.bag[1]);
ids.lootBagItems.children[1].children[0].onclick();assert.equal(local.bag.length,1);
let sent;stash.onlineId=c.id;local.online={action:(type,fields)=>{sent={type,...fields};return true;}};
local.inventorySelection=null;local.renderLoot();ids.lootBagItems.children[0].children[0].onclick();assert.deepEqual(sent,{type:'deposit',chest:c.id,item:901});assert.equal(local.bag.length,1,'wait for server acknowledgment');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');const panel=html.slice(html.indexOf('<aside id="lootPanel"'),html.indexOf('</aside>',html.indexOf('<aside id="lootPanel"')));
for(const id of ['lootItems','lootBagItems','lootEquipped','lootBagCount','lootChestCount','takeAll'])assert(panel.includes('id="'+id+'"'));
console.log('PASS unified chest/backpack UI renders both sides, updates counts after transfer, waits for online authorization');
