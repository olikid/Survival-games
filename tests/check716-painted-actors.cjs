'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.join(__dirname,'..'),read=n=>fs.readFileSync(path.join(root,n)),game=read('game.js').toString(),html=read('index.html').toString();
function webpDimensions(name){
 const b=read(name);assert.equal(b.readUInt32LE(4)+8,b.length,name);
 for(let i=12;i+8<b.length;){const k=b.toString('ascii',i,i+4),z=b.readUInt32LE(i+4),p=i+8;
 if(k==='VP8X')return [1+b.readUIntLE(p+4,3),1+b.readUIntLE(p+7,3)];
 if(k==='VP8 ')return [b.readUInt16LE(p+6)&16383,b.readUInt16LE(p+8)&16383];
 if(k==='VP8L'){const n=b.readUInt32LE(p+1);return [1+(n&16383),1+((n>>>14)&16383)];}i=p+z+(z&1);}
 throw Error('Missing dimensions '+name);
}
const dims={'valley-painted-actors':[720,960],'valley-painted-items':[384,384],'valley-painted-swords':[144,128]};
for(const [n,size] of Object.entries(dims)){assert.deepEqual(webpDimensions(n+'.webp'),size);assert(game.includes(n+'.webp?v=0716'));}
const sample=[40,65,125,255,140,95,55,255,165,170,175,255];
let recolor=null,draws=[];
const createCanvas=()=>{
 const canvas={width:1,height:1};const ctx={drawImage(...a){draws.push(a)},getImageData(){return {data:Uint8ClampedArray.from(sample)}},putImageData(im){recolor=[...im.data]},translate(){},rotate(){},scale(){},moveTo(){},lineTo(){},closePath(){},save(){},restore(){},beginPath(){},ellipse(){},clip(){}};
 canvas.getContext=()=>ctx;return canvas;
};
const context=vm.createContext({console,Math,document:{createElement:createCanvas}});
vm.runInContext(game.split('let engine;')[0]+';this.prepare=preparePaintedActors;this.hero=makeHeroArt;this.item=makeItemArt;this.size=heroCanvasSize;this.tier=paintedGearTier;this.key=heroArtKey;',context);
const assets=Object.fromEntries(Object.entries(dims).map(([k,[width,height]])=>[k,{width,height}]));
context.prepare({textures:{exists:n=>!!assets[n],get:n=>({getSourceImage:()=>assets[n]})}});
assert(recolor[0]>recolor[1]*1.8&&recolor[0]>recolor[2]*1.8,'blue cloth changes to red');
assert.deepEqual(recolor.slice(4),sample.slice(4),'leather and silver unaffected');
assert.equal(context.tier({name:'Gold Helmet'}),3);assert.equal(context.tier({name:'Iron Chestplate'}),2);assert.equal(context.tier({name:'Leather Helmet'}),1);
const mixed={Helmet:{name:'Iron Helmet'},Chestplate:{name:'Leather Chestplate'},Sword:{name:'Gold Sword'}};
for(const view of ['south','east','north'])for(const role of ['player','rival','ally']){
 draws=[];const actor=context.hero(mixed,3,view,true,4,role);
 assert.equal(actor.width,240);assert(draws.some(a=>a[2]===480),'independent iron helmet source row');
 assert(draws.some(a=>a[2]>=240&&a[2]<480),'independent leather body row');
 assert(draws.some(a=>a[1]===96&&a[2]===0&&a[3]===48&&a[4]===128),'gold sword source column');
}
for(const [kind,name] of [['Sword','Wood Sword'],['Helmet','Iron Helmet'],['Chestplate','Gold Chestplate']]){
 draws=[];const art=context.item({kind,name});assert.equal(art.width,96);assert.equal(draws.length,1);assert.equal(draws[0][3],128);
}
assert.notEqual(context.key(mixed,0,'south',false,0,'rival'),context.key(mixed,0,'south',false,0,'player'));
assert.match(game,/role==='rival'\?paintedRivalAtlas:paintedActorAtlas/);
assert.match(game,/heroFrameCacheLimit=220/);
assert.match(game,/preparePaintedActors\(this\);setupMatchWeather/);
assert.match(html,/game\.js\?v=0720/);
assert.equal(JSON.parse(read('version.json')).version,'ALPHA 0.7.20');
console.log('PASS 3 original painted atlases, blue/red identity preservation, actual mixed gear draw calls, 3 directions, ally identity, shared inventory icons and bounded cache');
