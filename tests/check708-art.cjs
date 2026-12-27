'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.join(__dirname,'..');
const read=f=>fs.readFileSync(path.join(root,f));
const game=read('game.js').toString(),art=read('world-art.js').toString(),html=read('index.html').toString();
function webpDimensions(bytes){
  assert.equal(bytes.toString('ascii',0,4),'RIFF');assert.equal(bytes.toString('ascii',8,12),'WEBP');
  for(let i=12;i+8<bytes.length;){
    const type=bytes.toString('ascii',i,i+4),size=bytes.readUInt32LE(i+4),p=i+8;
    if(type==='VP8X')return [1+bytes.readUIntLE(p+4,3),1+bytes.readUIntLE(p+7,3)];
    if(type==='VP8L'){assert.equal(bytes[p],47);const n=bytes.readUInt32LE(p+1);return [1+(n&16383),1+((n>>>14)&16383)];}
    if(type==='VP8 '){assert.deepEqual([...bytes.subarray(p+3,p+6)],[157,1,42]);return [bytes.readUInt16LE(p+6)&16383,bytes.readUInt16LE(p+8)&16383];}
    i=p+size+(size&1);
  }
  throw Error('unrecognized WebP');
}
const sheets={
 'valley-atlas':[896,672],'valley-terrain':[768,768],'valley-biomes':[1024,1024],
 'valley-buildings':[1024,1024],'valley-whisperwood-trees':[848,848],
 'valley-regions':[768,512],'valley-life':[768,512],
 'valley-lilyglass-houses':[1170,780],'valley-cinderfall-buildings':[1200,900],'valley-mosswatch':[1312,1199]
};
for(const [name,dim] of Object.entries(sheets)){
  assert.deepEqual(webpDimensions(read(name+'.webp')),dim,name);
  assert(game.includes(name+'.webp?v=0708'),name+' cache version');
}
const version=JSON.parse(read('version.json')).version;assert(/world-art\.js\?v=\d+/.test(html)&&/game\.js\?v=\d+/.test(html)&&html.includes(version));
assert(art.includes('const meadowTile=materialTile(terrain,0,0,245)'));
assert(!art.includes('const ctx=meadowTile.getContext'));
console.log('PASS revised art atlas dimensions, stable references and cache keys, authored terrain grade');
