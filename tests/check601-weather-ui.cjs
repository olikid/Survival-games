'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const src=fs.readFileSync(path.join(__dirname,'..','game.js'),'utf8'),els=new Map(),$=id=>{if(!els.has(id))els.set(id,{hidden:true,textContent:''});return els.get(id)};
const ctx=vm.createContext({console,Math,assert,$});vm.runInContext(src.slice(0,src.indexOf('let engine;')),ctx);
vm.runInContext(`
assert.equal(chooseMatchWeather(()=>.19),'rain');assert.equal(chooseMatchWeather(()=>.2),'clear');
const l=makeValleyLayout(),c=l.healingCamps[0],player={x:c.x,y:c.y},bot={alive:true,bodySprite:player,survival:{health:30},hp:30};
const scene={weather:'rain',player,survival:{health:40},rivals:[bot],healingCamps:l.healingCamps,roundStartAt:0,refreshSurvivalHUD(){}};
updateHealingCamps(scene,1000,100);assert.equal(scene.survival.health,40);assert.equal(bot.hp,30);assert.match($('campHealStatus').textContent,/EXTINGUISHED/);assert.equal(rivalHealingGoal(scene,bot,0,false,false),null);
scene.weather='clear';updateHealingCamps(scene,1000,100);assert(scene.survival.health>40);assert(bot.hp>30);
`,ctx);
const {createGame,shared}=require('../online/server.cjs');
const game=createGame({chooseWeather:()=> 'rain'}),now=Date.now(),a=game.create('A',now),b=game.join(a.code,'B',now);
assert.equal(a.weather,'rain');assert.equal(b.weather,'rain');const room=game.rooms.get(a.code);
game.input(a.token,{seq:0,ready:true},now);game.input(b.token,{seq:0,ready:true},now);room.phase='playing';room.elapsed=0;room.players[0].survival.health=40;const c=shared.layout.healingCamps[0];Object.assign(room.players[0],{x:c.x,y:c.y});game.tick(now+100);assert.equal(room.players[0].survival.health,40);
const state=game.input(a.token,{seq:1},now+101);assert.equal(state.weather,'rain');
const root=path.join(__dirname,'..'),html=fs.readFileSync(path.join(root,'index.html'),'utf8'),css=fs.readFileSync(path.join(root,'ui.css'),'utf8');assert.match(html,/id="matchLoadTrack"/);assert.match(html,/id="rainOverlay"/);assert.match(html,/STORM BORDER/);assert(!html.includes('id="discoveryJournal"'));assert.match(css,/#game:has\(#bagPanel:not\(\[hidden\]\)\) #quickPotions:not\(\[hidden\]\)\{display:flex!important/);
console.log('PASS weather selection, extinguished Solo/AI/online healing, shared weather snapshot, loading/map/hotbar UI');
