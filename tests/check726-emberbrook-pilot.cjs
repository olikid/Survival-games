'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.join(__dirname,'..'),read=n=>fs.readFileSync(path.join(root,n),'utf8'),game=read('game.js'),art=read('world-art.js'),html=read('index.html');
const ctx=vm.createContext({console,Math});vm.runInContext(game.split('let engine;')[0]+';this.layout=makeValleyLayout();',ctx);vm.runInContext(art+';this.art=ValleyArt;',ctx);
const {layout}=ctx,{emberbrookPilotArea:inPilot,emberbrookPilotFrames:natureFrames,emberbrookHouseFrames:houseFrames,emberbrookPilotSize:size}=ctx.art;
assert.equal(layout.outerChests.length,44);assert.equal(layout.houses.length,10);
assert(inPilot(730,1800,layout));assert(inPilot(930,2380,layout));
for(const [x,y] of [[1800,1800],[3100,600],[2800,3200],[750,700],[750,2900]])assert(!inPilot(x,y,layout));
const frames={...natureFrames,...houseFrames};assert.equal(Object.keys(frames).length,6);
for(const [n,[x,y,w,h]] of Object.entries(frames)){assert(x>=0&&y>=0&&w>0&&h>0&&x+w<=1536&&y+h<=1024,n);const s=size(n,100,100);assert.equal(s.w,100);assert(s.h>40&&s.h<=117);}
const pilotHouses=layout.houses.filter(h=>!h.style&&inPilot(h.x+h.w/2,h.y+h.h,layout));assert.equal(pilotHouses.length,6);
const pilotTrees=layout.trees.filter(t=>inPilot(t.x,t.y,layout)&&!t.artVariant);assert(pilotTrees.length>=4);
assert.match(game,/get\('pilot3d'\)==='1'/);assert.match(game,/valley-emberbrook-pilot\.webp\?v=0726/);
assert.match(art,/scene\.emberbrookPilot===true&&tex\.exists\(pilotKey\)/);assert.match(art,/pilotSeat\(cx,foot\+3/);
assert.match(html,/world-art\.js\?v=0728/);
const data=fs.readFileSync(path.join(root,'valley-emberbrook-pilot.webp'));assert.equal(data.toString('ascii',0,4),'RIFF');assert.equal(data.toString('ascii',8,12),'WEBP');assert(data.length>10000&&data.length<500000);const houses=fs.readFileSync(path.join(root,'valley-emberbrook-houses.webp'));assert.equal(houses.toString('ascii',8,12),'WEBP');assert(houses.length<400000);
const optIn=game.match(/const emberbrookPilot=(.*?);/)[1];for(const [search,expected] of [['',false],['?v=0728',false],['?pilot3d=0',false],['?pilot3d=1',true],['?pilot3d=true',false]])assert.equal(vm.runInNewContext(optIn,{URLSearchParams,location:{search}}),expected);
console.log('PASS default original art, explicit opt-in, isolated 2.5D atlas, exact village area, preserved chests and house geometry, display bounds, fallback toggle, cached image size');
