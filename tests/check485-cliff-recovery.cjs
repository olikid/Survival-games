const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const src=fs.readFileSync(path.join(__dirname,'..','game.js'),'utf8'),ctx=vm.createContext({console,Math,assert});
vm.runInContext(src.slice(0,src.indexOf('let engine;')),ctx);
console.log(vm.runInContext(`
const l=makeValleyLayout(),nav=buildRivalNavigation([],l);
let samples=0,pushes=0,repairs=0;
for(const x of [3420,3450,3480,3500,3520,3550,3580]){
 // Locate the exact northern boundary of the waterfall massif.
 let lo=2450,hi=2690;
 for(let i=0;i<50;i++){
   const y=(lo+hi)/2;
   if(terrainSurface(l,{x,y},true).kind==='cliff')hi=y;else lo=y;
 }
 const safe={x,y:lo-.0002},bad={x,y:hi+.0002};
 assert.equal(terrainSurface(l,safe,true).kind,'ground');
 assert.equal(terrainSurface(l,bad,true).kind,'cliff');
 assert(!terrainSegment(l,safe,bad),'subpixel entry to rock '+x);
 assert(!terrainSegment(l,bad,bad),'stationary cliff considered walkable '+x);
 assert(!terrainReach(l,bad,bad),'cliff interaction '+x);
 const bot={...safe,setVelocity(x,y){this.vx=x;this.vy=y;}};
 // Physics separation by another rival: repeated micro nudges must never
 // let the recorded legal position ratchet across the cliff boundary.
 keepTerrainPosition(l,bot,nav);
 for(let i=0;i<160;i++){
   bot.y+=.0004;keepTerrainPosition(l,bot,nav);
   assert(terrainLegalFoot(l,bot),'position ratchet '+x);
   assert(terrainLegalFoot(l,bot.terrainPosition),'invalid history '+x);
   pushes++;
 }
 // Long physics frame / recoil into the same rock.
 bot.y+=60;keepTerrainPosition(l,bot,nav);
 assert(terrainLegalFoot(l,bot),'long frame tunneled '+x);
 assert(terrainMotionAllowed(l,bot,{x,y:lo-15}),'bot cannot retreat '+x);
 assert(terrainReach(l,{x,y:lo-15},bot),'player cannot reach bot on same ground '+x);
 assert(isAttackTarget({x,y:lo-15},{x:bot.x,y:bot.y,hp:100,radius:12},Math.PI/2,attackSpec({name:'Wood Sword'}).range));
 // Legacy corruption: restore the last validated point, not the opposite
 // side of the massif; ensure real walking is possible afterwards.
 bot.x=bad.x;bot.y=bad.y;bot.terrainPosition={...bad};bot.terrainSafePosition={x,y:lo-8};
 assert.equal(keepTerrainPosition(l,bot,nav),true);
 assert.equal(bot.y,lo-8);assert(terrainReach(l,{x,y:lo-15},bot));
 const v=terrainVelocity(l,bot,0,-160,1/60);
 assert(v.y< -100,'restored bot cannot walk away');
 // No history: emergency search finds valid nearby nav-connected ground.
 const orphan={...bad,terrainPosition:{...bad}};
 assert.equal(keepTerrainPosition(l,orphan,nav),true);
 assert(terrainSurface(l,orphan,true).kind!=='cliff');
 assert(Math.hypot(orphan.x-bad.x,orphan.y-bad.y)<50);
 repairs+=2;samples++;
}
// Solid cliffs are still solid: the real southern ascent remains required.
for(let x=3555;x<=3595;x+=5){
 assert(!terrainSegment(l,{x,y:3135},{x,y:2440}));
 assert(!terrainSegment(l,{x,y:2440},{x,y:3135}));
}
const stair=l.lilyglass.fallHill.passages[0].route.map(([x,y])=>({x,y}));
for(let i=1;i<stair.length;i++){
 assert(terrainSegment(l,stair[i-1],stair[i]));assert(terrainSegment(l,stair[i],stair[i-1]));
}
'PASS '+samples+' real Lilyglass cliff seams, '+pushes+' subpixel collisions, '+repairs+' corrupt-position recoveries; melee restored, solid cliffs and entire staircase preserved'
`,ctx));
