const fs=require('fs'),vm=require('vm'),assert=require('assert');
const code=fs.readFileSync('game.js','utf8');
const src=code.slice(code.indexOf('const gameAudio='),code.indexOf('const lootMethods='));
let now=1000,allowed=false,contexts=[],tones=[],silent=0;
const listeners=new Map(),docListeners=new Map();
const window={addEventListener:(type,fn)=>listeners.set(type,fn)};
const document={hidden:false,addEventListener:(type,fn)=>docListeners.set(type,fn)};
const param=()=>({setValueAtTime(){},exponentialRampToValueAtTime(){}});
class Audio{
 constructor(){this.state='suspended';this.currentTime=1;this.sampleRate=44100;this.destination={};this.events=new Map();this.resumeCalls=0;contexts.push(this);}
 addEventListener(type,fn){this.events.set(type,fn);}
 createBufferSource(){return {connect(){},disconnect(){},start(){silent++;}};}
 createBuffer(){return {};}
 createOscillator(){return {frequency:param(),connect(){},disconnect(){},start(){tones.push(this.type)},stop(){}};}
 createGain(){return {gain:param(),connect(){},disconnect(){}};}
 resume(){this.resumeCalls++;if(!allowed)return Promise.reject(Error('gesture required'));this.state='running';this.events.get('statechange')?.();return Promise.resolve();}
}
window.webkitAudioContext=Audio;
const ctx=vm.createContext({window,document,Date:{now:()=>now},console,assert});
vm.runInContext(src+'\ninstallGameAudioUnlock(window);',ctx);
const play=kind=>vm.runInContext('gameAudio.play('+JSON.stringify(kind)+')',ctx);
const gesture=(type,props={})=>listeners.get(type)?.({isTrusted:true,...props});
const drain=()=>new Promise(r=>setImmediate(r));
(async()=>{
 play('attack');assert.equal(contexts.length,0,'game loop must not create AudioContext');
 gesture('pointerup',{isTrusted:false});assert.equal(contexts.length,0);
 gesture('pointerdown',{pointerType:'touch'});assert.equal(contexts.length,0);
 gesture('touchend');await drain();assert.equal(contexts.length,1);assert.equal(tones.length,0);
 allowed=true;gesture('pointerup');await drain();assert.equal(contexts[0].resumeCalls,2);assert.equal(silent,1);assert.equal(tones.length,1);
 play('chest');play('equip');play('potion');play('bladeHit');assert.equal(tones.length,6);
 gesture('click');await drain();assert.equal(contexts.length,1);assert.equal(tones.length,6,'resume must not duplicate effect');
 contexts[0].state='interrupted';play('hit');play('hurt');gesture('touchend');await drain();assert.equal(tones.length,8,'only most recent effect after interruption');
 contexts[0].state='suspended';play('pickup');now+=1000;gesture('pointerup');await drain();assert.equal(tones.length,8,'long delayed sounds should be discarded');
 contexts[0].state='suspended';play('hit');vm.runInContext('gameAudio.reset()',ctx);gesture('touchend');await drain();assert.equal(tones.length,8,'no stale effect on restart');
 document.hidden=true;contexts[0].state='interrupted';play('hit');docListeners.get('visibilitychange')();gesture('click');assert.equal(contexts[0].state,'interrupted');document.hidden=false;
 gesture('click');await drain();play('attack');assert.equal(tones.length,9);assert.equal(contexts.length,1);
 console.log('PASS mobile audio: trusted touchend/pointerup activation, blocked resume retries, chest/combat/potion/equip, recent-effect queue, interrupted context recovery, reused across match restart');
})().catch(e=>{console.error(e);process.exitCode=1;});
