const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');const s=fs.readFileSync(process.argv[2]||path.join(__dirname,'..','game.js'),'utf8'),cx=vm.createContext({console,Math,assert});vm.runInContext(s.slice(0,s.indexOf('let engine;')),cx);
const report=JSON.parse(vm.runInContext(`
const l=makeValleyLayout(),results=[];
let passed=0,steps=0,failed=[];
for(const t of l.terraces)for(const [j,pass] of t.passages.entries()){
 if(pass.kind==='drop')continue;
 const r=pass.route;
 for(const offset of (t.cinderPlate?[-15,-9,0,9,15]:[-9,0,9]))for(const direction of [1,-1])for(const dt of [1/60,1/30]){
  const points=r.map(([x,y],i)=>{const a=r[Math.max(0,i-1)],b=r[Math.min(r.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy);return {x:x-dy/d*offset,y:y+dx/d*offset};});
  if(direction===-1)points.reverse();
  let p={...points[0]},ok=true,k=1,maxSteps=1800;
  while(k<points.length&&maxSteps-->0){
    const target=points[k],dx=target.x-p.x,dy=target.y-p.y,d=Math.hypot(dx,dy);
    if(d<1.6){k++;continue;}
    const speed=Math.min(172,d/dt),v=terrainVelocity(l,p,dx/d*speed,dy/d*speed,dt);
    const next={x:p.x+v.x*dt,y:p.y+v.y*dt};
    if(!terrainMotionAllowed(l,p,next)){ok=false;break;}
    if(Math.hypot(next.x-p.x,next.y-p.y)<.005){ok=false;break;}
    p=next;steps++;
  }
  if(k!==points.length||!ok){failed.push({terrace:t.id,pass:j,offset,direction,dt,at:p,k,target:points[k],kind:terrainSurface(l,p,true).kind,z:terrainSurface(l,p,true).z});}
  else passed++;
 }
}
// Swept collision against a synthetic rock face: diagonally slide, stop
// on head-on contact, back away and prevent crossing on a long physics step.
const wall={terraces:[{artPlate:true,bounds:{x:50,y:0,w:50,h:100},topPoly:[],cliffPoly:[[50,0],[100,0],[100,100],[50,100]],passages:[],height:50}]};
const p={x:47,y:50};
const slide=terrainSlide(wall,p,8,6),head=terrainSlide(wall,p,8,0);
assert(slide.x<3&&slide.y>4&&terrainMotionAllowed(wall,p,{x:p.x+slide.x,y:p.y+slide.y}),JSON.stringify(slide));
assert(head.x>2.9&&head.x<3&&Math.abs(head.y)<.01,JSON.stringify(head));
const retreat=terrainSlide(wall,{x:p.x+head.x,y:p.y},-8,0);assert(retreat.x===-8);
const actor={x:47,y:50};keepTerrainPosition(wall,actor);actor.x=120;actor.y=60;keepTerrainPosition(wall,actor);
assert(actor.x>49&&actor.x<50&&actor.y>50,JSON.stringify(actor));
assert(terrainSurface(wall,actor,true).kind==='ground');
JSON.stringify({passed,steps,failed,wallSlide:slide,headOn:head,sweptCorrection:actor.terrainPosition},null,2)
`,cx));
console.log(JSON.stringify(report,null,2));
assert.deepStrictEqual(report.failed,[]);
