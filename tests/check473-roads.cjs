const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const base=path.join(__dirname,'..'),ctx=vm.createContext({console,Math,Map,Number,assert});
const gs=fs.readFileSync(path.join(base,'game.js'),'utf8');vm.runInContext(gs.slice(0,gs.indexOf('let engine;')),ctx);
vm.runInContext(fs.readFileSync(path.join(base,'world-art.js'),'utf8'),ctx);
console.log(vm.runInContext(`
const l=makeValleyLayout(),paths=ValleyArt.roadNetwork(l),field=ValleyArt.roadDistanceField;
assert.equal(paths.filter(p=>p.roadKind==='main').length,8);
assert(!paths.some(p=>p.id==='forest-to-village-overlap'));
assert.deepEqual(paths.find(p=>p.id==='village-north').points[0],[1240,1240]);
// A crossing is a union, with a solid core and no order-dependent inner seam.
const a={width:42,points:[[15,50],[85,50]]},b={width:25,points:[[50,15],[50,85]]},q={x:0,y:0,w:100,h:100};
const ab=field([a,b],q),ba=field([b,a],q),single=field([a],q),duplicate=field([a,a],q);
assert.deepEqual(ab,ba);assert.deepEqual(single,duplicate);
assert(ab[50*100+50]>15);assert(ab[30*100+50]>5);assert(ab[8*100+8]<0);
// An arbitrary crop or chunk boundary gives exactly the same distance.
const left=field([a,b],{x:0,y:0,w:50,h:100}),right=field([a,b],{x:50,y:0,w:50,h:100});
for(let y=0;y<100;y++)for(let x=0;x<100;x++)assert.equal(ab[y*100+x],x<50?left[y*50+x]:right[y*50+x-50]);
// All major crossings and their new local extensions have a continuous core.
for(const [x,y] of [[2910,970],[1800,990],[1240,1240],[1360,3000],[1800,3160],[3120,1770],[2735,2750],[520,2418],[945,655]]){
 const p=field(paths,{x:x-10,y:y-10,w:21,h:21});assert(p[10*21+10]>8,'missing crossing '+x+','+y);
}
assert.equal(l.outerChests.length,44);
'PASS shared road union, order independence, chunk continuity, 9 real junctions, all 8 primary routes';
`,ctx));
