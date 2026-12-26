const fs=require('fs'),vm=require('vm'),assert=require('assert');
const code=fs.readFileSync(require('path').join(__dirname,'..','game.js'),'utf8');
const src=code.slice(code.indexOf('const gameAudio='),code.indexOf('const lootMethods='));
let now=1000,allowed=false,contexts=[],tones=[],silent=0;
const listeners=new Map(),docListeners=new Map();
const session={type:'auto'};
const storage=new Map();
const window={navigator:{audioSession:session},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},addEventListener:(type,fn)=>listeners.set(type,fn)};
const document={hidden:false,addEventListener:(type,fn)=>docListeners.set(type,fn)};
const param=()=>({setValueAtTime(){},exponentialRampToValueAtTime(){}});
class Audio{
 constructor(){assert.equal(session.type,'ambient','audio must be classified before AudioContext starts');this.state='suspended';this.currentTime=1;this.sampleRate=44100;this.destination={};this.events=new Map();this.resumeCalls=0;contexts.push(this);}
 addEventListener(type,fn){this.events.set(type,fn);}
 createBufferSource(){return {connect(){},disconnect(){},start(){silent++;}};}
 createBuffer(){return {};}
 createOscillator(){return {frequency:param(),connect(){},disconnect(){},start(){tones.push(this.type)},stop(){}};}
 createGain(){return {gain:param(),connect(){},disconnect(){}};}
 suspend(){this.state='suspended';return Promise.resolve();}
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
 gesture('touchend');assert.equal(contexts.length,0,'menu gestures must not take media focus');
 vm.runInContext('gameAudio.begin({isTrusted:true})',ctx);await drain();assert.equal(session.type,'ambient');assert.equal(contexts.length,1);assert.equal(tones.length,0);
 play('attack');
 allowed=true;gesture('pointerup');await drain();assert.equal(contexts[0].resumeCalls,2);assert.equal(silent,1);assert.equal(tones.length,1);
 play('chest');play('equip');play('potion');play('bladeHit');assert.equal(tones.length,6);
 gesture('click');await drain();assert.equal(contexts.length,1);assert.equal(tones.length,6,'resume must not duplicate effect');
 contexts[0].state='interrupted';play('hit');play('hurt');gesture('touchend');await drain();assert.equal(tones.length,8,'only most recent effect after interruption');
 contexts[0].state='suspended';play('pickup');now+=1000;gesture('pointerup');await drain();assert.equal(tones.length,8,'long delayed sounds should be discarded');
 contexts[0].state='suspended';play('hit');vm.runInContext('gameAudio.reset()',ctx);gesture('touchend');await drain();assert.equal(tones.length,8,'no stale effect on restart');
 document.hidden=true;contexts[0].state='interrupted';play('hit');docListeners.get('visibilitychange')();assert.equal(session.type,'auto');gesture('click');assert.equal(contexts[0].state,'interrupted');document.hidden=false;docListeners.get('visibilitychange')();assert.equal(session.type,'ambient');
 gesture('click');await drain();play('attack');assert.equal(tones.length,9);assert.equal(contexts.length,1);
 vm.runInContext('gameAudio.end()',ctx);assert.equal(session.type,'auto');assert.equal(contexts[0].state,'suspended');
 gesture('touchend');assert.equal(contexts[0].state,'suspended');assert.equal(session.type,'auto');play('attack');assert.equal(tones.length,9);
 vm.runInContext('gameAudio.begin({isTrusted:true})',ctx);await drain();assert.equal(session.type,'ambient');assert.equal(contexts.length,1);play('chest');assert.equal(tones.length,10);
 listeners.get('pagehide')();assert.equal(session.type,'auto');listeners.get('pageshow')();assert.equal(session.type,'ambient');
 vm.runInContext('gameAudio.end()',ctx);delete window.navigator.audioSession;vm.runInContext('gameAudio.begin({isTrusted:true})',ctx);await drain();play('attack');assert.equal(tones.length,11,'browser without AudioSession continues normal Web Audio');
 vm.runInContext('gameAudio.end()',ctx);window.navigator.audioSession=session;
 assert.equal(vm.runInContext('gameAudio.getMode()',ctx),'mix');
 vm.runInContext("gameAudio.setMode('priority')",ctx);assert.equal(session.type,'auto','settings choice does not take music focus in menu');
 assert.equal(storage.get('survival.audioMode'),'priority');
 vm.runInContext('gameAudio.begin({isTrusted:true})',ctx);await drain();assert.equal(session.type,'playback');play('chest');assert.equal(tones.length,12);
 vm.runInContext("gameAudio.setMode('mix')",ctx);assert.equal(session.type,'ambient');play('attack');assert.equal(tones.length,13);
 vm.runInContext('gameAudio.end()',ctx);assert.equal(session.type,'auto');assert.equal(storage.get('survival.audioMode'),'mix');
 // An older browser can reject the ambient value but must never become exclusive.
 const unsupported={get type(){return 'auto';},set type(value){if(value==='ambient')throw Error('unsupported');}};
 window.navigator.audioSession=unsupported;vm.runInContext('gameAudio.begin({isTrusted:true})',ctx);await drain();assert.equal(unsupported.type,'auto');play('attack');assert.equal(tones.length,14);
 vm.runInContext('gameAudio.background()',ctx);assert.equal(contexts[0].state,'suspended','background must release running audio');
 vm.runInContext('gameAudio.end()',ctx);

 console.log('PASS mixed audio: ambient default, explicit exclusive priority, saved preference, modal selection never takes audio focus; media playback session: set before Web Audio, released in menu/background, restored on play, unsupported-browser fallback; mobile audio: trusted touchend/pointerup activation, blocked resume retries, chest/combat/potion/equip, recent-effect queue, interrupted context recovery, reused across match restart');
})().catch(e=>{console.error(e);process.exitCode=1;});
