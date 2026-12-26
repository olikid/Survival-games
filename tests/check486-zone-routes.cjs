const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const src=fs.readFileSync(path.join(__dirname,'..','game.js'),'utf8');
const ctx=vm.createContext({console,Map,Math,Number,assert});
vm.runInContext(src.slice(0,src.indexOf('let engine;')),ctx);
console.log(vm.runInContext(`
const l=makeValleyLayout(),walls=[],chests=[];
const block=(x,y,width,height)=>{const zone={body:{x,y,width,height,enable:true}};walls.push(zone);return zone};
for(const h of l.houses)block(h.x,h.y,h.w,h.h);
for(const p of l.landmarks)for(const b of p.bodies)block(...b);
for(const f of l.farms)for(const p of f.parts)for(const b of p.bodies)block(...b);
for(const p of l.pools)for(const b of p.bodies)block(...b);
for(const t of l.trees)block(t.x-9,t.y+3,18,20);
for(const b of l.riverPlan.bodies)block(...b);
for(let i=0;i<8;i++){const a=i*Math.PI/4,x=1800+Math.cos(a)*72,y=1800+Math.sin(a)*72;chests.push({x,y,zone:block(...chestFootprint(x,y))});}
for(let i=0;i<4;i++){const a=Math.PI/4+i*Math.PI/2;block(...pillarFootprint(1800+Math.cos(a)*144,1800+Math.sin(a)*144));}
for(const s of monumentStations(l.center))block(...(s.kind==='fire'?monumentFireFootprint(s.x,s.y):monumentBannerFootprint(s.x,s.y)));
for(const c of l.outerChests)chests.push({...c,zone:block(...chestFootprint(c.x,c.y))});
block(TRAINING_SPOT.x-9,TRAINING_SPOT.y-3,18,14); // relocated practice dummy
assert.equal(chests.length,52);
const nav=buildRivalNavigation(walls,l),spawns=survivalSpawns();assert.equal(spawns.length,12);
const approaches=chests.map(c=>{
 const near=[];
 const sx=Math.floor(c.x/rivalNavStep),sy=Math.floor(c.y/rivalNavStep);
 for(let y=sy-3;y<=sy+3;y++)for(let x=sx-3;x<=sx+3;x++){
  if(x<0||y<0||x>=rivalNavWidth||y>=rivalNavWidth)continue;
  const id=y*rivalNavWidth+x;if(nav.free[id]&&rivalChestReach(nav.point(id),c,walls,l))near.push(id);
 }
 assert(near.length,'No legal chest approach at '+c.x+','+c.y);return near;
});

const reverse=Array.from({length:nav.free.length},()=>[]);
for(let id=0;id<nav.free.length;id++)if(nav.free[id])for(const [next] of nav.neighbors(id))reverse[next].push(id);
let checks=0;
for(const center of ZONE_FINAL_SITES){
 const id=nav.cell(center),p=nav.point(id);
 assert.equal(p.x,center.x);assert.equal(p.y,center.y);assert(nav.free[id]);
 assert.equal(terrainSurface(l,center,true).kind,'ground');
 // A final landing has 64 units of actual clear space in all directions,
 // enough for a melee duel before the final ring closes.
 for(let i=0;i<16;i++){
   const a=i*Math.PI/8,q={x:center.x+64*Math.cos(a),y:center.y+64*Math.sin(a)};
   assert(nav.segment(center,q)&&nav.segment(q,center),'blocked final circle '+JSON.stringify(center));
 }
 const seen=new Uint8Array(nav.free.length),queue=[id];seen[id]=1;
 for(let k=0;k<queue.length;k++)for(const back of reverse[queue[k]])if(!seen[back]){seen[back]=1;queue.push(back);}
 for(const cells of approaches){assert(cells.some(j=>seen[j]),'chest has no route into final zone '+JSON.stringify(center));checks++;}
 for(const p of spawns){assert(seen[nav.cell(p)]&&nav.segment(p,nav.point(nav.cell(p)),true),'spawn cannot reach end site');checks++;}
}
// Run actual A* pressure decisions from the most distant chest approach
// into the next ring for each of the seven possible end sites.
let planned=0;
// Restrict A* origins to the public directed navigation graph reachable
// from a real spawn. Isolated grid samples on solid decorative mountain
// lips must not be used as if a rival could actually walk there.
const reachable=new Uint8Array(nav.free.length),start=nav.cell(spawns[0]),queue=[start];reachable[start]=1;
for(let k=0;k<queue.length;k++)for(const [id] of nav.neighbors(queue[k]))if(!reachable[id]){reachable[id]=1;queue.push(id);}
assert(!reachable[nav.cell({x:3468,y:252})],'isolated Cinderfall lip should remain off public graph');
for(const final of ZONE_FINAL_SITES){
 const state=zoneStateAt(final,105000);
 const origins=approaches.flat().filter(id=>reachable[id]).map(id=>nav.point(id)).sort((a,b)=>Math.hypot(b.x-state.next.x,b.y-state.next.y)-Math.hypot(a.x-state.next.x,a.y-state.next.y));
 const p=origins[0],urgent=zoneRivalGoal(state,p);assert(urgent,'distant bot ignores future zone');
 const c=urgent.circle,route=findRivalPath(nav,p,c,urgent.reach,q=>zoneContains(c,q,c.r-urgent.reach));
 assert(route&&route.length,'zone A* failed '+JSON.stringify(final));
 assert(zoneContains(c,route.at(-1),c.r-urgent.reach),'A* did not reach safe ring');
 let prev=p;for(const q of route){assert(nav.segment(prev,q,true),'path crosses obstacle');prev=q;}
 planned++;
}
'PASS '+checks+' directed routes from chest approaches and player starts into all seven final rings, each with a clear 64-unit radius; '+planned+' actual A* routes into announced safe circles'
`,ctx));
