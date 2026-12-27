'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const src=fs.readFileSync(path.join(__dirname,'..','game.js'),'utf8'),art=fs.readFileSync(path.join(__dirname,'..','world-art.js'),'utf8'),css=fs.readFileSync(path.join(__dirname,'..','ui.css'),'utf8');
const els=new Map(),$=id=>{if(!els.has(id))els.set(id,{textContent:'',style:{},setAttribute(k,v){this[k]=v}});return els.get(id)};
const ctx=vm.createContext({console,Math,assert,$});vm.runInContext(src.slice(0,src.indexOf('let engine;')),ctx);
vm.runInContext(`
prepareMatchLoading(false,'clear');
function check(n){assert.equal($('matchLoadPercent').textContent,n+'%');assert.equal($('matchLoadFill').style.width,n+'%');assert.equal($('matchLoadTrack')['aria-valuenow'],String(n));}
check(0);matchLoadingProgress(.46,'ASSETS');check(46);
matchLoadingProgress(.63,'TERRAIN');check(63);
matchLoadingProgress(.32);check(63);matchLoadingProgress(NaN);check(63);
matchLoadingProgress(.98,'FINALIZING');check(98);matchLoadingProgress(1,'READY');check(100);
prepareMatchLoading(true,'rain');check(0);assert.equal($('matchLoadPlayers').textContent,'2');
`,ctx);
assert.match(src,/async create\(\).*this\.buildingMatch=true/);
assert.match(src,/await ValleyArt\.create/);
assert.match(src,/await stage\(1,'READY'\);\s*if\(this\.online\)this\.online\.setup\(this\)/);
assert.match(src,/if\(activeScene!==this\|\|this\.buildingMatch\|\|!this\.player\)return/);
assert.equal((art.match(/await checkpoint\(\d\/8\)/g)||[]).length,7);
assert.match(art,/await ground\(/);
assert.match(css,/xrLoadSweep 1\.65s linear infinite/);
console.log('PASS actual progress milestones, monotonic percent/width/ARIA, reset, ready gating and looping loading highlight');
