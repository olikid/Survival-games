const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const ctx=vm.createContext({console,Math,Map,Number,assert});
const s=fs.readFileSync(path.join(__dirname,'..','game.js'),'utf8');
vm.runInContext(s.slice(0,s.indexOf('let engine;')),ctx);
console.log(vm.runInContext(`
const l=makeValleyLayout(),d=l.discoveries,props=l.landmarks.filter(p=>p.discovery);
assert.equal(d.sites.length,10);
assert(d.animals.length>=12);
assert(props.length>=27);
assert.deepEqual(d,makeValleyLayout().discoveries,'nondeterministic discoveries');
assert.equal(new Set(d.sites.map(s=>s.id)).size,d.sites.length);
assert.equal(new Set(d.animals.map(a=>a.name)).size,4);
const routes=[...l.roads.map(points=>({points,width:44})),...l.villagePaths,...l.mosswatch.paths,...l.mosswatch.realm.paths,...l.whisperwood.paths,...l.cinderfall.paths,...l.lilyglass.paths,...l.worldPolish.paths.filter(p=>p.id!=='forest-to-village-overlap')];
for(const p of props){
  assert(p.bodies.length>0&&p.bodies.every(b=>b[2]>0&&b[3]>0),'missing solid footprint');
  assert(!riverOverlaps(l.riverPlan,p.box,10),'prop in river');
  assert(!(p.x>2470&&p.y<1300),'Cinderfall core altered');
  assert(l.reserved.some(q=>q.kind==='discovery'&&q.box===p.box));
  assert(!l.reserved.some(q=>q.box!==p.box&&l.overlap(q.box,p.box)),'overlapping prop '+p.name);
  for(const r of routes){const m=r.width/2+9,b={x:p.box.x-m,y:p.box.y-m,width:p.box.w+2*m,height:p.box.h+2*m};assert(!r.points.some((v,i)=>i>0&&crossesBox(...r.points[i-1],...v,b)),'road collision '+p.name);}
}
for(const a of d.animals){
  assert(a.points.length===4);
  for(let i=0;i<4;i++){const p=a.points[i],q=a.points[(i+1)%4],n=Math.ceil(Math.hypot(p.x-q.x,p.y-q.y)/10),r=a.w*.28+7;
    for(let k=0;k<=n;k++){const x=p.x+(q.x-p.x)*k/n,y=p.y+(q.y-p.y)*k/n,b={x:x-r,y:y-r,w:2*r,h:2*r};
      assert(!riverOverlaps(l.riverPlan,b,10));assert(!l.reserved.some(v=>v.kind!=='ambient'&&l.overlap(v.box,b)),'animal crosses obstacle '+a.name);
      assert(terrainSurface(l,{x,y}).kind!=='cliff'&&terrainSurface(l,{x,y}).z<=5);
    }
  }
}
assert.equal(l.outerChests.length,44);
'PASS '+d.sites.length+' authored discoveries, '+props.length+' collision-safe props, '+d.animals.length+' moving animals across four species, protected paths and river';
`,ctx));
