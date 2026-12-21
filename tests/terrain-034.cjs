const fs=require('fs'),vm=require('vm'),assert=require('assert');const src=fs.readFileSync('game.js','utf8');const cx=vm.createContext({console,Map,Math,Number,assert});vm.runInContext(src.slice(0,src.indexOf('let engine;')),cx);
console.log(vm.runInContext(`
const l=makeValleyLayout(),t=l.terraces[0],nav=buildRivalNavigation([],l);
const a=(x,y)=>({x,y});
const stair=555,ramp=772,drop=667,cliff=616;
for(const x of [stair,ramp]){
  assert(terrainSegment(l,a(x,1655),a(x,1530)), 'climb '+x);
  assert(terrainSegment(l,a(x,1530),a(x,1655)), 'descend '+x);
  assert(nav.segment(a(x,1655),a(x,1530)),'AI climb '+x);
  assert(findRivalPath(nav,a(x,1670),a(x,1500),18),'AI route '+x);
}
assert(!terrainSegment(l,a(cliff,1650),a(cliff,1540)),'cliff climb');
assert(!terrainSegment(l,a(cliff,1540),a(cliff,1650)),'cliff descent');
assert(!terrainSegment(l,a(drop,1650),a(drop,1535)),'reverse drop');
assert(terrainSegment(l,a(drop,1535),a(drop,1650)),'drop allowed');
assert(nav.segment(a(drop,1535),a(drop,1650))&&!nav.segment(a(drop,1650),a(drop,1535)),'directed hop path');
assert(!terrainSegment(l,a(655,1230),a(655,1340)),'north climb blocked');
assert(!terrainSegment(l,a(400,1400),a(530,1400)),'side climb blocked');
assert(!terrainReach(l,a(drop,1555),a(drop,1590)),'no combat midair');
assert(!terrainReach(l,a(650,1280),a(650,1310)),'no reach through cliff');
assert(terrainReach(l,a(740,1480),a(756,1490)),'same level interactions');
assert(terrainSurface(l,a(stair,1598)).z>20&&terrainSurface(l,a(stair,1598)).z<40,'ramp height');
assert(terrainLift(l,a(drop,1597))>14,'drop animation');
const sim=(p,dx,dy,duration)=>{for(let i=0;i<duration;i++){const v=terrainVelocity(l,p,dx,dy);p={x:p.x+v.x*.016,y:p.y+v.y*.016};}return p;};
assert(sim(a(stair,1660),0,-172,95).y<1450,'player can climb stairs');
assert(sim(a(ramp,1660),0,-172,95).y<1450,'player can climb ramp');
assert(sim(a(cliff,1660),0,-224,90).y>=1633,'cliff impenetrable');
assert(sim(a(drop,1660),0,-224,90).y>=1633,'drop not climbable');
let p=sim(a(drop,1530),0,172,18);assert(terrainSurface(l,p).kind==='drop');p=sim(p,0,-172,22);assert(p.y>1634,'automatic descent despite reverse input');
const actor={x:cliff,y:1640,setVelocity(){}};keepTerrainPosition(l,actor);actor.y=1550;keepTerrainPosition(l,actor);assert.equal(actor.y,1640,'physics displacement prevented');
assert.equal(l.outerChests.length,45,'loot preserved');
'PASS two-way stair/ramp, one-way automatic drop, north/side barriers, level-aware combat/loot, AI directed navigation, no collision tunneling, 45 outer chests'
`,cx));
