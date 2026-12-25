/* The Fallen Valley – separate, original 3D prototype. No runtime library. */
'use strict';
(() => {
const canvas=document.getElementById('world'), gl=canvas.getContext('webgl',{antialias:true,alpha:false,depth:true,powerPreference:'high-performance'});
if(!gl){document.getElementById('error').hidden=false;return;}
const $=id=>document.getElementById(id), TAU=Math.PI*2, clamp=(n,a,b)=>Math.max(a,Math.min(b,n)), mix=(a,b,t)=>a+(b-a)*t, smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)}, dist=(a,b,c,d)=>Math.hypot(a-c,b-d);
const norm=v=>{const n=Math.hypot(...v)||1;return v.map(x=>x/n)}, sub=(a,b)=>a.map((v,i)=>v-b[i]), cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
const hexCache=new Map;function color(h){if(Array.isArray(h))return h;if(!hexCache.has(h)){let n=parseInt(h.replace('#',''),16);hexCache.set(h,[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255,1]);}return hexCache.get(h)}
const tint=(c,k)=>{c=color(c);return [clamp(c[0]*k,0,1),clamp(c[1]*k,0,1),clamp(c[2]*k,0,1),c[3]??1]};
const blend=(a,b,t)=>{a=color(a);b=color(b);return [mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t),1]};
let seed=478913;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)/4294967296};const pick=a=>a[Math.floor(rand()*a.length)];
function hash(x,z){let n=Math.imul(x,374761393)^Math.imul(z,668265263);n=Math.imul(n^(n>>>13),1274126177);return ((n^(n>>>16))>>>0)/4294967295}
function shader(type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s}
const vs=shader(gl.VERTEX_SHADER,`
attribute vec3 aPos;attribute vec3 aN;attribute vec4 aColor;
uniform mat4 uVP;varying vec3 vPos;varying vec3 vN;varying vec4 vColor;
void main(){vPos=aPos;vN=aN;vColor=aColor;gl_Position=uVP*vec4(aPos,1.);}
`);
const fs=shader(gl.FRAGMENT_SHADER,`
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec3 vPos;varying vec3 vN;varying vec4 vColor;
uniform vec3 uEye;uniform float uTime;uniform float uWater;uniform float uUnlit;uniform float uTerrain;
float grain(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float noise2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(grain(i),grain(i+vec2(1.,0.)),f.x),mix(grain(i+vec2(0.,1.)),grain(i+vec2(1.,1.)),f.x),f.y);}
void main(){
 vec3 n=normalize(vN);vec3 sun=normalize(vec3(-.6,.9,.45));
 float diffuse=max(0.,dot(n,sun));float sky=.58+.13*max(0.,n.y);
 vec3 c=vColor.rgb*(sky+diffuse*.42)+vec3(.055,.032,.006)*diffuse;
 if(uUnlit>.5)c=vColor.rgb;
 if(uTerrain>.5){
   vec2 p=vPos.xz;float grass=smoothstep(.00,.09,vColor.g-vColor.r);
   float big=noise2(p*1.6);float fine=noise2(p*13.0);float speck=noise2(p*36.0);
   float mottling=(big-.50)*.18+(fine-.50)*(.16+.13*grass)+(speck-.5)*.11;
   c*=1.+mottling; c=mix(c,c+vec3(.024,.022,-.007),smoothstep(.75,.99,fine)*grass);
 }
 if(uWater>.5){
   float wave=sin(vPos.z*6.+sin(vPos.x*3.)*1.6-uTime*1.7)*sin(vPos.x*7.+vPos.z*2.+uTime*.8);
   float glint=pow(max(0.,wave),9.);
   c=vColor.rgb*(.86+.075*sin(vPos.z*1.1-uTime*.9))+vec3(.34,.44,.38)*glint*.65+vec3(.025,.055,.065);
 }
 float fog=smoothstep(29.,88.,distance(vPos,uEye));vec3 mist=vec3(.72,.83,.87);
 gl_FragColor=vec4(mix(c,mist,fog*.92),vColor.a);
}
`);
const prog=gl.createProgram();gl.attachShader(prog,vs);gl.attachShader(prog,fs);gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog));
gl.useProgram(prog);const loc={pos:gl.getAttribLocation(prog,'aPos'),n:gl.getAttribLocation(prog,'aN'),c:gl.getAttribLocation(prog,'aColor'),vp:gl.getUniformLocation(prog,'uVP'),eye:gl.getUniformLocation(prog,'uEye'),time:gl.getUniformLocation(prog,'uTime'),water:gl.getUniformLocation(prog,'uWater'),unlit:gl.getUniformLocation(prog,'uUnlit'),terrain:gl.getUniformLocation(prog,'uTerrain')};
gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.clearColor(.72,.83,.87,1);
function matMul(a,b){const r=new Float32Array(16);for(let c=0;c<4;c++)for(let row=0;row<4;row++)for(let k=0;k<4;k++)r[c*4+row]+=a[k*4+row]*b[c*4+k];return r}
function perspective(fov,aspect,n,f){const s=1/Math.tan(fov/2);return new Float32Array([s/aspect,0,0,0,0,s,0,0,0,0,(f+n)/(n-f),-1,0,0,2*f*n/(n-f),0])}
function orthographic(w,h,n,f){return new Float32Array([2/w,0,0,0,0,2/h,0,0,0,0,-2/(f-n),0,0,0,-(f+n)/(f-n),1])}
function view(eye,target){const z=norm(sub(eye,target)),x=norm(cross([0,1,0],z)),y=cross(z,x);return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,eye),-dot(y,eye),-dot(z,eye),1])}
class Builder{
 constructor(){this.a=[];this.t=[0,0,0,0]}
 group(x,y,z,rot,fn){const old=this.t,c=Math.cos(old[3]),s=Math.sin(old[3]);this.t=[old[0]+x*c+z*s,old[1]+y,old[2]-x*s+z*c,old[3]+rot];fn(this);this.t=old;}
 v(p,n,c){const [x,y,z,rot]=this.t,cs=Math.cos(rot),sn=Math.sin(rot);c=color(c);this.a.push(x+p[0]*cs+p[2]*sn,y+p[1],z-p[0]*sn+p[2]*cs,n[0]*cs+n[2]*sn,n[1],-n[0]*sn+n[2]*cs,c[0],c[1],c[2],c[3]??1)}
 tri(a,b,c,col,n=null){n=n||norm(cross(sub(b,a),sub(c,a)));this.v(a,n,col);this.v(b,n,col);this.v(c,n,col)}
 triColors(a,b,c,ca,cb,cc,n){this.v(a,n,ca);this.v(b,n,cb);this.v(c,n,cc)}
 quad(a,b,c,d,col,n=null){n=n||norm(cross(sub(b,a),sub(c,a)));this.tri(a,b,c,col,n);this.tri(a,c,d,col,n)}
 box(x,y,z,w,h,d,c){const X=x-w/2,Z=z-d/2,W=x+w/2,D=z+d/2,Y=y+h;
 this.quad([X,Y,Z],[X,Y,D],[W,Y,D],[W,Y,Z],tint(c,1.07),[0,1,0]);this.quad([X,y,D],[W,y,D],[W,Y,D],[X,Y,D],c,[0,0,1]);this.quad([W,y,Z],[X,y,Z],[X,Y,Z],[W,Y,Z],tint(c,.93),[0,0,-1]);this.quad([X,y,Z],[X,y,D],[X,Y,D],[X,Y,Z],c,[-1,0,0]);this.quad([W,y,D],[W,y,Z],[W,Y,Z],[W,Y,D],tint(c,.91),[1,0,0]);this.quad([X,y,Z],[W,y,Z],[W,y,D],[X,y,D],tint(c,.7),[0,-1,0]);}
 cyl(x,y,z,r0,r1,h,c,n=8){for(let i=0;i<n;i++){const a=i*TAU/n,b=(i+1)*TAU/n,ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);
 const A=[x+ca*r0,y,z+sa*r0],B=[x+cb*r0,y,z+sb*r0],C=[x+cb*r1,y+h,z+sb*r1],D=[x+ca*r1,y+h,z+sa*r1];
 const col=tint(c,.94+.11*hash(i,n));this.quad(A,D,C,B,col,norm([Math.cos((a+b)/2),(r0-r1)/Math.max(.01,h),Math.sin((a+b)/2)]));if(r1>0)this.tri([x,y+h,z],C,D,tint(c,1.05),[0,1,0]);}}
 ell(x,y,z,rx,ry,rz,c,seg=9,rings=5,jitter=.07){const point=(i,j)=>{const lat=-Math.PI/2+j*Math.PI/rings,a=i*TAU/seg,k=1+jitter*(hash(i%seg,j)-.5);return [x+Math.cos(a)*Math.cos(lat)*rx*k,y+Math.sin(lat)*ry*k,z+Math.sin(a)*Math.cos(lat)*rz*k]};for(let j=0;j<rings;j++)for(let i=0;i<seg;i++){const a=point(i,j),b=point(i+1,j),cc=point(i+1,j+1),d=point(i,j+1),m=[(a[0]+b[0]+cc[0]+d[0])/4-x,(a[1]+b[1]+cc[1]+d[1])/4-y,(a[2]+b[2]+cc[2]+d[2])/4-z];const n=norm([m[0]/(rx*rx),m[1]/(ry*ry),m[2]/(rz*rz)]);this.quad(a,b,cc,d,tint(c,.93+.13*hash(i+8,j+9)),n)}}
 beam(a,b,w,c){const d=sub(b,a),l=Math.hypot(...d);if(l<.001)return;const u=norm(d),r=norm(cross(u,Math.abs(u[1])>.9?[1,0,0]:[0,1,0])),s=cross(u,r),p=(v,i,j)=>v.map((q,k)=>q+w*.5*(i*r[k]+j*s[k]));const v=[p(a,-1,-1),p(a,1,-1),p(a,1,1),p(a,-1,1)],q=[p(b,-1,-1),p(b,1,-1),p(b,1,1),p(b,-1,1)];for(let i=0;i<4;i++){const j=(i+1)%4;this.quad(v[i],v[j],q[j],q[i],c,norm(v[i].map((x,k)=>(x+v[j][k])/2-a[k])))}this.quad(...q,c,u);this.quad(...v,c,u.map(x=>-x));}
}
function buffer(b,usage=gl.STATIC_DRAW){const g=gl.createBuffer(),count=b.a.length/10;gl.bindBuffer(gl.ARRAY_BUFFER,g);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(b.a),usage);b.a.length=0;return {buf:g,count}}
function draw(mesh,water=0,unlit=0,terrainPass=0){if(!mesh.count)return;gl.bindBuffer(gl.ARRAY_BUFFER,mesh.buf);for(const [l,n,off]of [[loc.pos,3,0],[loc.n,3,12],[loc.c,4,24]]){gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,n,gl.FLOAT,false,40,off)}gl.uniform1f(loc.water,water);gl.uniform1f(loc.unlit,unlit);gl.uniform1f(loc.terrain,terrainPass);gl.drawArrays(gl.TRIANGLES,0,mesh.count)}
const terrain=new Builder,world=new Builder,shadows=new Builder,water=new Builder,detail=new Builder,solids=[],noPlant=[];
const riverX=z=>10+2.7*Math.sin(z*.105)+1.4*Math.sin(z*.22),riverWidth=z=>3.9+.4*Math.sin(z*.09);
const riverDist=(x,z)=>Math.abs(x-riverX(z))-riverWidth(z);
const paths=[
 {w:2.0,p:[[-65,3],[-32,3],[-20,2],[-13,2],[-6,3],[2,4],[12,4],[23,4],[34,1],[65,-1]]},
 {w:1.25,p:[[-16,-26],[-17,-15],[-15,-6],[-15,2],[-18,9],[-21,18],[-19,27],[-14,45]]},
 {w:.85,p:[[-15,-5],[-10,-7],[-7,-9]]},
 {w:.85,p:[[-15,2],[-9,9],[-7,12]]},
 {w:.85,p:[[-20,3],[-26,8],[-28,12]]},
 {w:.95,p:[[24,4],[23,-7],[27,-14],[33,-21]]},
 {w:.85,p:[[28,3],[31,12],[27,22],[29,34]]}
];
const pathDist=(x,z)=>{let d=1e9;for(const p of paths)for(let i=1;i<p.p.length;i++){const [a,b]=p.p[i-1],[c,e]=p.p[i],dx=c-a,dz=e-b,t=clamp(((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz),0,1);d=Math.min(d,Math.hypot(x-a-dx*t,z-b-dz*t)-p.w)}return d};
function height(x,z){const broad=.45+.32*Math.sin(x*.17+z*.13)+.29*Math.sin(z*.20-x*.09)+.20*Math.cos(x*.33+z*.21),edge=smooth(27,52,Math.hypot(x*.91,z))*(1.9+1.1*Math.sin(x*.27+z*.14));
 const village=1-smooth(8,21,Math.hypot(x+15,z-2)),land=mix(broad+edge,.42,village*.87),rd=riverDist(x,z);
 const v=mix(-1.45,land,smooth(-1.1,1.5,rd));return v;}
function grassColor(x,z){let n=(Math.sin(x*.30+z*.15)+Math.sin(z*.37-x*.12)*.75+Math.cos(x*.11-z*.09)*.8)/2.55;
 let c=blend('#6b9246','#466d39',smooth(-.4,.75,-n));c=blend(c,'#93a951',smooth(.1,.8,n)*.30);
 const edge=riverDist(x,z),p=pathDist(x,z);if(edge<1.6)c=blend(c,'#b29a63',(1-smooth(-.8,1.6,edge))*.85);
 const path=1-smooth(-.3,.55,p+.21*Math.sin(x*2+z*1.5));c=blend(c,blend('#b49a65','#cdb17a',.4+n*.23),path);return tint(c,.97+hash(Math.floor(x*2),Math.floor(z*2))*.075)}
function groundNormal(x,z){return norm([height(x-.18,z)-height(x+.18,z),.36,height(x,z-.18)-height(x,z+.18)])}
const min=-60,max=60,step=.9;
for(let z=min;z<max-.01;z+=step)for(let x=min;x<max-.01;x+=step){const pts=[[x,height(x,z),z],[x,height(x,z+step),z+step],[x+step,height(x+step,z+step),z+step],[x+step,height(x+step,z),z]],cs=pts.map(p=>grassColor(p[0],p[2])),ns=pts.map(p=>groundNormal(p[0],p[2]));for(const i of [0,1,2,0,2,3])terrain.v(pts[i],ns[i],cs[i])}
for(let z=-60;z<60;z+=.75){const a=riverX(z),b=riverX(z+.75),r=riverWidth(z)+.36,s=riverWidth(z+.75)+.36;water.quad([a-r,-.39,z],[b-s,-.39,z+.75],[b+s,-.39,z+.75],[a+r,-.39,z],blend('#2698a6','#48b3b3',.48+.22*Math.sin(z*.16)),[0,1,0])}
function shadow(x,z,rx,rz,a=.24){const n=20,center=[x,height(x,z)+.11,z],c=[.10,.17,.08,a];for(let i=0;i<n;i++){const u=i*TAU/n,v=(i+1)*TAU/n,A=[x+Math.cos(u)*rx,0,z+Math.sin(u)*rz],B=[x+Math.cos(v)*rx,0,z+Math.sin(v)*rz];A[1]=height(A[0],A[2])+.115;B[1]=height(B[0],B[2])+.115;shadows.triColors(center,A,B,c,[.1,.17,.08,0],[.1,.17,.08,0],[0,1,0])}}
function solidCircle(x,z,r){solids.push({x,z,r});noPlant.push({x,z,r:r+.65})}
function house(x,z,w,d,roof,rot=0){const y=height(x,z),h=2.8+rand()*.45,top=h+1.85,wall='#e1c795',wood='#735037',stone='#979085';
 noPlant.push({x,z,r:Math.hypot(w,d)*.58+1.1});solids.push({x,z,w:w*.5,d:d*.5,rot});shadow(x+1.0,z-.5,w*.9,d*.9,.38);
 world.group(x,y,z,rot,b=>{
  b.box(0,-.17,0,w+.30,.49,d+.25,stone);
  for(let i=0;i<Math.floor(w/.7);i++){const xx=-w/2+.38+i*.7;b.box(xx,-.04,d/2+.14,.65,.27,.11,pick(['#94897b','#b2aa95','#8b8d7f']))}
  b.box(0,.29,0,w,h-.29,d,wall);
  const a=[-w/2-.28,h,-d/2-.30],bb=[w/2+.28,h,-d/2-.30],c=[0,top,-d/2-.30],A=[-w/2-.28,h,d/2+.30],B=[w/2+.28,h,d/2+.30],C=[0,top,d/2+.30];
  b.tri([-w/2,h,d/2],[w/2,h,d/2],[0,top-.10,d/2],wall,[0,0,1]);b.tri([-w/2,h,-d/2],[0,top-.10,-d/2],[w/2,h,-d/2],wall,[0,0,-1]);
  b.quad(a,A,C,c,tint(roof,.92),norm([-1,1,0]));b.quad(c,C,B,bb,roof,norm([1,1,0]));
  const tileC=[tint(roof,.80),roof,tint(roof,1.11),tint(roof,1.20),tint(roof,.91)];
  const half=w/2+.28,len=d+.56,rows=6,cols=Math.ceil(len/.53);
  for(let side of [-1,1])for(let row=0;row<rows;row++){const u=row/rows,v=(row+1)/rows+0.013,x0=side*u*half,x1=side*v*half,y0=top-u*(top-h)+.06,y1=top-v*(top-h)+.06;
    for(let i=0;i<cols;i++){const z0=-len/2+i*len/cols+(row%2?.13:0),z1=Math.min(len/2,z0+len/cols-.018);if(z1<=z0)continue;const zz=Math.max(-len/2,z0),col=pick(tileC);b.quad([x0,y0,zz],[x0,y0,z1],[x1,y1,z1],[x1,y1,zz],col,norm([side*.66,.85,0]));b.beam([x1,y1-.008,zz],[x1,y1-.008,z1],.035,tint(col,.67));}}
  b.beam(c,C,.16,tint(roof,.79));for(let s of [-1,1]){b.beam([s*(w/2+.28),h,d/2+.32],[0,top,d/2+.32],.17,'#614531');b.beam([s*(w/2+.28),h,-d/2-.32],[0,top,-d/2-.32],.17,'#614531');}
  for(let s of [-1,1]){b.box(s*(w/2-.09),.25,d/2+.06,.19,h-.23,.16,wood);b.box(s*(w/2-.09),.25,-d/2-.06,.19,h-.23,.16,wood)}
  b.box(0,h-.19,d/2+.07,w,.19,.16,wood);b.box(0,.37,d/2+.07,w,.14,.12,wood);
  b.beam([-w/2+.15,h-.18,d/2+.11],[-w/2+1.1,.55,d/2+.11],.12,wood);b.beam([w/2-.15,h-.18,d/2+.11],[w/2-1.1,.55,d/2+.11],.12,wood);b.beam([0,h,d/2+.09],[0,top-.20,d/2+.09],.16,wood);
  const doorW=Math.min(1.02,w*.24),doorH=1.85;
  b.box(0,.40,d/2+.12,doorW+.25,doorH+.11,.15,wood);b.box(0,.43,d/2+.23,doorW,doorH,.13,'#936139');
  for(let i=1;i<5;i++)b.box(-doorW/2+i*doorW/5,.46,d/2+.31,.022,doorH-.08,.014,'#694726');
  b.box(.28,1.27,d/2+.35,.11,.08,.09,'#dfba57');b.box(0,.12,d/2+.44,doorW+.46,.17,.72,'#b1aa91');
  const wx=Math.min(w*.28,1.42),wy=1.32;
  for(let s of [-1,1]){b.box(s*wx,wy-.1,d/2+.11,.90,.96,.14,wood);b.box(s*wx,wy,d/2+.20,.66,.72,.045,'#f3db8e');b.box(s*wx,wy,d/2+.24,.07,.72,.08,wood);b.box(s*wx,wy+.33,d/2+.24,.66,.065,.08,wood);b.box(s*wx,wy-.13,d/2+.22,1.04,.12,.25,'#9b7952');}
  b.box(0,h+.25,d/2+.13,.53,.58,.10,wood);b.box(0,h+.33,d/2+.20,.36,.38,.04,'#f7cf80');
  for(let s of [-1,1]){b.box(s*(w/2+.08),.33,0,.16,h-.34,.17,wood);b.box(s*(w/2+.09),h-.27,0,.17,.18,d,wood);}
  for(let side of [-1,1]){for(let zz of [-d*.25,d*.25]){const xx=side*(w/2+.07);b.box(xx,1.24,zz,.12,.88,.79,wood);b.box(xx+side*.075,1.34,zz,.05,.65,.56,'#e6c77e');b.box(xx+side*.11,1.34,zz,.08,.65,.065,wood);b.box(xx+side*.11,1.65,zz,.08,.065,.56,wood);b.box(xx+side*.12,1.20,zz,.27,.11,.93,'#9b7952');}
   b.box(side*(w/2+.07),.38,0,.13,.14,d,wood);
  }
  b.box(0,.35,-d/2-.07,w,.14,.12,wood);b.box(0,h-.19,-d/2-.07,w,.19,.16,wood);
  for(let side of [-1,1]){b.box(side*wx,wy-.1,-d/2-.11,.83,.90,.12,wood);b.box(side*wx,wy,-d/2-.19,.63,.69,.045,'#f1cb77');b.box(side*wx,wy,-d/2-.24,.066,.70,.07,wood);b.box(side*wx,wy+.31,-d/2-.24,.63,.065,.07,wood);}
  b.box(w*.23,top-.62,-d*.20,.72,1.12,.68,'#b3a493');b.box(w*.23,top+.48,-d*.20,.89,.16,.85,'#d7c8aa');b.box(w*.23,top+.64,-d*.20,.54,.07,.52,'#4e493e');
 });
}
function tree(x,z,type='oak',scale=1){const y=height(x,z);if(riverDist(x,z)<.68||pathDist(x,z)<.65)return;const r=type==='pine'?1.5*scale:2.2*scale;noPlant.push({x,z,r:r*.75});solidCircle(x,z,.43*scale);shadow(x+.7*scale,z-.35*scale,r*1.2,r*.83,.32);
 world.group(x,y,z,rand()*TAU,b=>{if(type==='pine'){
  b.cyl(0,0,0,.28*scale,.18*scale,3.8*scale,'#806044',7);const cols=['#3c7040','#4b8449','#5a9653','#76a75e'];for(let i=0;i<4;i++){const a=i*.89*scale,y1=(.77+i*.92)*scale,r0=(1.61-i*.30)*scale;b.cyl(0,y1,0,r0,.08*scale,(2.25-i*.18)*scale,cols[i],8);}
 }else{
  b.cyl(0,0,0,.47*scale,.29*scale,2.25*scale,'#815336',7);
  for(let i=0;i<5;i++){const a=i*TAU/5,dx=Math.cos(a)*.78*scale,dz=Math.sin(a)*.78*scale;b.beam([0,1.1*scale,0],[dx,2.42*scale,dz],.25*scale,'#815837');b.beam([0,.30*scale,0],[dx*.7,.04,dz*.7],.16*scale,'#765031');}
  const colors=type==='gold'?['#9d9b40','#c3bd4d','#d5ca65']:['#4b7f3b','#649a45','#88ac55'];
  for(let i=0;i<6;i++){let a=i*TAU/6;b.ell(Math.cos(a)*.92*scale,(2.70+.14*Math.sin(i))*scale,Math.sin(a)*.92*scale,1.22*scale,1.12*scale,1.2*scale,pick(colors),8,4,.2)}
  b.ell(0,3.45*scale,0,1.26*scale,1.13*scale,1.13*scale,colors[2],9,5,.15);
 }});
}
function rock(x,z,s=.65){const y=height(x,z);world.ell(x,y+s*.33,z,s,s*.66,s*.8,pick(['#9b9e8a','#888e83','#a6a99a']),6,3,.4);world.ell(x-.15*s,y+s*.60,z+.2*s,s*.63,s*.15,s*.38,'#71874a',6,3,.15);shadow(x+.2,z,s*1.1,s*.8,.18);if(s>.9)solidCircle(x,z,s*.72)}
function fence(x,z,len,rot=0){const n=Math.max(2,Math.round(len/2)),gap=len/n,c=Math.cos(rot),s=Math.sin(rot);world.group(x,height(x,z),z,rot,b=>{for(let i=0;i<=n;i++){const px=-len/2+i*gap,yy=height(x+px*c,z-px*s)-height(x,z);b.box(px,yy,-.02,.16,1.08,.18,'#8e653e');b.box(px,yy+1.07,-.02,.23,.09,.24,'#b28a56');}for(let i=0;i<n;i++){const u=-len/2+i*gap,v=u+gap,ya=height(x+u*c,z-u*s)-height(x,z),yb=height(x+v*c,z-v*s)-height(x,z);for(let yy of [.40,.79])b.beam([u,ya+yy,0],[v,yb+yy,0],.105,'#a07948');}});solids.push({x,z,w:len/2,d:.11,rot})}
function bush(x,z,r=.65){const y=height(x,z),c=pick(['#628d37','#719e44','#83a54b']);for(let i=0;i<4;i++){const a=i*TAU/4;world.ell(x+Math.sin(a)*r*.35,y+r*.43,z+Math.cos(a)*r*.35,r*.70,r*.55,r*.70,tint(c,.93+i*.045),7,3,.12)}if(rand()<.4)for(let i=0;i<3;i++){const a=rand()*TAU;world.ell(x+Math.cos(a)*r*.52,y+r*.77,z+Math.sin(a)*r*.52,.085,.075,.085,'#efd57a',5,3)}}
function well(x,z){const y=height(x,z);solidCircle(x,z,1.05);shadow(x+.25,z,.95,.9,.3);world.group(x,y,z,0,b=>{for(let row=0;row<3;row++)for(let j=0;j<10;j++){const a=(j+(row%2)*.5)*TAU/10;b.group(Math.cos(a)*.73,row*.25,Math.sin(a)*.73,-a,b=>b.box(0,0,0,.52,.24,.31,pick(['#a9a197','#8e8f82','#aba99b','#b7ab96'])))}b.cyl(0,.07,0,.58,.58,.05,'#314f4b',12);for(let side of [-1,1])b.box(side*.72,.05,0,.17,2.30,.19,'#78553a');b.beam([-.85,2.27,0],[.85,2.27,0],.17,'#664a35');b.beam([0,2.28,0],[0,1.28,0],.045,'#c7af78');b.cyl(0,.95,0,.21,.23,.34,'#936d42',8);b.cyl(0,.95,0,.23,.23,.035,'#c5c3a9',8);});
}
// A small, authored slice of Emberbrook, its gardens, crossing and woodland.
const houses=[[-21,-5,5.1,4.7,'#ad633b',0],[-8,-8,4.6,4.5,'#527c77',0],[-27,12,5.0,4.4,'#a8663d',Math.PI],[-8,14,4.7,4.4,'#b67b43',Math.PI],[-29,-15,4.0,3.8,'#957851',.12]];
for(const h of houses)house(...h);
well(-9,6.45);
function bridge(){const z=4,x=riverX(z),len=12.4,W=3.55,y=.79;
 world.group(x,y,z,0,b=>{for(let i=0;i<Math.ceil(len/.36);i++){const xx=-len/2+.18+i*.36;b.box(xx,-.17,0,.346,.17,W,pick(['#a58053','#b59262','#9d784a','#c39b69']));}
 for(let s of [-1,1]){b.box(0,-.34,s*(W/2-.23),len,.23,.26,'#6e5038');for(let i=0;i<6;i++){const xx=-len/2+.45+i*(len-.9)/5;
 b.box(xx,-.12,s*(W/2-.10),.19,.88,.20,'#805b3b');b.box(xx,.73,s*(W/2-.10),.27,.09,.27,'#c9a16a');if(i>0){const prev=xx-(len-.9)/5;b.beam([prev,.61,s*(W/2-.10)],[xx,.61,s*(W/2-.10)],.12,'#b08956');}}
 for(let i=0;i<3;i++){const xx=-3.6+i*3.6;b.box(xx,-1.7,s*(W/2-.48),.43,1.52,.46,'#8e8d80');b.box(xx,-1.05,s*(W/2-.48),.58,.22,.59,'#aaa391');}}
 });
 noPlant.push({x,z,r:7});
}
bridge();
// Garden beds, enclosing fences and flowers. A deliberately open gate.
for(let j=0;j<3;j++){const x=-23+j*1.48,z=19,y=height(x,z);world.box(x,y-.04,z,1.12,.12,3.7,'#78553a');
 for(let k=0;k<6;k++){const zz=z-1.42+k*.56,yy=height(x,zz);world.ell(x,yy+.15,zz,.28,.18,.28,j===1?'#83a642':'#537d3a',7,3);for(let n=0;n<3;n++)world.ell(x+(n-1)*.12,yy+.26,zz,.13,.075,.15,j===1?'#dca841':'#a9b953',5,3);}}
fence(-25.3,18.3,5.5,Math.PI/2);fence(-20.0,18.3,5.5,Math.PI/2);fence(-22.65,21.1,5.4);noPlant.push({x:-22.7,z:19,r:4.2});
// Village lanterns, merchant stall and timber seats.
function lantern(x,z){const y=height(x,z);world.group(x,y,z,0,b=>{b.cyl(0,0,0,.13,.095,2.1,'#755633',7);b.beam([0,2.05,0],[.57,2.05,0],.09,'#84603c');b.box(.56,1.61,0,.28,.35,.27,'#e7c976');for(let s of [-1,1])for(let t of [-1,1])b.box(.56+s*.143,1.58,t*.14,.045,.39,.045,'#6b4c32');b.cyl(.56,1.96,0,.22,.06,.21,'#936d43',4);b.box(.56,1.54,0,.36,.065,.35,'#6c4a31')});solidCircle(x,z,.15)}
lantern(-18,.1);lantern(-5,5.8);lantern(24,7.3);
world.group(-18.5,height(-18.5,8),8,0,b=>{for(let xx of [-1.25,1.25])for(let zz of [-.7,.7])b.box(xx,0,zz,.12,2.0,.13,'#845b3b');b.box(0,.66,0,2.65,.18,1.44,'#a67a4c');for(let i=0;i<6;i++){const x=-1.24+i*.41,c=i%2?'#e6d3ac':'#8c5443';b.quad([x,2.05,-.88],[x+.42,2.05,-.88],[x+.42,1.75,.95],[x,1.75,.95],c,[0,1,.25]);b.box(x+.2,1.60,.91,.40,.16,.035,c);for(let j=0;j<2;j++)b.ell(x+.18,1.02,-.40+j*.36,.16,.15,.16,i%2?'#c36143':'#c6af57',6,3);}b.box(0,.15,-.48,2.0,.54,.38,'#8f613b')});solids.push({x:-18.5,z:8,w:1.32,d:.72,rot:0});noPlant.push({x:-18.5,z:8,r:1.9});
function crate(x,z,s=.65){world.group(x,height(x,z),z,rand()*.7,b=>{b.box(0,.03,0,s,s*.86,s,'#ad8050');for(let side of [-1,1]){b.box(side*s*.46,.02,0,.10,s*.9,s+.03,'#70513b');b.box(0,.02,side*s*.46,s,.12,.10,'#78553a');b.box(0,s*.77,side*s*.46,s,.13,.1,'#78553a')}});shadow(x,z,s*.66,s*.6,.22)}
crate(-18,10,.63);crate(-17.3,10.3,.51);crate(-29.5,9.3,.70);
// Reserve the authored camp, loot and the spawn clearing before forest scatter.
const camp={x:28,z:-11},fire={x:30.3,z:-9.0},chests=[{x:-11.35,z:1.0,open:false},{x:25.2,z:5.7,open:false},{x:30.4,z:-10.8,open:false}];
noPlant.push({x:camp.x,z:camp.z,r:2.5},{x:fire.x,z:fire.z,r:1.3},{x:-13.2,z:5.4,r:1.5},...chests.map(c=>({x:c.x,z:c.z,r:1.0})));
// A few carefully planted trees in the village's actual open corners.
for(const [x,z,t,sc] of [[-25,-8,'gold',.98],[-10,-16,'oak',1.0],[-13,17,'gold',.94],[-3,12,'oak',.87],[-32,-1,'oak',1.1],[21,-4,'gold',1.05]])if(pathDist(x,z)>1.05&&!noPlant.some(p=>dist(p.x,p.z,x,z)<p.r+.8))tree(x,z,t,sc);
// Forest edges keep the authored settlement readable.
const freeDecoration=(x,z,r)=>riverDist(x,z)>r*.7+.4&&pathDist(x,z)>r*.65+.25&&!noPlant.some(p=>dist(p.x,p.z,x,z)<p.r+r)&&Math.abs(x)<53&&Math.abs(z)<53;
for(let i=0;i<350;i++){const x=-53+rand()*106,z=-53+rand()*106;const woods=z<-19||z>26||x>26||x<-34;const r=woods?1.5:1.7;if(!freeDecoration(x,z,r)||(!woods&&rand()<.84))continue;tree(x,z,z<-13||rand()<.53?'pine':rand()<.3?'gold':'oak',.74+rand()*.65)}
for(const [x,z,t,s] of [[-25,-9,'gold',1.17],[-12,-17,'oak',1.12],[-12,16,'gold',1.1],[-32,-1,'oak',1.23],[-3,12,'oak',.93],[21,-4,'gold',1.1],[27,8,'oak',1.1],[22,-17,'pine',1.2],[-29,19,'oak',.9]])if(freeDecoration(x,z,1))tree(x,z,t,s)
for(let i=0;i<450;i++){const x=-48+rand()*96,z=-48+rand()*96;if(!freeDecoration(x,z,.60)||rand()<.20)continue;if(i%4===0)rock(x,z,.24+rand()*.65);else bush(x,z,.34+rand()*.55)}
// Tiny ground-cover clusters, flowers and reeds are actual 3D geometry.
for(let i=0;i<2100;i++){const x=-43+rand()*86,z=-43+rand()*86;if(pathDist(x,z)<.27||riverDist(x,z)<.38||noPlant.some(p=>dist(p.x,p.z,x,z)<p.r*.73))continue;const y=height(x,z),s=.16+rand()*.22,c=pick(['#7b9b45','#94a751','#608b3f','#abb85e']);for(let j=0;j<3;j++){const a=rand()*TAU,r=rand()*.16,xx=x+Math.sin(a)*r,zz=z+Math.cos(a)*r,dx=Math.sin(a)*.09,dz=Math.cos(a)*.09;detail.tri([xx-dz,y,zz+dx],[xx+dz,y,zz-dx],[xx+dx,y+s,zz+dz],c,[0,1,0]);}
 if(i%11===0){const fc=pick(['#f4df9c','#efb6c0','#f6e8d4','#c9b0e8']);detail.cyl(x,y,z,.025,.02,s*.85,'#708d43',4);detail.ell(x,y+s*.85,z,.10,.045,.10,fc,5,3);}}
for(let z=-49;z<49;z+=.90+rand()*1.1){if(Math.abs(z-4)<3.0)continue;for(let side of [-1,1]){const x=riverX(z)+side*(riverWidth(z)+.88+rand()*.35);
 const y=height(x,z);for(let k=0;k<6;k++){const a=rand()*TAU,xx=x+Math.cos(a)*.34,zz=z+Math.sin(a)*.34;const y=height(xx,zz);detail.beam([xx,y,zz],[xx+Math.cos(a)*.12,y+.48+rand()*.28,zz+Math.sin(a)*.12],.052,pick(['#8b9b42','#a2ad55','#64843c']));}if(rand()<.4){const xx=riverX(z)+side*(riverWidth(z)-.65);detail.cyl(xx,-.36,z,.25,.25,.025,'#528d56',8);}}}
// Low clustered grasses near the village: more material depth at walking scale.
for(let i=0;i<1300;i++){const x=-34+rand()*65,z=-25+rand()*51;if(pathDist(x,z)<.40||riverDist(x,z)<.9||noPlant.some(p=>dist(p.x,p.z,x,z)<p.r*.73))continue;
 const density=.55+.35*Math.sin(x*.77+z*.37)*Math.cos(z*.64);if(rand()>density)continue;
 const y=height(x,z),s=.20+rand()*.28;for(let j=0;j<5;j++){const a=rand()*TAU,r=rand()*.20,xx=x+Math.sin(a)*r,zz=z+Math.cos(a)*r,dx=Math.sin(a)*.08,dz=Math.cos(a)*.08;detail.tri([xx-dz,y,zz+dx],[xx+dz,y,zz-dx],[xx+dx,y+s,zz+dz],pick(['#68873d','#a7b45a','#819d46','#4e7435']),[0,1,0]);}
 if(i%8===0){const c=pick(['#eece69','#e5b3cf','#eae5c5','#aeb6dc']);detail.ell(x,y+.22,z,.12,.055,.12,c,6,3);}}
// An abandoned camp in the east meadow.
if(riverDist(camp.x,camp.z)>2){
 const x=camp.x,z=camp.z,y=height(x,z);noPlant.push({x,z,r:2.4});solids.push({x,z,w:1.22,d:.83,rot:0});shadow(x+.3,z,.9,1.4,.28);
 world.group(x,y,z,0,b=>{const c='#9c9b52',trim='#d1b883';b.tri([-1.28,0,.9],[-.58,1.7,.9],[0,2.06,.9],c,[0,0,1]);b.quad([-1.28,0,-.9],[-1.28,0,.9],[0,2.06,.9],[0,2.06,-.9],c,[-.85,.54,0]);b.quad([0,2.06,-.9],[0,2.06,.9],[1.28,0,.9],[1.28,0,-.9],'#788648',[.85,.54,0]);b.tri([-1.28,0,-.9],[1.28,0,-.9],[0,2.06,-.9],c,[0,0,-1]);b.tri([-1.28,0,.9],[-.43,0,.91],[0,2.06,.91],trim,[0,0,1]);b.tri([.43,0,.91],[1.28,0,.9],[0,2.06,.91],trim,[0,0,1]);b.tri([-.43,.02,.89],[.43,.02,.89],[0,1.6,.89],'#3b3426',[0,0,1]);for(let z0 of [-.98,.98]){b.beam([-1.4,-.01,z0],[.10,2.18,z0],.13,'#af8654');b.beam([1.4,-.01,z0],[-.10,2.18,z0],.13,'#af8654');}b.box(.76,.035,1.16,.65,.23,.36,'#aa6549');});}
for(let k=0;k<9;k++){const a=k*TAU/9;rock(fire.x+Math.cos(a)*.48,fire.z+Math.sin(a)*.48,.21)}world.beam([fire.x-.34,height(fire.x,fire.z)+.09,fire.z-.18],[fire.x+.34,height(fire.x,fire.z)+.13,fire.z+.18],.15,'#65432e');world.beam([fire.x+.26,height(fire.x,fire.z)+.11,fire.z-.31],[fire.x-.26,height(fire.x,fire.z)+.16,fire.z+.31],.14,'#745039');
// Three discovery chests are deliberately reachable from the paths.
for(const c of chests)shadow(c.x+.13,c.z,.67,.55,.26);
const groundMesh=buffer(terrain),worldMesh=buffer(world),waterMesh=buffer(water),detailMesh=buffer(detail),shadowMesh=buffer(shadows),dynamicMesh={buf:gl.createBuffer(),count:0};
const player={x:-13.2,z:5.4,y:height(-13.2,5.4),yaw:Math.PI,walk:0,v:0,coins:0},keys=new Set,joystick={x:0,y:0,id:null},cam={mode:'iso',yaw:.65,x:player.x,y:player.y,z:player.z};
let running=false,near=null,toastUntil=0,nowSec=0;
function chestArt(b,c){const y=height(c.x,c.z)+.03;
 b.group(c.x,y,c.z,.14,b=>{b.box(0,.04,0,.82,.39,.56,'#9b6033');for(let i=1;i<4;i++)b.box(0,.04+i*.094,.29,.80,.018,.014,'#68472c');for(let s of [-1,1]){b.box(s*.30,.03,0,.09,.43,.60,'#d7a752');b.box(s*.30,.43,0,.095,.03,.62,'#f3c76e');}b.box(0,.32,.305,.15,.15,.045,'#eac160');b.box(0,.35,.335,.04,.055,.022,'#634629');
 if(c.open){const col='#9d6336';b.quad([-.42,.43,-.29],[.42,.43,-.29],[.42,.86,-.52],[-.42,.86,-.52],col,[0,.1,1]);for(let s of [-1,1])b.beam([s*.31,.43,-.29],[s*.31,.86,-.52],.075,'#e1b45c');b.box(0,.405,0,.72,.035,.43,'#5e3a23');b.ell(0,.43,.02,.16,.08,.15,'#d6a64c',6,3);}
 else{b.box(0,.44,0,.84,.14,.56,'#c18a48');b.box(0,.58,0,.73,.11,.44,'#be8140');for(let s of [-1,1])b.box(s*.30,.44,0,.085,.25,.58,'#e5b85e');}});
}
function actor(b,t){const run=player.v>.2,swing=run?Math.sin(player.walk)*.25:0,bob=run?Math.abs(Math.sin(player.walk))*.06:Math.sin(t*2.7)*.016;
 b.group(player.x,player.y+bob,player.z,player.yaw,b=>{
  // Short, readable adventurer proportions; face points +Z.
  for(let s of [-1,1]){const z=s*swing;b.box(s*.16,.07,z,.23,.27,.25,'#4e4b40');b.box(s*.16,.015,z+.05,.25,.13,.33,'#674d38');b.box(s*.16,.29,z,.20,.34,.21,'#344e5b');}
  b.ell(0,.91,0,.36,.43,.25,'#346977',8,5,.02);b.box(0,.66,0,.69,.14,.46,'#6c4930');b.box(0,.68,.255,.16,.14,.05,'#e8bd62');
  const cape='#2e5565';b.quad([-.28,1.19,-.17],[.28,1.19,-.17],[.40,.43,-.28-swing*.18],[-.40,.43,-.28+swing*.18],cape,[0,0,-1]);b.beam([-.34,.49,-.29],[.34,.49,-.29],.045,'#b69b50');
  for(let s of [-1,1]){const z=-s*swing*.72;b.ell(s*.37,1.01,z,.19,.23,.18,'#7899a0',7,4);b.ell(s*.43,.78,z+.022,.13,.20,.13,'#345e69',7,4);b.ell(s*.43,.63,z+.04,.115,.115,.11,'#dbad7b',6,4);}
  b.ell(0,1.44,.015,.29,.32,.26,'#dfb487',10,6,.02);b.ell(0,1.59,-.035,.304,.23,.274,'#79513c',9,5,.06);b.ell(0,1.56,-.17,.29,.25,.17,'#79513c',8,4,.03);
  b.ell(-.11,1.43,.251,.032,.034,.018,'#42362e',6,3);b.ell(.11,1.43,.251,.032,.034,.018,'#42362e',6,3);
  b.box(0,1.22,.13,.38,.09,.24,'#cda95c');b.box(.12,1.15,.22,.12,.15,.045,'#b88f43');
  b.beam([.42,.67,.02],[.47,.40,.27],.09,'#724c33');b.beam([.33,.47,.23],[.59,.48,.23],.065,'#e1b353');b.beam([.47,.46,.24],[.56,.14,.62],.10,'#c2d0cb');b.beam([.50,.40,.31],[.59,.13,.63],.038,'#f3e7d2');
 });
}
function fireArt(b,t){const y=height(fire.x,fire.z)+.1,wig=.08*Math.sin(t*8);b.group(fire.x,y,fire.z,Math.sin(t)*.5,b=>{b.cyl(0,0,0,.26,.025,.63+wig,'#db8437',6);b.cyl(.03,.015,0,.15,0,.45+wig*.6,'#ffe491',6);b.cyl(-.11,0,.05,.10,0,.38-wig,'#edb552',5);});}
function playerGround(x,z){const r=Math.abs(x-riverX(4));if(Math.abs(z-4)<1.70&&r<6.4)return Math.max(height(x,z),.80*smooth(0,1.1,6.5-r));return height(x,z)}
function allowed(x,z){if(Math.abs(x)>39||Math.abs(z)>39)return false;if(riverDist(x,z)<.36&&Math.abs(z-4)>1.42)return false;
 for(const p of solids){if(p.r!==undefined){if(dist(x,z,p.x,p.z)<p.r+.29)return false;}else{const dx=x-p.x,dz=z-p.z,c=Math.cos(p.rot||0),s=Math.sin(p.rot||0),xx=dx*c-dz*s,zz=dx*s+dz*c;if(Math.abs(xx)<p.w+.25&&Math.abs(zz)<p.d+.25)return false;}}return true}
function notify(text){$('toast').textContent=text;$('toast').hidden=false;toastUntil=performance.now()+2400}
function interact(){if(!near||near.open)return;near.open=true;player.coins++;$('loot').textContent=player.coins+' / 3';notify(player.coins===3?'Alla skatterna hittade!':'En skatt hittad!');near=null;$('prompt').hidden=true;}
function mode(m){cam.mode=m;$('iso').classList.toggle('selected',m==='iso');$('third').classList.toggle('selected',m==='third');$('iso').setAttribute('aria-pressed',String(m==='iso'));$('third').setAttribute('aria-pressed',String(m==='third'))}
$('iso').onclick=()=>mode('iso');$('third').onclick=()=>mode('third');$('interact').onclick=interact;
window.addEventListener('keydown',e=>{const key=e.key.toLowerCase();if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright',' ','shift','c','e'].includes(key))e.preventDefault();keys.add(key);if(!e.repeat){if(key==='c')mode(cam.mode==='iso'?'third':'iso');if(key==='e'||key===' ')interact();}});
window.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));window.addEventListener('blur',()=>{keys.clear();running=false;joystick.x=joystick.y=0;$('stick').style.transform='';});
const joy=$('joystick');function touchJoy(e){const rect=joy.getBoundingClientRect(),dx=e.clientX-rect.left-rect.width/2,dy=e.clientY-rect.top-rect.height/2,r=rect.width*.31,n=Math.max(1,Math.hypot(dx,dy)/r);joystick.x=dx/(r*n);joystick.y=-dy/(r*n);$('stick').style.transform='translate('+dx/n+'px,'+dy/n+'px)';}
joy.addEventListener('pointerdown',e=>{joystick.id=e.pointerId;joy.setPointerCapture(e.pointerId);touchJoy(e)});joy.addEventListener('pointermove',e=>{if(joystick.id===e.pointerId)touchJoy(e)});
function releaseJoy(e){if(joystick.id!==e.pointerId)return;joystick.id=null;joystick.x=joystick.y=0;$('stick').style.transform='';}joy.addEventListener('pointerup',releaseJoy);joy.addEventListener('pointercancel',releaseJoy);joy.addEventListener('lostpointercapture',releaseJoy);
const sprint=$('sprint');sprint.addEventListener('pointerdown',e=>{sprint.setPointerCapture(e.pointerId);running=true;sprint.classList.add('active')});for(const ev of ['pointerup','pointercancel','lostpointercapture'])sprint.addEventListener(ev,()=>{running=false;sprint.classList.remove('active')});
let drag=null;canvas.addEventListener('pointerdown',e=>{drag={id:e.pointerId,x:e.clientX};canvas.setPointerCapture(e.pointerId)});
canvas.addEventListener('pointermove',e=>{if(drag?.id===e.pointerId){cam.yaw-= (e.clientX-drag.x)*.006;drag.x=e.clientX}});
for(const event of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(event,e=>{if(drag?.id===e.pointerId)drag=null});
let prev=performance.now(),aspect=1;
function resize(){const dpr=Math.min(devicePixelRatio||1,1.65),w=Math.max(1,Math.floor(canvas.clientWidth*dpr)),h=Math.max(1,Math.floor(canvas.clientHeight*dpr));if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;gl.viewport(0,0,w,h)}aspect=w/h}
function loop(ms){const dt=Math.min(.055,Math.max(0,(ms-prev)/1000));prev=ms;nowSec=ms/1000;resize();
 let dx=(keys.has('d')||keys.has('arrowright')?1:0)-(keys.has('a')||keys.has('arrowleft')?1:0)+joystick.x,dz=(keys.has('w')||keys.has('arrowup')?1:0)-(keys.has('s')||keys.has('arrowdown')?1:0)+joystick.y;
 const magnitude=Math.hypot(dx,dz);if(magnitude>.05){if(magnitude>1){dx/=magnitude;dz/=magnitude;}const speed=running||keys.has('shift')?7.2:4.5,xx=dx*Math.cos(cam.yaw)-dz*Math.sin(cam.yaw),zz=-dx*Math.sin(cam.yaw)-dz*Math.cos(cam.yaw);
 const oldX=player.x,oldZ=player.z;if(allowed(player.x+xx*speed*dt,player.z))player.x+=xx*speed*dt;if(allowed(player.x,player.z+zz*speed*dt))player.z+=zz*speed*dt;
 const actual=dist(oldX,oldZ,player.x,player.z)/Math.max(dt,.001);player.v=actual;player.walk+=dt*(speed===7.2?13:9)*Math.min(1,actual/2);const yaw=Math.atan2(xx,zz);let da=Math.atan2(Math.sin(yaw-player.yaw),Math.cos(yaw-player.yaw));player.yaw+=da*Math.min(1,dt*13);
 }else player.v=0;
 player.y=mix(player.y,playerGround(player.x,player.z),Math.min(1,dt*18));
 near=chests.find(c=>!c.open&&dist(player.x,player.z,c.x,c.z)<2.05)||null;$('prompt').hidden=!near;$('interact').disabled=!near;
 if(ms>toastUntil)$('toast').hidden=true;
 const place=player.x>riverX(player.z)+4?'Willowbank':player.z<-17?'Whisperwood':'Emberbrook';if($('place').textContent!==place)$('place').textContent=place;
 const k=1-Math.exp(-dt*9);cam.x=mix(cam.x,player.x,k);cam.y=mix(cam.y,player.y,k);cam.z=mix(cam.z,player.z,k);
 let eye,target,proj;const sy=Math.sin(cam.yaw),cy=Math.cos(cam.yaw);
 if(cam.mode==='iso'){const h=aspect<.8?28:27.5;eye=[cam.x+sy*24,cam.y+27,cam.z+cy*24];target=[cam.x,cam.y+.30,cam.z];proj=orthographic(h*aspect,h,.2,160);}
 else{const range=6.7;eye=[cam.x+sy*range,cam.y+4.0,cam.z+cy*range];eye[1]=Math.max(eye[1],height(eye[0],eye[2])+2.0);target=[cam.x-sy*2.0,cam.y+1.12,cam.z-cy*2.0];proj=perspective(Math.PI*(aspect<.8?.38:.31),aspect,.12,160);}
 gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(prog);gl.uniformMatrix4fv(loc.vp,false,matMul(proj,view(eye,target)));gl.uniform3fv(loc.eye,eye);gl.uniform1f(loc.time,nowSec);
 draw(groundMesh,0,0,1);draw(waterMesh,1);
 gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);draw(shadowMesh,0,1);gl.depthMask(true);gl.disable(gl.BLEND);
 draw(worldMesh);draw(detailMesh);
 const b=new Builder;for(const c of chests)chestArt(b,c);actor(b,nowSec);fireArt(b,nowSec);gl.bindBuffer(gl.ARRAY_BUFFER,dynamicMesh.buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(b.a),gl.DYNAMIC_DRAW);dynamicMesh.count=b.a.length/10;draw(dynamicMesh);
 // A small real contact shadow for the moving character, sampled at their feet.
 const sh=new Builder;const p=[player.x,playerGround(player.x,player.z)+.035,player.z],cc=[.11,.16,.10,.34],clear=[.11,.16,.10,0];for(let i=0;i<16;i++){const a=i*TAU/16,c=(i+1)*TAU/16;sh.triColors(p,[p[0]+Math.cos(a)*.55,p[1],p[2]+Math.sin(a)*.42],[p[0]+Math.cos(c)*.55,p[1],p[2]+Math.sin(c)*.42],cc,clear,clear,[0,1,0])}
 if(cam.mode==='iso'){const gold=[.93,.79,.43,.78];for(let i=0;i<32;i++){const a=i*TAU/32,c=(i+1)*TAU/32,ring=(ang,r)=>[p[0]+Math.cos(ang)*r,p[1]+.065,p[2]+Math.sin(ang)*r];sh.quad(ring(a,.58),ring(c,.58),ring(c,.64),ring(a,.64),gold,[0,1,0]);}}
 gl.bindBuffer(gl.ARRAY_BUFFER,dynamicMesh.buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(sh.a),gl.DYNAMIC_DRAW);dynamicMesh.count=sh.a.length/10;gl.enable(gl.BLEND);gl.depthMask(false);draw(dynamicMesh,0,1);gl.depthMask(true);gl.disable(gl.BLEND);
 requestAnimationFrame(loop);
}
window.addEventListener('resize',resize);
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();$('error').hidden=false});
// Read-only runtime diagnostics used in the prototype's automated checks.
window.valley3D=Object.freeze({get state(){return {x:player.x,z:player.z,mode:cam.mode,treasures:player.coins,near:!!near,vertices:groundMesh.count+worldMesh.count+detailMesh.count+waterMesh.count}},get world(){return {chests:chests.map(c=>({x:c.x,z:c.z})),solids:solids.length}},canWalk:(x,z)=>allowed(x,z)});
resize();requestAnimationFrame(loop);
})();
