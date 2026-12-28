'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const {shared,createGame}=require('../online/server.cjs');
const item=(id,kind,name,extra={})=>shared.initCondition({id,kind,name,...extra});
const gold=item(1,'Helmet','Gold Helmet',{durability:25}),iron=item(2,'Chestplate','Iron Chestplate',{durability:140}),wood=item(3,'Sword','Wood Sword'),pot=item(4,'Healing Potion','Healing Potion',{qty:3});
const bag=[pot,iron,wood,gold];
assert(shared.sortBackpack(bag,'type'));assert.deepEqual(bag.map(i=>i.id),[3,1,2,4]);
assert(shared.sortBackpack(bag,'rarity'));assert.deepEqual(bag.map(i=>i.id),[1,2,3,4]);
assert(shared.sortBackpack(bag,'condition'));assert.deepEqual(bag.map(i=>i.id),[2,1,3,4]);
assert(shared.moveBackpackItem(bag,pot,-1));assert.deepEqual(bag.map(i=>i.id),[2,1,4,3]);
const before=bag.slice();assert(!shared.moveBackpackItem(bag,iron,-1));assert(!shared.moveBackpackItem(bag,gold,2));assert(!shared.moveBackpackItem(bag,item(5,'Sword','Iron Sword'),1));assert(!shared.sortBackpack(bag,'random'));assert.deepEqual(bag,before);assert.equal(gold.durability,25);assert.equal(pot.qty,3);

const g=createGame(),a=g.create('A',0),b=g.join(a.code,'B',0),room=g.rooms.get(a.code);
room.phase='playing';const p=room.players[0],q=room.players[1];
p.bag=[pot,iron,wood,gold].map(i=>({...i,id:room.nextItem++}));q.bag=[item(room.nextItem++,'Sword','Gold Sword')];
const originalGear=p.equipment.Sword,rev=room.lootRev;let seq=0,actionSeq=0;
const send=(type,fields={},retry=false)=>g.input(a.token,{seq:++seq,action:{seq:retry?actionSeq:++actionSeq,type,...fields}},0);
assert(send('sort',{mode:'condition'}).actionResult.ok);assert.deepEqual(p.bag.map(i=>i.name),['Iron Chestplate','Gold Helmet','Wood Sword','Healing Potion']);
const target=p.bag[3],top=p.bag[0];
assert(send('move',{item:target.id,direction:-1}).actionResult.ok);assert.equal(p.bag[2],target);
send('move',{item:target.id,direction:-1},true);assert.equal(p.bag[2],target,'replay must not move again');
assert.equal(send('move',{item:q.bag[0].id,direction:1}).actionResult.ok,false);
assert.equal(send('move',{item:originalGear.id,direction:1}).actionResult.ok,false);
assert.equal(send('move',{item:top.id,direction:-1}).actionResult.ok,false);
assert.equal(send('sort',{mode:'bad'}).actionResult.ok,false);
assert.equal(room.lootRev,rev);assert.equal(p.equipment.Sword,originalGear);assert.equal(p.bag.find(i=>i.name==='Gold Helmet').durability,25);assert.equal(p.bag.find(i=>i.name==='Healing Potion').qty,3);
p.survival.health=0;assert.equal(send('sort',{mode:'type'}).actionResult.ok,false);
console.log('PASS stable type/rarity/durability sort, manual adjacent reorder, authoritative online ownership, replay and unchanged item stats/equipment/loot revision');

class Element{
 constructor(){this.children=[];this.classes=new Set();this.classList={toggle:(k,on)=>on?this.classes.add(k):this.classes.delete(k),add:k=>this.classes.add(k)};this.style={setProperty:(k,v)=>this.style[k]=v};this.disabled=false;this.hidden=false;this.textContent='';}
 append(...nodes){this.children.push(...nodes);}
 replaceChildren(){this.children=[];}
 setAttribute(key,value){this[key]=value;}
 querySelector(){return null;}
}
const root=path.join(__dirname,'..'),source=fs.readFileSync(path.join(root,'game.js'),'utf8'),ids={};
const ctx=vm.createContext({console,Math,document:{createElement:()=>new Element()},$:id=>ids[id]??=new Element()});
vm.runInContext(source.split('let engine;')[0]+';this.methods=lootMethods;',ctx);
const player={...ctx.methods,bag:[wood,iron,gold,pot],equipment:{},activeChest:{opened:true,items:[]},canControl:()=>true,tile:()=>new Element(),drawChest(){},sound(){},notice(){},refreshSurvivalHUD(){}};
player.renderLoot();assert.equal(ids.lootManageActions.hidden,false);assert.equal(ids.lootManageActions.children.length,6);assert(ids.lootManageActions.children.slice(1).every(b=>b.disabled));
ids.lootBagItems.children[1].children[0].onclick();assert.equal(player.selectedInventoryItem(),iron);
let buttons=ids.lootManageActions.children;assert.equal(buttons[1].textContent,'EQUIP');assert.equal(buttons[2].textContent,'↑');
buttons[2].onclick();assert.equal(player.bag[0],iron);
ids.lootSort.value='rarity';ids.lootSort.onchange();assert.equal(player.bag[0],gold);assert.equal(player.selectedInventoryItem(),iron);
ids.lootManageActions.children[1].onclick();assert.equal(player.equipment.Chestplate,iron);assert(!player.bag.includes(iron));
assert.equal(ids.lootManageActions.children[1].textContent,'UNEQUIP');
ids.lootManageActions.children[1].onclick();assert(!player.equipment.Chestplate);assert(player.bag.includes(iron));
const targetEl=new Element();player.appendDurability(targetEl,gold);
assert.equal(targetEl.children[0].children[0].textContent,'DUR 25/250');assert.equal(targetEl.children[0].style['--condition'],'#f27063');assert.equal(targetEl.children[0].children[1].children[0].style.width,'10%');
assert.equal(ids.lootManageActions.children.length,6);assert.equal(ids.lootManageActions.hidden,false);assert.equal(ids.lootBagItems.children[0].children[1]['aria-label'],'Store '+player.bag[0].name+' in chest');
ids.lootPanel.hidden=true;player.activeChest=null;player.renderBag();assert.equal(ids.bagItems.children.length,6);
ids.bagItems.children[0].onclick();assert(player.selectedInventoryItem());assert(ids.itemActions.children.some(e=>e.textContent==='DROP'));
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');for(const id of ['lootSort','bagSort','lootManageActions'])assert(html.includes('id="'+id+'"'));
console.log('PASS real inventory UI selection, simultaneous transfer and management, sort, manual move, equip/unequip, standalone backpack and exact durability display');
