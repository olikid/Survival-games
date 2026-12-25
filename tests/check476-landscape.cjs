const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const ctx=vm.createContext({console,Math,Map,Number,assert});
const source=fs.readFileSync(path.join(__dirname,'..','game.js'),'utf8');
vm.runInContext(source.slice(0,source.indexOf('let engine;')),ctx);
console.log(vm.runInContext(`
const l=makeValleyLayout(),a=l.landscape;
assert.equal(a.pockets.length,10);
assert.equal(new Set(a.pockets.map(p=>p.id)).size,10);
assert(a.clusters.length>=200);
assert(a.decor.length>=700&&a.decor.length<=1350);
assert.deepEqual(a,makeValleyLayout().landscape,'landscape depends on random render order');
for(const p of a.decor){
  assert(p.x>0&&p.x<l.size&&p.y>0&&p.y<l.size);
  assert(!(p.x>2470&&p.y<1300),'approved Cinderfall core altered');
  assert(Math.hypot(p.x-l.center,p.y-l.center)>=330);
  const r=p.w*.43,b={x:p.x-r,y:p.y-r,w:2*r,h:2*r};
  assert(!l.reserved.some(q=>l.overlap(q.box,b)),'decor overlaps reserved geometry');
  assert(!riverOverlaps(l.riverPlan,b,10),'decor covers river');
  assert(!['cliff','stair','ramp'].includes(terrainSurface(l,p).kind)||terrainSurface(l,p).z<=5);
}
assert.equal(l.outerChests.length,44);
for(const p of a.pockets)assert(a.clusters.some(c=>c.id===p.id),'empty transition '+p.id);
'PASS '+a.pockets.length+' transition pockets, '+a.clusters.length+' clusters, '+a.decor.length+' deterministic non-solid plants, no reserved geometry or river overlap';
`,ctx));
