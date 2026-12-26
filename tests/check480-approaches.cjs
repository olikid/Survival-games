const vm=require('vm'),fs=require('fs'),assert=require('assert');const src=fs.readFileSync(require('path').join(__dirname,'..','game.js'),'utf8');
const ctx=vm.createContext({console,Map,Math,Number,assert});vm.runInContext(src.slice(0,src.indexOf('let engine;')),ctx);
vm.runInContext(fs.readFileSync(require('path').join(__dirname,'..','living-world.js'),'utf8'),ctx);console.log(vm.runInContext(`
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

const sites=ValleyLife.discoveries(l),origin={x:1800,y:1953};
for(const site of sites){
  const valid=p=>site.anchors.some(a=>Math.hypot(p.x-a.x,p.y-a.y)<145&&terrainReach(l,p,a)&&!walls.some(o=>crossesBox(p.x,p.y,a.x,a.y,o.body)));
  const route=findRivalPath(nav,origin,site.anchor,80,valid);
  assert(route,'story approach inaccessible '+site.id); assert(site.anchors.length>=4);
}
'PASS '+sites.length+' actual reachable story approaches';
`,ctx));
