const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const base=path.join(__dirname,'..'),ctx=vm.createContext({console,Math,Map,Number,assert});
const gs=fs.readFileSync(path.join(base,'game.js'),'utf8');vm.runInContext(gs.slice(0,gs.indexOf('let engine;')),ctx);
vm.runInContext(fs.readFileSync(path.join(base,'world-art.js'),'utf8'),ctx);
console.log(vm.runInContext(`
const l=makeValleyLayout(),paths=ValleyArt.roadNetwork(l),field=ValleyArt.roadDistanceField;
const at=(x,y)=>field(paths,{x,y,w:1,h:1})[0];
assert.equal(paths.filter(p=>p.roadKind==='main').length,8);
assert.equal(l.outerChests.length,44);
const root=l.whisperwood.paths.filter(p=>p.rootApproach),trunk=l.whisperwood.paths.find(p=>p.id==='rootbank-entry');
assert.equal(root.length,2);assert(trunk);
for(const p of root){assert.deepEqual(p.points[0],trunk.points.at(-1));assert(at(...p.points.at(-1))>4);}
assert(at(...trunk.points[0])>8);assert(at(...trunk.points.at(-1))>8);
// Redundant roads in the forest and lower Cinderfall are gone. The
// merchant connection, actual thresholds and major road still exist.
for(const [x,y] of [[2130,815],[2070,925],[1878,480],[670,588],[645,648],[2847,1150],[3396,1085]])assert(at(x,y)<0,'unwanted loop or stub '+x+','+y);
for(const [x,y] of [[1800,736],[1950,684],[1960,536],[3010,1090],[3033,958],[181,2879],[305,3021],[153,3200],[235,2660]])assert(at(x,y)>4,'missing purposeful connection '+x+','+y);
// Expanded crops reproduce exactly the same distance (including the
// samples used by the directional edge relief at terrain chunk boundaries).
const a={width:42,points:[[-20,31],[100,74]]},b={width:21,points:[[38,-10],[49,110]]};
const full=field([a,b],{x:-2,y:-2,w:104,h:104}),left=field([a,b],{x:-2,y:-2,w:54,h:104}),right=field([a,b],{x:48,y:-2,w:54,h:104});
for(let y=0;y<104;y++)for(let x=0;x<104;x++){if(x<54)assert.equal(full[y*104+x],left[y*54+x]);if(x>=50)assert.equal(full[y*104+x],right[y*54+x-50]);}
'PASS purposeful forest/mining roads, four ruin thresholds, shared root fork, chunk-safe directional relief';
`,ctx));
