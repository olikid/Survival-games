const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const src=fs.readFileSync(path.join(__dirname,'..','game.js'),'utf8'),ctx=vm.createContext({console,Math,assert});
vm.runInContext(src.slice(0,src.indexOf('let engine;')),ctx);
console.log(vm.runInContext(`
const l=makeValleyLayout(),nav=buildRivalNavigation([],l);
const chest={x:3494,y:2696,items:[],opened:false},now=8000;
const p={x:3500,y:2527,setVelocity(x,y){this.vx=x;this.vy=y;}};
const b={id:6,x:p.x,y:p.y,bodySprite:p,alive:true,hp:100,survival:{health:100,stamina:100,still:0,exhausted:false},bag:[],equipment:{},facing:'south',
 attackState:null,travelIntent:true,resting:false,stuckAttempts:2,progress:{x:p.x,y:p.y,ms:645},lootGoal:chest,visited:new Map(),patrolIndex:0,seenAt:-Infinity};
const scene=Object.assign({},rivalMethods,{time:{now},player:{x:1200,y:1200},valleyLayout:l,rivalNav:nav,chests:[chest],rivals:[b],
 rivalOpponents(){return []},drawRival(){},attackLineClear(a,z){return terrainReach(l,a,z);}});
scene.updateRival(now,16,b);
assert.equal(b.lootGoal,null);assert(b.visited.get(chest)>now,'failed chest immediately retargeted');
assert(b.escapeGoal&&nav.segment(p,b.escapeGoal,true),'no walkable escape');
assert(Math.hypot(p.vx,p.vy)>10,'bot not trying to escape');
const from={x:p.x,y:p.y};p.x+=p.vx/60;p.y+=p.vy/60;
assert(terrainMotionAllowed(l,from,p));
// A near final A* node may be the only spot with line of sight to a chest.
// Do not discard it merely because the rival is within the old 7px radius.
const near={x:1000,y:1000,bodySprite:{x:1000,y:1000},route:[{x:1004,y:1000}],routeKey:'test',routeTarget:{x:1040,y:1000},routeAt:99999};
const direct=Object.assign({},rivalMethods,{rivalNav:{segment(){return true}}});
const dir=direct.rivalRouteDirection(near,{x:1040,y:1000},8000,53,q=>q.x>=1003,'test');
assert(near.route.length===1&&dir.x>0&&dir.x<.5,'discarded final approach cell');
'PASS failed objective abandoned after repeated stalls, walkable escape selected, final approach kept'
`,ctx));
