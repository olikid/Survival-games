'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),vm=require('node:vm');
const root=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f));
const game=read('game.js').toString(),art=read('world-art.js').toString(),html=read('index.html').toString();
const sheets={'valley-cinderfall-forge':[1050,941],'valley-cinderfall-ground':[1024,1024],'valley-cinderfall-ridge':[1152,768],'valley-discoveries-fantasy':[600,600],'valley-discoveries':[900,900],'valley-grand-bridge':[1320,660],'valley-lilyglass-expansion':[1050,700],'valley-lilyglass-ground':[1200,800],'valley-lilyglass-props':[1080,810],'valley-lilyglass-ridge':[1800,600],'valley-lilyglass-waterfall':[1180,900],'valley-monument':[1536,1024],'valley-mosswatch-details':[1312,1199],'valley-mosswatch-outskirts':[1312,1199],'valley-mosswatch-variety':[912,912],'valley-royal-flames':[704,440],'valley-royal-props':[1536,1024],'valley-village-ground':[1254,1254],'valley-village-props':[768,512],'valley-whisperwood-hill':[1152,768],'valley-whisperwood-homes':[820,820],'valley-whisperwood-plankbridge':[590,211],'valley-whisperwood-rabbits':[500,500],'valley-whisperwood-rootbank':[860,430],'valley-whisperwood-spring':[684,1026],'valley-whisperwood-tree':[1152,768]};
function dims(b){for(let i=12;i+8<b.length;){const k=b.toString('ascii',i,i+4),z=b.readUInt32LE(i+4),p=i+8;if(k==='VP8X')return [1+b.readUIntLE(p+4,3),1+b.readUIntLE(p+7,3)];if(k==='VP8 ')return [b.readUInt16LE(p+6)&16383,b.readUInt16LE(p+8)&16383];if(k==='VP8L'){let n=b.readUInt32LE(p+1);return [1+(n&16383),1+((n>>>14)&16383)];}i=p+z+(z&1);}throw Error('WebP dimensions');}
assert.equal(Object.keys(sheets).length,26);
for(const [n,d] of Object.entries(sheets)){assert.deepEqual(dims(read(n+'.webp')),d,n);assert(game.includes(n+'.webp?v=0711'),n);}
assert(!/valley-[\w-]+\.webp\?v=0480/.test(game),'no old map cache keys');
const ctx=vm.createContext({console,Math,assert});vm.runInContext(art+'\nthis.art=ValleyArt;',ctx);
vm.runInContext(`
const b=art.monumentDetailBounds(1800,{entrance:{x1:2151}});assert.equal(b.x,1548);assert.equal(b.y,1548);assert.equal(b.scale,2);assert(b.x+b.w>2151);assert(b.y+b.h>2037);assert(b.w*b.scale<2048&&b.h*b.scale<2048);
`,ctx);
assert.match(art,/if\(monument\)\{if\(!detailMonument\)drawMonument/);
assert.match(art,/scene\.add\.image\(b\.x,b\.y,key\)\.setOrigin\(0\)\.setDisplaySize\(b\.w,b\.h\)\.setDepth\(\.02\)/);
assert.match(art,/terrainProgress,at\.getSourceImage\(\),!!monument/);
assert.match(html,/world-art\.js\?v=0711/);assert.match(html,/game\.js\?v=0711/);assert(html.includes('ALPHA 0.7.11'));
console.log('PASS all 26 legacy map assets replaced without atlas size changes, cache keys updated, native 2x arena overlay bounded below mobile texture limits');
