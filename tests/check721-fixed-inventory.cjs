'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),vm=require('node:vm');
const root=path.join(__dirname,'..'),read=n=>fs.readFileSync(path.join(root,n),'utf8'),html=read('index.html'),css=read('ui.css'),src=read('game.js');
assert(!html.includes('id="lootManageMode"')&&!html.includes('id="lootTransferMode"'));
assert.match(html,/id="lootManageActions" class="inventoryActions"><\/div>/);
assert.match(css,/grid-template-columns:repeat\(6,var\(--slot-size\)\)/);
assert.match(css,/grid-template-columns:repeat\(3,var\(--slot-size\)\)/);
assert.match(css,/width:var\(--slot-size\);height:var\(--slot-size\)/);
assert.match(css,/grid-auto-rows:var\(--slot-size\)/);
assert.match(css,/#game \.slotInventory #takeAll\{width:auto;flex:0 0 auto/);
class Element{
 constructor(){this.children=[];this.classList={toggle(){},add(){}};this.disabled=false;this.hidden=false;this.scrollTop=0;this.style={setProperty(k,v){this[k]=v}};this.textContent='';}
 append(...nodes){this.children.push(...nodes);}
 replaceChildren(){this.children=[];this.scrollTop=0;}
 setAttribute(key,value){this[key]=value;}
 querySelector(){return null;}
}
const ids={},ctx=vm.createContext({console,Math,document:{createElement:()=>new Element()},$:id=>ids[id]??=new Element()});
vm.runInContext(src.split('let engine;')[0]+';this.methods=lootMethods;',ctx);
const chest={opened:true,items:[{id:1,kind:'Sword',name:'Iron Sword'}]},bag=[{id:2,kind:'Helmet',name:'Leather Helmet'}];
let actions=[];
const scene={...ctx.methods,activeChest:chest,bag,equipment:{},online:{action:(type,fields)=>{actions.push({type,...fields});return true;}},canControl:()=>true,tile:()=>new Element(),drawChest(){},sound(){},notice(){},refreshSurvivalHUD(){}};
chest.onlineId=3;scene.renderLoot();
assert.equal(ids.lootManageActions.children.length,5);assert(ids.lootManageActions.children.every(e=>e.disabled));
assert.equal(ids.lootItems.children.length,6);assert.equal(ids.lootBagItems.children.length,6);assert.equal(ids.lootEquipped.children.length,3);
ids.lootBagItems.children[0].children[1].onclick();
assert.equal(scene.selectedInventoryItem().id,2);assert.equal(ids.lootManageActions.children[0].textContent,'EQUIP');assert.equal(actions.length,0);
assert.equal(ids.lootSelectedDetail.children[0].textContent,'Leather Helmet');
assert.equal(ids.lootSelectedDetail.children[2].children[0].textContent,'DUR 100/100');
ids.lootManageActions.children[0].onclick();assert.deepEqual(actions.pop(),{type:'equip',item:2,kind:'Helmet'});
scene.inventorySelection=null;scene.renderLoot();
ids.lootBagItems.children[0].children[0].onclick();assert.deepEqual(actions.pop(),{type:'deposit',chest:3,item:2},'first tap deposits');
assert.equal(scene.selectedInventoryItem().id,2,'deposit waits for server');
ids.lootItems.children[0].children[1].onclick();assert.equal(ids.lootManageActions.children[3].textContent,'TAKE');assert(ids.lootManageActions.children[0].disabled);assert.equal(actions.length,0);
scene.inventorySelection=null;scene.renderLoot();
ids.lootItems.children[0].children[0].onclick();assert.deepEqual(actions.pop(),{type:'take',chest:3,item:1},'first tap takes loot');
scene.equipment.Sword=chest.items.shift();scene.renderLoot();assert.equal(scene.selectedInventoryItem().id,1);assert.equal(ids.lootManageActions.children[0].textContent,'UNEQUIP');delete scene.equipment.Sword;
bag.length=0;chest.items.length=0;scene.renderLoot();assert.equal(ids.lootManageActions.children.length,5);assert.equal(ids.lootItems.children.length,6);assert.equal(ids.lootBagItems.children.length,6);assert(ids.lootBagItems.children.every(e=>e.children[0].disabled));assert(ids.lootManageActions.children.every(e=>e.disabled));
console.log('PASS stable 6/6/3 slot grid, fixed square geometry, selection without transfer, one-tap take/store, explicit equipment');
