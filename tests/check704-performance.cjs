'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.join(__dirname,'..'),src=fs.readFileSync(path.join(root,'game.js'),'utf8'),art=fs.readFileSync(path.join(root,'world-art.js'),'utf8'),html=fs.readFileSync(path.join(root,'index.html'),'utf8'),css=fs.readFileSync(path.join(root,'ui.css'),'utf8');
const ctx=vm.createContext({console,Math,assert});vm.runInContext(src.slice(0,src.indexOf('let engine;')),ctx);
vm.runInContext(`
const walls=Array.from({length:400},(_,i)=>({body:{x:i%20*180,y:Math.floor(i/20)*180,width:40,height:40,enable:i%7!==0}}));
const index=makeStaticBodyIndex(walls);
let checked=0;
for(let i=0;i<200;i++){
  const a={x:(i*137)%3600,y:(i*297)%3600},b={x:a.x+((i%3)-1)*350,y:a.y+((i%5)-2)*180};
  const hit=o=>o.body.enable&&crossesBox(a.x,a.y,b.x,b.y,o.body);
  const candidates=index(a,b);checked+=candidates.length;
  assert.equal(candidates.some(hit),walls.some(hit));
}
assert(checked<400*200/10);
const scene={};for(let i=0;i<100;i++)updateAmbientFrameBudget(scene,16.67);assert.equal(scene.ambientFrameMs,33);
for(let i=0;i<100;i++)updateAmbientFrameBudget(scene,28);assert.equal(scene.ambientFrameMs,50);
for(let i=0;i<100;i++)updateAmbientFrameBudget(scene,40);assert.equal(scene.ambientFrameMs,66);
for(let i=0;i<100;i++)updateAmbientFrameBudget(scene,16.67);assert.equal(scene.ambientFrameMs,33);
`,ctx);
assert.match(html,/<div id="rainOverlay" hidden aria-hidden="true"><\/div>/);
assert.match(css,/#rainOverlay\{[^}]*background:transparent;mix-blend-mode:normal/);
assert.match(css,/xrRainDrift 1\.15s linear infinite/);
assert(!src.includes('function drawMatchRain'));
assert.match(art,/if\(now-lastFrame<\(scene\.ambientFrameMs\|\|33\)\)return;lastFrame=now/);
console.log('PASS transparent rain layer, adaptive decorative pacing, and spatial collision equivalence with >90% fewer candidates');
