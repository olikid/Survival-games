'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f)),game=read('game.js').toString(),art=read('world-art.js').toString();
function webp(name){
 const b=read(name);assert.equal(b.toString('ascii',0,4),'RIFF',name);assert.equal(b.toString('ascii',8,12),'WEBP',name);
 assert.equal(b.readUInt32LE(4)+8,b.length,name+' truncated or invalid RIFF');
 let size;
 for(let i=12;i+8<=b.length;){const k=b.toString('ascii',i,i+4),z=b.readUInt32LE(i+4),p=i+8;assert(p+z<=b.length,name+' truncated chunk '+k);
 if(k==='VP8X')size=[1+b.readUIntLE(p+4,3),1+b.readUIntLE(p+7,3)];
 else if(!size&&k==='VP8 ')size=[b.readUInt16LE(p+6)&16383,b.readUInt16LE(p+8)&16383];
 else if(!size&&k==='VP8L'){const n=b.readUInt32LE(p+1);size=[1+(n&16383),1+((n>>>14)&16383)];}i=p+z+(z&1);}
 assert(size,name+' lacks image frame');return size;
}
const names=[...new Set(game.match(/valley-[\w-]+\.webp(?=\?v=)/g))];
for(const n of names)webp(n);
for(const y of [0,1800])for(const x of [0,1800])assert.deepEqual(webp('valley-ground-'+x+'-'+y+'.webp'),[1800,1800]);
assert.deepEqual(webp('valley-bridge-projected.webp'),[720,560]);
assert.match(game,/if\(!runtimeTerrain\)\{for\(const y of \[0,1800\]\)for\(const x of \[0,1800\]\)/);
assert.match(game,/this\.load\.maxParallelDownloads=4/);
assert.match(art,/if\(bakedGround\)for\(const y of \[0,1800\]\)/);
assert.match(art,/if\(!tex\.exists\(key\)\)tex\.addCanvas\(key,await ground/);
assert.match(game,/matchStage\+' — '\+String\(error/);
console.log('PASS all '+names.length+' source WebP RIFF/chunk integrity checks; complete prebaked tiles, bridge, bounded concurrent loading and failure diagnostics');
