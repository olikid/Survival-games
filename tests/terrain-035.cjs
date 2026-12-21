const vm=require('vm'),fs=require('fs'),assert=require('assert');
const s=fs.readFileSync('game.js','utf8'),ctx=vm.createContext({console,Math,assert});
vm.runInContext(s.slice(0,s.indexOf('let engine;')),ctx);
console.log(vm.runInContext(`
const l=makeValleyLayout(),t=l.terraces[0],P=(x,y)=>({x:230+x*1003.2/730,y:1286+y*1003.2/730});
const surface=(x,y)=>terrainSurface(l,P(x,y)),seg=(a,b)=>terrainSegment(l,P(...a),P(...b));
assert.equal(surface(220,115).kind,'top');assert.equal(surface(220,360).kind,'ground');
assert.equal(surface(220,235).kind,'stair');assert.equal(surface(126,221).kind,'cliff');
assert(seg([220,145],[221,340]),'stair down');assert(seg([221,340],[220,145]),'stair up');
assert(!seg([126,130],[126,320]),'cliff must block');
const ramp=t.passages.find(p=>p.kind==='ramp');
for(let i=1;i<ramp.route.length;i++){
 const a={x:ramp.route[i-1][0],y:ramp.route[i-1][1]},b={x:ramp.route[i][0],y:ramp.route[i][1]};
 assert(terrainSegment(l,a,b),'ramp down '+i);assert(terrainSegment(l,b,a),'ramp up '+i);
}
assert(seg([380,65],[411,63]),'ramp connection to plateau');
assert(seg([394,322],[394,348]),'ramp connection to plaza');
assert(seg([322,148],[323,310]),'one way descent');assert(!seg([323,310],[322,148]),'cliff ascent blocked');
assert(!terrainReach(l,P(322,148),P(323,310)));
assert.equal(terrainVelocity(l,P(323,220),0,0).y,245);
for(const f of l.farms){assert(f.parts.some(p=>p.name==='fenceV'));assert(f.parts.some(p=>p.name==='wheat'));const {x,y,w,h,cols}=f,cell=w/cols;for(const c of f.open){const cx=x+(c+.5)*cell;assert(!f.parts.flatMap(p=>p.bodies).some(([xx,yy,ww,hh])=>cx>=xx&&cx<=xx+ww&&y+h>=yy&&y+h<=yy+hh),'open gate blocked');}}
'PASS terrain: both directions stair and curved ramp, drop one way, cliff rejected, 2 modular farms with open gates'
`,ctx));
