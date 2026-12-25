const vm=require('vm'),fs=require('fs'),assert=require('assert'),path=require('path');
const events={},elements=new Map();let frame=null,stamp=0,drawCalls=0,uploaded=0;
function element(id){if(!elements.has(id))elements.set(id,{id,textContent:id==='place'?'Emberbrook':'',hidden:false,disabled:false,clientWidth:1000,clientHeight:700,width:0,height:0,style:{},classList:{toggle(){},add(){},remove(){}},setAttribute(){},addEventListener(e,fn){this[e]=fn},getBoundingClientRect(){return {left:0,top:0,width:112,height:112}},setPointerCapture(){},getContext(){return gl}});return elements.get(id);}
const gl=new Proxy({createShader(){return{}},createProgram(){return{}},createBuffer(){return{}},getShaderParameter(){return true},getProgramParameter(){return true},getAttribLocation(){return 0},getUniformLocation(){return{}},bufferData(t,data){assert(data.every(Number.isFinite),'invalid vertex data');uploaded+=data.length;},drawArrays(mode,start,count){assert(count%3===0);drawCalls++}},{get(t,k){return k in t?t[k]:(typeof k==='string'&&k.toUpperCase()===k?1:()=>{})}});
const win={addEventListener(e,fn){events[e]=fn}};
const sandbox={document:{getElementById:element},window:win,performance:{now:()=>stamp},devicePixelRatio:1,requestAnimationFrame:f=>{frame=f},console,Math,Float32Array,Map,Set};
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'game.js'),'utf8'),sandbox);
assert(win.valley3D);const state=()=>win.valley3D.state,walk=(x,z)=>win.valley3D.canWalk(x,z),tick=(n=1)=>{for(let i=0;i<n;i++){stamp+=16.67;frame(stamp);}};
tick();const start=state();assert(start.vertices>10000);assert(walk(start.x,start.z),'spawn blocked');assert(drawCalls>=5);
events.keydown({key:'w',preventDefault(){},repeat:false});events.keydown({key:'d',preventDefault(){},repeat:false});tick(60);events.keyup({key:'w'});events.keyup({key:'d'});
assert(Math.hypot(state().x-start.x,state().z-start.z)>.3,'keyboard movement blocked');assert(state().near,'first chest cannot be approached');events.keydown({key:'e',preventDefault(){},repeat:false});events.keyup({key:'e'});assert.equal(state().treasures,1,'chest does not open');
element('third').onclick();tick();assert.equal(state().mode,'third');events.keydown({key:'c',preventDefault(){},repeat:false});events.keyup({key:'c'});tick();assert.equal(state().mode,'iso');
assert(!walk(10,15),'river can be walked through');
for(let x=5;x<20;x+=.25)assert(walk(x,4),'bridge blocked at '+x);
const step=.5,N=157,startX=-39,startZ=-39,idx=(x,z)=>Math.round((z-startZ)/step)*N+Math.round((x-startX)/step);
const from=idx(start.x,start.z),seen=new Set([from]),queue=[from];
for(let i=0;i<queue.length;i++){const id=queue[i],ix=id%N,iz=Math.floor(id/N);for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=ix+dx,nz=iz+dz,j=nz*N+nx;if(nx<0||nx>=N||nz<0||nz>=N||seen.has(j)||!walk(startX+nx*step,startZ+nz*step))continue;seen.add(j);queue.push(j);}}
for(const c of win.valley3D.world.chests){assert(queue.some(id=>Math.hypot(startX+(id%N)*step-c.x,startZ+Math.floor(id/N)*step-c.z)<1.9),'chest inaccessible '+JSON.stringify(c));}
console.log('PASS 3D geometry, '+start.vertices+' vertices, movement, both camera modes, river & bridge, 3 reachable chests');
