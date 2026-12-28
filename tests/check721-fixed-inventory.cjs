'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),vm=require('node:vm');
const root=path.join(__dirname,'..'),read=n=>fs.readFileSync(path.join(root,n),'utf8'),html=read('index.html'),css=read('ui.css'),src=read('game.js');
assert(!html.includes('id="lootManageMode"')&&!html.includes('id="lootTransferMode"'));
assert.match(html,/id="lootManageActions" class="inventoryActions"><\/div>/);
assert.match(css,/height:min\(468px,calc\(100% - var\(--bar-bottom\) - var\(--bar-height\) - 96px\)\)/);
assert.match(css,/grid-template-rows:32px 32px 12px var\(--gear-slot-height\) minmax\(0,1fr\) var\(--inventory-footer-height\)/);
assert.match(css,/flex:0 0 var\(--loot-row-height\);height:var\(--loot-row-height\)/);
assert.match(css,/width:var\(--inventory-icon-size\);height:var\(--inventory-icon-size\)/);
assert.match(css,/grid-template-rows:15px 32px;grid-template-columns:repeat\(5,minmax\(0,1fr\)\)/);
class Element{
 constructor(){this.children=[];this.classList={toggle(){},add(){}};this.disabled=false;this.hidden=false;this.scrollTop=0;this.textContent='';}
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
assert.equal(ids.lootManageActions.children.length,6);assert(ids.lootManageActions.children.slice(1).every(e=>e.disabled));
ids.lootBagItems.scrollTop=48;ids.lootItems.scrollTop=72;
ids.lootBagItems.children[0].children[0].onclick();
assert.equal(scene.selectedInventoryItem().id,2);assert.equal(ids.lootBagItems.scrollTop,48);assert.equal(ids.lootItems.scrollTop,72);assert.equal(ids.lootManageActions.children[1].textContent,'EQUIP');
ids.lootItems.children[0].children[1].onclick();assert.deepEqual(actions.pop(),{type:'take',chest:3,item:1});
assert.equal(scene.selectedInventoryItem().id,2,'taking did not switch out of management');
ids.lootBagItems.children[0].children[1].onclick();assert.deepEqual(actions.pop(),{type:'deposit',chest:3,item:2});
assert.equal(scene.selectedInventoryItem().id,2,'deposit waits for server');
bag.length=0;chest.items.length=0;scene.renderLoot();assert.equal(ids.lootManageActions.children.length,6);assert.equal(ids.lootBagItems.children[0].textContent,'EMPTY');assert(ids.lootManageActions.children.slice(1).every(e=>e.disabled));
console.log('PASS fixed panel/slot/independent-scroll CSS contract, simultaneous take/store and inventory selection, scroll retention and stable action footer');
