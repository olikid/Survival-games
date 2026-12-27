'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),vm=require('node:vm');
const root=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f));
const game=read('game.js').toString(),art=read('world-art.js').toString(),html=read('index.html').toString();
const ctx=vm.createContext({console,Math,assert});vm.runInContext(art+'\nthis.art=ValleyArt;',ctx);
vm.runInContext(`
const l={center:1800,riverPlan:{rows:[{y:0,left:2200,right:2400},{y:3600,left:2200,right:2400}],decks:[{y:1800,left:2200,right:2400,half:58,major:true,westMouth:2140,eastMouth:2460,entrance:{railStart:1998},eastLanding:{railEnd:2580}}],bankScenes:[{y:1800,side:-1},{y:800,side:-1},{y:2800,side:1}]}};
const before=JSON.stringify(l),a=art.masonrySeats(l);assert.equal(a.length,36);assert.deepEqual(a,art.masonrySeats(l));assert.equal(JSON.stringify(l),before);
for(const p of a){assert(Number.isFinite(p.x+p.y+p.w));if(p.kind==='shore')assert(p.x<2200||p.x>2400);else if(p.x>2050)assert(Math.abs(p.y-1800)>39);}
assert.equal(a.filter(p=>p.kind==='shore').length,2);
const s=art.heritageStonePixel(205,167,119);assert(s[0]<205&&s[2]>119&&s[1]<=167);
for(const c of [[40,71,160],[28,22,18],[245,181,35],[90,115,40]]){const n=art.heritageStonePixel(...c);if(c[0]!==245)assert.deepEqual(n,c);}
`,ctx);
assert.match(art,/gradeHeritageStone\(monumentAtlas\?\.getSourceImage\(\)\)/);
assert.match(art,/cliffRepeat\(cliff,320\)/);
assert.match(art,/result\.concat\(masonrySeats\(layout\)\)/);
function dims(b){for(let i=12;i+8<b.length;){const k=b.toString('ascii',i,i+4),z=b.readUInt32LE(i+4),p=i+8;if(k==='VP8X')return [1+b.readUIntLE(p+4,3),1+b.readUIntLE(p+7,3)];if(k==='VP8 ')return [b.readUInt16LE(p+6)&16383,b.readUInt16LE(p+8)&16383];if(k==='VP8L'){let n=b.readUInt32LE(p+1);return [1+(n&16383),1+((n>>>14)&16383)];}i=p+z+(z&1);}throw Error('WebP dimensions');}
for(const [n,d] of Object.entries({'valley-cliff':[768,768],'valley-lilyglass-shore':[1120,840],'valley-whisperwood-water':[680,680]})){assert.deepEqual(dims(read(n+'.webp')),d);assert(game.includes(n+'.webp?v=0710'));}
assert(/world-art\.js\?v=\d+/.test(html)&&/game\.js\?v=\d+/.test(html)&&html.includes(JSON.parse(read('version.json')).version));
console.log('PASS deterministic foundation and shore contact, bridge-mouth exclusion, selective sandstone grading, preserved sprite sizes and cache versions');
