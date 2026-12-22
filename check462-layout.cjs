const vm=require('vm'),fs=require('fs'),assert=require('assert');const src=fs.readFileSync('game.js','utf8');
const ctx=vm.createContext({console,Map,Math,Number,assert});vm.runInContext(src.slice(0,src.indexOf('let engine;')),ctx);
console.log(vm.runInContext(`
const l=makeValleyLayout(),again=makeValleyLayout(),{houses,trees,covers,ambient,reserved,roads,bridges,outerChests}=l;
assert.equal(JSON.stringify(l),JSON.stringify(again));
assert.equal(houses.length,10);assert(outerChests.length>=39);
assert(houses.every(h=>h.w>=150&&h.h>=100));assert(covers.length>=100);assert(covers.some(z=>z.kind==='bush')&&covers.some(z=>z.kind==='grass'));assert(ambient.length+l.whisperwood.dressing.length>=640);
for(let i=0;i<reserved.length;i++){
 const a=reserved[i];
 if(a.kind==='house')assert(!l.roadBlocked(a.box,27),'road overlap '+JSON.stringify(a));
 for(let j=i+1;j<reserved.length;j++){
  const b=reserved[j];
  if(a.kind==='house'&&b.kind==='door'&&j===i+1)continue;
  assert(!l.overlap(a.box,b.box),'overlap '+JSON.stringify([a,b]));
 }
}
for(const d of l.riverPlan.decks)for(const x of [d.left-15,d.left,d.right,d.right+15]){const y=d.y;
 assert(roads.some(road=>road.some((b,i)=>i>0&&road[i-1][0]<x&&b[0]>=x&&Math.abs((b[1]-road[i-1][1])*(x-road[i-1][0])/(b[0]-road[i-1][0])+road[i-1][1]-y)<.01)), 'bridge/path misalignment '+x+','+y);
}
for(const z of covers){assert(inCover({x:z.x+z.w/2,y:z.y+z.h/2},z));assert(!inCover({x:z.x,y:z.y},z));}
const walls=[],chests=[];
const block=(x,y,width,height)=>{const zone={body:{x,y,width,height,enable:true}};walls.push(zone);return zone};
for(const h of houses)block(h.x,h.y,h.w,h.h);
for(const p of l.landmarks)for(const b of p.bodies)block(...b);
assert.equal(l.farms.length,3);for(const f of l.farms){assert(f.parts.filter(p=>p.name==='soilBed').length===f.rows*Math.ceil(f.cols/2));assert(f.parts.some(p=>['cabbage','carrot','wheat'].includes(p.name)));assert(f.open.length>=2);for(const p of f.parts)for(const b of p.bodies)block(...b);}
for(const p of l.pools){assert(!l.roadBlocked(p.box,0),"road crosses pool");for(const b of p.bodies)block(...b);}
for(const t of trees)block(t.x-9,t.y+3,18,20);
for(const b of l.riverPlan.bodies)block(...b);
for(let i=0;i<8;i++){const a=i*Math.PI/4,x=1800+Math.cos(a)*72,y=1800+Math.sin(a)*72;chests.push({x,y,zone:block(...chestFootprint(x,y))});}
for(let i=0;i<4;i++){const a=Math.PI/4+i*Math.PI/2;block(...pillarFootprint(1800+Math.cos(a)*144,1800+Math.sin(a)*144));}
const stations=monumentStations(l.center);assert.equal(stations.filter(s=>s.kind==='fire').length,4);assert.equal(stations.filter(s=>s.kind==='banner').length,4);for(const s of stations)block(...(s.kind==='fire'?monumentFireFootprint(s.x,s.y):monumentBannerFootprint(s.x,s.y)));
for(const c of outerChests)chests.push({...c,zone:block(...chestFootprint(c.x,c.y))});
const nav=buildRivalNavigation(walls,l);
const grove=l.whisperwood,gh=grove.hill;
assert.equal(grove.props.filter(p=>p.name==='groveSacredTree').length,1);
assert.equal(l.outerChests.filter(c=>c.region==='grove').length,8);
assert(l.outerChests.some(c=>c.region==='grove'&&terrainSurface(l,c).kind==='top'));
assert.equal(grove.lanterns.length,4);assert(grove.dressing.length>80);
assert(l.trees.filter(t=>t.artVariant?.startsWith('grove')).length>=75);
assert(new Set(l.trees.filter(t=>t.artVariant?.startsWith('grove')).map(t=>t.artVariant)).size===4);
// A player can walk directly up to the hollow, between the roots, and
// walk back out. The actual wooden trunk remains a solid obstacle.
const sacred=grove.hero,entrance={x:sacred.x+10,y:sacred.y+45},hollow={x:sacred.x+10,y:sacred.y-122};
assert.equal(terrainSurface(l,hollow).kind,'top');
assert(nav.segment(entrance,hollow),'tree hollow approach obstructed');
assert(nav.segment(hollow,entrance),'tree hollow exit obstructed');
assert(!nav.segment(hollow,{x:hollow.x,y:sacred.y-206}),'trunk no longer solid');
assert(findRivalPath(nav,entrance,hollow,18,p=>terrainReach(l,p,hollow)),'hollow unreachable');
assert(nav.segment({x:sacred.x-174,y:sacred.y-57},{x:sacred.x+174,y:sacred.y-57}),'root forecourt blocked');
for(const pass of gh.passages){
  const pts=pass.route.map(([x,y])=>({x,y}));for(let i=1;i<pts.length;i++){
    assert(terrainSegment(l,pts[i-1],pts[i]),'grove uphill blocked '+pass.kind);
    assert(terrainSegment(l,pts[i],pts[i-1]),'grove downhill blocked '+pass.kind);
    assert(nav.segment(pts[i-1],pts[i]),'grove route blocked by prop '+pass.kind);
  }
  const first=terrainSurface(l,pts[0]).z,last=terrainSurface(l,pts.at(-1)).z;
  assert(first>last+12,'ascent no longer has elevation '+pass.kind);
  if(pass.kind==='slope')assert(last<3);else assert(first>=68);
  assert(findRivalPath(nav,pts.at(-1),pts[0],22),'no A* route to top '+pass.kind);
}
// The whole visible grassy forecourt and both sides of the painted steps
// must be traversable, not just a single hand-authored route centreline.
// Exercise a fine grid across every old passage/shoulder boundary.
let smoothEdges=0;
for(let y=440;y<770;y+=4)for(let x=1190;x<1510;x+=4){
 const a={x,y},sa=terrainSurface(l,a);
 for(const b of [{x:x+4,y},{x,y:y+4},{x:x+3,y:y+3}]){
   const sb=terrainSurface(l,b);if(sa.kind==='cliff'||sb.kind==='cliff')continue;
   assert(Math.abs(sa.z-sb.z)<4,'abrupt height seam '+JSON.stringify([a,b,sa.z,sb.z]));
   assert(terrainSegment(l,a,b)&&terrainSegment(l,b,a),'invisible walk barrier '+JSON.stringify([a,b]));
   smoothEdges++;
 }
}
assert(smoothEdges>12000);
for(const x of [1260,1285,1310,1335,1360])for(let y=630;y>470;y-=4){
 const v=terrainVelocity(l,{x,y},0,-170);
 assert(v.y< -100&&v.x===0,'joystick unexpectedly stops on the climb '+x+','+y);
}

for(const x of [1260,1285,1310,1335,1360])assert(terrainSegment(l,{x,y:635},{x,y:465}),'stair side blocked '+x);
assert.equal(grove.hamlet.landings.length,3);
assert(grove.dressing.filter(d=>d.landingEdge).length>=9);
assert.equal(terrainSurface(l,{x:1600,y:647}).kind,'cliff');assert(!terrainSegment(l,{x:1600,y:647},{x:1600,y:580}),'cliff crossing allowed');
assert(gh.artBounds.w>=800&&grove.hero.w>=600&&grove.hamlet.homes.length===3&&grove.rabbits.length>=10);
for(const r of grove.rabbits)for(let i=0;i<r.points.length;i++)assert(terrainSegment(l,r.points[i],r.points[(i+1)%r.points.length],true),'rabbit terrain blocked');
const gb=grove.props.find(p=>p.waterDeck),gy=gb.y-gb.h/2;assert(nav.segment({x:gb.x-gb.w/2-12,y:gy},{x:gb.x+gb.w/2+12,y:gy}),'grove bridge collision');

for(let i=0;i<8;i++){const a=i*Math.PI/4,pt=r=>({x:l.center+Math.cos(a)*r,y:l.center+Math.sin(a)*r});assert(nav.segment(pt(240),pt(178)), "monument entry blocked "+i);}
const castle=l.mosswatch,gate=l.landmarks.find(p=>p.name==='castleGate');
assert(gate&&gate.w>=300&&gate.bodies.length===2);
assert(nav.segment({x:800,y:3190},{x:800,y:3000}),"castle gate blocked");
assert(!nav.segment({x:707,y:3190},{x:707,y:3050}),"gate masonry walk-through");
assert(!nav.segment({x:555,y:3185},{x:555,y:3085}),"castle south wall walk-through");
assert(findRivalPath(nav,{x:800,y:3190},{x:800,y:2895},24),"courtyard unreachable");
assert(findRivalPath(nav,{x:800,y:2895},{x:680,y:2650},24),"northern breach unreachable");
assert.equal(castle.chests.length,7);
assert.equal(l.landmarks.filter(p=>p.name==='castleRubble'&&!p.outskirts).length,4);
assert(l.covers.filter(p=>p.kind==='fern').length>=5);
assert(castle.plants.length>=20);
assert(!nav.segment({x:460,y:2930},{x:550,y:2930}),"west wall is not solid");
assert(!nav.segment({x:1050,y:2930},{x:1150,y:2930}),"east wall is not solid");
assert(!nav.segment({x:644,y:2970},{x:644,y:2880}),"collapsed stone walk-through");
assert(findRivalPath(nav,{x:800,y:2895},{x:1160,y:3065},24),"east breach unreachable");
const realm=l.mosswatch.realm,zone=l.regions.find(z=>z.id==='ruins');
assert(realm.props.length>=24&&realm.props.filter(p=>p.name==='ruinCottage'||p.name==='ruinGuardhouse').length===6);
const homes=realm.props.filter(p=>p.name==='ruinCottage'||p.name==='ruinGuardhouse');
assert.equal(new Set(homes.map(p=>p.artVariant||p.name)).size,6);
assert.equal(homes.filter(p=>p.artVariant).length,4);
assert(realm.decals.length>=270&&realm.decals.length<=450);
assert.equal(new Set(realm.decals.map(d=>d.name)).size,9);
assert(realm.decals.filter(d=>d.x<360&&d.y<3245).length<=65);
for(const d of realm.decals.filter(d=>d.x<360&&d.y<3245))for(const p of realm.paths)for(let i=1;i<p.points.length;i++){
 const a=p.points[i-1],b=p.points[i],dx=b[0]-a[0],dy=b[1]-a[1],f=Math.max(0,Math.min(1,((d.x-a[0])*dx+(d.y-a[1])*dy)/(dx*dx+dy*dy)));
 assert(Math.hypot(d.x-a[0]-dx*f,d.y-a[1]-dy*f)>=p.width*.34+d.w*.5-.01,'west path obscured');
}

assert(realm.decals.every(d=>valleyRegionAt(d,l.regions)?.id==='ruins'&&d.w>=15&&d.w<=124&&!l.roadBlocked({x:d.x-d.w*.29,y:d.y-d.w*.18,w:d.w*.58,h:d.w*.36},29)));

assert(realm.props.filter(p=>p.name==='ruinDeadOak').length>=3);
for(const [x,y] of [[18,3550],[25,3000],[500,3570],[1120,3500],[180,2750]])assert.equal(valleyRegionAt({x,y},l.regions)?.id,'ruins',"realm edge missed "+x+','+y);
assert.equal(valleyRegionAt({x:700,y:2210},l.regions)?.id,'village');
// Test raw wall bodies, not AI padding: the old ~24px seam let the mobile
// player's ~20px body slip through. All stone intervals must touch/overlap.
const south=l.landmarks.filter(p=>p.y===3140&&['castleGate','castleWall'].includes(p.name)).flatMap(p=>p.bodies);
for(let x=618;x<=768;x+=.5)assert(south.some(([xx,y,w,h])=>x>=xx&&x<=xx+w&&3125>=y&&3125<=y+h),'left raw seam '+x);
for(let x=832;x<=1000;x+=.5)assert(south.some(([xx,y,w,h])=>x>=xx&&x<=xx+w&&3125>=y&&3125<=y+h),'right raw seam '+x);
assert(!south.some(([x,y,w,h])=>800>=x&&800<=x+w&&3125>=y&&3125<=y+h),'portal blocked');
assert(!nav.segment({x:972,y:3175},{x:972,y:3090}),'right portal seam still open');
assert(!nav.segment({x:625,y:3175},{x:625,y:3090}),'left portal seam still open');
const rp=l.riverPlan;
assert(rp.rows.length>300);
assert.equal(rp.decks.filter(d=>d.major).length,1);
assert.equal(rp.decks.find(d=>d.major).y,1800);
assert(rp.bankScenes.length>=19);
assert(rp.bankDecor.filter(p=>p.kind==='lilies').length>=18);
for(const kind of ['lilies','grass','edgeLog','ledgeRock','rubble'])assert(rp.bankDecor.some(p=>p.kind===kind));
for(const p of rp.bankDecor){
 assert(rp.decks.every(d=>Math.abs(p.y-d.y)>d.half+15),'decor on deck '+JSON.stringify(p));
 if(p.water){
  for(const yy of [p.y-p.h*.5,p.y,p.y+p.h*.5]){
   const b=riverBankAt({rows:rp.waterRows},yy);
   assert(p.x-p.w/2>=b.left+1&&p.x+p.w/2<=b.right-1,'water decor outside river');
  }
 }
}

assert.equal(rp.waterRows.length,rp.rows.length);
for(let i=0;i<rp.rows.length;i++){
 const a=rp.rows[i],b=rp.waterRows[i];
 assert.equal(a.y,b.y);assert(b.left>a.left&&b.right<a.right);
 assert(b.right-b.left>=45,'water channel too narrow '+JSON.stringify(b));
}
assert(rp.rocks.length>=16);
for(const p of rp.rocks){
 const b=riverBankAt({rows:rp.waterRows},p.y);
 assert(p.x-p.w/2>=b.left+1&&p.x+p.w/2<=b.right-1,'rock outside water '+JSON.stringify(p));
 assert(bridges.every(y=>Math.abs(p.y-y)>90),'rock on bridge');
}

assert(Math.max(...rp.rows.map(r=>r.left))-Math.min(...rp.rows.map(r=>r.left))>350);
assert(Math.max(...rp.rows.map(r=>r.right-r.left))>165);
for(const y of bridges){
 const d=rp.decks.find(d=>d.y===y);
 if(d.major){assert.equal(d.y,1800);assert.equal(d.right-d.left,250);assert(d.artW>=350);assert(d.westMouth-(l.center+205)>=120&&d.westMouth-(l.center+205)<=150);assert(d.entrance.x0<l.center+205&&d.entrance.x1>d.westMouth);assert(nav.segment({x:l.center+195,y},{x:d.right+20,y}),"ceremonial entrance blocked");const mx=(d.entrance.railStart+d.westMouth)/2;assert(!nav.segment({x:mx,y:y-65},{x:mx,y}),"back causeway rail not solid");assert(!nav.segment({x:mx,y:y+65},{x:mx,y}),"front causeway rail not solid");const e=d.eastLanding;assert(e.railEnd-e.railStart===118);const scour=riverBankAt({rows:rp.waterRows},y+108);assert(scour.left<d.left-10&&scour.right>d.right+5,"outer pier bases are not in the scoured water channel");assert(nav.segment({x:d.right-20,y},{x:e.railEnd+25,y}),"east approach blocked");const ex=(e.railStart+e.railEnd)/2;assert(!nav.segment({x:ex,y:y+65},{x:ex,y}),"east front rail not solid");assert(!nav.segment({x:ex,y:y-65},{x:ex,y}),"east back rail not solid");}else {assert.equal(d.left,2450);assert.equal(d.right,2560);}
 assert(nav.segment({x:d.left-20,y},{x:d.right+20,y}),'river bridge blocked');
 assert(!nav.segment({x:d.left-20,y:y+d.walkHalf+3},{x:d.right+20,y:y+d.walkHalf+3}),'front parapet not solid');
 assert(!nav.segment({x:d.left-20,y:y-d.walkHalf-3},{x:d.right+20,y:y-d.walkHalf-3}),'back parapet not solid');
}
for(let y=36;y<l.size;y+=29){
 if(rp.decks.some(d=>Math.abs(d.y-y)<d.half+21))continue;
 const r=riverBankAt(rp,y);
 assert(rp.bodies.some(([x,yy,w,h])=>y>=yy&&y<=yy+h&&x<=r.left&&x+w>=r.right),'bank body missing');
 assert(!nav.segment({x:r.left-18,y},{x:r.right+18,y}),'non-bridge river crossing allowed');
}
for(const a of reserved)assert(!riverOverlaps(rp,a.box),'prop on river '+JSON.stringify(a));
for(const road of roads)for(let i=1;i<road.length;i++){
 const a=road[i-1],b=road[i],n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/5);
 for(let j=0;j<=n;j++){
  const t=j/n,x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t;
  if(y<0||y>l.size)continue;
  const r=riverBankAt(rp,y);
  if(x>r.left&&x<r.right)assert(rp.decks.some(d=>Math.abs(d.y-y)<d.half),'road enters river '+x+','+y);
 }
}

// Town design: actual painted door anchors and two consecutive vendors
// sharing a market apron. Approach up to the house front remains walkable.
for(const h of houses){
 const expected=h.x+h.w/2+(h.w+13)*(h.doorFraction-.5),path=l.villagePaths.find(p=>p.house===h.i);
 assert(Math.abs(h.door.x-expected)<.01,'misaligned house door '+h.i);
 assert.deepEqual(path.points[0],[h.door.x,h.door.y+1]);
 assert.equal(path.points[1][0],h.door.x);
 assert(nav.segment({x:h.door.x,y:h.door.y+34},{x:h.door.x,y:h.door.y+15}), 'blocked front approach '+h.i);
}
for(const h of houses){
 const target={x:h.door.x,y:h.door.y+26};
 assert(findRivalPath(nav,{x:1647,y:1800},target,22), 'unreachable doorway '+h.i);
}
assert(findRivalPath(nav,{x:1647,y:1800},{x:200,y:1930},22),'market unreachable');
assert.deepEqual(l.farms.map(f=>f.id),['orchard-kitchen','south-field','barn-field']);
const added=ambient.filter(p=>p.decorGroup);
assert(added.length>=36,'insufficient town details');
assert(l.villagePlantings.length>=14);
assert(added.some(p=>p.decorGroup==='cottage-herbs'&&p.name==='soilBed'));
assert(added.some(p=>p.decorGroup==='barn-storage'&&p.name==='hayBale'));
assert(added.some(p=>p.decorGroup==='south-verges'&&p.name==='grass'));
assert(added.some(p=>p.name==='barrel')&&added.some(p=>p.name==='wateringCan'));
assert(added.every(p=>terrainSurface(l,p).kind==='ground'));
const connectors=l.villagePaths.filter(p=>p.mainConnector);
assert.equal(connectors.length,2);
assert(connectors.every(p=>p.points.every(([x,y])=>y===l.center)));
assert(connectors.some(p=>p.mainConnector==='west'&&p.points[0][0]===0));
assert(connectors.some(p=>p.mainConnector==='east'&&p.points[p.points.length-1][0]>l.villagePlate.x+l.villagePlate.w));
const village=l.landmarks.filter(p=>p.region==='village'),well=village.find(p=>p.name==='well'),vendors=village.filter(p=>['stall','blueStall'].includes(p.name));
assert.equal(village.filter(p=>p.name==='well').length,1);assert(well.w>=85);
const P=(x,y)=>({x:230+x*1003.2/730,y:1286+y*1003.2/730}),center=P(365,402);
assert(Math.hypot(well.x-center.x,well.y-center.y)<1);
const exit=l.villagePaths.find(p=>p.marketExit);
assert(exit&&exit.fadeStart>=60&&exit.points.length>=10);
assert(l.villageNativeCurve.length>=8);
assert(exit.points.slice(1).every((p,i)=>p[1]>exit.points[i][1]));
assert(findRivalPath(nav,{x:200,y:1930},{x:279,y:2150},22),'market south exit unreachable');
assert.equal(vendors.length,2);assert(Math.abs(vendors[0].y-vendors[1].y)<4);
assert(Math.abs(vendors[0].x-vendors[1].x)<150);
assert(vendors.every(p=>p.x<well.x-200&&p.y>well.y));
const banners=village.filter(p=>p.name==='banner');
assert.equal(banners.length,7);
assert.equal(l.villagePlazaBanners.length,6);
const oldStray=P(185,421);
assert(!banners.some(b=>Math.hypot(b.x-oldStray.x,b.y-oldStray.y)<1));
assert(l.villagePlazaBanners.some(([x,y])=>Math.hypot(x-P(285,338).x,y-P(285,338).y)<1));
assert(l.villagePlazaBanners.every(([x,y])=>Math.hypot(x-well.x,y-well.y)>=135));
assert.equal(outerChests.length,44);
for(const [x,y] of l.villagePlazaBanners){
 assert(banners.some(p=>p.x===x&&p.y===y));
 assert.equal(terrainSurface(l,{x,y}).kind,'ground');
 assert(Math.hypot(x-well.x,y-well.y)>100);
}
assert(nav.segment({x:well.x-98,y:1780},{x:well.x+110,y:1780}), 'main street blocked by banners');
for(const [x,y] of [[250,1800],[750,1960],[800,1800],[955,1840],[620,1960]]){
 assert(findRivalPath(nav,{x:well.x,y:well.y+34},{x,y},22),'plaza approach unreachable');
}
assert(l.ambient.filter(x=>x.windStrength).length>=12);
for(const p of l.pools){
  assert(p.bodies.some(([x,y,w,h])=>p.x>=x&&p.x<=x+w&&p.y>=y&&p.y<=y+h),'pool center not solid');
  assert(!nav.segment({x:p.x-p.rx-40,y:p.y},{x:p.x+p.rx+40,y:p.y}),'pool crossing incorrectly allowed');
}
assert.equal(l.pools.length,5);assert(l.belts.length>=6);

let routes=0;
for(const p of [{x:1800,y:1647},{x:1953,y:1800},{x:1647,y:1800},{x:1800,y:1953}])for(const c of chests){
 const path=findRivalPath(nav,p,c,53,p=>rivalChestReach(p,c,walls,l));assert(path,'chest unreachable '+JSON.stringify([p,c]));routes++;
}
assert.equal(l.regions.length,5);assert(l.landmarks.length>=48);
assert(l.landmarks.some(p=>p.name==='well'));assert(l.landmarks.filter(p=>p.name==='castleWall').length>=3);
assert(l.trees.filter(t=>valleyRegionAt(t,l.regions)?.id==='grove').length>=10);
for(const z of l.regions)assert.equal(valleyRegionAt({x:z.x,y:z.y},l.regions)?.id,z.id);
for(const arch of l.landmarks.filter(p=>p.name==='arch')){assert.equal(arch.bodies.length,2);
assert(arch.bodies[1][0]-(arch.bodies[0][0]+arch.bodies[0][2])>24,'arch too narrow');
assert(nav.segment({x:arch.x,y:arch.y+26},{x:arch.x,y:arch.y-44}),'arch crossing obstructed');}
assert.equal(l.size,3600);assert.equal(rivalNavWidth,150);
for(const z of l.regions){
 for(const p of l.landmarks.filter(p=>p.region!==z.id)){
  const box=p.box,visible=box.x<z.x+525&&box.x+box.w>z.x-525&&box.y<z.y+525&&box.y+box.h>z.y-525;
  assert(!visible,'foreign landmark visible at '+z.id+': '+p.name);
 }
 if(z.id!=='village')for(const h of l.houses){assert(!(h.x<z.x+525&&h.x+h.w>z.x-525&&h.y-39<z.y+525&&h.y+h.h>z.y-525),'foreign house visible in '+z.id);}
}
for(const [w,h] of [[390,844],[844,390],[1920,1080],[2560,1440]]){const zoom=valleyCameraZoom(w,h);assert(w/zoom<=1050.00001&&h/zoom<=1050.00001);}
for(const y of bridges){const d=rp.decks.find(d=>d.y===y),a={x:d.left-50,y},b={x:d.right+50,y};assert(nav.segment(a,b),'bridge blocked '+y);assert(findRivalPath(nav,a,b,22));}
'PASS layout: '+houses.length+' larger houses, '+trees.length+' trees, '+covers.length+' cover ('+covers.filter(z=>z.kind==='bush').length+' bushes), '+ambient.length+' ambient, '+routes+' spawn-to-chest routes, all 3 bridges aligned and open'
`,ctx));
