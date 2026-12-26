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
const trainingBox={x:TRAINING_SPOT.x-29,y:TRAINING_SPOT.y-52,w:58,h:72};
assert(!l.roadBlocked(trainingBox,15),'training target blocks trail');
assert(!l.reserved.some(r=>l.overlap(trainingBox,r.box)),'training target overlaps map props');
assert(l.outerChests.every(c=>Math.hypot(c.x-TRAINING_SPOT.x,c.y-TRAINING_SPOT.y)>85),'training target crowds loot');
assert(ZONE_FINAL_SITES.every(c=>Math.hypot(c.x-TRAINING_SPOT.x,c.y-TRAINING_SPOT.y)>120),'training target blocks final zone');
assert.equal(terrainSurface(l,TRAINING_SPOT,true).kind,'ground');
const trainingApproaches=[];
for(let i=0;i<nav.free.length;i++){if(!nav.free[i])continue;const q=nav.point(i);if(Math.hypot(q.x-TRAINING_SPOT.x,q.y-TRAINING_SPOT.y)<35)trainingApproaches.push(i)}
assert(trainingApproaches.length>0,'no legal practice approach');
const approaches=chests.map(c=>{
 const near=[];
 const sx=Math.floor(c.x/rivalNavStep),sy=Math.floor(c.y/rivalNavStep);
 for(let y=sy-3;y<=sy+3;y++)for(let x=sx-3;x<=sx+3;x++){
  if(x<0||y<0||x>=rivalNavWidth||y>=rivalNavWidth)continue;
  const id=y*rivalNavWidth+x;if(nav.free[id]&&rivalChestReach(nav.point(id),c,walls,l))near.push(id);
 }
 assert(near.length,'No legal chest approach at '+c.x+','+c.y);return near;
});
assert.equal(l.healingCamps.length,6);
const campApproaches=l.healingCamps.map(c=>{
 const near=[];
 for(let i=0;i<nav.free.length;i++)if(nav.free[i]&&campContains(c,nav.point(i),14))near.push(i);
 assert(near.length,'camp has no walkable approach '+c.id);return near;
});
let checks=0;
for(const [i,p] of spawns.entries()){
 assert(!walls.some(({body:b})=>p.x>b.x-14&&p.x<b.x+b.width+14&&p.y>b.y-18&&p.y<b.y+b.height+10),'spawn overlaps obstacle '+i);
 assert(spawns.every((q,j)=>i===j||Math.hypot(p.x-q.x,p.y-q.y)>70),'crowded spawn');
 const cell=nav.cell(p),sx=cell%rivalNavWidth,sy=Math.floor(cell/rivalNavWidth);
 const seen=new Uint8Array(nav.free.length),queue=[];
 // Same 5x5 start-cell selection as the actual A* pathfinder.
 let start=-1,best=Infinity;
 for(let y=sy-2;y<=sy+2;y++)for(let x=sx-2;x<=sx+2;x++){
  if(x<0||y<0||x>=rivalNavWidth||y>=rivalNavWidth)continue;
  const id=y*rivalNavWidth+x,q=nav.point(id),d=Math.hypot(q.x-p.x,q.y-p.y);
  if(nav.free[id]&&d<best&&nav.segment(p,q,true)){best=d;start=id;}
 }
 assert(start>=0,'no nav start '+i);queue.push(start);seen[start]=1;
 for(let k=0;k<queue.length;k++)for(const [id] of nav.neighbors(queue[k]))if(!seen[id]){seen[id]=1;queue.push(id);}
 assert(trainingApproaches.some(id=>seen[id]),'training target unreachable from start '+i);
 for(const [j,cells] of campApproaches.entries())assert(cells.some(id=>seen[id]),'unreachable camp '+j+' from '+i);
 for(const [j,cells] of approaches.entries()){assert(cells.some(id=>seen[id]),'unreachable chest '+j+' from '+i);checks++;}
}
'PASS '+checks+' directed spawn-to-chest connections (12 × 52), obstacle clearance, spawn spacing and 72 spawn-to-camp routes'
`,ctx));
