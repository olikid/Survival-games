const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const code=fs.readFileSync(path.join(__dirname,'..','ranking.js'),'utf8'),game=fs.readFileSync(path.join(__dirname,'..','game.js'),'utf8');
const storage=new Map(),localStorage={getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v)};
const elements=new Map(),el=id=>{
 if(!elements.has(id))elements.set(id,{id,textContent:'',hidden:false,dataset:{},style:{setProperty(){}},classList:{remove(){}},setAttribute(){},focus(){},replaceChildren(){},append(){},querySelector(){return el('firstCard')},parentElement:{setAttribute(){}}});
 return elements.get(id);
};
let now=1000,uid=0,timers=new Map(),frames=new Map();
const ctx=vm.createContext({console,Math,Date,JSON,Number,assert,localStorage,document:{getElementById:el},setTimeout:(fn,delay)=>{timers.set(++uid,{fn,delay});return uid},clearTimeout:id=>timers.delete(id),requestAnimationFrame:fn=>{frames.set(++uid,fn);return uid},cancelAnimationFrame:id=>frames.delete(id),performance:{now:()=>now},matchMedia:()=>({matches:false})});
vm.runInContext(code,ctx);
const api=vm.runInContext('SurvivalRank',ctx);
assert.equal(api.read().rating,1000);assert.deepEqual([0,1249,1250,1499,1500,1749,1750,1999,2000].map(api.division),[0,0,1,1,2,2,3,3,4]);
assert.equal(api.score({place:1,kills:2}).delta,31);assert.equal(api.score({place:12,kills:0}).delta,-25);assert.equal(api.score({place:1,kills:11}).killBonus,15);assert.equal(api.score({place:12,kills:0},10).delta,-10);
assert.deepEqual(Array.from({length:12},(_,i)=>api.score({place:i+1,kills:0}).delta),[25,20,10,0,0,0,-2,-7,-11,-16,-20,-25]);
assert.equal(api.score({place:5,kills:2}).delta,6);
let id=api.begin();el('defeatPanel').hidden=false;
api.finish(id,{place:1,kills:2,seconds:110});assert.equal(api.read().rating,1031);assert.equal(api.read().matches,1);assert.equal(api.read().wins,1);assert.equal(api.read().kills,2);
assert.equal(api.settle(id,{place:1,kills:2}),null);assert.equal(api.read().rating,1031);
assert.equal(timers.size,1);const t=[...timers.values()][0];assert.equal(t.delay,6500);t.fn();
assert.equal(el('defeatPanel').dataset.stage,'rank');assert.equal(el('rankResultCard').hidden,false);assert.equal(el('firstCard').hidden,true);
assert.equal(el('rankMatchPlace').textContent,'#1 / 12');assert.equal(el('rankMatchKills').textContent,'2');assert.equal(el('rankMatchTime').textContent,'1:50');assert.equal(el('rankPlacementPoints').textContent,'+25 ELO');assert.equal(el('rankKillPoints').textContent,'+6 ELO');assert.equal(api.read().history[0].seconds,110);
for(const [fid,fn] of [...frames]){frames.delete(fid);now+=1600;fn(now)}assert.equal(el('rankEloValue').textContent,1031);
api.resetView();assert.equal(el('rankResultCard').hidden,true);assert.equal(el('firstCard').hidden,false);assert.equal(timers.size,0);
id=api.begin();api.abandon(id);assert.equal(api.read().rating,1006);assert.equal(api.read().history[0].forfeit,true);
id=api.begin();api.finish(id,{place:1,kills:5});api.resetView();assert.equal(timers.size,0);assert.equal(api.read().rating,1046);
for(let i=0;i<5;i++){id=api.begin();api.finish(id,{place:1,kills:5});api.resetView()}
id=api.begin();api.finish(id,{place:1,kills:5});
assert.equal(api.read().rating,1286);el('resultContinue').onclick();assert.equal(el('defeatPanel').dataset.stage,'rank');
for(const [fid,fn] of [...frames]){frames.delete(fid);now+=1600;fn(now)}assert.equal(el('rankChange').hidden,false);assert.equal(el('rankChangeText').textContent,'RANK UP!');
api.resetView();id=api.begin();api.abandon(id);id=api.begin();api.finish(id,{place:12,kills:0});el('resultContinue').onclick();
for(const [fid,fn] of [...frames]){frames.delete(fid);now+=1600;fn(now)}assert.equal(el('rankChangeText').textContent,'RANK DOWN');
api.resetView();id=api.begin();api.finish(id,{place:12,kills:0});el('resultContinue').onclick();
assert.equal(api.read().rating,1211); // only one settlement for each result
// Recovery: unfinished live games are not awarded, and cannot be forfeited twice.
api.resetView();id=api.begin();const before=api.read().rating;api.abandon(id);assert.equal(api.read().rating,before-25);assert.equal(api.abandon(id),null);
const reload=vm.createContext({Math,Date,JSON,Number,localStorage});vm.runInContext(code,reload);assert.equal(vm.runInContext('SurvivalRank.read().rating',reload),api.read().rating);
assert(game.includes('remaining<=0&&!this.rankMatchId')&&game.includes('SurvivalRank.finish(this.rankMatchId,r)')&&game.includes('!scene.matchEnded&&typeof SurvivalRank'));
console.log('PASS Fight Club divisions, all placement and kill scores, single settlement, persistence, forfeits, 6.5s transition, skip, cancellation and promotion animation trigger');
