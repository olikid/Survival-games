const vm=require('vm'),fs=require('fs'),assert=require('assert');
const src=fs.readFileSync(require('path').join(__dirname,'..','game.js'),'utf8'),ctx=vm.createContext({console,Map,Math,Number,assert});
vm.runInContext(src.slice(0,src.indexOf('let engine;')),ctx);
console.log(vm.runInContext(`
const l=makeValleyLayout(),n=l.natural,allPaths=[...l.worldPolish.paths,...l.lilyglass.paths,...l.whisperwood.paths];
assert.equal(n.roadSeams.length,7);
for(const s of n.roadSeams){
  const end=l.roads[s.i].at(-1);assert.deepEqual(end,[s.x,s.y]);
  const start=[s.x-s.ux*s.length,s.y-s.uy*s.length];
  assert(allPaths.some(p=>Math.hypot(p.points[0][0]-start[0],p.points[0][1]-start[1])<.001),'no receiving route at '+s.i);
}
assert.equal(n.farmSeats.length,4);
for(const f of l.farms){
  const seat=n.farmSeats.find(p=>p.id===f.id),path=l.worldPolish.paths.find(p=>p.id==='gate-'+f.id);
  assert(seat&&path);assert.deepEqual(path.points[0],seat.gate);
  assert.equal(seat.gate[1],f.y+f.h+4);assert(seat.gate[0]>f.x&&seat.gate[0]<f.x+f.w);
}
assert(n.rootSeat&&l.whisperwood.paths.filter(p=>p.rootApproach).length===2);
for(const door of n.rootSeat.doors){assert(l.whisperwood.paths.some(p=>p.rootApproach&&p.points.at(-1)[0]===door[0]&&p.points.at(-1)[1]===door[1]));}
assert.equal(n.bridgeMouths.length,2);assert.equal(l.outerChests.length,44);
'PASS 7 connected road seams, 3 farm gates + kitchen garden, 2 rootbank doors and 2 bridge landings';
`,ctx));
