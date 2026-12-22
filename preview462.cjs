const {createCanvas,loadImage}=require('@napi-rs/canvas'),vm=require('vm'),fs=require('fs'),assert=require('assert');
(async()=>{
 const textureData=new Map,objects=[];
 const atlas=await loadImage('valley-atlas.webp'),terrain=await loadImage('valley-terrain.webp');textureData.set('valley-terrain',{getSourceImage:()=>terrain});const biomes=await loadImage('valley-biomes.webp');textureData.set('valley-biomes',{getSourceImage:()=>biomes});
 const cliff=await loadImage('valley-cliff.webp');textureData.set('valley-cliff',{getSourceImage:()=>cliff});const frames=new Map;const regionAtlas=await loadImage('valley-regions.webp');textureData.set('valley-regions',{image:regionAtlas,getSourceImage:()=>regionAtlas,has:k=>frames.has(k),add:(k,n,x,y,w,h)=>frames.set(k,[x,y,w,h])});
 const mosswatch=await loadImage('valley-mosswatch.webp');textureData.set('valley-mosswatch',{image:mosswatch,getSourceImage:()=>mosswatch,has:k=>frames.has(k),add:(k,n,x,y,w,h)=>frames.set(k,[x,y,w,h])});
 const details=await loadImage('valley-mosswatch-details.webp');textureData.set('valley-mosswatch-details',{image:details,getSourceImage:()=>details,has:k=>frames.has(k),add:(k,n,x,y,w,h)=>frames.set(k,[x,y,w,h])});
 const outskirts=await loadImage('valley-mosswatch-outskirts.webp');textureData.set('valley-mosswatch-outskirts',{image:outskirts,getSourceImage:()=>outskirts,has:k=>frames.has(k),add:(k,n,x,y,w,h)=>frames.set(k,[x,y,w,h])});
 const lifeAtlas=await loadImage('valley-life.webp');textureData.set('valley-life',{image:lifeAtlas,getSourceImage:()=>lifeAtlas,has:k=>frames.has(k),add:(k,n,x,y,w,h)=>frames.set(k,[x,y,w,h])});
 for(const key of ['valley-village-props','valley-farm','valley-village-ground','valley-buildings','valley-mosswatch-variety','valley-mosswatch-floor','valley-whisperwood-tree','valley-whisperwood-hill','valley-whisperwood-trees','valley-whisperwood-props','valley-whisperwood-water','valley-whisperwood-homes','valley-whisperwood-rabbits']){const image=await loadImage(key+'.webp');textureData.set(key,{image,getSourceImage:()=>image,has:k=>frames.has(k),add:(k,n,x,y,w,h)=>frames.set(k,[x,y,w,h])});}
 textureData.set('valley-atlas',{image:atlas,getSourceImage:()=>atlas,has:k=>frames.has(k),add:(k,n,x,y,w,h)=>frames.set(k,[x,y,w,h])});
 const flameAtlas=await loadImage('valley-royal-flames.webp');textureData.set('valley-royal-flames',{image:flameAtlas,getSourceImage:()=>flameAtlas,has:k=>frames.has(k),add:(k,n,x,y,w,h)=>frames.set(k,[x,y,w,h])});
 const royal=await loadImage('valley-royal-props.webp');textureData.set('valley-royal-props',{image:royal,getSourceImage:()=>royal,has:k=>frames.has(k),add:(k,n,x,y,w,h)=>frames.set(k,[x,y,w,h])});
 const monument=await loadImage('valley-monument.webp');textureData.set('valley-monument',{image:monument,getSourceImage:()=>monument,has:k=>frames.has(k),add:(k,n,x,y,w,h)=>frames.set(k,[x,y,w,h])});
 const bridge=await loadImage('valley-grand-bridge.webp');textureData.set('valley-grand-bridge',{image:bridge,getSourceImage:()=>bridge});
 const textures={exists:k=>textureData.has(k),get:k=>textureData.get(k),addCanvas:(k,image)=>textureData.set(k,{image,getSourceImage:()=>image,has:n=>frames.has(n),add:(n,i,x,y,w,h)=>frames.set(n,[x,y,w,h])})};
 function image(x,y,key,frame){let o={x,y,key,frame,depth:0,alpha:1,rotation:0,ox:.5,oy:.5,
  setMask(mask){this.mask=mask;return this;},setOrigin(a,b){this.ox=a;this.oy=b??a;return this;},setDisplaySize(w,h){this.w=w;this.h=h;return this;},setDepth(d){this.depth=d;return this;},setPosition(x,y){this.x=x;this.y=y;return this;},setAlpha(a){this.alpha=a;return this;},setFlipX(f){this.flipX=f;return this;},setFrame(f){this.frame=f;return this;},setTexture(k){assert(textureData.has(k));this.key=k;return this;},setRotation(r){this.rotation=r;return this;}
 };objects.push(o);return o;}
 const graphics=()=>{const o={depth:0,commands:[],setDepth(d){this.depth=d;return this},clear(){this.commands=[]},fillStyle(c,a=1){this.fill=[c,a]},fillCircle(x,y,r){this.commands.push(['ellipse',this.fill,x,y,r*2,r*2])},fillEllipse(x,y,w,h){this.commands.push(['ellipse',this.fill,x,y,w,h])},fillTriangle(...p){this.commands.push(['tri',this.fill,...p])},lineStyle(w,c,a=1){this.stroke=[c,a,w]},strokeEllipse(){},lineBetween(...p){this.commands.push(['line',this.stroke,...p])}};objects.push(o);return o;};
 const currents=[],poolLayers=[];const scene={textures,make:{graphics(){return {fillStyle(){},fillPoints(p){this.poly=p;},createGeometryMask(){return {poly:this.poly}}}}},add:{image,graphics,tileSprite(x,y,w,h,key){const o=image(x,y,key).setDisplaySize(w,h);(key==='valley-current'?currents:poolLayers).push(o);return o;}}};
 const cx=vm.createContext({document:{createElement:()=>createCanvas(1,1)},Math,Map,console});
 vm.runInContext(fs.readFileSync('world-art.js','utf8'),cx);cx.scene=scene;const s=fs.readFileSync('game.js','utf8');vm.runInContext(s.slice(0,s.indexOf('let engine;')),cx);const layout=cx.layout=vm.runInContext('makeValleyLayout()',cx);const art=vm.runInContext('ValleyArt.create(scene,layout)',cx);
 assert(art);assert.equal(frames.size,152);assert.equal([...textureData.keys()].filter(k=>k.startsWith('valley-ground-')).length,4);assert([...textureData.entries()].filter(([k])=>k.startsWith('valley-ground-')).every(([k,t])=>t.image.width===1800&&t.image.height===1800));
 fs.writeFileSync('bridge462-projected.png',textureData.get('valley-bridge-projected').image.toBuffer('image/png'));
 for(let i=0;i<8;i++){const a=i*Math.PI/4,x=1800+Math.cos(a)*72,y=1800+Math.sin(a)*72,c={x,y,art:art.chestArt(x,y),g:graphics(),opened:i===3,items:[{}]};art.drawChest(c,i===2);}
 for(let i=0;i<4;i++){const a=Math.PI/4+i*Math.PI/2;art.pillar(1800+Math.cos(a)*144,1800+Math.sin(a)*144);}
 for(const s of vm.runInContext('monumentStations(1800)',cx))if(s.kind==='fire')art.torch(s.x,s.y,s.phase);else art.monumentBanner(s.x,s.y,s.phase);
 for(const z of layout.covers)art.coverPatch(z);
 for(const [i,t] of layout.trees.entries())art.tree(t.x,t.y,i,t);
 for(const h of layout.houses)art.house(h.x,h.y,h.w,h.h,h.i,h.style);
 for(const d of layout.ambient)art.ambient(d);
 for(const p of layout.landmarks)art.landmark(p);
 for(const f of layout.farms)for(const p of f.parts)art.farmPart(p);
 for(const c of layout.outerChests){c.art=art.chestArt(c.x,c.y);c.g=graphics();c.items=[{}];art.drawChest(c,false);}
 assert.equal(objects.filter(o=>o.frame==='castleGate').length,1);assert(objects.filter(o=>o.frame==='castleSideWest').length>=1);assert(objects.filter(o=>o.frame==='castleRubble').length>=10);assert.equal(objects.filter(o=>o.frame==='ruinCottage').length,1);assert.equal(objects.filter(o=>o.frame==='ruinGuardhouse').length,1);for(const n of ['ruinChapel','ruinRoofless','ruinForge','ruinMill'])assert.equal(objects.filter(o=>o.frame===n).length,1);assert(objects.filter(o=>o.key==='valley-mist').length>=54);assert(objects.filter(o=>o.frame==='castleFern').length>=22);assert.equal(objects.filter(o=>o.frame==='castleRune').length,2);const royalFlags=objects.filter(o=>o.key==='valley-royal-banner');assert.equal(royalFlags.length,4);assert.equal(objects.filter(o=>o.key==='valley-royal-flames').length,4);assert.equal(objects.filter(o=>o.key==='valley-iron-dawn').length,4);assert.equal(objects.filter(o=>o.frame==='royalTerminal').length,2);art.update(500,{x:1800,y:1800});const r0=royalFlags.map(o=>o.frame);art.update(1500,{x:1800,y:1800});assert(royalFlags.some((o,i)=>o.frame!==r0[i]));const flags=objects.filter(o=>o.key==='valley-banner-cloth');assert(flags.length>=8, 'expected at least two poles and tower pennant');
 art.update(1000,{x:730,y:1800});const flagState=flags.map(o=>[o.frame,o.x,o.y]);art.update(1800,{x:730,y:1800});assert(flags.some((o,i)=>o.frame!==flagState[i][0]));assert(flags.every((o,i)=>o.x===flagState[i][1]&&o.y===flagState[i][2]));
 art.update(1000,{x:2505,y:1953});const before=currents[0].tilePositionY;art.update(2123,{x:2505,y:1953});assert.equal(currents.length,4);assert(Math.abs(currents[0].tilePositionY-before)<6);assert(currents.every(o=>[808,850].includes(o.h)&&o.mask.poly.length>100&&o.w>180));assert.equal(objects.filter(o=>o.key==='valley-bridge-back-wet').length,1);assert.equal(objects.filter(o=>o.key==='valley-bridge-footings').length,1);assert.equal(objects.filter(o=>o.key==='valley-bridge-front').length,1);assert.equal(objects.filter(o=>o.key==='valley-causeway-front').length,1);assert.equal(objects.filter(o=>o.key==='valley-causeway-back').length,1);assert.equal(objects.filter(o=>o.key==='valley-east-causeway-front').length,1);assert.equal(objects.filter(o=>o.key==='valley-east-causeway-back').length,1);
 const dry=textureData.get('valley-bridge-projected').image.getContext('2d').getImageData(0,0,720,560).data,front=textureData.get('valley-bridge-front').image.getContext('2d').getImageData(0,0,720,560).data,back=textureData.get('valley-bridge-back-wet').image.getContext('2d').getImageData(0,0,720,560).data;
 let wetPixels=0,dryPixels=0;
 for(let y=0;y<560;y++)for(let x=0;x<720;x++){const i=(y*720+x)*4+3;if(dry[i]<250)continue;if(y>465&&front[i]>0&&front[i]<200)wetPixels++;if(y>235&&y<295&&Math.max(front[i],back[i])>=250)dryPixels++;}
 assert(wetPixels>2500,'expected genuinely translucent submerged pier masonry');assert(dryPixels>20000,'dry deck must stay opaque');

  // render a representative viewport using only the actual shipped assets & ground canvas.
 for(const [file,W,H,scale,tx,ty] of [['world462-grove.png',1200,850,.65,425,0],['world462-sanctuary.png',980,800,1.02,870,0],['world462-hamlet.png',980,780,1.3,440,210],['world462-steps.png',850,750,1.3,1050,390],['world462-spring.png',610,690,1.3,900,610],['world462-east.png',500,630,1.1,1750,420],['world457-castle.png',890,920,1,355,2475],['world457-realm.png',960,825,.68,0,2390],['world457-west.png',500,750,1.05,20,2730],['world457-south.png',500,750,1,457,2880],['world457-bridge.png',1320,680,1.00,1540,1470]]){
 art.update(4570,file==='world457-castle.png'?{x:800,y:3260}:file==='world462-hamlet.png'?{x:785,y:705}:{x:tx+W/scale/2,y:ty+H/scale/2});
 const c=createCanvas(W,H),g=c.getContext('2d');g.scale(scale,scale);g.translate(-tx,-ty);
 for(const o of objects.sort((a,b)=>a.depth-b.depth)){
  if(o.commands){for(const [kind,style,...p] of o.commands){if(!style)continue;g.save();g.globalAlpha=style[1]??1;g.fillStyle=g.strokeStyle='#'+style[0].toString(16).padStart(6,'0');g.beginPath();if(kind==='ellipse'){g.ellipse(p[0],p[1],p[2]/2,p[3]/2,0,0,Math.PI*2);g.fill();}else if(kind==='tri'){g.moveTo(p[0],p[1]);g.lineTo(p[2],p[3]);g.lineTo(p[4],p[5]);g.closePath();g.fill();}else{g.lineWidth=style[2];g.moveTo(p[0],p[1]);g.lineTo(p[2],p[3]);g.stroke();}g.restore();}continue;}
  const tex=textureData.get(o.key);const f=o.frame?frames.get(o.frame):[0,0,tex.image.width,tex.image.height],w=o.w||f[2],h=o.h||f[3];
  g.save();g.translate(o.x,o.y);g.rotate(o.rotation);if(o.flipX)g.scale(-1,1);g.globalAlpha=o.alpha;
  if(currents.includes(o)||poolLayers.includes(o)){if(o.mask){g.beginPath();o.mask.poly.forEach((p,i)=>i?g.lineTo(p.x-o.x,p.y-o.y):g.moveTo(p.x-o.x,p.y-o.y));g.closePath();g.clip();}g.fillStyle=g.createPattern(tex.image,'repeat');g.translate(-o.tilePositionX||0,-o.tilePositionY||0);g.fillRect(-w*o.ox+(o.tilePositionX||0),-h*o.oy+(o.tilePositionY||0),w,h);}
  else g.drawImage(tex.image,...f,-w*o.ox,-h*o.oy,w,h);g.restore();
 }
 fs.writeFileSync(file,c.toBuffer('image/png'));
 }
  const glows=objects.filter(o=>o.key==='valley-magic-glow');
 const sacred=layout.whisperwood.hero,heroArt=objects.find(o=>o.key==='valley-whisperwood-tree');
 const hollowFront={x:sacred.x+10,y:sacred.y-122};
 art.update(4000,hollowFront);assert.equal(heroArt.alpha,1,'tree faded in front of hollow');assert(heroArt.depth<3.1+hollowFront.y*.00015,'tree hides approaching player');
 art.update(4033,{x:sacred.x+10,y:sacred.y-225});assert(heroArt.alpha<1&&heroArt.depth>3.1+(sacred.y-225)*.00015,'tree fails to fade behind trunk');
 const seated=textureData.get('valley-whisperwood-homes-seated').image.getContext('2d').getImageData(5,5,400,238).data;
 const origCanvas=createCanvas(400,238),origCtx=origCanvas.getContext('2d');origCtx.drawImage(textureData.get('valley-whisperwood-homes').image,5,5,400,238,0,0,400,238);
 const original=origCtx.getImageData(0,0,400,238).data;let softened=0;
 for(let y=0;y<238;y++)for(let x=0;x<400;x++){const k=(y*400+x)*4+3;if(y<133)assert.equal(seated[k],original[k],'roof was faded');else if(seated[k]<original[k])softened++;}
 assert(softened>150,'house ground edge not feathered');
 const lanterns=objects.filter(o=>o.frame==='groveLantern');assert(lanterns.length>=7);
 assert.equal(objects.filter(o=>o.key==='valley-whisperwood-tree').length,1);assert(objects.filter(o=>o.key==='valley-whisperwood-homes-seated').length>=3);const rabbits=objects.filter(o=>o.key==='valley-whisperwood-rabbits');assert(rabbits.length>=10);art.update(1800,{x:800,y:560});const state=rabbits.map(o=>[o.frame,o.x,o.y]);art.update(2440,{x:800,y:560});assert(rabbits.some((o,i)=>o.frame!==state[i][0]&&o.x!==state[i][1]));
 assert.equal(objects.filter(o=>o.frame==='groveWaterfall').length,1);
 assert.equal(objects.filter(o=>o.frame==='groveFootbridge').length,1);
 art.update(4110,{x:1450,y:380});const lr=lanterns.map(o=>o.rotation);art.update(4890,{x:1450,y:380});assert(lanterns.some((o,i)=>o.rotation!==lr[i]));
 const trees=objects.filter(o=>['oak','goldoak','pine','groveOak','groveFir','groveBirch','groveBlossom'].includes(o.frame));
 assert(glows.length>3);art.update(5000,{x:1580,y:620});
 const lightBefore=glows.map(o=>o.alpha),rotBefore=trees.map(o=>o.rotation);
 art.update(5810,{x:1580,y:620});assert(glows.some((o,i)=>o.alpha>0&&o.alpha!==lightBefore[i]));assert(trees.some((o,i)=>Math.abs(o.rotation||0)>.001&&o.rotation!==rotBefore[i]));
 art.update(6140,{x:3500,y:1600});assert(glows.every(o=>o.alpha===0));
 const mist=objects.filter(o=>o.key==='valley-mist');assert(mist.length>=54);
 art.update(7000,{x:800,y:2950});const mistBefore=mist.map(o=>o.x);art.update(8000,{x:800,y:2950});assert(mist.some((o,i)=>o.alpha>0&&o.x!==mistBefore[i]));
 art.update(9000,{x:3500,y:1800});assert(mist.filter(o=>o.depth===2.45).every(o=>o.alpha===0));
 const lava=objects.filter(o=>o.key==='valley-lava-light'),lamps=objects.filter(o=>o.key==='valley-warm-ground'),lilies=objects.filter(o=>o.frame==='lilies');
 assert.equal(lava.length,2);assert.equal(poolLayers.length,5);assert(poolLayers.every(o=>o.mask.poly.length>=20));const flow=poolLayers.map(o=>o.tilePositionX);art.update(9900,{x:3070,y:540});assert(poolLayers.some((o,i)=>o.tilePositionX!==flow[i]));assert(lamps.length>=7);assert(lilies.length>=8);
 art.update(10000,{x:3070,y:540});const glowBefore=lava.map(o=>o.alpha);art.update(11200,{x:3070,y:540});assert(lava.some((o,i)=>o.alpha>0&&o.alpha!==glowBefore[i]));
 art.update(12000,{x:730,y:1800});assert(lamps.some(o=>o.alpha>0));assert(lava.every(o=>o.alpha===0));
 const map=createCanvas(720,720),mini=createCanvas(100,100),ui={worldMapCanvas:map,miniMapCanvas:mini};
 cx.$=id=>ui[id];cx.mapScene={valleyLayout:layout,textures,valleyArt:art,player:{x:3060,y:3040},worldMapOpen:true};
 vm.runInContext('mapScene.worldMapBase=makeWorldMapBase(mapScene);drawWorldMap(mapScene,100,true)',cx);
 fs.writeFileSync('world462-atlas.png',map.toBuffer('image/png'));
 console.log('PASS 152 atlas frames, baked 3600x3600 chunked world, all objects render, depth/fade/water/fire update',objects.length);
})();
