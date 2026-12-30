'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const root=path.join(__dirname,'..'),read=n=>fs.readFileSync(path.join(root,n),'utf8'),game=read('game.js'),art=read('world-art.js'),ui=read('ui.css'),html=read('index.html');
const ctx=vm.createContext({console,Math});vm.runInContext(game.split('let engine;')[0]+'\nthis.layout=makeValleyLayout();',ctx);
const ordinary=ctx.layout.riverPlan.decks.filter(d=>!d.major);
assert.equal(ordinary.length,2);
for(const d of ordinary){assert.equal(d.walkHalf,32);assert.equal(d.half,42);assert.equal(d.artW,146);}
for(const n of ['valley-riverbridge-deck','valley-riverbridge-rail']){
 assert(game.includes(n+'.webp?v=0714'));assert(art.includes(n));assert(fs.statSync(path.join(root,n+'.webp')).size>10000);
}
assert.match(art,/setDisplaySize\(w,86\.5\)\.setDepth\(\.79\)/);
assert.match(art,/setDisplaySize\(w,37\.5\)\.setDepth\(3\.1\+\(d\.y\+32\)\*\.00015\)/);
assert.match(art,/if\(p\.edge\)continue/);
assert.match(art,/lilyWater\.some/);
assert.match(ui,/--xr-hud-top: max\(28px,calc\(env\(safe-area-inset-top,0px\) \+ 22px\)\)/);
assert.match(ui,/#game #back,#game #matchCounts,#game #mapToggle \{ top:var\(--xr-hud-top\)/);
assert(Number(html.match(/ui\.css\?v=(\d+)/)[1])>=714);
assert.match(game,/key\+'\.webp\?v=0714'/);
assert.equal(JSON.parse(read('version.json')).version,'ALPHA 0.7.28');
console.log('PASS 2 original walk lanes, split bridge graphics, shoreline visual curation, portrait HUD clearance, versioned terrain');

assert.match(game,/const revealDelay=won\?1200:1450/);
assert.match(game,/SurvivalRank\.finish\(this\.rankMatchId,r,revealDelay\)/);
assert.match(game,/this\.time\.delayedCall\(revealDelay/);
assert.match(game,/if\(!this\.matchEnded&&this\.handleWorldPress/);
assert.match(game,/this\.resultFreeMove&&this\.time\.now<this\.resultRevealAt/);
assert.match(read('ranking.js'),/timer=setTimeout\(showRank,6500\+revealDelay\)/);
assert.match(ui,/animation:resultFade \.65s ease-out both/);
console.log('PASS immediate settlement, delayed result presentation, victory-only visual movement and no post-match loot');
