const vm=require('vm'),fs=require('fs'),path=require('path'),assert=require('assert');
const root=path.join(__dirname,'..'),ctx=vm.createContext({console,Math,Map,Set,Number,assert});
const game=fs.readFileSync(path.join(root,'game.js'),'utf8');
vm.runInContext(game.slice(0,game.indexOf('let engine;')),ctx);
vm.runInContext(fs.readFileSync(path.join(root,'living-world.js'),'utf8'),ctx);
console.log(vm.runInContext(`
const l=makeValleyLayout(),sites=ValleyLife.discoveries(l),seen=new Set;
assert.equal(sites.length,10);
for(const s of sites){
  assert(s.story&&s.title);
  assert(!ValleyLife.discover(sites,seen,{x:s.anchor.x+150,y:s.anchor.y},()=>false));
  assert(!ValleyLife.discover(sites,seen,s.anchor,()=>false));
  assert.equal(ValleyLife.discover(sites,seen,s.anchor,()=>true).id,s.id);
  assert(!ValleyLife.discover(sites,seen,s.anchor,()=>true));
}
assert.equal(seen.size,10);
const modes=new Set;let samples=0;
function segmentDistance(x,y,a,b){let dx=b.x-a.x,dy=b.y-a.y,t=Math.max(0,Math.min(1,((x-a.x)*dx+(y-a.y)*dy)/(dx*dx+dy*dy)));return Math.hypot(x-a.x-t*dx,y-a.y-t*dy);}
for(const a of l.discoveries.animals){
  const s=ValleyLife.animalState(a,0);
  let p=ValleyLife.animalStep(a,s,0,{x:-1000,y:-1000});
  let prev=p;
  for(let t=20;t<=12000;t+=20){
    const player=t<2500?{x:p.x,y:p.y}:t<4500?{x:p.x-30,y:p.y}: {x:-1000,y:-1000};
    p=ValleyLife.animalStep(a,s,t,player);modes.add(p.mode);
    assert([p.x,p.y].every(Number.isFinite));
    assert(Math.min(...a.points.map((q,i)=>segmentDistance(p.x,p.y,q,a.points[(i+1)%a.points.length])))<1e-5,'animal left checked patrol');
    assert(Math.hypot(p.x-prev.x,p.y-prev.y)<=1.4,'animal teleported');
    prev=p;samples++;
  }
}
for(const mode of ['alert','flee','settle','wander'])assert(modes.has(mode),'missing '+mode);
for(const s of sites.filter(s=>s.kind==='mystery')){
  assert(ValleyLife.runeStrength(s.anchor,s.anchor,300)>.7);
  assert.equal(ValleyLife.runeStrength({x:s.anchor.x+250,y:s.anchor.y},s.anchor,300),0);
}
assert.equal(l.outerChests.length,44);
'PASS '+sites.length+' once-per-match discoveries, '+l.discoveries.animals.length+' reactive animals, '+samples+' collision-safe motion samples, localized rune response';
`,ctx));
