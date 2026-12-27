'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..'),src=fs.readFileSync(path.join(root,'game.js'),'utf8'),html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const ctx=vm.createContext({console,Math,assert});vm.runInContext(src.slice(0,src.indexOf('let engine;')),ctx);
vm.runInContext(`
for(const [w,h] of [[393,852],[852,393],[1366,768],[1920,1080],[320,568],[2560,1440]]){
  const z=valleyCameraZoom(w,h);
  assert(Math.abs(z/Math.max(.86,w/1050,h/1050)-1.22)<1e-10);
  assert(Math.max(w,h)/z<=1050/1.22+1e-8);
}
const key=(...pressed)=>Object.fromEntries(pressed.map(k=>[k,{isDown:true}]));
const axes=(x,y,pressed,ex,ey)=>{const a=matchMoveAxes({x,y},key(...pressed));assert.equal(a.x,ex);assert.equal(a.y,ey);};
axes(0,0,['w'],0,-1);axes(0,0,['a'],-1,0);axes(0,0,['s'],0,1);axes(0,0,['d'],1,0);
axes(0,0,['up','right'],1,-1);axes(0,0,['w','d'],1,-1);axes(0,0,['w','up'],0,-1);
axes(.4,.6,['a','d'],0,.6);axes(0,0,['left','d','w','s'],0,0);
axes(.4,-.6,[],.4,-.6);axes(.4,-.6,['d'],1,-.6);
const diagonal=matchMoveAxes({x:0,y:0},key('w','d'));assert.equal(Math.hypot(diagonal.x,diagonal.y)/Math.max(1,Math.hypot(diagonal.x,diagonal.y)),1);
`,ctx);
assert.match(src,/createCursorKeys\(\),this\.input\.keyboard\.addKeys\(\{w:Phaser\.Input\.Keyboard\.KeyCodes\.W,a:Phaser\.Input\.Keyboard\.KeyCodes\.A,s:Phaser\.Input\.Keyboard\.KeyCodes\.S,d:Phaser\.Input\.Keyboard\.KeyCodes\.D\}/);
assert.match(src,/for\(const key of Object\.values\(this\.keys\|\|\{\}\)\)key\.reset\?\.\(\)/);
assert.match(src,/let \{x,y\}=matchMoveAxes\(this\.stick,this\.keys\)/);
assert.match(src,/this\.online\.move\(this,x\/d,y\/d,sprintRequested\)/);
assert.match(html,/game\.js\?v=0707/);
console.log('PASS closer responsive camera, WASD, arrows, opposing keys, joystick, normalized diagonal and shared online input');
