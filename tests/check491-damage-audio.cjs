const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const src=fs.readFileSync(path.join(__dirname,'..','game.js'),'utf8'),code=src.slice(0,src.indexOf('let engine;'));
const effects=[],sounds=[],elements=new Map();const $=id=>{if(!elements.has(id))elements.set(id,{hidden:false,classList:{remove(){},add(){}}});return elements.get(id)};
class AudioContext{
 constructor(){this.currentTime=1;this.state='running';this.destination={};this.sampleRate=44100}
 createBufferSource(){return {connect(){},start(){}}}
 createBuffer(){return {}}
 createOscillator(){let e={};effects.push(e);return {set type(t){e.type=t},frequency:{setValueAtTime(f){e.freq=f},exponentialRampToValueAtTime(f){e.end=f}},connect(){},start(){},stop(t){e.stop=t}}}
 createGain(){const e=effects.at(-1);return {gain:{setValueAtTime(v){e.volume=v},exponentialRampToValueAtTime(){}},connect(){}}}
}
const ctx=vm.createContext({console,Math,Number,Date,assert,$,window:{AudioContext},document:{hidden:false},effects,sounds});
vm.runInContext(code,ctx);
console.log(vm.runInContext(`
const player={matchEnded:false,survival:{health:100},wearArmor:x=>x,sound:k=>sounds.push(k),refreshSurvivalHUD(){},finishPlayerDeath(){this.matchEnded=true}};
assert.equal(survivalMethods.takeDamage.call(player,15),15);assert.equal(sounds.join(','),'hurt');
assert.equal(survivalMethods.takeDamage.call(player,0),0);assert.equal(sounds.length,1);
player.wearArmor=()=>0;assert.equal(survivalMethods.takeDamage.call(player,10),0);assert.equal(sounds.length,1);
player.wearArmor=x=>x;assert.equal(survivalMethods.takeDamage.call(player,200),85);assert.equal(sounds.length,2);assert(player.matchEnded);
const impact={player:{x:10,y:10},time:{now:10},add:{text(){return {setOrigin(){return this},setDepth(){return this}}}},tweens:{add(){}},applyRecoil(){},sound:k=>sounds.push(k)};
combatMethods.impactFeedback.call(impact,{x:10,y:10},{x:20,y:10},10,true,false);assert.equal(sounds.length,2);
combatMethods.impactFeedback.call(impact,{x:10,y:10},{x:20,y:10},10,false,true);assert.equal(sounds.at(-1),'bladeHit');
combatMethods.impactFeedback.call(impact,{x:10,y:10},{x:20,y:10},10,false,true,true);assert.equal(sounds.length,3);
const hitDraws=[],shakeCalls=[],damageLabels=[],damageTweens=[];
const graphic={clear(){},fillStyle(){},fillCircle(){},lineStyle(){},strokeEllipse(){},lineBetween(){hitDraws.push(1)}};
const fx={player:{x:0,y:0},time:{now:100},hitEffects:[],impactFx:graphic,add:{text(x,y,label,style){damageLabels.push({label,style});return {setOrigin(){return this},setDepth(){return this}}}},tweens:{add(t){damageTweens.push(t)}},cameras:{main:{shake(...args){shakeCalls.push(args)}}},sound(){}};
combatMethods.impactFeedback.call(fx,{x:10,y:10},{x:0,y:0},25,false,true);
assert.equal(damageLabels[0].label,'−25');assert.equal(damageLabels[0].style.fontSize,'27px');assert.equal(damageTweens[0].duration,980);
assert.deepEqual(shakeCalls[0],[105,.0024,false]);combatMethods.drawImpactEffects.call(fx,500);assert.equal(hitDraws.length,40);combatMethods.drawImpactEffects.call(fx,711);assert.equal(fx.hitEffects.length,0);
fx.online=true;combatMethods.impactFeedback.call(fx,{x:10,y:10},{x:0,y:0},15,true,true);assert.deepEqual(shakeCalls[1],[95,.0020,false]);assert.equal(damageLabels[1].style.fontSize,'23px');
combatMethods.impactFeedback.call(fx,{x:10,y:10},{x:0,y:0},15,false,true);assert.deepEqual(shakeCalls[2],[80,.00165,false]);
window.matchMedia=()=>({matches:true});combatMethods.impactFeedback.call(fx,{x:10,y:10},{x:0,y:0},15,false,true);assert.equal(shakeCalls.length,3);window.matchMedia=undefined;
const scene={player:{x:10,y:10},survival:{health:100},rivals:[{id:1,alive:true,survival:{health:100},bodySprite:{x:10,y:10}}],time:{now:1000},sound:k=>sounds.push(k),refreshSurvivalHUD(){}};
const storm={current:{x:1000,y:1000,r:30},dps:4};
for(let i=0;i<5;i++){scene.time.now=1000+i*250;applyZoneDamage(scene,storm,.25)}
assert.equal(scene.survival.health,95);assert.equal(scene.rivals[0].survival.health,95);assert.equal(sounds.filter(x=>x==='stormHurt').length,2);
scene.player={x:1000,y:1000};scene.time.now=3000;applyZoneDamage(scene,storm,.25);assert.equal(sounds.filter(x=>x==='stormHurt').length,2);
gameAudio.begin({isTrusted:true});gameAudio.play('hurt');assert.equal(effects.length,3);assert(effects.some(e=>e.freq>=480&&e.volume>=.1));assert(effects.reduce((s,e)=>s+e.volume,0)<.7);
gameAudio.play('stormHurt');assert.equal(effects.length,5);gameAudio.play('bladeHit');assert.equal(effects.length,8);gameAudio.play('heavyHit');assert.equal(effects.length,11);gameAudio.play('attack');assert.equal(effects.length,13);
for(let i=0;i<20;i++){const names=rivalNamesForMatch();assert.equal(names.length,11);assert.equal(new Set(names).size,11);assert(names.every(n=>RIVAL_NAMES.includes(n)))}
'PASS real HP loss emits one hurt cue, outgoing/AI cues isolated, storm audio throttled, audio synthesis distinct, name pool unique'
`,ctx));
