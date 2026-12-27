'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),vm=require('node:vm');
const root=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f));
const game=read('game.js').toString(),art=read('world-art.js').toString(),html=read('index.html').toString();
const ctx=vm.createContext({console,Math,assert});
vm.runInContext(art+'\nthis.art=ValleyArt;',ctx);
vm.runInContext(`
const l={trees:[{x:100,y:200,w:82},{x:120,y:220,w:72,artVariant:'groveFir'}],covers:[{x:10,y:20,w:80,h:55,kind:'bush'}],ambient:[{name:'rock',x:10,y:30,w:27},{name:'grass',x:3,y:7,w:12}],landmarks:[{name:'lilyCherry',x:400,y:600,w:90,contactY:590},{name:'lilyWillow',x:30,y:20,w:60,waterOnly:true},{name:'cinderDeadTree',x:3,y:5,w:50}]};
const before=JSON.stringify(l);const seats=art.vegetationSeats(l);assert.equal(seats.length,5);assert.equal(seats[0].y,223);assert.equal(seats[1].region,'grove');assert.equal(seats[2].y,80);assert.equal(seats[4].y,590);assert.equal(JSON.stringify(l),before);
assert(art.vegetationSeatWeight(69,100,35)>.99);
assert.equal(art.vegetationSeatWeight(180,151,108),0);
assert.equal(art.vegetationSeatWeight(25,118,123),0);
assert.equal(art.vegetationSeatWeight(190,72,19),0);
assert.equal(art.vegetationSeatWeight(69,100,35,255),0);
assert(art.vegetationSeatWeight(69,100,35,100)<.55);
const newGrass=art.legacyGrassPixel(116,181,42);assert(newGrass[1]<130&&newGrass[1]>100);
for(const color of [[180,151,108],[25,118,123],[190,72,19],[104,104,104]])assert.deepEqual(art.legacyGrassPixel(...color),color);
`,ctx);
assert.match(art,/drawVegetationSeats\(g,q,layout,grovePropsImage,mosswatchFloor,baseAtlas,roadLayer\)/);
assert.match(art,/terrainProgress,at\.getSourceImage\(\)/);
assert.match(art,/vegetationSeatWeight\(pixels\[i\],pixels\[i\+1\],pixels\[i\+2\],roads\?\.\[i\+3\]\|\|0\)/);
assert.match(art,/p\.globalCompositeOperation='destination-in';p\.drawImage\(mask,0,0\)/);
assert.match(art,/if\(coverage<=0\)continue/);
assert.match(art,/gradeLegacyGrass\(tex\.get\('valley-village-ground'\)\.getSourceImage\(\)\)/);
const sheets={'valley-farm':[768,576],'valley-whisperwood-props':[768,768],'valley-cinderfall-nature':[1080,1080],'valley-mosswatch-floor':[708,708],'valley-lilyglass-nature':[1160,1160]};
for(const [name,dim] of Object.entries(sheets)){
 const b=read(name+'.webp');assert.equal(b.toString('ascii',0,4),'RIFF');assert.equal(b.toString('ascii',8,12),'WEBP');assert.equal(b.toString('ascii',12,16),'VP8X');
 assert.deepEqual([1+b.readUIntLE(24,3),1+b.readUIntLE(27,3)],dim);assert(game.includes(name+'.webp?v=0709'));
}
assert(/world-art\.js\?v=\d+/.test(html)&&/game\.js\?v=\d+/.test(html)&&html.includes(JSON.parse(read('version.json')).version));
console.log('PASS stable visual foot anchors, grass-only masked contact, road/water/lava exclusion, new atlas sizes and cache versions');
