/* The Fallen Valley — original 2.5D world assets, independent of collision/gameplay. */
const ValleyArt=(()=>{
  const frames={"oak":[12,8,200,207],"goldoak":[243,9,185,206],"pine":[489,9,142,206],"grass":[681,23,206,177],"pillar":[59,233,105,206],"closed":[233,246,206,180],"open":[472,233,175,206],"brazier":[700,233,167,206],"house":[11,457,202,206],"house2":[239,457,194,206],"rock":[457,489,206,141],"bush":[681,483,206,154]};
  const regionFrames={"arch":[5,15,245,225],"wall":[262,62,244,132],"well":[536,5,207,245],"stall":[6,268,244,232],"crystals":[262,278,244,212],"shrine":[517,262,245,243]};
  const buildingFrames={"guildHall":[5,5,487,502],"smithy":[517,5,502,441],"farmhouse":[5,517,502,455],"barn":[517,517,502,404]};
  const villageFrames={"watchtower":[2,6,339,506],"blueStall":[386,193,380,319]};
  const farmFrames={"soilBed":[3,3,186,121],"cabbage":[195,3,186,163],"carrot":[387,3,179,186],"wheat":[579,3,176,186],"fenceH":[3,195,186,103],"fenceV":[195,195,47,186],"gate":[387,195,186,118],"hayBale":[579,195,186,144],"crate":[3,387,186,176],"barrel":[195,387,140,186],"wateringCan":[387,387,186,167],"scarecrow":[579,387,154,186]};
  const lifeFrames={"lamp":[69,6,117,244],"basalt":[262,25,244,205],"deadTree":[519,6,241,244],"mossLog":[6,282,244,203],"lilies":[262,287,244,193],"torch":[592,262,95,244]};
  const mosswatchFrames={castleGate:[7,0,660,540],castleWall:[678,177,626,353],castleRune:[117,550,404,599],castleCorner:[646,636,643,495]};
  const mosswatchDetailFrames={castleSideWest:[153,11,281,629],castleSideEast:[880,7,251,635],castleRubble:[12,758,613,403],castleFern:[669,756,633,416]};
  const mosswatchOutskirtsFrames={ruinCottage:[6,10,665,520],ruinGuardhouse:[691,7,609,523],ruinShrine:[126,646,375,482],ruinDeadOak:[565,554,735,598]};
  const mosswatchVarietyFrames={"ruinForge":[5,5,446,336],"ruinChapel":[461,5,307,446],"ruinRoofless":[5,461,446,248],"ruinMill":[461,461,446,307]};
  const groveTreeFrames={"groveOak":[5,5,414,337],"groveFir":[429,5,308,414],"groveBirch":[5,429,280,414],"groveBlossom":[429,429,414,299]};
  const grovePropFrames={"groveFern":[5,5,246,198],"groveFlowers":[261,5,246,213],"groveMushrooms":[517,5,246,240],"groveLog":[5,261,246,140],"groveBoulder":[261,261,246,236],"groveStump":[517,261,246,184],"groveStone":[5,517,246,242],"groveLantern":[261,517,95,246],"groveGrass":[517,517,246,194]};
  const lilyFrames={"houses":{"lilyStiltA":[6,10,378,369],"lilyStiltB":[396,17,378,356],"lilyCottage":[786,25,378,340],"lilyManor":[6,409,378,351],"lilyMill":[396,419,378,331],"lilyShrine":[786,409,378,352]},"props":{"lilyBoat":[6,31,258,208],"lilyPier":[276,78,258,113],"lilyRopeBridge":[546,81,258,108],"lilyStoneBridge":[816,74,258,122],"lilyNetRack":[6,296,258,217],"lilyBarrels":[276,312,258,185],"lilyFishingTable":[546,310,258,190],"lilyLantern":[873,276,144,258],"lilyWall":[6,609,258,132],"lilyColumn":[314,546,182,258],"lilyGazebo":[558,546,234,258],"lilyFountain":[816,572,258,205]},"nature":{"lilyCherry":[6,42,278,206],"lilyCherryPale":[296,31,278,227],"lilyWillow":[586,27,278,236],"lilyBirch":[883,10,264,269],"lilyReeds":[6,325,278,220],"lilyPadsPink":[296,362,278,146],"lilyPadsWhite":[586,365,278,139],"lilyPinkFlowers":[876,349,278,172],"lilyWildFlowers":[6,636,278,178],"lilyRockFern":[296,645,278,159],"lilyShoreRocks":[586,647,278,156],"lilyLog":[876,652,278,146],"lilyPetalCarpet":[6,935,278,159],"lilyPinkShrub":[296,923,278,183],"lilyHeron":[642,901,166,227],"lilyFrog":[894,943,242,143]},"shore":{"lilyShoreSlab":[6,59,268,162],"lilyCliff":[286,15,268,249],"lilyArcRocks":[566,62,268,155],"lilyMossStones":[846,53,268,174],"lilySteps":[6,324,268,191],"lilyPetals":[286,334,268,171],"lilyPadsSmall":[566,337,268,165],"lilyWaterWeed":[846,306,268,228],"lilyGroundcover":[6,609,268,181],"lilySubmerged":[286,595,268,210],"lilyStairs":[566,589,268,221],"lilyPebbles":[846,591,268,217]},"expansion":{"lilyRoseCottage":[356,12,338,326],"lilyFlowerCottage":[706,16,338,317],"lilyGarden":[6,420,338,210],"lilyFlowerCart":[356,403,338,244],"lilyFishShed":[706,379,338,291]}};
  const cinderBuildingFrames={"cinderMine":[7,20,286,260],"cinderHut":[307,19,286,261],"cinderCart":[607,16,286,268],"cinderRail":[907,80,286,139],"cinderBridge":[7,385,286,130],"cinderWall":[307,367,286,166],"cinderPillar":[652,307,195,286],"cinderBrazier":[964,307,172,286],"cinderArch":[7,639,286,221],"cinderSupplies":[307,624,286,252],"cinderAnvil":[607,645,286,210],"cinderBanner":[957,607,186,286]};
  const cinderNatureFrames={"cinderBoulder":[7,28,256,213],"cinderFracture":[277,30,256,209],"cinderObsidian":[547,21,256,227],"cinderAsh":[817,34,256,202],"cinderEmberCrystal":[7,294,256,221],"cinderFissure":[277,312,256,185],"cinderDeadTree":[547,281,256,247],"cinderDryShrub":[821,310,247,190],"cinderVent":[7,550,256,250],"cinderLavaRock":[277,582,256,186],"cinderBasalt":[547,566,256,218],"cinderRustGrass":[817,574,256,202],"cinderCharredLog":[7,844,256,201],"cinderRubble":[277,848,256,193],"cinderSulphur":[547,840,256,210],"cinderScorchedEarth":[817,846,256,198]};
  const groveHomeFrames={"groveBurrowA":[5,5,400,238],"groveBurrowB":[415,5,400,281],"groveRootShed":[5,415,400,316],"groveRootArch":[415,415,400,224]};
  const discoveryFrames={"discoveryTent":[7,10,286,280],"discoveryFire":[307,38,286,224],"discoveryCart":[607,31,286,237],"discoveryFence":[7,351,286,198],"discoveryRune":[322,307,255,286],"discoverySupplies":[607,339,286,221],"fox":[7,620,286,259],"deer":[326,607,247,286],"boar":[607,609,286,282]};
  const fantasyDiscoveryFrames={"discoveryTent":[7,8,286,283],"fox":[307,49,286,202],"deer":[37,307,226,286],"boar":[307,326,286,247]};
  const groveRabbitFrames={"rabbit0":[5,5,203,240],"rabbit1":[255,5,240,216],"rabbit2":[5,255,240,160],"rabbit3":[255,255,240,201]};
  const groveWaterFrames={"groveWaterfall":[5,5,330,286],"groveBank":[345,5,330,186],"groveFootbridge":[5,345,330,195],"groveLilies":[345,345,330,149]};
  const mosswatchFloorFrames={"cobbles":[5,5,226,203],"leaves":[241,5,226,195],"slate":[477,5,226,188],"moss":[5,241,226,205],"paving":[241,241,226,200],"boards":[477,241,226,191],"mushrooms":[5,477,226,213],"roots":[241,477,226,200],"masonry":[477,477,226,202]};
  const defaultSize=3600,defaultCenter=1800,defaultRiver=2450,defaultBridges=[850,1800,2750];
  const canvas=(w,h=w)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
  function random(seed=714){return ()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;};}
  const choice=(r,a)=>a[Math.floor(r()*a.length)];
  function ellipse(g,x,y,w,h,color){g.fillStyle=color;g.beginPath();g.ellipse(x,y,w,h,0,0,Math.PI*2);g.fill();}
  function circle(g,x,y,r,color){ellipse(g,x,y,r,r,color);}
  function soft(g,x,y,r,inner,outer='rgba(0,0,0,0)'){
    const a=g.createRadialGradient(x,y,0,x,y,r);a.addColorStop(0,inner);a.addColorStop(1,outer);
    circle(g,x,y,r,a);
  }
  function line(g,x1,y1,x2,y2,c,w=1){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();}
  function slab(g,x,y,w,h,r,palette){
    const c=choice(r,palette);g.fillStyle='#575448';g.fillRect(x,y,w,h);
    g.fillStyle=c;g.fillRect(x+1,y+1,w-2,h-2);
    line(g,x+2,y+2,x+w-2,y+2,'rgba(255,244,204,.42)',1.3);
    line(g,x+2,y+2,x+2,y+h-2,'rgba(255,244,204,.22)');
    line(g,x+2,y+h-2,x+w-1,y+h-2,'rgba(53,45,34,.5)',1.1);
    if(r()<.25)line(g,x+w*.58,y+1,x+w*.38,y+h*.55,'rgba(77,68,53,.38)',.75);
    if(r()<.18){g.fillStyle='rgba(102,128,63,.32)';g.fillRect(x+1,y+h-4,2+r()*w*.4,2);}
  }
  // Mirror the small material tiles at their edges to avoid abrupt visible seams.
  function materialTile(img,col,row,tile){
    if(!img)return null;
    const c=canvas(tile*2),ctx=c.getContext('2d'),n=img.width/2,m=img.height/2;
    for(let j=0;j<2;j++)for(let i=0;i<2;i++){
      ctx.save();ctx.translate(i*tile+(i?tile:0),j*tile+(j?tile:0));ctx.scale(i?-1:1,j?-1:1);
      ctx.drawImage(img,col*n+1,row*m+1,n-2,m-2,0,0,tile,tile);ctx.restore();
    }
    return c;
  }
  function material(g,img,col,row,tile){const c=materialTile(img,col,row,tile);return c?g.createPattern(c,'repeat'):null;}
  // Weathered materials use world-stable, softly irregular alpha edges.
  const smooth01=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v);};
  function edgeNoise(x,y){return .49*Math.sin(x*.047+y*.023)+.31*Math.sin(y*.086-x*.037)+.20*Math.sin(x*.153+y*.117);}
  function maskCanvas(w,h,sampler){
    const c=canvas(w,h),a=c.getContext('2d'),im=a.createImageData(w,h);
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const i=(y*w+x)*4;im.data[i]=im.data[i+1]=im.data[i+2]=255;im.data[i+3]=255*Math.max(0,Math.min(1,sampler((x+.5)/w,(y+.5)/h)));
    }
    a.putImageData(im,0,0);return c;
  }
  function softenTownMask(c,q){
    // Only the occupied town extent is scanned. Core stones stay opaque;
    // moss breaks up the half-transparent shoulders, not the walkable centre.
    const a=c.getContext('2d'),x0=Math.max(0,-q.x),y0=Math.max(0,1180-q.y),w=Math.min(c.width-x0,1480-q.x-x0),h=Math.min(c.height-y0,2520-q.y-y0);
    if(w<=0||h<=0)return;
    const im=a.getImageData(x0,y0,w,h),d=im.data;
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const i=(y*w+x)*4+3,v=d[i]/255;
      if(v<=0||v>=.995)continue;
      const n=edgeNoise(q.x+x+x0,q.y+y+y0);
      d[i]=255*smooth01(v+(n*.37-.075)*4*v*(1-v));
    }
    a.putImageData(im,x0,y0);
  }
  // Extend the *actual* painted road from the plate's edges at the same
  // world scale. Its edge pixels and courses meet without a second texture
  // drawn over them; only the outer fringe blends into the surrounding world.
  function extendVillageRoad(g,plate,img,side,center){
    const scale=plate.w/730,sw=img.width/730,sh=img.height/730;
    const west=side==='west',edge=west?plate.x:plate.x+plate.w,span=Math.round(155*scale);
    const sx=west?0:730-155,sy=338,sourceH=73,wy=plate.y+sy*scale;
    const x0=west?0:Math.floor(edge-span*.74),x1=west?Math.ceil(edge+span*.74):Math.ceil(edge+span*1.04);
    const w=x1-x0,h=Math.ceil(sourceH*scale),strip=canvas(w,h),a=strip.getContext('2d');
    // Reflect only the short extension outside the art. Within the original
    // art, draw the same strip at the same exact world coordinates.
    for(let i=-2;i<=2;i++){
      const left=edge+i*span-x0;
      if(left>=w||left+span<=0)continue;
      const flip=west?(i%2!==0):(i%2===0);
      a.save();a.translate(left+(flip?span:0),0);a.scale(flip?-1:1,1);
      a.drawImage(img,sx*sw,sy*sh,155*sw,sourceH*sh,0,0,span,h);a.restore();
    }
    const mask=maskCanvas(Math.ceil(w/2),Math.ceil(h/2),(u,v)=>{
      const x=x0+u*w,y=wy+v*h,n=edgeNoise(x,y),fringe=18+7*n;
      const across=Math.min(smooth01(v*h/fringe),smooth01((1-v)*h/fringe));
      const along=west?1-smooth01((x-edge-45)/(span*.74-45)):
        Math.min(smooth01((x-x0)/Math.max(1,edge-x0-28)),1-smooth01((x-edge-78)/(span*1.04-78)));
      return across*along;
    });
    a.globalCompositeOperation='destination-in';a.drawImage(mask,0,0,w,h);
    g.drawImage(strip,x0,wy,w,h);mask.width=1;mask.height=1;strip.width=1;strip.height=1;
  }
  // Quilted small cobblestones cut from the same through-road. The old
  // round plaza crop made the new side of town look like another biome.
  function villagePavingTile(img,scale){
    const sw=img.width/730,sh=img.height/730,patchW=126,patchH=48,stepX=112,stepY=40;
    const cols=4,rows=5,w=cols*stepX,h=rows*stepY,c=canvas(w,h),a=c.getContext('2d'),rng=random(43970);
    const samples=[[4,355,92,35],[96,355,92,35],[554,355,92,35],[635,355,92,35]];
    // First opaque base. Each broad source patch then overlaps the adjoining
    // stones with a short feather band rather than visibly mirrored rosettes.
    for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
      const [x,y,ww,hh]=samples[(i+2*j)%samples.length];
      a.drawImage(img,x*sw,y*sh,ww*sw,hh*sh,i*stepX,j*stepY,stepX,stepY);
    }
    for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
      const [x,y,ww,hh]=samples[Math.floor(rng()*samples.length)],p=canvas(patchW,patchH),b=p.getContext('2d');
      b.drawImage(img,x*sw,y*sh,ww*sw,hh*sh,0,0,patchW,patchH);
      const m=maskCanvas(63,24,(u,v)=>Math.min(smooth01(u*patchW/9),smooth01((1-u)*patchW/9),smooth01(v*patchH/6),smooth01((1-v)*patchH/6)));
      b.globalCompositeOperation='destination-in';b.drawImage(m,0,0,patchW,patchH);
      for(const dx of [-w,0,w])for(const dy of [-h,0,h])a.drawImage(p,i*stepX-7+dx,j*stepY-4+dy);
      m.width=1;m.height=1;p.width=1;p.height=1;
    }
    return c;
  }
  // The market uses the same palette as the original circular plaza, but
  // with varied, smaller flat stones rather than repetitive brick courses.
  function villageMarketTile(img){
    const sw=img.width/730,sh=img.height/730,w=420,h=280,stepX=84,stepY=56,c=canvas(w,h),a=c.getContext('2d'),rng=random(44012);
    const samples=[[280,355,95,64],[358,350,95,64],[290,393,95,64],[365,392,95,64],[310,369,95,64]];
    for(let j=0;j<5;j++)for(let i=0;i<5;i++){
      const [x,y,ww,hh]=samples[(i*3+j*2)%samples.length];
      a.drawImage(img,x*sw,y*sh,ww*sw,hh*sh,i*stepX,j*stepY,stepX,stepY);
    }
    for(let j=0;j<5;j++)for(let i=0;i<5;i++){
      const [x,y,ww,hh]=samples[Math.floor(rng()*samples.length)],pw=stepX+19,ph=stepY+15,p=canvas(pw,ph),b=p.getContext('2d');
      b.drawImage(img,x*sw,y*sh,ww*sw,hh*sh,0,0,pw,ph);
      const m=maskCanvas(52,36,(u,v)=>Math.min(smooth01(u*pw/12),smooth01((1-u)*pw/12),smooth01(v*ph/9),smooth01((1-v)*ph/9)));
      b.globalCompositeOperation='destination-in';b.drawImage(m,0,0,pw,ph);
      for(const dx of [-w,0,w])for(const dy of [-h,0,h])a.drawImage(p,i*stepX-9+dx,j*stepY-7+dy);
      m.width=1;m.height=1;p.width=1;p.height=1;
    }
    return c;
  }
  // Rasterize UV coordinates following the eased centreline, NOT world X/Y.
  // Stone rows bend with the road and advance continuously through its turns.
  function curvedPaving(path,tileData,q,junctions=[]){
    const pts=path.points,curve=[pts[0]],length=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]);
    for(let i=1;i<pts.length-1;i++){
      const [a,b,c]=pts.slice(i-1,i+2),d1=length(a,b),d2=length(b,c);
      if(d1<.001||d2<.001)continue;
      const r=Math.min(23,d1*.38,d2*.38),u=[b[0]+(a[0]-b[0])*r/d1,b[1]+(a[1]-b[1])*r/d1],v=[b[0]+(c[0]-b[0])*r/d2,b[1]+(c[1]-b[1])*r/d2];
      curve.push(u);
      for(let j=1;j<=5;j++){const t=j/5,z=1-t;curve.push([z*z*u[0]+2*z*t*b[0]+t*t*v[0],z*z*u[1]+2*z*t*b[1]+t*t*v[1]]);}
    }
    curve.push(pts[pts.length-1]);
    const radius=path.width/2+25,x0=Math.max(q.x,Math.floor(Math.min(...curve.map(p=>p[0]))-radius)),y0=Math.max(q.y,Math.floor(Math.min(...curve.map(p=>p[1]))-radius));
    const x1=Math.min(q.x+q.w,Math.ceil(Math.max(...curve.map(p=>p[0]))+radius)),y1=Math.min(q.y+q.h,Math.ceil(Math.max(...curve.map(p=>p[1]))+radius));
    const w=x1-x0,h=y1-y0;if(w<=0||h<=0)return null;
    const c=canvas(w,h),g=c.getContext('2d'),d=g.createImageData(w,h),dist=new Float32Array(w*h).fill(Infinity),uu=new Float32Array(w*h),vv=new Float32Array(w*h);let total=0;
    for(let i=1;i<curve.length;i++){
      const a=curve[i-1],b=curve[i],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.sqrt(dx*dx+dy*dy);
      if(l<.001)continue;
      const minX=Math.max(x0,Math.floor(Math.min(a[0],b[0])-radius)),maxX=Math.min(x1,Math.ceil(Math.max(a[0],b[0])+radius)),minY=Math.max(y0,Math.floor(Math.min(a[1],b[1])-radius)),maxY=Math.min(y1,Math.ceil(Math.max(a[1],b[1])+radius));
      const nx=dx/l,ny=dy/l;
      for(let y=minY;y<maxY;y++)for(let x=minX;x<maxX;x++){
        const px=x+.5-a[0],py=y+.5-a[1],along=Math.max(0,Math.min(l,px*nx+py*ny)),ex=px-along*nx,ey=py-along*ny,j=(y-y0)*w+x-x0,v=ex*ex+ey*ey;
        if(v<dist[j]){dist[j]=v;uu[j]=total+along;vv[j]=px*-ny+py*nx;}
      }
      total+=l;
    }
    const tw=tileData.width,th=tileData.height,pix=tileData.data,wrap=(v,n)=>((v%n)+n)%n,rows=path.width*.5;
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const j=y*w+x,ds=dist[j];if(ds>radius*radius)continue;
      const u=uu[j],v=vv[j],n=edgeNoise(x+x0,y+y0),dd=Math.sqrt(ds),core=rows-7;
      let a=(1-smooth01((dd-core)/(27+5*n)))*(path.fadeStart?smooth01(u/(path.fadeStart+14)):1)*(path.fadeEnd?smooth01((total-u)/(path.fadeEnd+12)):1);
      for(const [jx,jy] of junctions){const dsq=(x+x0-jx)**2+(y+y0-jy)**2;if(dsq<83**2)a*=smooth01((Math.sqrt(dsq)-18+(n-.5)*5)/60);}
      if(a<=.001)continue;
      // Bilinear sampling: avoid jagged diagonal columns on curved courses.
      const tx=wrap(u+path.points[0][0]*.37,tw),ty=wrap(v+th*.47+path.points[0][1]*.09,th),ix=Math.floor(tx),iy=Math.floor(ty),fx=tx-ix,fy=ty-iy,i0=(iy*tw+ix)*4,i1=(iy*tw+(ix+1)%tw)*4,i2=(((iy+1)%th)*tw+ix)*4,i3=(((iy+1)%th)*tw+(ix+1)%tw)*4,k=j*4;
      for(let k2=0;k2<3;k2++)d.data[k+k2]=(pix[i0+k2]*(1-fx)+pix[i1+k2]*fx)*(1-fy)+(pix[i2+k2]*(1-fx)+pix[i3+k2]*fx)*fy;
      d.data[k+3]=255*a;
    }
    g.putImageData(d,0,0);return {canvas:c,x:x0,y:y0};
  }
  // Shared world-space river sample rows. Compatibility fallback for old preview layouts.
  function getRiver(layout){
    if(layout?.riverPlan)return layout.riverPlan;
    const size=layout?.size||defaultSize,R=layout?.river||defaultRiver;
    const decks=(layout?.bridges||defaultBridges).map(y=>({y,left:R,right:R+110,half:42}));
    const rows=[{y:0,left:R,right:R+110},{y:size,left:R,right:R+110}],segments=[];
    let a=0;for(const d of decks){segments.push({a,b:d.y-d.half});a=d.y+d.half;}segments.push({a,b:size});
    return {rows,decks,segments};
  }
  function bankAt(plan,y){
    const rows=plan.rows;
    if(y<=rows[0].y)return rows[0];if(y>=rows[rows.length-1].y)return rows[rows.length-1];
    let lo=0,hi=rows.length-1;
    while(hi-lo>1){let i=(lo+hi)>>1;if(rows[i].y<=y)lo=i;else hi=i;}
    const a=rows[lo],b=rows[hi],t=(y-a.y)/(b.y-a.y);
    return {y,left:a.left+(b.left-a.left)*t,right:a.right+(b.right-a.right)*t};
  }
  function riverRows(plan,a,b){return [bankAt(plan,a),...plan.rows.filter(r=>r.y>a&&r.y<b),bankAt(plan,b)];}
  function riverPolygon(rows,inset=0){
    return rows.map(r=>({x:r.left+inset,y:r.y})).concat(rows.slice().reverse().map(r=>({x:r.right-inset,y:r.y})));
  }
  function riverTrace(g,rows,inset=0){
    const poly=riverPolygon(rows,inset);g.beginPath();poly.forEach((p,i)=>i?g.lineTo(p.x,p.y):g.moveTo(p.x,p.y));g.closePath();
  }
  // Render the vertical cliff faces between the collision lip and the
  // recessed water level. Its uneven geometry and painted rock are all
  // deterministic world-space features, continuous across ground chunks.
  function bankFacePath(g,top,bottom,side,a=0,b=1){
    const at=(i,t)=>top[i][side]+(bottom[i][side]-top[i][side])*t;
    g.beginPath();top.forEach((p,i)=>i?g.lineTo(at(i,a),p.y):g.moveTo(at(i,a),p.y));
    for(let i=top.length-1;i>=0;i--)g.lineTo(at(i,b),top[i].y);g.closePath();
  }
  // Mirrored edge sampling prevents hard repeating seams in the stylized
  // rock face without squeezing the original stone scale.
  function cliffRepeat(source,tile){
    const c=canvas(tile*2),g=c.getContext('2d');
    for(let y=0;y<2;y++)for(let x=0;x<2;x++){
      g.save();g.translate((x+(x?1:0))*tile,(y+(y?1:0))*tile);
      g.scale(x?-1:1,y?-1:1);g.drawImage(source,0,0,tile,tile);g.restore();
    }
    return c;
  }
  function drawRiverCliffs(g,plan,cliff,size,minX,maxX){
    const top=plan.rows,bottom=plan.waterRows||top;
    const rr=random(44681);
    let rockPattern=null;
    if(cliff)rockPattern=g.createPattern(cliffRepeat(cliff,320),'repeat');
    for(const side of ['left','right']){
      const sign=side==='left'?1:-1;
      g.save();bankFacePath(g,top,bottom,side);g.clip();
      g.fillStyle='#777b63';g.fillRect(minX,0,maxX-minX,size);
      if(rockPattern){g.fillStyle=rockPattern;g.fillRect(minX,0,maxX-minX,size);}
      g.fillStyle=side==='left'?'rgba(26,42,37,.11)':'rgba(24,41,38,.24)';g.fillRect(minX,0,maxX-minX,size);
      // Narrow darker bands toward the wet foot create a convincing drop;
      // the upper lip retains subtle warm sunlight and moss.
      for(let j=1;j<=7;j++){
        bankFacePath(g,top,bottom,side,j/8,1);
        g.fillStyle='rgba(12,31,34,.079)';g.fill();
      }
      bankFacePath(g,top,bottom,side,0,.15);g.fillStyle='rgba(194,192,128,.29)';g.fill();
      for(let y=4;y<size;y+=13+rr()*22){
        const t=bankAt(plan,y),r=bankAt({rows:bottom},y),a=t[side],b=r[side],w=Math.abs(b-a);
        if(w<5)continue;
        // Irregular individual ledges and fractured planes in the existing
        // mossy stone texture, never a repeated brick retaining wall.
        const z=8+rr()*16;
        g.beginPath();g.moveTo(a+sign*2,y-z*.55);g.lineTo(a+(b-a)*.53,y-z*.4);g.lineTo(b-sign*2,y+z*.13);g.lineTo(a+(b-a)*.46,y+z*.42);g.lineTo(a+sign*2,y+z*.32);g.closePath();
        g.fillStyle=rr()<.5?'rgba(188,174,128,.18)':'rgba(22,42,38,.23)';g.fill();
        line(g,a+sign*2,y-z*.55,a+(b-a)*.53,y-z*.4,'rgba(226,215,164,.27)',1.2);
        line(g,a+(b-a)*.53,y-z*.4,b-sign*2,y+z*.13,'rgba(19,33,32,.40)',1.3);
      }
      g.restore();
      // Scattered moss on the upper edge and deep contact shadow at the foot.
      for(let y=10;y<size;y+=9+rr()*14){
        const t=bankAt(plan,y),x=t[side];
        if(rr()<.76)soft(g,x-sign*(1+rr()*4),y,6+rr()*6,rr()<.5?'rgba(78,116,43,.78)':'rgba(143,154,70,.52)');
      }
    }
  }
  // The original bridge sprite is projected to the game's road width.
  // Widen the top walking surface while preserving the original masonry,
  // arch and banners. The ends remain at the same elevation and road centre.
  function bridgePlate(source,terrain){
    const W=720,H=560,c=canvas(W,H),g=c.getContext('2d'),sw=source.width,sh=source.height;
    const px=2.6,baseY=H*.49;
    for(let i=0;i<W;i+=2){
      const u=(i+1)/W,sx=i/W*sw,ww=Math.min(2,W-i),srcW=ww/W*sw;
      const hump=Math.sin(Math.PI*u),center=sh*(.466-.073*hump),a=center-sh*.074,b=center+sh*.074;
      const mid=baseY-7*px*hump,top=mid-26*px,bottom=mid+26*px;
      const scale=W/sw;
      g.drawImage(source,sx,0,srcW,a,i,top-a*scale,ww,a*scale);
      g.drawImage(source,sx,a,srcW,b-a,i,top,ww,bottom-top);
      g.drawImage(source,sx,b,srcW,sh-b,i,bottom,ww,(sh-b)*scale);
    }
    // Blend a true top-down stone material into the broad upper surface,
    // keeping the radial original pavers, pillars and pennants around it.
    // This avoids excessive vertical stretching of the painted pavement.
    if(terrain){
      const texture=materialTile(terrain,1,0,126),layer=canvas(W,H),a=layer.getContext('2d');
      a.fillStyle=a.createPattern(texture,'repeat');a.fillRect(0,0,W,H);
      a.fillStyle='rgba(205,174,113,.22)';a.fillRect(0,0,W,H);
      const mask=maskCanvas(W,H,(u,v)=>{
        const mid=baseY-7*px*Math.sin(Math.PI*u),top=mid-26*px,bottom=mid+26*px,y=v*H;
        const across=Math.max(
          Math.min(smooth01((u-.35)/.035),smooth01((.735-u)/.035)),
          Math.min(smooth01((u-.012)/.023),smooth01((.138-u)/.023)),
          Math.min(smooth01((u-.88)/.023),smooth01((.988-u)/.023)));
        const along=Math.min(smooth01((y-top-16)/15),smooth01((bottom-11-y)/15));
        return across*along*.24;
      });
      a.globalCompositeOperation='destination-in';a.drawImage(mask,0,0);g.drawImage(layer,0,0);
    }
    return c;
  }
  // The near parapet is a separate depth-sorted cutout. The hero walks
  // on the deck behind the near railing instead of appearing on top of it.
  function bridgeFrontPlate(source){
    const c=canvas(source.width,source.height),g=c.getContext('2d'),W=c.width,H=c.height;
    g.drawImage(source,0,0);g.globalCompositeOperation='destination-in';
    g.beginPath();
    for(let i=0;i<=100;i++){const u=i/100,y=H*(.600-.047*Math.sin(Math.PI*u));i?g.lineTo(u*W,y):g.moveTo(u*W,y);}
    g.lineTo(W,H);g.lineTo(0,H);g.closePath();
    // Only the masonry of the two closest pillar bases, not the floor or
    // rear pennants, can occlude a character on the deck.
    for(const u of [.225,.765]){
      g.moveTo((u-.027)*W,H*.485);g.lineTo((u+.024)*W,H*.485);
      g.lineTo((u+.038)*W,H*.62);g.lineTo((u-.039)*W,H*.62);g.closePath();
    }
    g.fillStyle='#fff';g.fill();g.globalCompositeOperation='source-over';return c;
  }
  function waterline(d,worldX){
    const t=(worldX-d.westMouth)/d.artW;
    return d.y+88+3.1*Math.cos((t<.5?t-.225:t-.765)*32);
  }
  function submergedMasonry(image,d,floor,x0,y0,w,h,footing=false){
    const c=canvas(image.width,image.height),g=c.getContext('2d');g.drawImage(image,0,0);
    const im=g.getImageData(0,0,c.width,c.height),px=im.data;
    const dx=w/c.width,dy=h/c.height;
    for(let j=0;j<c.height;j++){
      const y=y0+(j+.5)*dy,b=bankAt(floor,y);
      for(let i=0;i<c.width;i++){
        const k=(j*c.width+i)*4;if(!px[k+3])continue;
        const x=x0+(i+.5)*dx,inside=Math.min(x-b.left,b.right-x);
        if(inside<=0)continue;
        const shore=smooth01(inside/7);
        // The cliff and stone area under the river are seen *through*
        // the flowing water, while the top of each pier remains dry.
        const level=waterline(d,x);
        const wet=footing?shore*.92:shore*smooth01((y-level+5)/13);
        const deep=footing?shore*smooth01(inside/25):shore*smooth01((y-level)/24);
        if(wet<=0)continue;
        const c0=.47*wet+.25*deep;
        px[k]=Math.round(px[k]*(1-c0)+22*c0);
        px[k+1]=Math.round(px[k+1]*(1-c0)+(footing?118:87)*c0);
        px[k+2]=Math.round(px[k+2]*(1-c0)+(footing?128:103)*c0);
        // Actual animated river remains behind the transparent foundation.
        px[k+3]=Math.round(px[k+3]*(1-(footing?.34*wet+.56*deep:.24*wet+.48*deep)));
      }
    }
    g.putImageData(im,0,0);return c;
  }
  function lilyWetBridge(source,frame,p,plan){
    const c=canvas(frame[2],frame[3]),g=c.getContext('2d');g.drawImage(source,...frame,0,0,c.width,c.height);
    const im=g.getImageData(0,0,c.width,c.height),px=im.data,rs={rows:plan.waterRows||plan.rows},is=plan.lily?.islandRows;
    for(let j=0;j<c.height;j++){
      const v=(j+.5)/c.height,wy=p.y-p.h+v*p.h,b=bankAt(rs,wy);
      const wetStart=p.waterHouse?.88:.69,wetSpan=p.waterHouse?.095:.13,deepStart=p.waterHouse?.93:.78,deepSpan=p.waterHouse?.07:.19;
      if(v<wetStart)continue;
      const island=is&&wy>=is[0].y&&wy<=is.at(-1).y?bankAt({rows:is},wy):null;
      for(let i=0;i<c.width;i++){
        const k=(j*c.width+i)*4;if(!px[k+3])continue;
        const wx=p.x-p.w/2+(i+.5)*p.w/c.width;
        const inner=Math.min(wx-b.left,b.right-wx),dist=island?Math.max(island.left-wx,wx-island.right):100;
        if(inner<=0||dist<=0)continue;
        const shore=smooth01(Math.min(inner,dist)/9),wet=shore*smooth01((v-wetStart)/wetSpan),deep=shore*smooth01((v-deepStart)/deepSpan);
        const tint=.57*wet+.17*deep;
        px[k]=Math.round(px[k]*(1-tint)+21*tint);px[k+1]=Math.round(px[k+1]*(1-tint)+124*tint);px[k+2]=Math.round(px[k+2]*(1-tint)+137*tint);
        px[k+3]=Math.round(px[k+3]*(1-(p.waterHouse?.12:.19)*wet-(p.waterHouse?.29:.46)*deep));
      }
    }
    g.putImageData(im,0,0);return c;
  }
  // Seat the entire foreground perimeter, not only the turquoise corner.
  // Broad wet/grass feather, narrow stone feather: rock faces and stair
  // treads stay solid while their feet merge into the live map beneath.
  function lilyFallsSeated(source,falls,riverFloor,groundImage,groundX=0,groundY=0){
    const c=canvas(source.width,source.height),g=c.getContext('2d');g.drawImage(source,0,0);
    const w=c.width,h=c.height,im=g.getImageData(0,0,w,h),px=im.data,dist=new Uint16Array(w*h),bottom=new Int16Array(w);
    bottom.fill(-1);
    // 3-4 chamfer distance avoids a rectilinear band around diagonal rocks.
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const i=y*w+x,a=px[i*4+3];dist[i]=a<25?0:16000;if(a>48)bottom[x]=y;
    }
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const i=y*w+x;dist[i]=Math.min(dist[i],x?dist[i-1]+3:0,y?dist[i-w]+3:0,
        x&&y?dist[i-w-1]+4:16000,x<w-1&&y?dist[i-w+1]+4:16000);
    }
    for(let y=h-1;y>=0;y--)for(let x=w-1;x>=0;x--){
      const i=y*w+x;dist[i]=Math.min(dist[i],x<w-1?dist[i+1]+3:0,y<h-1?dist[i+w]+3:0,
        x<w-1&&y<h-1?dist[i+w+1]+4:16000,x&&y<h-1?dist[i+w-1]+4:16000);
    }
    // Sample the real ground chunk at a coarse resolution. Neutralizing the
    // fringe against its local meadow/lagoon prevents a bright sticker rim.
    let bg=null;
    const sw=96,sh=72,left=falls.x-falls.w*.5,top=falls.y-falls.h;
    if(groundImage){
      const sample=canvas(sw,sh),sg=sample.getContext('2d');
      sg.drawImage(groundImage,left-groundX,top-groundY,falls.w,falls.h,0,0,sw,sh);
      bg=sg.getImageData(0,0,sw,sh).data;sample.width=1;
    }
    for(let y=Math.floor(h*.60);y<h;y++){
      const v=y/h,wy=top+v*falls.h,bank=bankAt(riverFloor,wy);
      for(let x=0;x<w;x++){
        const i=y*w+x,k=i*4;if(!px[k+3])continue;
        const u=x/w,wx=left+u*falls.w,d=dist[i]/3;
        const front=smooth01((v-.60)/.145)*(1-smooth01((bottom[x]-y-105)/95));
        if(front<.001||d>128)continue;
        const r=px[k],gr=px[k+1],b=px[k+2];
        const wetColor=smooth01((b-r-2)/24)*smooth01((gr-r-2)/24);
        const outlet=(1-smooth01((u-.29)/.17))*smooth01((v-.75)/.105);
        const wet=wetColor*outlet;
        const moss=smooth01((gr-b-9)/29)*smooth01((gr-r+13)/31);
        const land=smooth01((wx-bank.right+5)/20);
        const earth=land*smooth01((r-b-16)/42)*smooth01((gr-b-10)/30);
        // Keep individual stone faces legible, with a much longer dissolve
        // for the painted pool and the low grassy foreground.
        const n=edgeNoise(x*1.14,y*1.17);
        const width=(19+43*moss+24*earth+99*wet)*(1+.18*n);
        const fringe=front*(1-smooth01(Math.max(0,d-1)/width));
        if(fringe<.001)continue;
        px[k+3]=Math.round(px[k+3]*(1-fringe));
        if(bg){
          const q=(Math.min(sh-1,Math.floor(v*sh))*sw+Math.min(sw-1,Math.floor(u*sw)))*4;
          const amount=fringe*(.11+.30*Math.max(moss,earth)+.20*wet);
          px[k]=Math.round(r*(1-amount)+bg[q]*amount);
          px[k+1]=Math.round(gr*(1-amount)+bg[q+1]*amount);
          px[k+2]=Math.round(b*(1-amount)+bg[q+2]*amount);
        }
      }
    }
    g.putImageData(im,0,0);return c;
  }
  function lilyFallFlow(){
    // Seamlessly repeating fine streams, hand-painted tonal range, no solid
    // rectangle. Transparent highlights scroll down the original waterfall.
    const c=canvas(128,192),g=c.getContext('2d'),rr=random(46721);
    for(let i=0;i<105;i++){
      const x=rr()*128,y=rr()*192,w=1+rr()*3.2,h=12+rr()*60,alpha=.065+rr()*.30;
      for(const dy of [-192,0,192]){
        const a=g.createLinearGradient(0,y+dy-h/2,0,y+dy+h/2);a.addColorStop(0,'rgba(200,248,255,0)');a.addColorStop(.38,'rgba(225,252,255,'+alpha+')');a.addColorStop(.7,'rgba(171,233,243,'+(alpha*.78)+')');a.addColorStop(1,'rgba(200,248,255,0)');
        g.fillStyle=a;g.fillRect(x,y+dy-h/2,w,h);
      }
    }
    return c;
  }
  // Opposite halves of the bridge use disjoint masks so transparent wet
  // masonry is not accidentally drawn twice. The front rail still occludes
  // actors walking on the deck.
  function bridgeBackPlate(source){
    const c=canvas(source.width,source.height),g=c.getContext('2d'),solid=canvas(source.width,source.height),a=solid.getContext('2d');
    a.fillStyle='#fff';a.fillRect(0,0,solid.width,solid.height);
    g.drawImage(source,0,0);g.globalCompositeOperation='destination-out';g.drawImage(bridgeFrontPlate(solid),0,0);g.globalCompositeOperation='source-over';return c;
  }
  // Painterly bedrock ledges and buried masonry make the bridge's piers
  // physically read as seated in the ravine, rather than floating above it.
  // This layer sits above the moving water but below the bridge and actors.
  function bridgeFootings(cliff,atlas,d,floor){
    const w=d.artW+92,h=272,oy=112,c=canvas(w*2,h*2),g=c.getContext('2d'),rr=random(44802);
    g.scale(2,2);g.translate(w/2,oy);
    const span=(d.right-d.left)/2;
    let rockPattern=null;
    if(cliff)rockPattern=g.createPattern(cliffRepeat(cliff,156),'repeat');
    // Dark reflected arch shadow, soft enough to keep visible flowing water
    // through the opening. The contact shadows sit right at the pier feet.
    g.save();g.translate(0,65);g.scale(1,.37);soft(g,0,0,112,'rgba(7,28,33,.52)');g.restore();
    for(const side of [-1,1]){
      const x=side*span,at=(a,b)=>[x+side*a,b];
      for(const [yy,width] of [[-30,39],[62,43],[108,43]]){
        g.save();g.translate(x-side*9,yy);g.scale(1,.52);soft(g,0,0,width,'rgba(11,28,27,.56)');g.restore();
      }
      const pts=[[39,-58],[20,-75],[1,-70],[-17,-47],[-23,-14],[-29,19],[-22,45],[-35,79],[-32,106],[-16,123],[5,130],[22,116],[39,91],[45,52],[47,11]].map(([a,b])=>at(a,b));
      const trace=()=>{g.beginPath();pts.forEach(([xx,yy],i)=>i?g.lineTo(xx,yy):g.moveTo(xx,yy));g.closePath();};
      g.save();trace();g.clip();g.fillStyle='#747761';g.fillRect(x-70,-90,140,235);
      if(rockPattern){g.fillStyle=rockPattern;g.fillRect(x-70,-90,140,235);}
      const shade=g.createLinearGradient(0,-65,0,135);shade.addColorStop(0,'rgba(120,126,69,.15)');shade.addColorStop(.63,'rgba(33,50,42,.16)');shade.addColorStop(.90,'rgba(13,62,64,.58)');shade.addColorStop(1,'rgba(23,105,107,.46)');g.fillStyle=shade;g.fillRect(x-70,-90,140,235);
      // Moss-covered stone ledges and fractures run along the base.
      for(let i=0;i<38;i++){
        const a=4+rr()*39,yy=-62+rr()*183,xx=x+side*a;
        soft(g,xx,yy,5+rr()*9,choice(rr,['rgba(66,102,38,.51)','rgba(126,148,62,.44)','rgba(44,79,44,.45)','rgba(178,157,92,.18)']));
      }
      g.restore();
      // Natural, asymmetric rock groups follow the *new* scoured
      // shoreline, not the old bank. Remove the stray grey brick courses
      // around the outer pier bases; the original carved pier does the work.
      if(atlas)for(const [yy,offset,ww] of [[-60,18,30],[-38,29,25],[91,4,29],[122,6,24]]){
        const bank=floor?bankAt(floor,d.y+yy):{left:d.left,right:d.right};
        const xx=(side<0?bank.left:bank.right)-(d.left+d.right)/2+side*offset,hh=ww*frames.rock[3]/frames.rock[2],f=frames.rock;
        ellipse(g,xx+2,yy+2,ww*.42,hh*.22,'rgba(20,41,33,.28)');
        g.drawImage(atlas,...f,xx-ww/2,yy-hh*.76,ww,hh);
      }
      // Scour shadow in the riverbed, seen through the moving water.
      g.save();g.translate(x-side*10,112);g.scale(1,.38);soft(g,0,0,35,'rgba(10,42,49,.36)');g.restore();
    }
    return {image:floor?submergedMasonry(c,d,floor,(d.left+d.right)/2-w/2,d.y-oy,w,h,true):c,w,h,originY:oy/h};
  }
  // The new original sandstone atlas shares the grand bridge's masonry,
  // heraldry and lighting. Keep geometry world-space so loot and navigation
  // do not depend on the exact silhouette of the painted sprite.
  function monumentPlate(source){
    const c=canvas(820,880),g=c.getContext('2d');
    // Match the existing 410-unit circle; compress the front foundation
    // separately so its base sits on the land instead of floating above it.
    g.drawImage(source,100,0,942,882,0,0,820,820);
    g.drawImage(source,100,882,942,119,0,820,820,60);
    g.save();g.scale(2,2);g.translate(205,205);g.globalCompositeOperation='destination-out';
    // Eight doorways through the low masonry ring, aligned with the actual
    // stairs. The painted ring never spans the usable entrances.
    for(let i=0;i<8;i++){
      g.save();g.rotate(i*Math.PI/4);g.beginPath();g.moveTo(163,-29);g.lineTo(244,-34);g.lineTo(244,34);g.lineTo(163,29);g.closePath();g.fill();g.restore();
    }
    g.restore();return c;
  }
  function monumentPaving(source){
    const c=canvas(76,100),g=c.getContext('2d');
    // Sample only the unornamented pavers, preserving painted joints.
    for(let j=0;j<2;j++)for(let i=0;i<2;i++){
      g.save();g.translate(i*38+(i?38:0),j*50+(j?50:0));g.scale(i?-1:1,j?-1:1);
      g.drawImage(source,325,370,70,100,0,0,38,50);g.restore();
    }return c;
  }
  // The approach is literally paved with a continuation of the bridge's
  // projected pavement. Work outward from its westernmost column so the
  // color, mortar spacing and perspective match at the join.
  function blendBridgePaving(g,projected,gate,C){
    if(!projected)return;
    const edge=gate.westMouth,k=gate.artW/720,x0=C+164,y=gate.y;
    const w=edge-x0+4,h=gate.entrance.half*2+8,c=canvas(Math.ceil(w*2),Math.ceil(h*2)),a=c.getContext('2d');
    a.scale(2,2);a.translate(-x0,-y+h/2);
    const sw=108,repeat=sw*k,sy=224,sh=116,dy=y+(sy-560*.49)*k;
    for(let i=0;i<Math.ceil((edge-x0)/repeat)+1;i++){
      const end=edge-i*repeat;a.save();a.translate(end,dy);
      a.scale(i%2?1:-1,1);
      a.drawImage(projected,0,sy,sw,sh,i%2?-repeat:0,0,repeat,sh*k);a.restore();
    }
    a.resetTransform();a.globalCompositeOperation='destination-in';
    const fade=a.createLinearGradient(0,0,c.width,0);fade.addColorStop(0,'rgba(0,0,0,0)');
    fade.addColorStop(.14,'rgba(0,0,0,0)');fade.addColorStop(.48,'rgba(0,0,0,.62)');fade.addColorStop(.78,'#000');fade.addColorStop(1,'#000');
    a.fillStyle=fade;a.fillRect(0,0,c.width,c.height);g.drawImage(c,x0,y-h/2,w,h);c.width=c.height=1;
  }
  // Real bridge railing fragments, repeated in mirrored spans to preserve
  // carved masonry details. The right edge continues directly into the
  // original sprite, with the exact source projection and scale.
  function causewayMasonry(projected,d,front,east=false){
    const e=east?d.eastLanding:d.entrance,k=d.artW/720,from=e.railStart-(east?1.5:0),to=e.railEnd,w=to-from;
    const sy=front?325:180,sh=front?51:62,sw=east?80:106,h=sh*k,c=canvas(Math.ceil(w*2),Math.ceil(h*2)),g=c.getContext('2d');
    g.scale(2,2);
    const repeat=sw*k;
    for(let i=0;i<Math.ceil(w/repeat);i++){
      g.save();g.translate(east?i*repeat:w-i*repeat,0);g.scale(i%2?1:-1,1);
      g.drawImage(projected,east?718-sw:0,sy,sw,sh,east?(i%2?0:-repeat):(i%2?-repeat:0),0,repeat,h);g.restore();
    }
    return {image:c,x:from,y:d.y+(sy-560*.49)*k,w,h};
  }
  function drawMonument(g,C,source,gate,projected){
    const mat=monumentPaving(source),pat=g.createPattern(mat,'repeat'),r=random(44923);
    for(let z=18;z>=3;z-=3)ellipse(g,C+6,C+z+3,213,206,'rgba(39,44,25,.07)');
    // Base and all eight open access routes use the same material.
    const plate=monumentPlate(source);g.drawImage(plate,C-205,C-205,410,440);plate.width=plate.height=1;
    for(let i=0;i<8;i++){
      if(i===0&&gate)continue;
      g.save();g.translate(C,C);g.rotate(i*Math.PI/4);
      // The top landing replaces the cut parapet. Outside that, shallow
      // run of warm stone treads merges with the existing road.
      const trace=(pad=0)=>{g.beginPath();g.moveTo(163,-29-pad);g.lineTo(193,-29-pad);g.quadraticCurveTo(219,-27-pad,237,-21-pad);g.lineTo(237,21+pad);g.quadraticCurveTo(219,27+pad,193,29+pad);g.lineTo(163,29+pad);g.closePath();};
      trace(2);g.fillStyle='rgba(69,51,32,.46)';g.fill();g.save();trace();g.clip();g.fillStyle=pat;g.fillRect(162,-31,78,62);
      for(let j=0;j<5;j++){
        const x=198+j*7.1,ww=27-j*1.1;
        const shade=g.createLinearGradient(x,0,x+7.1,0);shade.addColorStop(0,'rgba(255,230,174,.36)');shade.addColorStop(.7,'rgba(90,57,29,.07)');shade.addColorStop(1,'rgba(64,39,19,.49)');
        g.fillStyle=shade;g.fillRect(x,-ww,7.1,ww*2);line(g,x+1,-ww,x+1,ww,'rgba(255,226,169,.62)',.9);
      }
      g.restore();
      for(const side of [-1,1]){g.beginPath();g.moveTo(169,side*27);g.lineTo(198,side*27);g.lineTo(237,side*21);g.strokeStyle='#89633e';g.lineWidth=4.2;g.stroke();g.strokeStyle='#e2ba80';g.lineWidth=2;g.stroke();}
      g.restore();
    }
    if(!gate)return;
    const {x0,x1,y,half}=gate.entrance,entry=C+205;
    // Formal, broad, level stone avenue on the grassy strip. Flare
    // only at the two joints; no narrow road between two separate assets.
    const outline=(pad=0)=>{
      g.beginPath();g.moveTo(C+163,y-29-pad);
      g.bezierCurveTo(C+177,y-35-pad,entry-7,y-half-pad,entry+12,y-half-pad);
      g.bezierCurveTo(entry+45,y-half+3-pad,x1-41,y-half+3-pad,x1-11,y-half-pad);
      g.lineTo(x1,y-half-pad);g.lineTo(x1,y+half+pad);g.lineTo(x1-11,y+half+pad);
      g.bezierCurveTo(x1-41,y+half-3+pad,entry+45,y+half-3+pad,entry+12,y+half+pad);
      g.bezierCurveTo(entry-7,y+half+pad,C+177,y+35+pad,C+163,y+29+pad);g.closePath();
    };
    for(let j=6;j>=2;j-=2){outline(j);g.fillStyle='rgba(54,50,31,.10)';g.fill();}
    outline(2);g.fillStyle='#866740';g.fill();
    g.save();outline();g.clip();g.fillStyle=pat;g.fillRect(C+160,y-half-3,x1-C-150,half*2+6);
    blendBridgePaving(g,projected,gate,C);
    // Warm fine shading and actual masonry texture, not flat panels.
    const shade=g.createLinearGradient(0,y-half,0,y+half);shade.addColorStop(0,'rgba(114,76,37,.21)');shade.addColorStop(.23,'rgba(255,227,170,.10)');shade.addColorStop(.8,'rgba(255,227,170,.08)');shade.addColorStop(1,'rgba(118,73,34,.22)');g.fillStyle=shade;g.fillRect(C+160,y-half-2,x1-C-150,half*2+4);
    // Thin inset border and transverse lintels announce the gate.
    for(const side of [-1,1]){
      g.beginPath();g.moveTo(C+168,y+side*25);g.bezierCurveTo(C+187,y+side*34,C+202,y+side*(half-5),entry+16,y+side*(half-5));g.lineTo(x1-9,y+side*(half-5));
      if(!projected){g.lineWidth=3.0;g.strokeStyle='rgba(107,73,37,.70)';g.stroke();g.lineWidth=1.2;g.strokeStyle='#eac78b';g.stroke();}
    }
    for(const xx of [entry-2]){
      g.fillStyle='rgba(116,76,36,.48)';g.fillRect(xx-2,y-half,7,half*2);
      g.fillStyle=pat;g.fillRect(xx-1,y-half,5,half*2);line(g,xx,y-half,xx,y+half,'#f1d09a',1.25);
    }
    g.restore();
    if(projected){
      // A low raised foundation under the front and back balustrades
      // casts a grounded shadow on land, without a new terrain level.
      const start=gate.entrance.railStart,end=gate.westMouth;
      for(const side of [-1,1]){
        const yy=y+side*39;
        g.fillStyle='rgba(49,44,28,.20)';g.fillRect(start,yy+3,end-start,14);
        g.fillStyle='#755b3c';g.fillRect(start,yy-5,end-start,12);
        g.fillStyle=pat;g.fillRect(start,yy-5,end-start,10);
        const grad=g.createLinearGradient(0,yy-5,0,yy+7);grad.addColorStop(0,'rgba(248,214,162,.09)');grad.addColorStop(1,'rgba(65,39,22,.55)');g.fillStyle=grad;g.fillRect(start,yy-5,end-start,12);
      }
      return;
    }
    // Stone edging divided into masonry segments, gently curving rather
    // than straight concrete edges. Outer grass remains fully visible.
    for(const side of [-1,1])for(let x=entry+14;x<gate.westMouth-1;x+=8.7){
      const t=(x-(entry+14))/(gate.westMouth-entry-15),yy=y+side*(half-1-2.7*Math.sin(Math.PI*t)),w=Math.min(8.7,gate.westMouth-x);
      g.save();g.translate(x,yy);g.fillStyle='#8b6842';g.fillRect(0,-2.8,w,5.6);g.fillStyle=pat;g.fillRect(.6,-2.2,w-1.2,4.4);line(g,.7,-2,w-.7,-2,'rgba(248,219,168,.64)',.8);g.restore();
    }
  }
  // The old kingdom stretches to the south and west map boundaries. Use a
  // world-space, irregular forest mask with an open, slowly blending north
  // and east edge; preserve the already approved keep's core illumination.
  function drawMosswatchRealmBase(g,biomes,q,z){
    if(!z?.core||q.x>1490||q.y+q.h<2400)return;
    const x0=0,y0=2390,w=1500,h=1210,c=canvas(w,h),a=c.getContext('2d'),m=canvas(w,h),mg=m.getContext('2d'),im=mg.createImageData(w,h),d=im.data;
    const core=z.core;
    a.translate(-x0,-y0);a.fillStyle=material(a,biomes,0,1,245)||'#426549';a.fillRect(x0,y0,w,h);
    a.fillStyle='rgba(15,35,43,.68)';a.fillRect(x0,y0,w,h);a.resetTransform();
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const wx=x+x0,wy=y+y0,n=edgeNoise(wx,wy),edge=1310+42*Math.sin((wy-2800)*.0035)+20*Math.sin(wy*.0066);
      const north=2460+25*Math.sin(wx*.008)+13*Math.cos(wx*.022);
      const top=smooth01((wy-north)/182),east=smooth01((edge-wx+42+n*15)/172);
      const dist=Math.sqrt(((wx-core.x)/core.rx)**2+((wy-core.y)/core.ry)**2);
      const keep=smooth01((dist-.72)/.66);
      const alpha=top*east*(.23+.72*keep)*(.96+.04*n);
      const i=(y*w+x)*4;d[i]=d[i+1]=d[i+2]=255;d[i+3]=255*alpha;
    }
    mg.putImageData(im,0,0);a.globalCompositeOperation='destination-in';a.drawImage(m,0,0);g.drawImage(c,x0,y0);c.width=1;m.width=1;
  }
  // Old streets and small yards outside the keep use the same material
  // and hand-worn organic edges as the courtyard. All are one local mask.
  function drawMosswatchRealmRoads(g,terrain,q,realm,layout){
    if(!realm||q.x>1880||q.y+q.h<2350)return;
    const x0=0,y0=2350,w=1870,h=1250,c=canvas(w,h),a=c.getContext('2d'),mask=canvas(w,h),m=mask.getContext('2d'),rr=random(45523);
    m.translate(-x0,-y0);m.lineCap='round';m.lineJoin='round';
    // Soft, small weathered foundations at ruined buildings instead of
    // every house being placed directly on generic pasture.
    for(const p of realm.yards){
      m.save();m.translate(p.x,p.y);m.scale(p.rx,p.ry);
      const f=m.createRadialGradient(0,0,0,0,0,1);f.addColorStop(0,'rgba(255,255,255,.82)');f.addColorStop(.55,'rgba(255,255,255,.70)');f.addColorStop(1,'rgba(255,255,255,0)');circle(m,0,0,1,f);m.restore();
    }
    m.resetTransform();const im=m.getImageData(0,0,w,h),d=im.data;
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const i=(y*w+x)*4+3,v=d[i]/255;if(v<=0)continue;
      const wx=x+x0,wy=y+y0,n=edgeNoise(wx,wy);let v2=smooth01(v+(n*.44-.12)*4*v*(1-v));
      const moss=.12+.12*Math.sin(wx*.052-wy*.017)+.10*Math.sin(wy*.081+wx*.029);
      d[i]=255*Math.max(0,Math.min(1,v2*(.91-Math.max(0,moss+n*.09)*.48)));
    }
    m.putImageData(im,0,0);a.translate(-x0,-y0);a.fillStyle=material(a,terrain,1,0,165)||'#757868';a.fillRect(x0,y0,w,h);
    const weather=a.createLinearGradient(1150,0,1470,0);weather.addColorStop(0,'rgba(28,48,46,.57)');weather.addColorStop(1,'rgba(103,91,55,.16)');a.fillStyle=weather;a.fillRect(x0,y0,w,h);
    // Dense moss islands in the worn outer streets.
    for(let i=0;i<230;i++){const x=rr()*w,y=y0+rr()*h;soft(a,x,y,10+rr()*26,'rgba(50,77,47,.42)');}
    a.resetTransform();a.globalCompositeOperation='destination-in';a.drawImage(mask,0,0);g.drawImage(c,x0,y0);c.width=1;mask.width=1;
  }
  // Flat original painted decals: old foundations, leaf litter, moss and
  // masonry fragments. All baked into the ground in world coordinates;
  // no animated or colliding objects, no extra runtime draw calls.
  function drawMosswatchFloor(g,q,realm,atlas){
    if(!atlas||!realm?.decals||q.x>1490||q.y+q.h<2450)return;
    for(const p of realm.decals){
      const f=mosswatchFloorFrames[p.name];if(!f||p.x+p.w<q.x||p.x-p.w>q.x+q.w||p.y+p.w<q.y||p.y-p.w>q.y+q.h)continue;
      const h=p.w*f[3]/f[2]*.74;
      // Subtle soil weathering around the largest vegetated carpets; their
      // original alpha and irregular edges stay intact.
      if(p.w>=78){g.save();g.translate(p.x,p.y);g.scale(p.w*.65,h*.70);soft(g,0,0,1,'rgba(79,71,44,.20)');g.restore();}
      g.save();g.translate(p.x,p.y);g.rotate(p.angle);g.globalAlpha=p.alpha*.88;
      g.drawImage(atlas,...f,-p.w/2,-h/2,p.w,h);g.restore();
    }
  }
  // One connected, ruined stone courtyard with feathered, moss-eroded
  // shoulders. The paths, fallen masonry and court share a single material.
  function drawMosswatch(g,terrain,q,castle){
    if(!castle||q.x>1430||q.x+q.w<350||q.y>3370||q.y+q.h<2490)return;
    const x0=350,y0=2470,w=1080,h=880,c=canvas(w,h),a=c.getContext('2d'),mask=canvas(w,h),m=mask.getContext('2d'),rr=random(45471);
    const poly=castle.outline;
    m.translate(-x0,-y0);m.lineCap='round';m.lineJoin='round';
    const trace=()=>{m.beginPath();const mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];m.moveTo(...mid(poly[poly.length-1],poly[0]));for(let i=0;i<poly.length;i++)m.quadraticCurveTo(...poly[i],...mid(poly[i],poly[(i+1)%poly.length]));m.closePath();};
    trace();for(const [width,alpha] of [[85,.04],[66,.08],[49,.12],[34,.2],[19,.35],[6,.66]]){m.strokeStyle='rgba(255,255,255,'+alpha+')';m.lineWidth=width;m.stroke();}m.fillStyle='#fff';m.fill();
    const erosion=[[546,2862,60,46],[1020,2855,60,38],[506,3003,53,45],[1085,2995,48,52],[620,2950,42,38],[977,3000,54,43],[678,3070,50,42],[920,3100,50,40],[720,2752,40,28],[890,2752,40,25]];
    const md=m.getImageData(0,0,w,h),d=md.data;
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const i=(y*w+x)*4+3,v=d[i]/255;if(v<=0)continue;
      const n=edgeNoise(x+x0,y+y0),moss=.18+.17*Math.sin((x+y)*.043)+.16*Math.sin(x*.068-y*.026);
      let alpha=Math.max(0,Math.min(1,smooth01(v+(n*.48-.10)*4*v*(1-v))-Math.max(0,moss+n*.15)*.27*v));
      // World-space radial erosion avoids composite/transform artifacts on
      // some Canvas engines (which can square off a scaled gradient).
      for(const [ex,ey,rx,ry] of erosion){const dx=(x+x0-ex)/rx,dy=(y+y0-ey)/ry,ds=dx*dx+dy*dy;if(ds<1)alpha*=1-.88*(1-smooth01(Math.sqrt(ds)));}
      d[i]=255*alpha;
    }
    m.putImageData(md,0,0);
    a.translate(-x0,-y0);a.fillStyle=material(a,terrain,1,0,165)||'#757868';a.fillRect(x0,y0,w,h);
    const weather=a.createLinearGradient(1150,0,1470,0);weather.addColorStop(0,'rgba(28,48,46,.57)');weather.addColorStop(1,'rgba(103,91,55,.16)');a.fillStyle=weather;a.fillRect(x0,y0,w,h);
    for(let i=0;i<270;i++){
      const x=460+rr()*690,y=2660+rr()*590;
      soft(a,x,y,13+rr()*29,choice(rr,['rgba(55,78,43,.48)','rgba(27,52,48,.46)','rgba(102,111,70,.24)','rgba(17,35,39,.32)']));
    }
    // A weathered heraldic seal on the old interior pavement, deliberately
    // incomplete; stone texture remains visible through the faded engraving.
    const cx=800,cy=2950;
    for(const [rad,width] of [[88,2],[76,1.3],[39,1.5]])for(let i=0;i<12;i++){
      const ang=i*Math.PI/6; if(i===2||i===7)continue;
      a.beginPath();a.ellipse(cx,cy,rad,rad*.77,0,ang+.02,ang+.42);a.lineWidth=width;a.strokeStyle='rgba(135,171,152,.48)';a.stroke();
    }
    a.beginPath();for(let i=0;i<8;i++){const t=i*Math.PI/4-Math.PI/2,r=i%2?25:57,xx=cx+Math.cos(t)*r,yy=cy+Math.sin(t)*r*.77;i?a.lineTo(xx,yy):a.moveTo(xx,yy);}a.closePath();a.strokeStyle='rgba(136,169,149,.35)';a.lineWidth=1.5;a.stroke();
    // Cracks and small moss seams: no high-contrast procedural block grid.
    for(let i=0;i<46;i++){const x=505+rr()*560,y=2770+rr()*360,len=8+rr()*25;a.beginPath();a.moveTo(x,y);a.lineTo(x+len*.5,y-3+rr()*7);a.lineTo(x+len,y+rr()*11-5);a.strokeStyle='rgba(23,40,36,.37)';a.lineWidth=.8;a.stroke();}
    a.resetTransform();a.globalCompositeOperation='destination-in';a.drawImage(mask,0,0);a.globalCompositeOperation='source-over';g.drawImage(c,x0,y0);c.width=1;mask.width=1;
  }
  // Paint connected, mossy earth beneath the earth-sheltered buildings
  // with the same original forest art as the neighbouring ridge. Local
  // opacity is an irregular feather, rather than a visible circular pad.
  function drawGroveLandings(g,grove,hillArt,terrain){
    // Source rectangles contain grass/leaf litter only: never sample a
    // step or projecting rock and accidentally paint it on flat ground.
    const swatches=[[390/1152,100/768,430/1152,136/768],[448/1152,90/768,385/1152,145/768],[540/1152,175/768,300/1152,130/768]];
    for(const p of [...(grove.hamlet?.landings||[]),...(grove.hamlet?.rootLanding?[grove.hamlet.rootLanding]:[])]){
      const w=Math.ceil(p.rx*2.15),h=Math.ceil(p.ry*2.15),c=canvas(w,h),a=c.getContext('2d');
      if(hillArt){
        const [sx,sy,sw,sh]=swatches[p.variant%swatches.length],iw=hillArt.width,ih=hillArt.height;
        a.drawImage(hillArt,sx*iw,sy*ih,sw*iw,sh*ih,0,0,w,h);
      }else{a.fillStyle=material(a,terrain,0,0,90)||'#65754a';a.fillRect(0,0,w,h);}
      // Muted green towards the woodland, warmer leaf litter near the roots.
      a.fillStyle='rgba(137,113,53,.24)';a.fillRect(0,0,w,h);
      const ox=p.x-w/2,oy=p.y-h/2,im=a.getImageData(0,0,w,h),d=im.data;
      for(let y=0;y<h;y++)for(let x=0;x<w;x++){
        const dx=(x-w/2)/p.rx,dy=(y-h/2)/p.ry,theta=Math.atan2(dy,dx),
          lobe=1+.09*Math.sin(theta*3+p.variant*2.1)+.055*Math.cos(theta*5-p.variant),
          dist=Math.hypot(dx,dy)/lobe+(edgeNoise(x+ox,y+oy)-.5)*.12,
          alpha=(p.strength??.96)*(1-smooth01((dist-.47)/.59));
        const i=(y*w+x)*4;
        d[i]=Math.min(255,d[i]*1.14+11);d[i+1]=Math.min(255,d[i+1]*1.04+4);d[i+2]=Math.min(255,d[i+2]*1.05+4);
        d[i+3]=Math.round(d[i+3]*alpha);
      }
      a.putImageData(im,0,0);g.drawImage(c,ox,oy);c.width=1;
    }
  }
  function seatGroveHomes(source){
    const c=canvas(source.width,source.height),g=c.getContext('2d');g.drawImage(source,0,0);
    for(const [x0,y0,w,h] of Object.values(groveHomeFrames)){
      const im=g.getImageData(x0,y0,w,h),d=im.data,dist=new Float32Array(w*h),limit=24;
      for(let i=0;i<dist.length;i++)dist[i]=d[i*4+3]<38?0:limit;
      for(let y=0;y<h;y++)for(let x=0;x<w;x++){
        const i=y*w+x;dist[i]=Math.min(dist[i],x?dist[i-1]+1:0,y?dist[i-w]+1:0,x&&y?dist[i-w-1]+1.414:limit);
      }
      for(let y=h-1;y>=0;y--)for(let x=w-1;x>=0;x--){
        const i=y*w+x;dist[i]=Math.min(dist[i],x<w-1?dist[i+1]+1:0,y<h-1?dist[i+w]+1:0,x<w-1&&y<h-1?dist[i+w+1]+1.414:limit);
        const u=x/w,v=y/h;
        if(v<.56)continue;
        // Don't erase door thresholds or carved architecture; spread the
        // low moss and soil fringe only, using the live shared terrain.
        const side=smooth01((Math.abs(u-.53)-.12)/.15),low=smooth01((v-.56)/.38),
          f=low*(.35+.65*side),radius=2+16*f,alpha=1-f*(1-smooth01(dist[i]/radius));
        d[i*4+3]=Math.round(d[i*4+3]*alpha);
      }
      g.putImageData(im,x0,y0);
    }
    return c;
  }
  // Soften the grass/soil fringe of large landscape art without changing
  // its architectural faces or the original transparent outline of roofs.
  function seatTerrainCutout(source,home=false,rootbank=false){
    const c=canvas(source.width,source.height),g=c.getContext('2d');g.drawImage(source,0,0);
    const w=c.width,h=c.height,im=g.getImageData(0,0,w,h),d=im.data,dist=new Float32Array(w*h),limit=58;
    for(let i=0;i<dist.length;i++)dist[i]=d[i*4+3]<38?0:limit;
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const i=y*w+x;dist[i]=Math.min(dist[i],x?dist[i-1]+1:0,y?dist[i-w]+1:0,x&&y?dist[i-w-1]+1.414:limit);
    }
    for(let y=h-1;y>=0;y--)for(let x=w-1;x>=0;x--){
      const i=y*w+x;dist[i]=Math.min(dist[i],x<w-1?dist[i+1]+1:0,y<h-1?dist[i+w]+1:0,x<w-1&&y<h-1?dist[i+w+1]+1.414:limit);
      const u=x/w,v=y/h,ground=home?Math.max(smooth01((v-.59)/.32),smooth01((Math.abs(u-.5)-.32)/.16)*smooth01((v-.32)/.37)):1;
      const radius=home?3+(rootbank?51:34)*ground:32,blend=home?ground*.93:.90;
      d[i*4+3]=Math.round(d[i*4+3]*(1-blend*(1-smooth01(dist[i]/radius))));
    }
    g.putImageData(im,0,0);return c;
  }
  // Fade the grassy apron of the painted ridge into the shared ground.
  // Steep exposed rock on the southeast stays crisp and collidable.
  function drawGroveRidge(g,hillArt,b){
    const w=Math.ceil(b.w),h=Math.ceil(b.h),c=canvas(w,h),a=c.getContext('2d');
    a.drawImage(hillArt,0,0,w,h);
    const im=a.getImageData(0,0,w,h),d=im.data,dist=new Float32Array(w*h),limit=23;
    for(let i=0;i<dist.length;i++)dist[i]=d[i*4+3]<45?0:limit;
    // A compact chamfer distance to the asset silhouette; feather only
    // grass/root shoulders, not the obvious tall cliff faces.
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;dist[i]=Math.min(dist[i],x?dist[i-1]+1:0,y?dist[i-w]+1:0,x&&y?dist[i-w-1]+1.414:limit);}
    for(let y=h-1;y>=0;y--)for(let x=w-1;x>=0;x--){const i=y*w+x;dist[i]=Math.min(dist[i],x<w-1?dist[i+1]+1:0,y<h-1?dist[i+w]+1:0,x<w-1&&y<h-1?dist[i+w+1]+1.414:limit);
      const u=x/w,v=y/h,cliffKeep=smooth01((u-.59)/.13)*smooth01((v-.43)/.11),
        feather=16*(1-cliffKeep)+2*cliffKeep,f=smooth01(dist[i]/feather);
      d[i*4+3]=Math.round(d[i*4+3]*f);
    }
    a.putImageData(im,0,0);g.drawImage(c,b.x,b.y,b.w,b.h);c.width=1;
  }
  function drawWhisperwoodGround(g,terrain,q,grove,hillArt,layout){
    if(!grove||q.x>2350||q.x+q.w<390||q.y>1550)return;
    for(const [x,y,rx,ry] of grove.glades){g.save();g.translate(x,y);g.scale(rx,ry);soft(g,0,0,1,'rgba(189,215,105,.51)');soft(g,0,0,.68,'rgba(235,222,141,.30)');g.restore();}
    drawGroveLandings(g,grove,hillArt,terrain);
    // Continue the painted leaf-litter forecourt under the compound's
    // real lower contour. No large floating shadow or blurred lawn disc.
    if(layout?.natural?.rootSeat){
      const r=layout.natural.rootSeat,x0=Math.floor(r.x-r.w*.54),y0=Math.floor(r.y-66),w=Math.ceil(r.w*1.08),h=104,
        c=canvas(w,h),a=c.getContext('2d'),m=maskCanvas(w,h,(u,v)=>{
          const wx=x0+u*w,wy=y0+v*h;
          const ridgeY=r.y-29+12*Math.sin((wx-r.x)*.019)+7*Math.cos((wx-r.x)*.037);
          const edge=Math.pow(Math.abs((wx-r.x)/(r.w*.52)),2)+Math.pow((wy-ridgeY)/35,2);
          const main=(1-smooth01((edge-.43+(edgeNoise(wx,wy)-.5)*.24)/.78))*.88;
          return main;
        });
      a.translate(-x0,-y0);a.fillStyle=material(a,terrain,0,0,102)||'#637144';a.fillRect(x0,y0,w,h);
      a.fillStyle='rgba(106,91,47,.48)';a.fillRect(x0,y0,w,h);
      a.resetTransform();a.globalCompositeOperation='destination-in';a.drawImage(m,0,0);g.drawImage(c,x0,y0);m.width=1;c.width=1;
    }
  }
  function drawWhisperwoodRelief(g,q,grove,hillArt){
    if(!grove||q.x>2350||q.x+q.w<390||q.y>1550)return;
    const b=grove.hill.artBounds||grove.hill.bounds;
    g.save();g.translate(b.x+b.w*.70,b.y+b.h*.77);g.scale(b.w*.39,b.h*.31);soft(g,0,0,1,'rgba(11,28,21,.40)');g.restore();
    if(hillArt){drawGroveRidge(g,hillArt,b);g.save();g.translate(b.x+b.w*.47,b.y+b.h*.27);g.scale(b.w*.43,b.h*.24);soft(g,0,0,1,'rgba(19,54,49,.24)');g.restore();}
    else for(const [poly,color] of [[grove.hill.cliffPoly,'#626d4e'],[grove.hill.topPoly,'#72934b'],...grove.hill.passages.map(p=>[p.poly,'#9b9668'])]){g.beginPath();poly.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fillStyle=color;g.fill();}
  }
  // Charred mineral soil extends naturally out of the regional core. Two
  // separate organic masks leave a scorched, grassy fringe before dense ash.
  function drawCinderBase(g,q,z,materials){
    if(!materials||!z||q.x+q.w<2440||q.y>=1490)return;
    const x0=2420,y0=0,w=1180,h=1490;
    for(const [col,row,tile,outer,falloff,opacity] of [[0,1,245,1.30,.33,.98],[0,0,230,1.04,.36,.95],[1,1,190,.75,.32,.48]]){
      const c=canvas(w,h),a=c.getContext('2d'),m=canvas(w,h),mg=m.getContext('2d'),im=mg.createImageData(w,h),d=im.data;
      a.translate(-x0,-y0);a.fillStyle=material(a,materials,col,row,tile)||'#53443b';a.fillRect(x0,y0,w,h);a.resetTransform();
      for(let y=0;y<h;y++)for(let x=0;x<w;x++){
        const wx=x+x0,wy=y+y0,n=edgeNoise(wx,wy),u=(wx-z.x)/z.rx,v=(wy-z.y)/z.ry,
          dist=Math.pow(u*u*u*u+v*v*v*v,.25)+.06*Math.sin(wy*.012+wx*.009)+.045*Math.sin(wx*.021-wy*.009)+(n-.5)*.045,
          west=smooth01((wx-(2500+45*Math.sin(wy*.008)))/110),
          patch=col===1?.40+.60*smooth01((Math.sin(wx*.014+wy*.008)+Math.sin(wy*.023-wx*.009)+1.08)/2.3):1;
        d[(y*w+x)*4+3]=255*smooth01((outer-dist)/falloff)*west*patch*opacity*smooth01((1450-wy+36*Math.sin(wx*.009))/210);
      }
      mg.putImageData(im,0,0);a.globalCompositeOperation='destination-in';a.drawImage(m,0,0);g.drawImage(c,x0,y0);c.width=1;m.width=1;
    }
  }
  function drawCinderGround(g,q,cinder,materials,ridge,nature,buildings){
    if(!cinder||q.x+q.w<2450||q.y>=1280)return;
    const x0=2450,y0=0,w=1150,h=1280,c=canvas(w,h),a=c.getContext('2d'),mask=canvas(w,h),m=mask.getContext('2d');
    m.translate(-x0,-y0);m.lineCap='round';m.lineJoin='round';
    for(const [x,y,rx,ry] of cinder.yards){m.save();m.translate(x,y);m.scale(rx,ry);const f=m.createRadialGradient(0,0,0,0,0,1);f.addColorStop(0,'rgba(255,255,255,.91)');f.addColorStop(.52,'rgba(255,255,255,.66)');f.addColorStop(1,'rgba(255,255,255,0)');circle(m,0,0,1,f);m.restore();}
    const im=m.getImageData(0,0,w,h),d=im.data;
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const i=(y*w+x)*4+3,v=d[i]/255;if(v<=0)continue;const n=edgeNoise(x+x0,y),f=smooth01(v+(n*.50-.14)*4*v*(1-v));
      d[i]=255*f*(.76+.18*n)*smooth01((x+x0-2470)/150);
    }
    m.putImageData(im,0,0);a.translate(-x0,-y0);a.fillStyle=material(a,materials,1,0,146)||'#746454';a.fillRect(x0,y0,w,h);
    a.fillStyle='rgba(119,87,56,.19)';a.fillRect(x0,y0,w,h);a.resetTransform();a.globalCompositeOperation='destination-in';a.drawImage(mask,0,0);g.drawImage(c,x0,y0);c.width=1;mask.width=1;
    if(nature)for(const p of cinder.decals){
      const frame=cinderNatureFrames[p.name];if(!frame)continue;const h=p.w*frame[3]/frame[2];
      g.save();g.translate(p.x,p.y);g.rotate(p.angle||0);g.globalAlpha=p.alpha;g.drawImage(nature,...frame,-p.w/2,-h/2,p.w,h);g.restore();
    }
  }
  function drawCinderRelief(g,q,cinder,ridge,buildings){
    if(!cinder||q.x+q.w<2450||q.y>=1280)return;
    const b=cinder.hill.artBounds;
    if(ridge)g.drawImage(ridge,b.x,b.y,b.w,b.h);
    else {
      g.fillStyle='#594336';g.beginPath();cinder.hill.rockPoly.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill();
      for(const lev of cinder.hill.levels){g.fillStyle=lev.z?'#73604c':'#716452';g.beginPath();lev.poly.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill();}
      for(const p of cinder.hill.passages){g.beginPath();p.route.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle='#ac8d67';g.lineWidth=p.radius*1.6;g.stroke();}
    }
    if(buildings)for(const p of cinder.rails){g.save();g.translate(p.x,p.y);g.rotate(p.angle);g.drawImage(buildings,...cinderBuildingFrames.cinderRail,-p.w/2,-p.h/2,p.w,p.h);g.restore();}
  }
  function seatCinderAtlas(source,table){
    const c=canvas(source.width,source.height),g=c.getContext('2d');g.drawImage(source,0,0);
    for(const name of ['cinderMine','cinderHut','cinderWall','cinderArch']){
      const [x,y,w,h]=table[name],p=canvas(w,h),a=p.getContext('2d');a.drawImage(source,x,y,w,h,0,0,w,h);
      const seated=seatTerrainCutout(p,true);g.clearRect(x,y,w,h);g.drawImage(seated,x,y);p.width=1;seated.width=1;
    }return c;
  }
  function lilyFrame(name,art){
    for(const [key,table] of Object.entries(lilyFrames))if(table[name]&&art?.[key])return [art[key],table[name]];
    return null;
  }
  function lilyPaint(g,name,x,y,w,h,art,opacity=1,angle=0){
    const f=lilyFrame(name,art);if(!f)return;
    h=h??w*f[1][3]/f[1][2];g.save();g.translate(x,y);g.rotate(angle);g.globalAlpha=opacity;g.drawImage(f[0],...f[1],-w/2,-h/2,w,h);g.restore();
  }
  // Roads meet at one physical surface; the dirt mask never paints on
  // top of the original stone carriageway. The same trace is used for
  // sharp and curved junctions, including at a chunk boundary.
  function naturalTrace(g,pts,bend=11){
    g.beginPath();g.moveTo(...pts[0]);
    for(let i=1;i<pts.length-1;i++){
      const a=pts[i-1],b=pts[i],c=pts[i+1],d1=Math.hypot(b[0]-a[0],b[1]-a[1]),d2=Math.hypot(c[0]-b[0],c[1]-b[1]);
      if(d1<.01||d2<.01)continue;
      const r=Math.min(bend,d1*.30,d2*.30);
      g.lineTo(b[0]+(a[0]-b[0])*r/d1,b[1]+(a[1]-b[1])*r/d1);
      g.quadraticCurveTo(b[0],b[1],b[0]+(c[0]-b[0])*r/d2,b[1]+(c[1]-b[1])*r/d2);
    }
    g.lineTo(...pts.at(-1));
  }
  function pathMaterial(g,mat,terrain,lilyArt,cinderArt){
    if(mat==='cinder')return material(g,cinderArt?.materials,1,0,165)||'#746454';
    if(mat==='grove')return material(g,terrain,0,0,108)||'#8f8657';
    if(mat==='ruins'||mat==='village')return material(g,terrain,1,0,150)||'#a69b78';
    return material(g,lilyArt?.ground,1,0,206)||'#b6a271';
  }
  // Erosion is measured in world coordinates, shared by the road paint
  // and its protection mask. Only marked finite ends lose paving.
  function erodeRoadEnds(ctx,layout,x0,y0){
    const W=ctx.canvas.width,H=ctx.canvas.height;
    for(const seam of layout?.natural?.roadSeams||[]){
      const {x,y,ux,uy,length}=seam,r=length+40,
        a=Math.max(0,Math.floor(x-r-x0)),b=Math.max(0,Math.floor(y-r-y0)),
        c=Math.min(W,Math.ceil(x+r-x0)),e=Math.min(H,Math.ceil(y+r-y0));
      if(c<=a||e<=b)continue;
      const im=ctx.getImageData(a,b,c-a,e-b),d=im.data;
      for(let j=0;j<e-b;j++)for(let i=0;i<c-a;i++){
        const k=(j*(c-a)+i)*4+3;if(!d[k])continue;
        const wx=x0+a+i,wy=y0+b+j,dx=x-wx,dy=y-wy,along=dx*ux+dy*uy,side=Math.abs(dx*uy-dy*ux);
        if(side>45||along>length+14||along< -45)continue;
        const n=edgeNoise(wx,wy),stone=Math.sin(wx*.21+wy*.34)*Math.cos(wy*.19-wx*.29);
        const t=smooth01((along-8+(n-.5)*24+stone*5)/(length-8));
        d[k]=Math.round(d[k]*t);
      }
      ctx.putImageData(im,a,b);
    }
  }
  function preservePaving(m,layout,x0,y0){
    // Separate coverage mask. Do not rely on destination-out strokes:
    // Canvas implementations disagree about transformed blend operations.
    const w=m.canvas.width,h=m.canvas.height,clip=canvas(w,h),a=clip.getContext('2d');
    a.translate(-x0,-y0);a.lineJoin='round';a.lineCap='round';
    for(const pts of layout.roads){
      const ps=pts.filter(p=>Number.isFinite(p[0])&&Number.isFinite(p[1]));if(ps.length<2)continue;
      if(Math.min(...ps.map(p=>p[0]))>x0+w+30||Math.max(...ps.map(p=>p[0]))<x0-30||Math.min(...ps.map(p=>p[1]))>y0+h+30||Math.max(...ps.map(p=>p[1]))<y0-30)continue;
      for(const [ww,alpha] of [[56,.18],[49,.42],[40,1]]){naturalTrace(a,ps,16);a.lineWidth=ww;a.strokeStyle='rgba(255,255,255,'+alpha+')';a.stroke();}
    }
    for(const p of layout.villagePaths||[]){
      if(p.house!=null)continue;
      naturalTrace(a,p.points,16);a.lineWidth=Math.max(8,p.width-8);a.strokeStyle='rgba(255,255,255,.92)';a.stroke();
    }
    a.resetTransform();erodeRoadEnds(a,layout,x0,y0);m.save();m.resetTransform();
    const cut=a.getImageData(0,0,w,h).data,im=m.getImageData(0,0,w,h),d=im.data;
    for(let i=3;i<d.length;i+=4)d[i]=Math.round(d[i]*(1-cut[i]/255));
    m.putImageData(im,0,0);m.restore();clip.width=1;
  }
  function naturalPathBatch(g,q,layout,paths,mat,terrain,lilyArt,cinderArt,protect=true){
    if(!paths.length)return;
    const min=(p,k)=>Math.min(...p.points.map(v=>v[k]))-p.width*.55-16,max=(p,k)=>Math.max(...p.points.map(v=>v[k]))+p.width*.55+16;
    paths=paths.filter(p=>max(p,0)>q.x&&min(p,0)<q.x+q.w&&max(p,1)>q.y&&min(p,1)<q.y+q.h);
    if(!paths.length)return;
    const x0=Math.max(q.x,Math.floor(Math.min(...paths.map(p=>min(p,0))))),y0=Math.max(q.y,Math.floor(Math.min(...paths.map(p=>min(p,1))))),
      x1=Math.min(q.x+q.w,Math.ceil(Math.max(...paths.map(p=>max(p,0))))),y1=Math.min(q.y+q.h,Math.ceil(Math.max(...paths.map(p=>max(p,1))))),w=x1-x0,h=y1-y0;
    if(w<=1||h<=1)return;
    const mask=canvas(w,h),m=mask.getContext('2d');m.translate(-x0,-y0);m.lineCap='round';m.lineJoin='round';
    // The mask is the union of the network, so joining paths cannot
    // accumulate extra colour or draw parallel material stripes.
    for(const p of paths){
      for(const [extra,opacity] of [[20,.045],[13,.11],[7,.21],[1,.47],[-5,.98]]){
        naturalTrace(m,p.points,p.porch?9:15);m.strokeStyle='rgba(255,255,255,'+opacity+')';m.lineWidth=Math.max(3,p.width+extra);m.stroke();
      }
    }
    if(protect)preservePaving(m,layout,x0,y0);
    const groveBlend=paths.every(p=>p.groveBlend);
    m.resetTransform();const im=m.getImageData(0,0,w,h),d=im.data;
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const i=(y*w+x)*4+3,v=d[i]/255;if(v<=.001)continue;
      const wx=x+x0,wy=y+y0,n=edgeNoise(wx,wy),fine=Math.sin(wx*.62+wy*.29)*Math.cos(wy*.48-wx*.34);
      d[i]=255*smooth01(v+(n*.34+fine*.10-.025)*4*v*(1-v))*(groveBlend?smooth01((wy-1335+(n-.5)*12)/105):1);
    }
    m.putImageData(im,0,0);
    const c=canvas(w,h),p=c.getContext('2d');p.translate(-x0,-y0);p.fillStyle=pathMaterial(p,mat,terrain,lilyArt,cinderArt);p.fillRect(x0,y0,w,h);
    const tint=mat==='grove'?'rgba(135,111,62,.58)':mat==='ruins'?'rgba(47,65,52,.40)':mat==='earth'?'rgba(104,95,54,.12)':mat==='lake'?'rgba(126,97,53,.13)':null;
    if(tint){p.fillStyle=tint;p.fillRect(x0,y0,w,h);}
    p.resetTransform();
    if(mat==='earth'&&x1>2500&&y0<1430&&cinderArt?.materials){
      const ash=canvas(w,h),a=ash.getContext('2d');a.translate(-x0,-y0);a.fillStyle=material(a,cinderArt.materials,1,0,165)||'#746454';a.fillRect(x0,y0,w,h);a.resetTransform();a.globalCompositeOperation='destination-in';
      const fade=a.createLinearGradient(0,1050-y0,0,1430-y0);fade.addColorStop(0,'rgba(0,0,0,.92)');fade.addColorStop(1,'rgba(0,0,0,0)');a.fillStyle=fade;a.fillRect(0,0,w,h);p.drawImage(ash,0,0);ash.width=1;
    }
    p.globalCompositeOperation='destination-in';p.drawImage(mask,0,0);g.drawImage(c,x0,y0);mask.width=1;c.width=1;
  }
  const porchContours=new Map();
  function porchContour(name,art){
    if(porchContours.has(name))return porchContours.get(name);
    const f=lilyFrame(name,art);if(!f)return null;
    const c=canvas(f[1][2],f[1][3]),g=c.getContext('2d');g.drawImage(f[0],...f[1],0,0,c.width,c.height);
    const w=c.width,h=c.height,d=g.getImageData(0,0,w,h).data,bottom=[];
    for(let x=0;x<w;x++){
      let v=.85;for(let y=h-1;y>=Math.floor(h*.55);y--)if(d[(y*w+x)*4+3]>100){v=y/h;break;}
      bottom.push(v);
    }
    const contour=u=>{const x=Math.max(0,Math.min(w-1,Math.round(u*(w-1))));let v=0,count=0;for(let d=-3;d<=3;d++){const i=x+d;if(i>=0&&i<w){v+=bottom[i];count++;}}return v/count;};
    porchContours.set(name,contour);c.width=1;return contour;
  }
  function naturalCollars(g,q,layout,terrain,lilyArt,island=false){
    if(!layout?.natural||!lilyArt?.ground)return;
    for(const c of layout.natural.collars){
      if((c.name==='lilyShrine')!==island)continue;
      const {x,y,w,h,door,front,width}=c;
      if(x+w<q.x||x-w>q.x+q.w||y-h<q.y||y+55>q.y+q.h+110)continue;
      // A living green skirt under the painted stone footings: the
      // texture comes from the actual shore soil, not a flat ochre oval.
      const rw=w*.68,rh=Math.max(23,h*.29),x0=Math.floor(x-rw-6),y0=Math.floor(y-rh-12),ww=Math.ceil(rw*2+12),hh=Math.ceil(rh*2+24);
      const a=canvas(ww,hh),p=a.getContext('2d'),mask=maskCanvas(ww,hh,(u,v)=>{
        const wx=x0+u*ww,wy=y0+v*hh,dx=(wx-x)/rw,dy=(wy-(y-6))/rh,noise=edgeNoise(wx,wy)*.16;
        return .90*(1-smooth01((Math.hypot(dx,dy)+noise-.50)/.52));
      });
      p.translate(-x0,-y0);p.fillStyle=material(p,lilyArt.ground,0,0,196)||'#788f44';p.fillRect(x0,y0,ww,hh);p.resetTransform();p.globalCompositeOperation='destination-in';p.drawImage(mask,0,0);g.drawImage(a,x0,y0);a.width=1;mask.width=1;
      const contour=porchContour(c.name,lilyArt);
      // Contact shadows track the alpha silhouette of the actual stone
      // foundation. Planting sits into the edge instead of floating nearby.
      g.save();g.translate(x-2,y-9);g.scale(w*.56,Math.max(12,h*.14));soft(g,0,0,1,'rgba(38,48,22,.40)');g.restore();
      for(let u=.13;u<.91;u+=.075){
        const v=contour?contour(u):.94;if(v<.72)continue;
        const xx=x+(u-.5)*w,yy=y+(v-1)*h;
        g.save();g.translate(xx,yy);g.scale(Math.max(8,w*.075),Math.max(5,h*.055));soft(g,0,0,1,'rgba(32,43,21,.36)');g.restore();
      }
      const offsets=c.name==='lilyFlowerCottage'?[.13,.77,.88]:c.name==='lilyCottage'?[.17,.29,.88]:c.name==='lilyRoseCottage'?[.14,.29,.63]:[.16,.27,.87];
      for(const [i,u] of offsets.entries()){
        const v=contour?contour(u):.94,xx=x+(u-.5)*w,yy=y+(v-1)*h;
        if(v<.73||Math.abs(xx-door[0])<width*.68)continue;
        const size=Math.min(40,w*(i===0?.28:.23));
        lilyPaint(g,i===1?'lilyMossStones':'lilyGroundcover',xx,yy+3,size,size*.46,lilyArt,.96,(u-.5)*.24);
        if(i!==1)lilyPaint(g,'lilyPetals',xx+(u-.5)*22,yy+9,size*.64,size*.33,lilyArt,.70,(u-.5)*.45);
      }
    }
  }
  function naturalPorchPaving(g,q,layout,terrain,island=false){
    if(!layout?.natural||!terrain)return;
    // Small weathered flagstones continue the last painted tread into the
    // dirt lane. The mask is measured from the real sprite contact point.
    for(const p of layout.natural.porches){
      if((p.name==='lilyShrine')!==island)continue;
      const [x,y]=p.door,[fx,fy]=p.front,width=p.width;
      const x0=Math.floor(x-width*.8-9),y0=Math.floor(y-10),w=Math.ceil(width*1.6+18),h=Math.ceil(fy-y+23);
      if(x0+w<q.x||x0>q.x+q.w||y0+h<q.y||y0>q.y+q.h||h<2)continue;
      const c=canvas(w,h),a=c.getContext('2d'),mask=maskCanvas(w,h,(u,v)=>{
        const wx=x0+u*w,wy=y0+v*h,along=Math.max(0,Math.min(1,(wy-y)/(Math.max(1,fy-y)))),cx=x+(fx-x)*along,
          side=Math.abs(wx-cx),edge=(width*.48-width*.12*along)+edgeNoise(wx,wy)*3.9+Math.sin(wx*.36+wy*.29)*1.1;
        return (1-smooth01((side-edge+3.5)/7))*smooth01((wy-y+10)/8)*smooth01((fy+6-wy)/21)*.94;
      });
      a.translate(-x0,-y0);a.fillStyle=material(a,terrain,1,0,68)||'#b3a58a';a.fillRect(x0,y0,w,h);
      a.fillStyle='rgba(151,153,119,.15)';a.fillRect(x0,y0,w,h);a.resetTransform();a.globalCompositeOperation='destination-in';a.drawImage(mask,0,0);g.drawImage(c,x0,y0);mask.width=1;c.width=1;
    }
  }
  function drawNaturalPaths(g,q,layout,terrain,lilyArt,cinderArt,onlyIsland=false){
    if(!layout?.worldPolish)return;
    const lily=layout.lilyglass;
    const lakePaths=(lily?.paths||[]).map(p=>({...p,material:'lake'}));
    if(!onlyIsland&&lily?.falls){
      const f=lily.falls,F=(u,v)=>[f.x-f.w*.5+u*f.w,f.y-f.h+v*f.h];
      lakePaths.push({width:19,points:[F(.70,.925),F(.72,.958),F(.70,.985)],material:'lake'});
    }
    const group=onlyIsland?lakePaths:layout.worldPolish.paths.concat(lakePaths);
    const materials=onlyIsland?['lake']:['village','cinder','earth','lake'];
    for(const mat of materials){
      naturalPathBatch(g,q,layout,group.filter(p=>p.material===mat&&!p.groveBlend),mat,terrain,lilyArt,cinderArt,!onlyIsland);
      if(mat==='earth')naturalPathBatch(g,q,layout,group.filter(p=>p.groveBlend),mat,terrain,lilyArt,cinderArt,!onlyIsland);
    }
    naturalPorchPaving(g,q,layout,terrain,onlyIsland);
  }
  function drawPlotSeats(g,q,layout,terrain,lilyArt){
    if(!layout?.natural)return;
    const plot=(x,y,w,h,kind)=>{
      const x0=Math.floor(x-13),y0=Math.floor(y-10),ww=Math.ceil(w+26),hh=Math.ceil(h+23);
      if(x0+ww<q.x||x0>q.x+q.w||y0+hh<q.y||y0>q.y+q.h)return;
      const c=canvas(ww,hh),a=c.getContext('2d'),m=maskCanvas(ww,hh,(u,v)=>{
        const wx=x0+u*ww,wy=y0+v*hh,
          dx=Math.max(x-wx,0,wx-x-w),dy=Math.max(y-wy,0,wy-y-h),d=Math.hypot(dx,dy);
        return (1-smooth01((d+(edgeNoise(wx,wy)-.5)*5)/12))*(kind==='farm'?.95:.90);
      });
      a.translate(-x0,-y0);a.fillStyle=material(a,lilyArt?.ground,1,0,kind==='farm'?80:120)||'#a59464';a.fillRect(x0,y0,ww,hh);
      a.fillStyle=kind==='farm'?'rgba(102,66,34,.59)':'rgba(126,122,87,.26)';a.fillRect(x0,y0,ww,hh);
      a.resetTransform();a.globalCompositeOperation='destination-in';a.drawImage(m,0,0);g.drawImage(c,x0,y0);c.width=1;m.width=1;
    };
    for(const f of layout.natural.farmSeats||[])plot(f.x-2,f.y-2,f.w+4,f.h+4,'farm');
    const well=layout.natural.wellApron;
    if(well)plot(well.x-well.width/2,well.y-well.height*.65,well.width,well.height,'well');
  }
  function drawLilyLand(g,q,layout,art){
    const lily=layout?.lilyglass;if(!lily||!art?.ground||q.x+q.w<1650||q.y+q.h<2200)return;
    const z=layout.regions.find(p=>p.id==='lake'),x0=Math.max(q.x,1650),y0=Math.max(q.y,2200),w=q.x+q.w-x0,h=q.y+q.h-y0;
    if(w<1||h<1)return;
    const a=canvas(w,h),p=a.getContext('2d'),m=maskCanvas(w,h,(u,v)=>{
      const x=x0+u*w,y=y0+v*h,dx=(x-z.x)/z.rx,dy=(y-z.y)/z.ry,n=edgeNoise(x,y);
      const core=smooth01((1.12-Math.pow(dx**4+dy**4,.25)+(n-.5)*.045)/.35);
      // The settlement extends further west than the original biome egg.
      // Blend it with a broad, asymmetric meadow, not a rectangle around
      // the map zone. The grass is the same material beneath each house.
      const west=Math.hypot((x-2100)/365,(y-3220)/520),lobe=(1-smooth01((west-.68+n*.045)/.45))*.85;
      return Math.max(core,lobe)*.86;
    });
    p.translate(-x0,-y0);p.fillStyle=material(p,art.ground,0,0,222)||'#87a449';p.fillRect(x0,y0,w,h);p.resetTransform();p.globalCompositeOperation='destination-in';p.drawImage(m,0,0);g.drawImage(a,x0,y0);a.width=1;m.width=1;
  }
  function drawLilyFinish(g,q,plan,art,layout,terrain,cinderArt,roadLayer){
    const lily=plan.lily;if(!lily||!art?.ground||q.y+q.h<1930||q.x+q.w<2080)return;
    // Replace the deep river's surface gradually with Lilyglass' own lagoon
    // material. Variable turquoise shallows follow both actual rocky banks.
    const bottom=plan.waterRows.filter(r=>r.y>=2830),x0=2100,y0=2830,w=1500,h=770;
    if(q.y+q.h>y0&&q.x+q.w>x0){
      const a=canvas(w,h),p=a.getContext('2d'),m=canvas(w,h),mg=m.getContext('2d'),im=mg.createImageData(w,h),d=im.data;
      p.translate(-x0,-y0);p.fillStyle=material(p,art.ground,1,1,260)||'#1b8996';p.fillRect(x0,y0,w,h);
      for(let y=0;y<h;y++){
        const wy=y+y0,r=bankAt({rows:bottom},wy),fade=smooth01((wy-y0)/135);
        for(let x=Math.max(0,Math.floor(r.left-x0));x<Math.min(w,r.right-x0);x++){
          const wx=x+x0,edge=Math.min(wx-r.left,r.right-wx),k=(y*w+x)*4;
          d[k+3]=255*fade*smooth01(edge/9)*.91;
        }
      }
      mg.putImageData(im,0,0);p.resetTransform();p.globalCompositeOperation='destination-in';p.drawImage(m,0,0);g.drawImage(a,x0,y0);a.width=1;m.width=1;
      g.save();riverTrace(g,bottom,1);g.clip();
      for(let y=2870;y<3600;y+=13){
        const r=bankAt({rows:bottom},y),wide=Math.min(1,(r.right-r.left)/420);
        for(const x of [r.left+16,r.right-16]){g.save();g.translate(x,y);g.scale(35+wide*14,22);soft(g,0,0,1,'rgba(101,228,190,.19)');g.restore();}
      }
      g.restore();
      // The island is a true irregular land polygon with a dark submerged
      // foot, rough stone rim and grassy top. Use the same sampled edges as
      // collision and the two separated moving-water masks.
      const island=lily.islandRows;
      function islandTrace(offset=0){
        g.beginPath();island.forEach((r,i)=>i?g.lineTo(r.left-offset,r.y):g.moveTo(r.left-offset,r.y));
        island.slice().reverse().forEach(r=>g.lineTo(r.right+offset,r.y));g.closePath();
      }
      g.save();islandTrace(5);g.strokeStyle='rgba(15,62,54,.55)';g.lineWidth=19;g.lineJoin='round';g.stroke();islandTrace(2);g.fillStyle=material(g,art.ground,0,1,132)||'#778366';g.fill();
      islandTrace(-6);g.fillStyle=material(g,art.ground,0,0,199)||'#8fa64b';g.fill();
      islandTrace(-7);g.clip();naturalCollars(g,q,layout,terrain,art,true);if(roadLayer)g.drawImage(roadLayer,q.x,q.y);naturalPorchPaving(g,q,layout,terrain,true);g.restore();
      // Short rocky clusters at the island foot rather than a smooth green
      // sticker. Leave actual bridge mouths completely open.
      for(let i=2;i<island.length-2;i+=9){const r=island[i];
        if(lily.decks.some(d=>Math.abs(r.y-d.y)<d.half+15))continue;
        for(const x of [r.left+11,r.right-11])lilyPaint(g,'lilyRockFern',x,r.y,30+6*Math.sin(i),20,art,.83);
      }
    }
    // Actual land approaches, with rockwork at the foot of the bridge.
    for(const a of lily.abutments||[]){
      g.save();g.translate(a.x,a.y);g.scale(a.w*.65,a.h*.55);soft(g,0,0,1,'rgba(133,119,82,.38)');g.restore();
      for(const sign of [-1,1])lilyPaint(g,'lilyShoreSlab',a.x+sign*a.w*.31,a.y+22,43,26,art,.96,sign*.15);
    }
    for(const mouth of layout?.natural?.bridgeMouths||[]){
      const {x,y,side}=mouth,x0=x-76,y0=y-38,w=152,h=76;
      if(x0+w<q.x||x0>q.x+q.w||y0+h<q.y||y0>q.y+q.h)continue;
      const c=canvas(w,h),a=c.getContext('2d'),m=maskCanvas(w,h,(u,v)=>{
        const wx=x0+u*w,wy=y0+v*h,along=(wx-x)*side,dy=Math.abs(wy-y);
        const outer=bankAt({rows:plan.waterRows},wy),island=bankAt({rows:lily.islandRows},wy);
        if(side>0&&wx>outer.left-2||side<0&&(wx<island.left+1||wx>island.right-1))return 0;
        const width=15+3*smooth01((along+65)/80);
        return (1-smooth01((dy-width+(edgeNoise(wx,wy)-.5)*4)/7))*smooth01((along+68)/36)*(1-smooth01((along-29)/21))*.95;
      });
      a.translate(-x0,-y0);a.fillStyle=material(a,terrain,1,0,78)||'#b3a78a';a.fillRect(x0,y0,w,h);
      a.fillStyle='rgba(158,147,111,.16)';a.fillRect(x0,y0,w,h);a.resetTransform();a.globalCompositeOperation='destination-in';a.drawImage(m,0,0);g.drawImage(c,x0,y0);c.width=1;m.width=1;
    }
    for(const p of lily.decals){if(p.x<q.x-60||p.x>q.x+q.w+60||p.y<q.y-60||p.y>q.y+q.h+60)continue;lilyPaint(g,p.name,p.x,p.y,p.w,p.h,art,p.alpha,p.angle);}
    const seatedShore=[];
    for(const p of lily.shore){
      if(p.edge)continue; // blue-rimmed water cutouts looked pasted over the bank
      const r=bankAt(plan,p.y),side=p.x<(r.left+r.right)/2?-1:1;
      const x=(side<0?r.left:r.right)+side*(p.w*.32+8),y=p.y;
      if(seatedShore.some(a=>Math.hypot(a.x-x,a.y-y)<(a.w+p.w)*.58+12))continue;
      seatedShore.push({x,y,w:p.w});
      if(x<q.x-60||x>q.x+q.w+60||y<q.y-60||y>q.y+q.h+60)continue;
      g.save();g.translate(x,y+3);g.scale(p.w*.49,p.h*.31);soft(g,0,0,1,'rgba(25,49,28,.37)');g.restore();
      lilyPaint(g,p.name,x,y,p.w*.9,p.h*.9,art,.94);
    }
    // The falls' rocks and stepped shelf are baked as terrain rather than
    // as an occluding billboard. The lower water spills into the lake.

  }
  // Bake shared, material-aware dirt paths, plot aprons and shoulder
  // vegetation into the existing map chunks. No per-frame ground work.
  function drawWorldPolish(g,q,layout,terrain,biomes,lilyArt,cinderArt,mosswatchFloor){
    const wp=layout?.worldPolish;if(!wp)return;
    const visible=(x,y,r)=>x+r>=q.x&&x-r<=q.x+q.w&&y+r>=q.y&&y-r<=q.y+q.h;
    const paintMaterial=(g,mat)=>{
      if(mat==='cinder')return material(g,cinderArt?.materials,1,0,146)||'#746454';
      if(mat==='ruins')return material(g,terrain,1,0,145)||'#858271';
      if(mat==='village')return material(g,terrain,1,0,144)||'#b6a075';
      return material(g,lilyArt?.ground,1,0,167)||'#b0a171';
    };
    const stroke=(ctx,pts)=>{
      ctx.beginPath();ctx.moveTo(...pts[0]);
      for(let i=1;i<pts.length-1;i++){const a=pts[i],b=pts[i+1];ctx.quadraticCurveTo(...a,(a[0]+b[0])/2,(a[1]+b[1])/2);}
      ctx.lineTo(...pts.at(-1));
    };
    // Small local mask patches are far cheaper than extra full-world
    // textures. Noise is world-stable across the 1800-unit chunk seams.
    function patch(x0,y0,w,h,mat,make,strength=1){
      x0=Math.floor(x0);y0=Math.floor(y0);w=Math.ceil(w);h=Math.ceil(h);
      if(w<2||h<2||x0+w<q.x||x0>q.x+q.w||y0+h<q.y||y0>q.y+q.h)return;
      const x1=Math.min(x0+w,q.x+q.w),y1=Math.min(y0+h,q.y+q.h);x0=Math.max(x0,q.x);y0=Math.max(y0,q.y);w=x1-x0;h=y1-y0;if(w<2||h<2)return;
      const c=canvas(w,h),a=c.getContext('2d'),m=canvas(w,h),mg=m.getContext('2d');
      mg.translate(-x0,-y0);make(mg);mg.resetTransform();
      const im=mg.getImageData(0,0,w,h),d=im.data;
      for(let y=0;y<h;y++)for(let x=0;x<w;x++){
        const i=(y*w+x)*4+3,v=d[i]/255;if(v<.002)continue;
        d[i]=255*strength*smooth01(v+(edgeNoise(x+x0,y+y0)*.46-.11)*4*v*(1-v));
      }
      mg.putImageData(im,0,0);a.translate(-x0,-y0);a.fillStyle=paintMaterial(a,mat);a.fillRect(x0,y0,w,h);
      if(mat==='grove'){a.fillStyle='rgba(78,83,39,.32)';a.fillRect(x0,y0,w,h);}
      if(mat==='ruins'){a.fillStyle='rgba(42,66,50,.48)';a.fillRect(x0,y0,w,h);}
      if(mat==='earth'){a.fillStyle='rgba(115,111,58,.12)';a.fillRect(x0,y0,w,h);}
      a.resetTransform();
      if(mat==='earth'&&x0>2500&&y0<1430&&cinderArt?.materials){
        const ash=canvas(w,h),ag=ash.getContext('2d');ag.translate(-x0,-y0);ag.fillStyle=material(ag,cinderArt.materials,1,0,146)||'#746454';ag.fillRect(x0,y0,w,h);ag.resetTransform();
        ag.globalCompositeOperation='destination-in';const fade=ag.createLinearGradient(0,1050-y0,0,1430-y0);fade.addColorStop(0,'rgba(0,0,0,.92)');fade.addColorStop(1,'rgba(0,0,0,0)');ag.fillStyle=fade;ag.fillRect(0,0,w,h);a.drawImage(ash,0,0);ash.width=1;
      }
      a.globalCompositeOperation='destination-in';a.drawImage(m,0,0);g.drawImage(c,x0,y0);c.width=1;m.width=1;
    }
    // Ground colour and broad, asymmetrical worn aprons under walls and
    // porch steps. Only a narrow darker base is the contact shadow.
    for(const f of wp.foundations){
      const {x,y,w,h,material:mat,door}=f;if(!visible(x,y,Math.max(w,h)*1.25))continue;
      if(f.station){
        g.save();g.translate(x,y);g.scale(w*1.35,h*1.35);soft(g,0,0,1,mat==='ruins'?'rgba(26,55,47,.23)':'rgba(155,146,77,.26)');g.restore();
      }else{
        g.save();g.translate(x,y-h*.33);g.scale(w*1.04,h*.86);soft(g,0,0,1,mat==='cinder'?'rgba(35,26,21,.51)':mat==='ruins'?'rgba(16,36,32,.43)':'rgba(85,87,38,.44)');g.restore();
      }
      patch(x-w-16,y-h-15,w*2+32,h*2+30,mat,mg=>{
        const blob=(xx,yy,rx,ry,alpha)=>{
          mg.save();mg.translate(xx,yy);mg.scale(rx,ry);
          const f=mg.createRadialGradient(0,0,0,0,0,1);f.addColorStop(0,'rgba(255,255,255,'+alpha+')');f.addColorStop(.48,'rgba(255,255,255,'+(alpha*.78)+')');f.addColorStop(.76,'rgba(255,255,255,'+(alpha*.41)+')');f.addColorStop(1,'rgba(255,255,255,0)');circle(mg,0,0,1,f);mg.restore();
        };
        blob(x,y-h*.16,w*.91,h*.80,f.station?.59:mat==='village'?.33:.43);
        if(door&&!f.shore){blob(door[0],door[1]+3,19,17,.43);}
      },.80);
      if(!f.station&&!f.shore){g.save();g.translate(x,y-7);g.scale(w*.73,Math.max(9,h*.31));soft(g,0,0,1,'rgba(33,41,20,.43)');g.restore();}
    }
    // A campsite or derelict site has tread-worn soil and little patches of
    // old moss, not a uniform circle under the entire clearing.
    for(const site of layout?.discoveries?.sites||[]){
      const siteProps=layout.landmarks.filter(p=>p.site===site.id);
      for(const p of siteProps){
        const x=p.x,y=p.y-5,rx=p.w*.60+8,ry=Math.max(15,p.h*.26+7);
        if(!visible(x,y,rx+12))continue;
        patch(x-rx-8,y-ry-8,rx*2+16,ry*2+16,site.mat,mg=>{
          mg.save();mg.translate(x,y);mg.scale(rx,ry);
          const f=mg.createRadialGradient(-.08,-.13,.05,0,0,1);
          f.addColorStop(0,'rgba(255,255,255,.82)');f.addColorStop(.52,'rgba(255,255,255,.67)');
          f.addColorStop(.82,'rgba(255,255,255,.25)');f.addColorStop(1,'rgba(255,255,255,0)');
          circle(mg,0,0,1,f);mg.restore();
        },site.kind==='mystery'?.68:.85);
        if(mosswatchFloor){
          const frame=mosswatchFloorFrames[site.kind==='mystery'?'moss':site.kind==='abandoned'?'leaves':'roots'];
          const w=p.w*.55,h=w*.52;
          g.save();g.translate(x+p.w*.28,y+ry*.49);g.rotate(p.x%5*.10-.2);g.globalAlpha=.55;g.drawImage(mosswatchFloor,...frame,-w/2,-h/2,w,h);g.restore();
        }
      }
    }
    // Shoulder details use the already approved original ground art. They
    // gradually change from moss and old masonry to meadow and blossom.
    for(const p of wp.edges){
      if(!visible(p.x,p.y,p.w))continue;
      if(p.material==='ruins'&&mosswatchFloor){const f=mosswatchFloorFrames[['moss','slate','leaves','masonry'][p.variant]],h=p.w*f[3]/f[2]*.74;g.save();g.translate(p.x,p.y);g.rotate(p.angle);g.globalAlpha=.73;g.drawImage(mosswatchFloor,...f,-p.w/2,-h/2,p.w,h);g.restore();}
      else if(lilyArt?.shore){
        const name=p.material==='lake'?['lilyPetals','lilyGroundcover','lilyMossStones','lilyPebbles'][p.variant]:p.material==='grove'?['lilyGroundcover','lilyMossStones','lilyPebbles','lilyGroundcover'][p.variant]:['lilyMossStones','lilyGroundcover','lilyPebbles','lilyGroundcover'][p.variant];
        lilyPaint(g,name,p.x,p.y,p.w,p.w*.55,lilyArt,p.material==='lake'?.83:.61,p.angle);
      }
    }
  }
  // Fade the already-painted lower soil/plant fringe of a building, NOT
  // its facade, window, roof, masonry, or stair. Keep contact shadows and
  // terrain texture underneath so there is no cut-out outline.
  function seatedBuilding(source,frame,door=.65){
    const c=canvas(frame[2],frame[3]),g=c.getContext('2d');g.drawImage(source,...frame,0,0,c.width,c.height);
    const w=c.width,h=c.height,im=g.getImageData(0,0,w,h),d=im.data,dist=new Float32Array(w*h),limit=39;
    for(let i=0;i<dist.length;i++)dist[i]=d[i*4+3]<35?0:limit;
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){let i=y*w+x;dist[i]=Math.min(dist[i],x?dist[i-1]+1:0,y?dist[i-w]+1:0,x&&y?dist[i-w-1]+1.414:limit);}
    for(let y=h-1;y>=0;y--)for(let x=w-1;x>=0;x--){
      const i=y*w+x,k=i*4,u=x/w,v=y/h;
      dist[i]=Math.min(dist[i],x<w-1?dist[i+1]+1:0,y<h-1?dist[i+w]+1:0,x<w-1&&y<h-1?dist[i+w+1]+1.414:limit);
      if(v<.72||!d[k+3])continue;
      const green=smooth01((d[k+1]-d[k]*.91+8)/38),earth=smooth01((d[k]-d[k+2]-18)/48)*smooth01((d[k+1]-d[k+2]-5)/30);
      const low=smooth01((v-.73)/.20),side=smooth01((Math.abs(u-door)-.10)/.17),protect=.08+.92*side;
      const blend=low*protect*(.24+.74*Math.max(green,earth));
      const f=1-blend*(1-smooth01(dist[i]/(7+30*blend)));
      // Neutralize the tiny magenta fringe on the lower cut-out plant
      // pixels without changing blossoms or any opaque architectural art.
      if(dist[i]<6&&low>.4&&d[k+2]>d[k+1]*1.18&&d[k]>d[k+1]*1.16){const q=(1-dist[i]/6)*low;d[k+2]=d[k+2]*(1-q*.48)+d[k+1]*q*.48;}
      d[k+3]=Math.round(d[k+3]*f);
    }
    g.putImageData(im,0,0);return c;
  }
  // 0.4.73: outdoor paths are a single ground classification, not eight
  // transparent ribbons. Geometry is shared; a material is chosen by location,
  // not by the originating path, so every crossing uses the same surface.
  function roadNetwork(layout){
    if(!layout)return [];
    const paths=[],add=(items,kind)=>{for(const p of items||[]){if(!p.points||p.points.length<2)continue;paths.push({...p,kind:p.kind||kind,roadKind:kind});}};
    add((layout.roads||[]).map((points,i)=>({points:i===4?[points[0],[0,layout.center]]:points,width:42,id:'artery-'+i})), 'main');
    add(layout.trails,'trail');add(layout.villagePaths,'town');add(layout.mosswatch?.paths,'ruins');add(layout.mosswatch?.realm?.paths,'ruins');
    add(layout.whisperwood?.paths,'grove');add(layout.cinderfall?.paths,'cinder');add(layout.lilyglass?.paths,'lake');
    add((layout.worldPolish?.paths||[]).filter(p=>p.id!=='forest-to-village-overlap'),'local');
    // The overlap formerly existed ONLY to cross-fade two painted strokes.
    // Restore the continuous logical road from the forest to the village.
    const town=paths.find(p=>p.id==='village-north');if(town&&town.points[0][0]!==1240)town.points=[[1240,1240],...town.points];
    for(const pool of layout.pools||[])if(pool.spring)add((pool.approaches||[]).map(points=>({points,width:16})),'grove');
    return paths;
  }
  function roadCurve(pts){
    const out=[pts[0]];
    for(let i=1;i<pts.length-1;i++){
      const a=pts[i-1],b=pts[i],c=pts[i+1],d1=Math.hypot(b[0]-a[0],b[1]-a[1]),d2=Math.hypot(c[0]-b[0],c[1]-b[1]);
      if(d1<.01||d2<.01)continue;
      const r=Math.min(26,d1*.30,d2*.30),u=[b[0]+(a[0]-b[0])*r/d1,b[1]+(a[1]-b[1])*r/d1],v=[b[0]+(c[0]-b[0])*r/d2,b[1]+(c[1]-b[1])*r/d2];
      out.push(u);for(let j=1;j<=4;j++){const t=j/4,z=1-t;out.push([z*z*u[0]+2*z*t*b[0]+t*t*v[0],z*z*u[1]+2*z*t*b[1]+t*t*v[1]]);}
    }out.push(pts.at(-1));return out;
  }
  // Smooth, deterministic terrain noise, independent of chunks and draw order.
  // Different wavelengths sculpt the broad trail, weathering and tiny edges.
  function roadNoise(x,y,scale,seed){
    const tx=x/scale,ty=y/scale,ix=Math.floor(tx),iy=Math.floor(ty),
      u=smooth01(tx-ix),v=smooth01(ty-iy);
    const hash=(a,b)=>{let n=Math.imul(a+seed,374761393)^Math.imul(b-seed,668265263);n=Math.imul(n^(n>>>13),1274126177);return ((n^(n>>>16))>>>0)/2147483648-1;};
    const a=hash(ix,iy),b=hash(ix+1,iy),c=hash(ix,iy+1),d=hash(ix+1,iy+1);
    return (a+(b-a)*u)*(1-v)+(c+(d-c)*u)*v;
  }
  function roadProfileStrength(x,y,layout,anchors){
    let f=1;
    for(const a of anchors){
      const dx=x-a[0],dy=y-a[1];if(Math.abs(dx)>31||Math.abs(dy)>31)continue;
      f=Math.min(f,smooth01((Math.hypot(dx,dy)-7)/24));if(f===0)break;
    }
    if(layout){
      const c=layout.center||1800;
      // The road at a real bridge/plaza or building threshold must remain
      // precisely registered with the approved art and collision geometry.
      f*=smooth01((Math.hypot(x-c,y-c)-230)/110);
      for(const d of layout.riverPlan?.decks||[]){
        if(Math.abs(y-d.y)>65||x<d.left-100||x>d.right+100)continue;
        const distance=Math.hypot(Math.max(d.left-28-x,x-d.right-28,0),Math.max(Math.abs(y-d.y)-14,0));
        f*=smooth01(distance/56);
      }
    }return f;
  }
  // Densify long runs before meandering them. A road is no longer a
  // constant-width spline: compacted sections and small widenings occur
  // throughout it, but the original endpoints and junctions stay fixed.
  function organicRoadCurve(path,layout,anchors){
    const curve=roadCurve(path.points),samples=[curve[0]];
    for(let i=1;i<curve.length;i++){
      const a=curve[i-1],b=curve[i],n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/13));
      for(let j=1;j<=n;j++){const t=j/n;samples.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]);}
    }
    const w=path.width;
    return samples.map(([x,y],i)=>{
      const a=samples[Math.max(0,i-1)],b=samples[Math.min(samples.length-1,i+1)],
        dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1;
      const f=roadProfileStrength(x,y,layout,anchors);
      const shift=f*(roadNoise(x,y,105,19)*Math.min(15,w*.34)+roadNoise(x,y,42,71)*w*.095);
      const old=2.8*Math.sin(x*.022+y*.014)+1.6*Math.sin(x*.053-y*.035),
        spread=roadNoise(x,y,57,51)*w*.18+roadNoise(x,y,19,97)*w*.085;
      return [x-dy*shift/d,y+dx*shift/d,Math.max(5,w*.37,w*.5+old*(1-f*.70)+spread*f)];
    });
  }
  // Signed distance to the UNION of variable-width roadbeds, evaluated in
  // world coordinates. Max is commutative: adding an overlapping path cannot
  // darken, lighten or create an inside edge at a junction.
  function roadDistanceField(paths,q,squares=[],organic=null){
    const {x:x0,y:y0,w,h}=q,field=new Float32Array(w*h).fill(-100);
    const variation=(x,y)=>2.8*Math.sin(x*.022+y*.014)+1.6*Math.sin(x*.053-y*.035);
    const anchors=organic?paths.flatMap(p=>p.points):[];
    const add=(a,b,width)=>{
      const dx=b[0]-a[0],dy=b[1]-a[1],len2=dx*dx+dy*dy;if(len2<.0001)return;
      const ra=organic?a[2]:Math.max(5,width*.5+variation(...a)),rb=organic?b[2]:Math.max(5,width*.5+variation(...b)),margin=Math.ceil(Math.max(ra,rb)+(organic?19:9));
      const minX=Math.max(x0,Math.floor(Math.min(a[0],b[0])-margin)),minY=Math.max(y0,Math.floor(Math.min(a[1],b[1])-margin)),maxX=Math.min(x0+w,Math.ceil(Math.max(a[0],b[0])+margin)),maxY=Math.min(y0+h,Math.ceil(Math.max(a[1],b[1])+margin));
      for(let y=minY;y<maxY;y++)for(let x=minX;x<maxX;x++){
        const px=x+.5-a[0],py=y+.5-a[1],t=Math.max(0,Math.min(1,(px*dx+py*dy)/len2)),ex=px-t*dx,ey=py-t*dy;
        const d=ra+(rb-ra)*t-Math.sqrt(ex*ex+ey*ey),i=(y-y0)*w+x-x0;if(d>field[i])field[i]=d;
      }
    };
    for(const p of paths){
      // Short-circuit paths outside the chunk before subdividing them.
      // The conservative margin covers the full displaced road and verge.
      if(organic){
        const margin=p.width*1.2+40,xs=p.points.map(v=>v[0]),ys=p.points.map(v=>v[1]);
        if(Math.max(...xs)+margin<x0||Math.min(...xs)-margin>x0+w||Math.max(...ys)+margin<y0||Math.min(...ys)-margin>y0+h)continue;
      }
      const curve=organic?organicRoadCurve(p,organic.layout,anchors):roadCurve(p.points);for(let i=1;i<curve.length;i++)add(curve[i-1],curve[i],p.width);
    }
    // Squares are also a part of the same union. A mask of their actual
    // polygon joins the roadbed, without another rectangle or outline.
    for(const sq of squares){const pts=sq.points,margin=organic?19:8,minX=Math.max(x0,Math.floor(Math.min(...pts.map(p=>p[0]))-margin)),minY=Math.max(y0,Math.floor(Math.min(...pts.map(p=>p[1]))-margin)),maxX=Math.min(x0+w,Math.ceil(Math.max(...pts.map(p=>p[0]))+margin)),maxY=Math.min(y0+h,Math.ceil(Math.max(...pts.map(p=>p[1]))+margin));
      for(let y=minY;y<maxY;y++)for(let x=minX;x<maxX;x++){
        let inside=false,best=Infinity;const wx=x+.5,wy=y+.5;
        for(let i=0,j=pts.length-1;i<pts.length;j=i++){
          const a=pts[j],b=pts[i],dx=b[0]-a[0],dy=b[1]-a[1],px=wx-a[0],py=wy-a[1],t=Math.max(0,Math.min(1,(px*dx+py*dy)/(dx*dx+dy*dy||1)));
          best=Math.min(best,(px-t*dx)**2+(py-t*dy)**2);
          if((a[1]>wy)!==(b[1]>wy)&&wx<(b[0]-a[0])*(wy-a[1])/(b[1]-a[1])+a[0])inside=!inside;
        }const d=Math.sqrt(best)*(inside?1:-1),i=(y-y0)*w+x-x0;if(d>field[i])field[i]=d;
      }
    }return field;
  }
  // Road surfaces use the original material relief rather than a flat
  // tint. The directional edge shading is evaluated on the *union*, with
  // two pixels of overscan so it cannot produce a seam at a chunk edge.
  function drawRoadNetwork474(g,q,layout,terrain,lilyArt,cinderArt,villageGround,paint=true){
    if(!layout)return null;
    const paths=roadNetwork(layout),{w,h}=q,pad=2,stride=w+pad*2,
      field=roadDistanceField(paths,{x:q.x-pad,y:q.y-pad,w:stride,h:h+pad*2},layout.villageSquares||[]),
      layer=canvas(w,h),a=layer.getContext('2d'),im=a.createImageData(w,h),d=im.data;
    function pixels(c,fallback){if(!c)return {w:1,h:1,d:fallback};const x={w:c.width,h:c.height,d:c.getContext('2d').getImageData(0,0,c.width,c.height).data};c.width=1;return x;}
    const gravel=pixels(materialTile(lilyArt?.ground,1,0,220),[166,137,89,255]),
      ash=pixels(materialTile(cinderArt?.materials,0,0,186),[88,78,69,255]),
      basalt=pixels(materialTile(cinderArt?.materials,1,0,154),[95,77,64,255]),
      scoria=pixels(materialTile(cinderArt?.materials,1,1,130),[80,64,52,255]),
      darkStone=pixels(materialTile(terrain,1,0,165),[147,137,115,255]),
      green=pixels(materialTile(terrain,0,0,136),[90,111,59,255]),
      town=pixels(villageGround?villageMarketTile(villageGround):materialTile(terrain,0,1,140),[176,153,113,255]);
    const idx=(t,x,y)=>((y%t.h+t.h)%t.h*t.w+(x%t.w+t.w)%t.w)*4;
    const lum=(t,i)=>t.d[i]*.26+t.d[i+1]*.60+t.d[i+2]*.14;
    const relief=(t,x,y)=>Math.max(-15,Math.min(15,(lum(t,idx(t,x-1,y-1))-lum(t,idx(t,x+1,y+1)))*.26));
    const native=layout.villageNativeCurve||[],nativeEnds=(layout.villagePaths||[]).filter(p=>p.house!=null&&p.points.at(-1)[0]>230&&p.points.at(-1)[0]<1233&&p.points.at(-1)[1]<2289).map(p=>p.points.at(-1));
    const nativeDist=(wx,wy)=>{let ds=Infinity;for(let i=1;i<native.length;i++){const [x,y]=native[i-1],[u,v]=native[i],dx=u-x,dy=v-y,t=Math.max(0,Math.min(1,((wx-x)*dx+(wy-y)*dy)/(dx*dx+dy*dy||1)));ds=Math.min(ds,(wx-x-t*dx)**2+(wy-y-t*dy)**2);}return Math.sqrt(ds);};
    const mix=(x,y,t)=>x+(y-x)*t;
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const i=y*w+x,fi=(y+pad)*stride+x+pad,dist=field[fi];if(dist<-8)continue;
      const wx=x+q.x,wy=y+q.y,E=edgeNoise(wx,wy),fine=Math.sin(wx*.47+wy*.29)*Math.cos(wy*.41-wx*.19);
      // Broken, embedded edges: soil and vegetation peek through tiny
      // indentations. The directional relief is inside the road, not
      // a drawn border or glow outside the road.
      const edge=dist+E*3.5+fine*1.65;
      let alpha=smooth01((edge+1.6)/3.35);if(alpha<.003)continue;
      // Respect Emberbrook's original painted plaza and actual through-road.
      // The NEW roadbed is unified, but these authored pixels aren't replaced.
      if(villageGround&&wx<1415&&wy>1240&&wy<2440){
        const keep=(1-smooth01((Math.abs(wy-layout.center)-27)/13))*smooth01((1405-wx)/92);
        alpha*=1-keep;
        if(wx<530&&wy>1810&&wy<2050)alpha*=smooth01((nativeDist(wx,wy)-9)/15);
        for(const [ex,ey] of nativeEnds){const dd=Math.hypot(wx-ex,wy-ey);if(dd<19)alpha*=.20+.80*smooth01(dd/19);}
      }
      if(alpha<.003)continue;
      const cinder=smooth01((wx-2350+E*23)/245)*smooth01((1450-wy+E*18)/250),
        forest=smooth01((1530-wy+E*14)/260)*smooth01((wx-360)/160)*smooth01((2420-wx)/235),
        ruins=smooth01((wy-2410+E*15)/150)*smooth01((1470-wx+E*14)/180),
        lake=smooth01((wy-2530)/225)*smooth01((wx-1920)/225),
        paved=smooth01((1455-wx)/205)*smooth01((wy-1250)/135)*smooth01((2450-wy)/165),
        royal=1-smooth01((Math.hypot(wx-layout.center,wy-layout.center)-231)/125);
      const j=idx(gravel,wx,wy),k=idx(ash,wx,wy),b=idx(basalt,wx,wy),
        s=idx(scoria,wx,wy),m=idx(darkStone,wx,wy),n=idx(town,wx,wy),u=idx(green,wx,wy);
      const weather=.55*Math.sin(wx*.047+wy*.031)+.27*Math.cos(wx*.092-wy*.041)+.18*Math.sin(wy*.139+wx*.069),
        broad=.50*Math.sin(wx*.016+wy*.012)+.32*Math.cos(wx*.031-wy*.018)+.18*Math.sin(wy*.057+wx*.025);
      const centre=smooth01((dist-1)/10),rim=1-smooth01((edge-1)/6),
        // NW light: one bank catches light, the other rests in shadow.
        // A junction is still one surface: there is no internal bank.
        normal=Math.max(-1,Math.min(1,(field[fi+1]-field[fi-1]+.8*(field[fi+stride]-field[fi-stride]))*.43)),
        bank=normal*rim*9-rim*3,
        grain=E*2.8+fine*1.8;
      const dl=lum(darkStone,m),bl=lum(basalt,b),al=lum(ash,k);
      const gravelRelief=relief(gravel,wx,wy),stoneRelief=relief(darkStone,wx,wy);
      const basaltRelief=cinder>.01?relief(basalt,wx,wy):0,ashRelief=cinder>.01?relief(ash,wx,wy):0;
      // Moss grows through old joints and around the broken stone edges,
      // not as a uniform green outline. Worn stone stays distinct in the
      // central travel lane, with irregular islands of exposed soil.
      const joint=smooth01((darkStone.d[m+1]-darkStone.d[m]+15)/24),
        moss=Math.max(smooth01((weather+broad*.46+rim*.40-.04)/.80)*(.29+.29*rim),joint*.52),
        rockWear=smooth01((broad*.75+weather*.42+centre*.36+.17)/.88),
        // The ascent's original painted orange soil continues out onto
        // the lower ground as a dusty track before the broken basalt.
        ridgeFoot=smooth01((wy-649+E*7)/116),
        cinderRock=(.20+.70*rockWear)*(.32+.68*ridgeFoot),
        roadRubble=smooth01((weather+.38*broad-.23)/.77)*.28;
      // Old paving is incomplete: visibly eroded stones along the road
      // shoulders reveal the actual moss/soil beneath in irregular patches.
      // The centre and every shared junction remain connected.
      alpha*=1-ruins*rim*smooth01((weather+broad*.65+joint*.28-.08)/.75)*.42;
      for(let c=0;c<3;c++){
        // Earth retains its true pebble texture and lighting. Patches of
        // packed soil, gravel and worn roots vary naturally along the lane.
        let v=gravel.d[j+c]*[.94,.88,.79][c]+gravelRelief+weather*5+broad*10;
        const woodland=gravel.d[j+c]*[.73,.69,.55][c]+[10,12,8][c]+gravelRelief*1.15+broad*11+weather*6;
        v=mix(v,mix(woodland,green.d[u+c]*[.67,.66,.54][c]+[17,12,8][c],moss*.52),forest);
        v=mix(v,gravel.d[j+c]*[.99,.95,.85][c]+gravelRelief+weather*4+broad*8,lake*.86);
        v=mix(v,town.d[n+c]*[.94,.93,.91][c]+weather*4+broad*5,paved);
        v=mix(v,darkStone.d[m+c]*[.94,.95,.94][c]+stoneRelief,royal);
        // Mosswatch: same stone family and world-space scale as the
        // castle court, cooled to weathered grey/olive and deep crevices
        // instead of the previous bright yellow paving.
        const stoneTone=(dl-128)*.88+[77,83,73][c]+(darkStone.d[m+c]-dl)*.24+stoneRelief*.80+weather*7+broad*9,
          mossTone=green.d[u+c]*[.50,.53,.48][c]+[24,30,22][c]+weather*5;
        v=mix(v,mix(stoneTone,mossTone,moss),ruins);
        // Cinderfall uses the actual fractured volcanic-stone texture:
        // warm rock faces, real dark cracks and patches of compact ash.
        const ashTone=(al-66)*1.13+[103,83,68][c]+(ash.d[k+c]-al)*.72+ashRelief,
          rockTone=(bl-73)*1.12+[119,100,84][c]+(basalt.d[b+c]-bl)*.82+basaltRelief,
          rubble=mix(ashTone,scoria.d[s+c]*.89+[29,17,9][c],roadRubble);
        const mineral=mix(rubble,rockTone,cinderRock)+weather*6+broad*8+(1-ridgeFoot)*[13,3,-4][c];
        v=mix(v,mineral,cinder);
        d[4*i+c]=v+bank+grain+centre*2;
      }
      d[4*i+3]=255*alpha;
    }
    a.putImageData(im,0,0);if(paint)g.drawImage(layer,q.x,q.y);return layer;
  }
  // Keep the approved volcanic road renderer byte-for-byte intact in the
  // volcanic core. Only the regional boundary mixes into the new roadbed.
  function volcanicRoadWeight(x,y){
    const e=edgeNoise(x,y);
    return smooth01((x-2350+e*23)/245)*smooth01((1450-y+e*18)/250);
  }
  function roadEdgeDetails(a,q,layout,field,pad,stride,floor){
    if(!floor)return;
    // Seeded, sparse patches of actual original painted leaves, roots,
    // moss and little fragments of stone. The same patches continue
    // across chunk boundaries. These are ground pixels, not objects.
    const step=27,reach=pad-2,x0=Math.floor((q.x-reach)/step)*step,y0=Math.floor((q.y-reach)/step)*step;
    for(let cy=y0;cy<q.y+q.h+reach;cy+=step)for(let cx=x0;cx<q.x+q.w+reach;cx+=step){
      const x=Math.round(cx+step*.5+roadNoise(cx,cy,step,301)*step*.46),
        y=Math.round(cy+step*.5+roadNoise(cx,cy,step,537)*step*.46),
        ix=x-q.x+pad,iy=y-q.y+pad;
      if(ix<1||iy<1||ix>=stride-1||iy>=q.h+pad*2-1)continue;
      const di=iy*stride+ix,dist=field[di];
      if(dist<-6||dist>5||volcanicRoadWeight(x,y)>.01||Math.hypot(x-layout.center,y-layout.center)<350)continue;
      // Do not change the texture of the original painted main street.
      if(x<1415&&y>1240&&y<2440&&Math.abs(y-layout.center)<55)continue;
      const seed=roadNoise(cx,cy,step,881);if(seed<-.05)continue;
      const ruins=y>2500&&x<1390,forest=y<1300&&x>360&&x<2410;
      const names=ruins?['masonry','slate','moss','cobbles']:forest?['roots','leaves','moss','mushrooms']:['masonry','cobbles','leaves','moss'],
        name=names[Math.min(3,Math.floor((roadNoise(cx,cy,step,179)+1)*2))],
        frame=mosswatchFloorFrames[name],size=12+(roadNoise(cx,cy,step,99)+1)*7,
        h=size*frame[3]/frame[2]*.74;
      a.save();a.translate(x-q.x,y-q.y);a.rotate(roadNoise(cx,cy,step,199)*Math.PI);
      a.globalAlpha=.48+.31*smooth01((seed+.08)/1.08);a.drawImage(floor,...frame,-size/2,-h/2,size,h);a.restore();
    }
  }
  function drawRoadNetwork(g,q,layout,terrain,lilyArt,cinderArt,villageGround,mosswatchFloor){
    if(!layout)return null;
    const paths=roadNetwork(layout),{w,h}=q,pad=20,stride=w+2*pad,
      field=roadDistanceField(paths,{x:q.x-pad,y:q.y-pad,w:stride,h:h+2*pad},layout.villageSquares||[],{layout}),
      layer=canvas(w,h),a=layer.getContext('2d'),im=a.createImageData(w,h),d=im.data;
    let legacy=null;
    if(q.x+w>2327&&q.y<1470){
      const old=drawRoadNetwork474(g,q,layout,terrain,lilyArt,cinderArt,villageGround,false);
      legacy=old.getContext('2d').getImageData(0,0,w,h).data;old.width=1;
    }
    const pix=(c,fallback)=>{if(!c)return {w:1,h:1,d:fallback};const o={w:c.width,h:c.height,d:c.getContext('2d').getImageData(0,0,c.width,c.height).data};c.width=1;return o;},
      gravel=pix(materialTile(lilyArt?.ground,1,0,238),[166,137,89,255]),
      soil=pix(materialTile(cinderArt?.materials,0,0,186),[88,78,69,255]),
      scree=pix(materialTile(lilyArt?.ground,0,1,132),[111,112,81,255]),
      slabs=pix(materialTile(terrain,1,0,165),[147,137,115,255]),
      lawn=pix(materialTile(terrain,0,0,145),[90,111,59,255]),
      town=pix(villageGround?villageMarketTile(villageGround):materialTile(terrain,0,1,140),[176,153,113,255]);
    const idx=(t,x,y)=>((y%t.h+t.h)%t.h*t.w+(x%t.w+t.w)%t.w)*4,
      lum=(t,i)=>t.d[i]*.26+t.d[i+1]*.60+t.d[i+2]*.14,
      // Emphasise the actual cracks, pebbles and micro-relief of each
      // source, rather than flattening it with a uniform tint.
      emboss=(t,x,y)=>Math.max(-25,Math.min(25,(lum(t,idx(t,x-1,y-1))-lum(t,idx(t,x+1,y+1)))*.48)),
      mix=(x,y,t)=>x+(y-x)*t;
    const native=layout.villageNativeCurve||[],nativeEnds=(layout.villagePaths||[]).filter(p=>p.house!=null&&p.points.at(-1)[0]>230&&p.points.at(-1)[0]<1233&&p.points.at(-1)[1]<2289).map(p=>p.points.at(-1));
    const nativeDist=(wx,wy)=>{let ds=Infinity;for(let i=1;i<native.length;i++){const [x,y]=native[i-1],[u,v]=native[i],dx=u-x,dy=v-y,t=Math.max(0,Math.min(1,((wx-x)*dx+(wy-y)*dy)/(dx*dx+dy*dy||1)));ds=Math.min(ds,(wx-x-t*dx)**2+(wy-y-t*dy)**2);}return Math.sqrt(ds);};
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const i=y*w+x,di=(y+pad)*stride+x+pad,p=i*4,dist=field[di],
        oldA=legacy?legacy[p+3]/255:0;
      if(dist<-16&&oldA===0)continue;
      const wx=x+q.x,wy=y+q.y,E=edgeNoise(wx,wy),cinder=legacy?volcanicRoadWeight(wx,wy):0;
      // This copies the previous version's exact approved road pixels.
      if(cinder===1){d[p]=legacy[p];d[p+1]=legacy[p+1];d[p+2]=legacy[p+2];d[p+3]=legacy[p+3];continue;}
      const forest=smooth01((1530-wy+E*14)/260)*smooth01((wx-360)/160)*smooth01((2420-wx)/235),
        ruins=smooth01((wy-2410+E*15)/150)*smooth01((1470-wx+E*14)/180),
        lake=smooth01((wy-2530)/225)*smooth01((wx-1920)/225),
        paved=smooth01((1455-wx)/205)*smooth01((wy-1250)/135)*smooth01((2450-wy)/165),
        royal=1-smooth01((Math.hypot(wx-layout.center,wy-layout.center)-231)/125);
      const n0=roadNoise(wx,wy,49,33),n1=roadNoise(wx,wy,15,67),n2=roadNoise(wx,wy,5,109),
        broad=roadNoise(wx,wy,105,19),patch=roadNoise(wx,wy,28,187);
      const j=idx(gravel,wx,wy),k=idx(soil,wx,wy),r=idx(scree,wx,wy),m=idx(slabs,wx,wy),t=idx(town,wx,wy),u=idx(lawn,wx,wy);
      const gl=lum(gravel,j),sl=lum(soil,k),rl=lum(scree,r),ml=lum(slabs,m),tl=lum(town,t),
        joint=smooth01((slabs.d[m+1]-slabs.d[m]+15)/24);
      // Large side lobes, smaller notches, and granular scallops. The
      // stone contour also erodes more strongly at its genuine joints.
      // The resulting width changes even along a dead-straight route.
      const erosion=n0*5.7+n1*3.1+n2*1.35+ruins*(smooth01((ml-112)/62)*2.8-joint*2.7),
        ed=dist+Math.max(-4.2,Math.min(7.5,erosion)),
        core=smooth01((ed+1.5)/3.4),
        shoulder=smooth01((ed+9.0)/8.2)*(1-core)*(.22+.39*smooth01((n0+.64*n1+.22)/1.18)),
        bed=smooth01((ed+1)/10),outer=1-smooth01((ed+1.5)/6.7);
      // Deepest contact is on the shaded bank, not a luminous outlined
      // border. Shadows stop at the crossing because the field is unioned.
      const nx=(field[di+1]-field[di-1])*.5,ny=(field[di+stride]-field[di-stride])*.5,
        normal=Math.max(-1,Math.min(1,(nx+ny*.8)*.89)),
        cut=smooth01((ed+2.6)/4)*(1-smooth01((ed-2)/8.2)),
        lit=Math.max(0,normal)*16*cut,shade=Math.max(0,-normal)*30*cut,
        bank=(lit-shade-6*cut)*(1-.55*royal)*(1+.18*n1);
      const earthPatch=smooth01((broad*.45+n0*.6+patch*.65+.16)/1.24),
        exposedRock=smooth01((patch*.74+n0*.64+n1*.20-.10)/.82)*(.18+.52*forest+.18*lake),
        moss=Math.max(joint*.46,smooth01((patch+n0*.45+outer*.36-.05)/.91)*(.27+.42*outer)),
        eroded=ruins*(.16+.30*outer)*smooth01((n1+n0*.70+joint*.34-.1)/.92);
      let alpha=(core+shoulder)*(1-eroded);
      if(villageGround&&wx<1415&&wy>1240&&wy<2440){
        const keep=(1-smooth01((Math.abs(wy-layout.center)-27)/13))*smooth01((1405-wx)/92);
        alpha*=1-keep;
        if(wx<530&&wy>1810&&wy<2050)alpha*=smooth01((nativeDist(wx,wy)-9)/15);
        for(const [ex,ey] of nativeEnds){const dd=Math.hypot(wx-ex,wy-ey);if(dd<19)alpha*=.20+.80*smooth01(dd/19);}
      }
      const oldWeight=cinder*oldA,newWeight=(1-cinder)*alpha,sum=oldWeight+newWeight;
      if(sum<.003)continue;
      const ge=emboss(gravel,wx,wy),se=emboss(soil,wx,wy),re=exposedRock>.01?emboss(scree,wx,wy):0,
        me=ruins>.001||royal>.001?emboss(slabs,wx,wy):0,te=paved>.001?emboss(town,wx,wy):0;
      const grain=n2*3+patch*4+broad*10;
      for(let c=0;c<3;c++){
        // A genuinely earthy cross section: compacted and lighter in
        // the worn centre, looser dark soil and moss at its edges.
        const grit=(gl-140)*1.13+[150,123,88][c]+(gravel.d[j+c]-gl)*.73+ge*.9,
          dirt=(sl-66)*1.20+[117,94,65][c]+(soil.d[k+c]-sl)*.65+se,
          mossSoil=lawn.d[u+c]*[.63,.65,.53][c]+[15,13,9][c],
          rock=(rl-93)*1.05+[123,113,92][c]+(scree.d[r+c]-rl)*.52+re,
          compressed=mix(dirt,grit,.42+earthPatch*.46),
          woods=mix(mix(dirt,grit,.28+earthPatch*.45),rock,exposedRock),
          sandy=mix(dirt,grit,.66+earthPatch*.25)+[14,10,7][c];
        let surface=mix(compressed,woods,forest);surface=mix(surface,sandy,lake);
        const pavedStone=(tl-128)*1.17+[138,117,84][c]+(town.d[t+c]-tl)*.64+te*.84;
        surface=mix(surface,mix(pavedStone,dirt,outer*.65+(.12*(1-earthPatch))),paved);
        const grey=(ml-128)*1.10+[75,82,71][c]+(slabs.d[m+c]-ml)*.27+me*.96,
          overgrown=mix(mix(grey,mossSoil,moss),dirt*.78,outer*.24*(1-n0));
        surface=mix(surface,overgrown,ruins);
        const verge=mix(dirt*.81,mossSoil,forest*.63+ruins*.55+lake*.23);
        surface=mix(surface,verge,outer*(.42+.21*n0)*(1-royal*.8));
        surface=mix(surface,slabs.d[m+c]*[.94,.95,.94][c]+me*.65,royal);
        surface+=bank+grain+bed*5;
        d[p+c]=(surface*newWeight+(legacy?legacy[p+c]:0)*oldWeight)/sum;
      }
      d[p+3]=255*Math.min(1,sum);
    }
    a.putImageData(im,0,0);
    roadEdgeDetails(a,q,layout,field,pad,stride,mosswatchFloor);
    g.drawImage(layer,q.x,q.y);return layer;
  }
  // Living Landscape: an entirely visual, world-coordinate grass relief.
  // Three bands of land undulation and real painted grass grain share the
  // same NW light. No artificial height or extra solid geometry is added.
  function grassMaterial(img,col,row,size){
    const c=materialTile(img,col,row,size);if(!c)return null;
    const w=c.width,d=c.getContext('2d').getImageData(0,0,w,w).data,mean=[0,0,0],out=new Int16Array(w*w*3);
    for(let i=0;i<d.length;i+=4)for(let k=0;k<3;k++)mean[k]+=d[i+k];
    for(let k=0;k<3;k++)mean[k]/=w*w;
    for(let y=0;y<w;y++)for(let x=0;x<w;x++){
      const i=(y*w+x)*4,j=(y*w+x)*3,n=(((y+w-2)%w)*w+(x+w-2)%w)*4,s=(((y+2)%w)*w+(x+2)%w)*4;
      const relief=(d[n]+2*d[n+1]+d[n+2]-d[s]-2*d[s+1]-d[s+2])*.072;
      for(let k=0;k<3;k++)out[j+k]=Math.round((d[i+k]-mean[k])*.85+relief);
    }c.width=1;return {w,d:out};
  }
  function grassReliefField(q,layout){
    const step=12,x0=Math.floor(q.x/step)*step,y0=Math.floor(q.y/step)*step,w=Math.ceil((q.x+q.w-x0)/step)+1,h=Math.ceil((q.y+q.h-y0)/step)+1;
    const data=new Float32Array(w*h*5),pockets=layout.landscape.pockets;
    const elevation=(x,y)=>24*roadNoise(x,y,205,476)+11*roadNoise(x,y,88,87)+4*roadNoise(x,y,38,227);
    for(let j=0;j<h;j++)for(let i=0;i<w;i++){
      const x=x0+i*step,y=y0+j*step,n=roadNoise(x,y,150,29),m=roadNoise(x,y,55,137),
        slope=elevation(x-13,y-10)-elevation(x+13,y+10),index=(j*w+i)*5;
      let lush=.25+.22*n,wet=0,dry=0;
      for(const z of layout.regions||[]){
        const d=Math.hypot((x-z.x)/z.rx,(y-z.y)/z.ry),a=smooth01((1.35-d)/.65);
        if(z.id==='grove'||z.id==='ruins')lush=Math.max(lush,.82*a);
        if(z.id==='lake')wet=Math.max(wet,.65*a);
      }
      for(const p of pockets){
        const d=Math.hypot((x-p.x)/p.rx,(y-p.y)/p.ry),a=smooth01((1.25-d)/.68);
        if(p.kind==='wood')lush=Math.max(lush,.9*a);
        if(p.kind==='wet'){lush=Math.max(lush,.66*a);wet=Math.max(wet,.85*a);}
        if(p.kind==='dry')dry=Math.max(dry,.84*a);
        if(p.kind==='wild'||p.kind==='meadow')lush= lush*(1-.65*a)+.24*.65*a;
      }
      data[index]=Math.max(-.32,Math.min(.30,n*.18+m*.10+slope*.023));
      data[index+1]=Math.max(0,Math.min(1,lush));data[index+2]=wet;data[index+3]=dry;
      data[index+4]=1-volcanicRoadWeight(x,y);
    }
    return {step,x0,y0,w,h,data};
  }
  function drawLivingGrass(g,q,layout,terrain,biomes,lilyArt,groveProps,floor,cinderArt){
    if(!layout?.landscape)return;
    const f=grassReliefField(q,layout),a=f.data,im=g.getImageData(0,0,q.w,q.h),d=im.data;
    const grass=grassMaterial(terrain,0,0,245),wood=grassMaterial(biomes,0,1,285)||grass,
      flower=grassMaterial(lilyArt?.ground,0,0,315)||grass;
    if(grass){
      const xs=new Int32Array(q.w),xf=new Float32Array(q.w),gx=new Int32Array(q.w),wx=new Int32Array(q.w),fx=new Int32Array(q.w);
      for(let x=0;x<q.w;x++){
        const X=q.x+x,u=(X-f.x0)/f.step;xs[x]=Math.floor(u)*5;xf[x]=u%1;
        gx[x]=(X%grass.w)*3;wx[x]=(X%wood.w)*3;fx[x]=(X%flower.w)*3;
      }
      for(let y=0;y<q.h;y++){
        const Y=q.y+y,v=(Y-f.y0)/f.step,yy=Math.floor(v),t=v-yy,
          row=yy*f.w*5,row2=row+f.w*5,gr=Y%grass.w*grass.w*3,wr=Y%wood.w*wood.w*3,fr=Y%flower.w*flower.w*3;
        for(let x=0;x<q.w;x++){
          const i=(y*q.w+x)*4,R=d[i],G=d[i+1],B=d[i+2];
          if(G<=R-3||G<=B-7)continue;
          const weight=smooth01((G-R+3)/23)*smooth01((G-B+7)/26);
          if(weight<.02)continue;
          const l=row+xs[x],b=row2+xs[x],u=xf[x],p=(1-u)*(1-t),r=u*(1-t),s=(1-u)*t,k=u*t;
          const get=j=>a[l+j]*p+a[l+5+j]*r+a[b+j]*s+a[b+5+j]*k;
          const protect=get(4);if(protect<.001)continue;
          const light=get(0),lush=get(1),wet=get(2),dry=get(3),m=weight*protect,
            green=1-lush,wild=.24+wet*.31,gi=gr+gx[x],wi=wr+wx[x],fi=fr+fx[x];
          const grain=j=>(grass.d[gi+j]*green+wood.d[wi+j]*lush)*(1-wild)+flower.d[fi+j]*wild;
          d[i]=R+m*(R*light+grain(0)*.62+dry*10-wet*8);
          d[i+1]=G+m*(G*light+grain(1)*.62-dry*8+wet*2);
          d[i+2]=B+m*(B*light+grain(2)*.62-dry*7+wet*5);
        }
      }
      g.putImageData(im,0,0);
    }
    const visible=(x,y,r)=>x+r>=q.x&&x-r<=q.x+q.w&&y+r>=q.y&&y-r<=q.y+q.h&&volcanicRoadWeight(x,y)<.9;
    // Soft, physically situated canopy shadows reinforce actual trees, not
    // invented circles across the terrain. Roads and native floors draw later.
    for(const t of layout.trees||[]){
      if(!visible(t.x,t.y,t.w)||t.w<45)continue;
      g.save();g.translate(t.x+t.w*.20,t.y+t.w*.075);g.rotate(.26);
      g.scale(t.w*.73,t.w*.39);
      const sh=g.createRadialGradient(-.12,-.1,.08,0,0,1);
      sh.addColorStop(0,'rgba(14,32,20,.36)');sh.addColorStop(.54,'rgba(22,39,22,.20)');sh.addColorStop(1,'rgba(22,39,22,0)');
      circle(g,0,0,1,sh);g.restore();
    }
    function patch(source,frame,x,y,w,h,alpha,angle=0,base=false){
      if(!source||!frame)return;
      g.save();g.translate(x,y);g.rotate(angle);g.globalAlpha=alpha;
      g.drawImage(source,...frame,-w/2,base?-h*.85:-h/2,w,h);g.restore();
    }
    for(const c of layout.landscape.clusters){
      if(!visible(c.x,c.y,c.rx+10))continue;
      if(c.kind==='wood'||c.kind==='dry'){
        const keys=c.kind==='wood'?['moss','leaves','roots']:['leaves','masonry','slate'];
        patch(floor,mosswatchFloorFrames[keys[c.seed%3]],c.x,c.y,c.rx*1.72,c.ry*1.45,.38+(c.seed%17)/100,(c.seed%7-3)*.10);
      }else{
        const frame=lilyFrame('lilyGroundcover',lilyArt);
        if(frame)patch(frame[0],frame[1],c.x,c.y,c.rx*1.75,c.ry*1.55,.43+(c.seed%17)/100,(c.seed%9-4)*.06);
      }
    }
    for(const p of layout.landscape.decor){
      if(!visible(p.x,p.y,p.w+4))continue;
      let source,frame,flat=false;
      if(['leaves','moss','roots'].includes(p.name)){
        source=floor;frame=mosswatchFloorFrames[p.name];flat=true;
      }else if(p.name==='dry'){
        source=cinderArt?.nature;frame=cinderNatureFrames.cinderDryShrub;
      }else if(p.name==='fern'||p.name==='grass'&&p.kind==='wood'){
        source=groveProps;frame=grovePropFrames[p.name==='fern'?'groveFern':'groveGrass'];
      }else if(p.name==='flowers'){
        source=groveProps;frame=grovePropFrames.groveFlowers;
      }else{
        const name=({grass:'lilyGroundcover',wild:'lilyWildFlowers',pebbles:'lilyPebbles',reeds:'lilyReeds'})[p.name];
        const f=lilyFrame(name,lilyArt);if(f)[source,frame]=f;flat=p.name==='pebbles'||p.name==='grass';
      }
      if(!source||!frame)continue;
      const h=p.w*frame[3]/frame[2]*(flat?.76:.91);
      if(!flat){g.save();g.globalAlpha=p.alpha;g.fillStyle='rgba(20,37,18,.20)';g.beginPath();g.ellipse(p.x+2,p.y+1,p.w*.35,p.w*.12,.15,0,Math.PI*2);g.fill();g.restore();}
      patch(source,frame,p.x,p.y,p.w,h,p.alpha,p.angle,!flat);
    }
  }
  // The legacy fixed-geometry plates were painted with much brighter lime grass.
  // Grade only green pixels in the source once, BEFORE terrain baking; stone,
  // water, orange lava, alpha and the authored path geometry are unchanged.
  function legacyGrassPixel(r,g,b,strength=1){
    const t=strength*smooth01((g-r-7)/40)*smooth01((g-b-12)/42)*smooth01((g-70)/95);
    return [r+t*(r*.74+g*.07-r),g+t*(g*.61+8-g),b+t*(b*.84+7-b)];
  }
  function gradeLegacyGrass(source,strength=1){
    if(!source)return null;
    const c=canvas(source.width,source.height),g=c.getContext('2d',{willReadFrequently:true});g.drawImage(source,0,0);
    const im=g.getImageData(0,0,c.width,c.height),d=im.data;
    for(let i=0;i<d.length;i+=4){
      if(d[i+3]===0||d[i+1]<=d[i]+7||d[i+1]<=d[i+2]+12||d[i+1]<=70)continue;
      const rgb=legacyGrassPixel(d[i],d[i+1],d[i+2],strength);d[i]=rgb[0];d[i+1]=rgb[1];d[i+2]=rgb[2];
    }
    g.putImageData(im,0,0);return c;
  }
  // Match ceremonial sandstone to the softer shared masonry. Only warm,
  // moderately saturated stone is affected; blue heraldry, deep shadows,
  // brilliant gold and the exact alpha silhouette are preserved.
  function heritageStonePixel(r,g,b){
    const t=.76*smooth01((r-g-3)/25)*smooth01((g-b-3)/26)*
      (1-smooth01((r-g-45)/28))*smooth01((g-66)/95);
    return [r-t*(r-g)*.23,g-t*2,b+t*(g-b)*.37];
  }
  function gradeHeritageStone(source){
    if(!source)return null;
    const c=canvas(source.width,source.height),g=c.getContext('2d',{willReadFrequently:true});g.drawImage(source,0,0);
    const im=g.getImageData(0,0,c.width,c.height),d=im.data;
    for(let i=0;i<d.length;i+=4){
      if(!d[i+3]||d[i]<=d[i+1]+3||d[i+1]<=d[i+2]+3||d[i+1]<=66)continue;
      const rgb=heritageStonePixel(d[i],d[i+1],d[i+2]);d[i]=rgb[0];d[i+1]=rgb[1];d[i+2]=rgb[2];
    }
    g.putImageData(im,0,0);return c;
  }
  // Choose only land-side foundation and bank contact points. Doorways
  // and traversable bridge approaches stay open, with no geometry changes.
  function masonrySeats(layout){
    if(!layout?.riverPlan)return [];
    const plan=layout.riverPlan,C=layout.center||defaultCenter,out=[];
    const rng=random(71042),add=(x,y,w,kind)=>out.push({x,y,w,kind,region:null});
    for(let i=0;i<8;i++){
      const a=(i+.5)*Math.PI/4;
      for(const delta of [-.09,.09]){
        const v=a+delta,sin=Math.sin(v),r=211+rng()*5;
        add(C+Math.cos(v)*r,C+sin*r+Math.max(0,sin)*20,22+rng()*13,'masonry');
      }
    }
    for(const d of plan.decks||[]){
      if(!d.major)continue;
      const east=d.eastLanding?.railEnd||d.eastMouth+115;
      if(Number.isFinite(east))for(const side of [-1,1])for(let i=0;i<4;i++){
        const x=east-58+i*21+4*rng(),y=d.y+side*(47+rng()*5);
        add(x,y,21+13*rng(),'masonry');
      }
      if(d.entrance)for(const side of [-1,1])for(let i=0;i<5;i++){
        const x=d.entrance.railStart+(d.westMouth-d.entrance.railStart)*(i+.5)/5;
        add(x,d.y+side*(47+5*rng()),22+rng()*8,'masonry');
      }
    }
    for(const s of plan.bankScenes||[]){
      if((plan.decks||[]).some(d=>Math.abs(s.y-d.y)<d.half+58))continue;
      const b=bankAt(plan,s.y),sign=s.side<0?-1:1;
      const x=(sign<0?b.left:b.right)+sign*(12+6*rng());
      add(x,s.y,23+rng()*12,'shore');
    }
    return out;
  }
  // Visual-only seating: these are the real sprite foot anchors, not collision radii.
  // Never add a gameplay prop, hit box, cover zone, or path to obtain a visual blend.
  function vegetationSeats(layout){
    if(!layout)return [];
    const result=[],add=(x,y,w,kind,region)=>{if(Number.isFinite(x+y+w)&&w>=18)result.push({x,y,w,kind,region});};
    for(const t of layout.trees||[])add(t.x,t.y+23,t.w,'tree',t.artVariant?'grove':null);
    for(const z of layout.covers||[])if(z.kind==='bush'||z.kind==='groveFern'||z.kind==='fern')add(z.x+z.w*.5,z.y+z.h+5,z.w,z.kind==='bush'?'bush':'fern',z.kind==='groveFern'?'grove':null);
    for(const a of layout.ambient||[])if(a.name==='rock')add(a.x,a.y,a.w,'rock',null);
    for(const p of layout.landmarks||[]){
      if(p.waterOnly||p.waterDeck||p.groundSeated||p.deck)continue;
      if(/^(lilyCherry|lilyCherryPale|lilyBirch|lilyWillow|groveSacredTree|ruinDeadOak)$/.test(p.name))add(p.x,p.frontContactY??p.contactY??p.y,p.w,'tree',p.region);
      else if(/^(groveBoulder|groveLog|groveStump|lilyRockFern|lilyShoreRocks|lilyLog)$/.test(p.name))add(p.x,p.y,p.w,'rock',p.region);
    }
    return result.concat(masonrySeats(layout));
  }
  // Existing surface colors plus the actual road alpha protect stone, water and lava.
  // Use world-space pixel classification, so a chunk boundary cannot make a new seam.
  function vegetationSeatWeight(r,g,b,roadAlpha=0){
    return smooth01((g-r+3)/17)*smooth01((g-b+5)/23)*(1-smooth01(roadAlpha/190));
  }
  function drawVegetationSeats(g,q,layout,groveProps,floor,baseAtlas,roadLayer){
    const seats=vegetationSeats(layout).filter(p=>{
      const rx=Math.min(92,p.w*.70+9),ry=Math.min(38,p.w*.29+7);
      return p.x+rx>=q.x&&p.x-rx<=q.x+q.w&&p.y+ry>=q.y&&p.y-ry<=q.y+q.h;
    });
    if(!seats.length)return;
    const pixels=g.getImageData(0,0,q.w,q.h).data;
    const roads=roadLayer?.getContext('2d').getImageData(0,0,q.w,q.h).data;
    const patch=canvas(1),mask=canvas(1);
    for(const s of seats){
      const rx=Math.min(92,s.w*.70+9),ry=Math.min(38,s.w*.29+7);
      const x0=Math.floor(s.x-rx),y0=Math.floor(s.y-ry),w=Math.ceil(rx*2+1),h=Math.ceil(ry*2+1);
      const left=Math.max(x0,q.x),top=Math.max(y0,q.y),right=Math.min(x0+w,q.x+q.w),bottom=Math.min(y0+h,q.y+q.h);
      if(right<=left||bottom<=top)continue;
      patch.width=mask.width=w;patch.height=mask.height=h;
      const p=patch.getContext('2d'),m=mask.getContext('2d'),im=m.createImageData(w,h),a=im.data;
      let coverage=0;
      for(let y=top;y<bottom;y++)for(let x=left;x<right;x++){
        const i=((y-q.y)*q.w+x-q.x)*4,j=((y-y0)*w+x-x0)*4;
        const alpha=vegetationSeatWeight(pixels[i],pixels[i+1],pixels[i+2],roads?.[i+3]||0);
        a[j]=a[j+1]=a[j+2]=255;a[j+3]=Math.round(255*alpha);coverage+=alpha;
      }
      if(coverage<=0)continue;
      m.putImageData(im,0,0);
      const r=random((Math.round(s.x)*73856093^Math.round(s.y)*19349663)>>>0),tree=s.kind==='tree',grove=s.region==='grove'||s.region==='ruins';
      p.translate(s.x-x0,s.y-y0);
      // The soft root contact is irregular and tight to the foot, not a circular halo.
      for(let i=0;i<5;i++){
        const dx=(r()-.5)*rx*.82,dy=(r()-.5)*ry*.56,ww=rx*(.36+r()*.31),hh=ry*(.23+r()*.32);
        p.save();p.translate(dx,dy);p.scale(ww,hh);
        const grad=p.createRadialGradient(0,0,.06,0,0,1);
        grad.addColorStop(0,tree?'rgba(51,48,25,.22)':'rgba(34,44,22,.20)');
        grad.addColorStop(.55,'rgba(39,44,20,.14)');grad.addColorStop(1,'rgba(39,44,20,0)');
        circle(p,0,0,1,grad);p.restore();
      }
      // The new irregular moss/leaves/roots decals meet the approved painted sprite bases.
      if(floor&&(tree||s.kind==='masonry'||s.kind==='shore')){
        for(let i=0;i<2;i++){
          const fr=mosswatchFloorFrames[tree?(i===0?'roots':'leaves'):(i===0?'moss':'masonry')],ww=rx*(.85+r()*.36),hh=ww*.53;
          p.save();p.translate((r()-.5)*rx*.7,(r()-.25)*ry*.48);p.rotate((r()-.5)*.8);
          p.globalAlpha=tree?(i===0?.27:.16):(i===0?.35:.23);p.drawImage(floor,...fr,-ww/2,-hh/2,ww,hh);p.restore();
        }
      }
      // Vary asymmetric small grass tufts along the root edge, following existing grass art.
      const source=grove&&groveProps?groveProps:baseAtlas||groveProps;
      const fr=source===baseAtlas?frames.grass:grovePropFrames.groveFern;
      if(source&&fr){
        const n=tree?4:s.kind==='rock'?2:3;
        for(let i=0;i<n;i++){
          const side=i%2?-1:1,angle=(i<2?.36:.92)+r()*.36;
          const xx=side*rx*angle*.79,yy=ry*(.02+r()*.48);
          const ww=Math.min(27,Math.max(9,s.w*(.14+r()*.09))),hh=ww*fr[3]/fr[2]*.74;
          p.save();p.translate(xx,yy);p.rotate((r()-.5)*.25);p.globalAlpha=.45+r()*.20;
          p.drawImage(source,...fr,-ww/2,-hh*.83,ww,hh);p.restore();
        }
      }
      p.resetTransform();p.globalAlpha=1;p.globalCompositeOperation='destination-in';p.drawImage(mask,0,0);p.globalCompositeOperation='source-over';
      g.drawImage(patch,x0,y0);
    }
    patch.width=mask.width=1;
  }
  async function ground(terrain=null,layout=null,chunk=null,biomes=null,cliff=null,villageGround=null,bridge=null,monument=null,projected=null,mosswatchFloor=null,groveHill=null,groveSpring=null,cinderArt=null,lilyArt=null,grovePropsImage=null,checkpoint=async()=>{},baseAtlas=null){
    const size=layout?.size||defaultSize,C=layout?.center||defaultCenter,R=layout?.river||defaultRiver;
    const q=chunk||{x:0,y:0,w:size,h:size};
    const c=canvas(q.w,q.h),g=c.getContext('2d'),r=random(426);
    g.translate(-q.x,-q.y);
    const meadowTile=materialTile(terrain,0,0,245),pathTile=materialTile(terrain,0,1,156);
    // The new authored meadow is already graded; do not desaturate it a second time.
    const meadow=meadowTile?g.createPattern(meadowTile,'repeat'):null,stone=material(g,terrain,1,0,215),river=material(g,terrain,1,1,170),lavaMaterial=material(g,biomes,0,0,195),lakeMaterial=material(g,biomes,1,1,175);
    // Painterly meadow: big light pools and subtle organic color around them.
    const base=g.createLinearGradient(0,0,size,size);base.addColorStop(0,'#618b38');base.addColorStop(.4,'#789b42');base.addColorStop(1,'#476b32');
    g.fillStyle=meadow||base;g.fillRect(0,0,size,size);
    for(let i=0;i<550;i++){
      const x=r()*size,y=r()*size,d=36+r()*145;
      soft(g,x,y,d,choice(r,['rgba(135,187,78,.24)','rgba(48,91,36,.25)','rgba(163,188,85,.12)','rgba(31,82,52,.18)']),'rgba(91,127,45,0)');
    }
    await checkpoint(1/8);
    // Grass strokes and tiny botanical clusters; not a checkerboard of pixels.
    g.lineCap='round';
    for(let i=0;i<(meadow?13000:64000);i++){
      const x=r()*size,y=r()*size,h=1.5+r()*4,dx=(r()-.5)*3;
      line(g,x,y,x+dx,y-h,choice(r,['rgba(42,86,38,.17)','rgba(178,198,92,.15)','rgba(100,135,49,.22)','rgba(72,113,38,.22)']),.6+r()*.9);
    }
    for(let i=0;i<(meadow?1600:4000);i++){
      const x=r()*size,y=r()*size;
      ellipse(g,x,y,1+r()*3,1+r()*1.5,'rgba(60,86,35,.18)');
      if(r()<.33){circle(g,x,y-1,1.3,choice(r,['#e7d99c','#e5b752','#d3c4df','#b7cf86']));}
    }
    await checkpoint(2/8);
    // Give each place a distinct material palette and a natural transition into
    // the meadow. The same ground texture remains visible under the colour.
    const softRegion=(x,y,rx,ry,col)=>{
      g.save();g.translate(x,y);g.scale(rx,ry);soft(g,0,0,1,col,'rgba(25,57,38,0)');g.restore();
    };
    const paintedBiome=(x,y,rx,ry,col,row,tile,opacity)=>{
      if(!biomes||x+rx<q.x||x-rx>q.x+q.w||y+ry<q.y||y-ry>q.y+q.h)return;
      const w=Math.ceil(rx*2),h=Math.ceil(ry*2),patch=canvas(w,h),a=patch.getContext('2d');
      const pat=material(a,biomes,col,row,tile);if(!pat)return;
      a.fillStyle=pat;a.fillRect(0,0,w,h);
      if(layout?.villagePlate&&x<1550&&y>2150&&y<3100){
        const mask=maskCanvas(160,160,(u,v)=>{
          const wx=x+(u-.5)*w,wy=y+(v-.5)*h,d=Math.hypot((u-.5)*2,(v-.5)*2);
          // Long, natural transition, with no rectangular bitmap corners.
          const band=d+edgeNoise(wx,wy)*.028;
          return 1-smooth01((band-.48)/.52);
        });
        a.globalCompositeOperation='destination-in';a.drawImage(mask,0,0,w,h);mask.width=1;mask.height=1;
      }else{
        // Preserve the approved distant biomes; only the village's southern
        // forest transition changes in this pass.
        a.globalCompositeOperation='destination-in';a.save();a.translate(w/2,h/2);a.scale(w/2,h/2);
        const mask=a.createRadialGradient(0,0,0,0,0,1);mask.addColorStop(0,'rgba(0,0,0,1)');mask.addColorStop(.59,'rgba(0,0,0,.98)');mask.addColorStop(.8,'rgba(0,0,0,.58)');mask.addColorStop(1,'rgba(0,0,0,0)');circle(a,0,0,1,mask);a.restore();
      }
      g.globalAlpha=opacity;g.drawImage(patch,x-w/2,y-h/2);g.globalAlpha=1;patch.width=1;patch.height=1;
    };
    for(const [x,y,rx,ry] of layout?.belts||[]){softRegion(x,y,rx*1.14,ry*1.27,'rgba(24,78,43,.43)');paintedBiome(x,y,rx*1.13,ry*1.2,0,1,245,.47);}
    drawMosswatchRealmBase(g,biomes,q,layout?.regions?.find(z=>z.id==='ruins'));
    if(cinderArt?.materials)drawCinderBase(g,q,layout?.regions?.find(z=>z.id==='cinder'),cinderArt.materials);
    for(const z of layout?.regions||[]){
      if(z.id==='cinder'){
        if(cinderArt?.materials)continue;
        paintedBiome(z.x,z.y,z.rx*1.27,z.ry*1.25,1,0,280,.98);
        softRegion(z.x,z.y,z.rx*1.25,z.ry*1.25,biomes?'rgba(49,33,38,.22)':'rgba(49,33,38,.96)');
        softRegion(z.x+45,z.y-30,z.rx*.96,z.ry*.90,biomes?'rgba(83,38,28,.27)':'rgba(83,38,28,.76)');
        for(let i=0;i<200;i++){
          const a=r()*Math.PI*2,d=Math.sqrt(r()),x=z.x+Math.cos(a)*d*z.rx,y=z.y+Math.sin(a)*d*z.ry;
          ellipse(g,x,y,3+r()*8,1+r()*4,choice(r,['rgba(35,25,29,.49)','rgba(86,55,47,.70)','rgba(166,78,35,.30)']));
          if(i%3===0)line(g,x,y,x+8+r()*15,y-2-r()*7,'rgba(230,107,48,.25)',.8+r());
        }
      }else if(z.id==='lake'){
        paintedBiome(z.x,z.y,z.rx*1.16,z.ry*1.15,0,1,260,.67);
        softRegion(z.x,z.y,z.rx*1.24,z.ry*1.20,'rgba(38,128,100,.48)');
        for(let i=0;i<130;i++){
          const a=r()*Math.PI*2,d=Math.sqrt(r()),x=z.x+Math.cos(a)*d*z.rx,y=z.y+Math.sin(a)*d*z.ry;
          ellipse(g,x,y,2+r()*4,1+r()*3,choice(r,['rgba(217,243,156,.46)','rgba(94,172,140,.31)','rgba(241,194,225,.35)']));
        }
      }else if(z.id==='village'){
        softRegion(z.x,z.y,z.rx*1.12,z.ry*1.1,'rgba(192,139,70,.36)');
        for(const h of layout.houses||[])softRegion(h.x+h.w/2,h.y+h.h+15,h.w*.71,82,'rgba(184,145,83,.68)');
        for(const p of layout.landmarks.filter(p=>p.region===z.id))softRegion(p.x,p.y-17,p.w*.9,p.h*.78,'rgba(187,151,84,.58)');
      }else if(z.id==='grove'){
        paintedBiome(z.x,z.y,z.rx*1.22,z.ry*1.21,0,1,250,.90);
        softRegion(z.x,z.y,z.rx*1.18,z.ry*1.18,'rgba(17,69,55,.63)');
        for(const t of layout.trees.filter(t=>((t.x-z.x)/z.rx)**2+((t.y-z.y)/z.ry)**2<1))softRegion(t.x,t.y-10,t.w*.9,t.h*.74,'rgba(10,48,37,.34)');
        for(let i=0;i<200;i++){
          const a=r()*Math.PI*2,d=Math.sqrt(r()),x=z.x+Math.cos(a)*d*z.rx,y=z.y+Math.sin(a)*d*z.ry;
          if(r()<.4)ellipse(g,x,y,1+r()*3,1+r()*2,'rgba(157,237,169,.28)');
          else ellipse(g,x,y,2+r()*4,1+r()*2,'rgba(26,86,57,.22)');
        }
      }else if(z.id==='ruins'){
        const k=z.core||z;
        paintedBiome(k.x,k.y,k.rx*1.25,k.ry*1.24,0,1,250,.74);
        // Broad, layered shadow underneath the haunted forest. No rectangular
        // lighting boundary and no loss of terrain texture or collision cues.
        softRegion(k.x,k.y,k.rx*1.26,k.ry*1.30,'rgba(12,28,40,.90)');
        softRegion(k.x-150,k.y+40,k.rx*.84,k.ry*.87,'rgba(22,39,42,.61)');
        for(const t of layout.trees.filter(t=>((t.x-k.x)/k.rx)**2+((t.y-k.y)/k.ry)**2<1))softRegion(t.x,t.y-16,t.w*1.22,t.h*.85,'rgba(8,19,29,.63)');
        for(const p of layout.landmarks.filter(p=>p.region===z.id&&p.name!=='crystals'&&!p.castle)){
          const x=p.x,y=p.y-12,rx=p.w*.78,ry=Math.max(34,p.h*.53);
          g.save();g.beginPath();
          for(let j=0;j<15;j++){const a=j*Math.PI*2/15,k=.82+r()*.18,px=x+Math.cos(a)*rx*k,py=y+Math.sin(a)*ry*k;j?g.lineTo(px,py):g.moveTo(px,py);}g.closePath();
          g.fillStyle='rgba(23,39,42,.91)';g.fill();g.clip();g.globalAlpha=.78;g.fillStyle=stone||'#aaa286';g.fillRect(x-rx,y-ry,rx*2,ry*2);g.globalAlpha=1;
          g.fillStyle='rgba(15,35,48,.48)';g.fillRect(x-rx,y-ry,rx*2,ry*2);
          for(let j=0;j<32;j++)ellipse(g,x+(r()-.5)*rx*2,y+(r()-.5)*ry*2,2+r()*8,1+r()*4,'rgba(52,87,68,.44)');g.restore();
        }
      }
    }
    await checkpoint(3/8);
    // A soft meadow fringe leads into the haunted woodland instead of a
    // black horizontal strip directly beneath the last houses.
    if(layout?.villagePlate)for(const [x,y,rx,ry] of [[420,2455,230,108],[710,2460,245,118],[1010,2450,195,118]]){
      softRegion(x,y,rx,ry,'rgba(121,151,64,.28)');
    }
    const plate=layout?.villagePlate;
    if(plate&&plate.x+plate.w>=q.x&&plate.x<=q.x+q.w&&plate.y+plate.h>=q.y&&plate.y<=q.y+q.h){
      if(villageGround){
        const pw=Math.ceil(plate.w),ph=Math.ceil(plate.h),patch=canvas(pw,ph),pg=patch.getContext('2d');
        pg.drawImage(villageGround,0,0,pw,ph);
        // A broad, varying blend at the meadow edges. The north-west cliff
        // is preserved, while the central market and southern grass no longer
        // reveal the boundary of the hand-painted plate.
        const blend=maskCanvas(260,260,(u,v)=>{
          const wx=plate.x+u*plate.w,wy=plate.y+v*plate.h,n=edgeNoise(wx,wy);
          const northCliff=1-smooth01((v-.26)/.17),leftWidth=26*northCliff+(1-northCliff)*(104+28*n);
          const edge=Math.min(smooth01(u*pw/leftWidth),smooth01((1-u)*pw/(105+25*n)),smooth01(v*ph/(26+6*n)),smooth01((1-v)*ph/(142+34*n)));
          return edge;
        });
        pg.globalCompositeOperation='destination-in';pg.drawImage(blend,0,0,pw,ph);blend.width=1;blend.height=1;
        g.drawImage(patch,plate.x,plate.y,plate.w,plate.h);patch.width=1;patch.height=1;
      }
    }
    if(plate&&villageGround&&q.x<1490&&q.x+q.w>0&&q.y<C+65&&q.y+q.h>C-65){
      extendVillageRoad(g,plate,villageGround,'west',C);
      extendVillageRoad(g,plate,villageGround,'east',C);
    }
    // Hand-positioned garden beds and meadow clusters. Tiny painted leaves,
    // flowers and dark soil sit flat on the ground, separate from taller props.
    for(const [i,p] of (layout?.villagePlantings||[]).entries()){
      if(p.x+p.rx<q.x||p.x-p.rx>q.x+q.w||p.y+p.ry<q.y||p.y-p.ry>q.y+q.h)continue;
      const d=random(43809+i*79),earth=p.kind==='yard',wild=p.kind==='wild';
      softRegion(p.x,p.y,p.rx,p.ry,earth?'rgba(130,100,58,.42)':wild?'rgba(80,115,41,.37)':'rgba(53,92,35,.44)');
      for(let j=0;j<(earth?24:48);j++){
        const a=d()*Math.PI*2,k=Math.sqrt(d())*.91,x=p.x+Math.cos(a)*p.rx*k,y=p.y+Math.sin(a)*p.ry*k;
        if(earth){ellipse(g,x,y,1+d()*3,1+d()*1.7,choice(d,['rgba(177,145,98,.39)','rgba(94,71,41,.36)','rgba(167,159,102,.46)']));continue;}
        const hh=2+d()*4;line(g,x,y,x+(d()-.5)*3,y-hh,choice(d,['#6a9c39','#4d7f30','#9fbd51']),.8+d()*.7);
        if(d()<.27){
          const bloom=choice(d,wild?['#ded9b1','#c4a4b9','#d8b761']:['#fff2c6','#f3c954','#d89eac','#decdf0']);
          for(let petal=0;petal<4;petal++){const t=petal*Math.PI/2;circle(g,x+Math.cos(t)*1.25,y-hh+Math.sin(t)*1.25,1.1,bloom);}
          circle(g,x,y-hh,.7,'#ad7f35');
        }
      }
    }
    await checkpoint(4/8);
    // A continuous, hand-authored rock terrace. Height and passage widths are
    // taken from the same layout records used by input, collision and A*.
    for(const t of layout?.terraces||[]){
      if(t.artPlate){
        if(t.grovePlate)continue;
        if(!villageGround){
          for(const [poly,color] of [[t.cliffPoly,'#655b45'],[t.topPoly,'#7c9f49'],...t.passages.filter(p=>p.kind!=='drop').map(p=>[p.poly,'#c7ae81'])]){
            g.beginPath();poly.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fillStyle=color;g.fill();
          }
        }
        // A subtle worn lip makes the downward-only hop discoverable.
        const drop=t.passages.find(p=>p.kind==='drop');
        if(drop){const [x,y]=drop.route[0];ellipse(g,x,y+1,19,5,'rgba(200,192,132,.48)');}
        continue;
      }
      const {x0,x1,y0,y1,face}=t,w=x1-x0,baseY=y1+face;
      if(x1+65<q.x||x0-65>q.x+q.w||baseY+80<q.y||y0-60>q.y+q.h)continue;
      const tr=random(434721),rockPath=()=>{
        g.beginPath();g.moveTo(x0,y1);g.lineTo(x1,y1);g.lineTo(x1,baseY);g.lineTo(x0,baseY);g.closePath();
      };
      // A low dark skirt and broad cast shadow anchor the entire cliff.
      g.save();g.fillStyle='rgba(25,41,24,.18)';g.fillRect(x0-6,y1+12,w+12,face+4);
      for(let xx=x0;xx<=x1;xx+=32)soft(g,xx+9,baseY+12,36,'rgba(24,40,24,.27)');g.restore();
      const polyPath=poly=>{g.moveTo(...poly[0]);for(const p of poly.slice(1))g.lineTo(...p);g.closePath();};
      // Textured side facets follow the actual terrain contour, then the grass
      // top is clipped over them. This breaks up the flat rectangular silhouette.
      for(const poly of t.sideFaces||[]){
        g.save();g.beginPath();polyPath(poly);g.clip();
        if(t.topPoly){g.beginPath();g.rect(x0-80,y0-80,w+160,y1-y0+face+160);polyPath(t.topPoly);g.clip('evenodd');}
        const minX=Math.min(...poly.map(p=>p[0])),maxX=Math.max(...poly.map(p=>p[0])),minY=Math.min(...poly.map(p=>p[1])),maxY=Math.max(...poly.map(p=>p[1]));
        g.fillStyle='#777b58';g.fillRect(minX,minY,maxX-minX,maxY-minY);
        if(cliff)g.drawImage(cliff,cliff.width*.23,cliff.height*.12,cliff.width*.34,cliff.height*.65,minX,minY,maxX-minX,maxY-minY);
        g.fillStyle='rgba(25,42,27,.24)';g.fillRect(minX,minY,maxX-minX,maxY-minY);g.restore();
      }
      g.save();if(t.topPoly){g.beginPath();polyPath(t.topPoly);g.clip();}
      const upper=g.createLinearGradient(x0,y0,x1,y1);upper.addColorStop(0,'rgba(215,232,140,.22)');upper.addColorStop(.7,'rgba(169,203,86,.10)');upper.addColorStop(1,'rgba(43,78,27,.08)');
      g.fillStyle=upper;g.fillRect(x0-25,y0-20,w+50,y1-y0+30);g.restore();
      // Varied protruding ledge stones, never a repeated decorative border.
      const outline=t.topPoly||[[x0,y1],[x0,y0],[x1,y0],[x1,y1]];
      for(let j=1;j<outline.length;j++){
        const [a,b]=outline[j-1],[c,d]=outline[j];
        line(g,a,b,c,d,'rgba(49,67,35,.75)',6);line(g,a,b,c,d,'rgba(133,160,79,.6)',2.5);
        const n=Math.ceil(Math.hypot(c-a,d-b)/12);for(let i=0;i<n;i++){
          const f=(i+.5)/n,xx=a+(c-a)*f,yy=b+(d-b)*f;
          if(tr()<.4){ellipse(g,xx,yy,4+tr()*7,2+tr()*4,choice(tr,['#747d5b','#9c9b78','#718550']));}
          for(let k=0;k<3;k++)line(g,xx+tr()*6-3,yy,xx+tr()*6-3,yy-3-tr()*6,choice(tr,['#a2bb56','#6c873e','#4c6935']),1+tr());
        }
      }
      g.save();rockPath();g.clip();g.fillStyle='#665f51';g.fillRect(x0,y1,w,face);
      if(cliff){
        // Sample a single long cross section of the original texture, no
        // repeated identical rock sprites lined up along the wall.
        g.drawImage(cliff,0,cliff.height*.25,cliff.width,cliff.height*.42,x0,y1-4,w,face+8);
      }else{
        for(let xx=x0;xx<x1;){const ww=19+tr()*33;slab(g,xx,y1,ww,face+4,tr,['#696a59','#8d8770','#7e7965','#565b4a']);xx+=ww-1;}
      }
      const shade=g.createLinearGradient(0,y1,0,baseY);shade.addColorStop(0,'rgba(255,224,164,.17)');shade.addColorStop(.2,'rgba(36,38,31,.06)');shade.addColorStop(1,'rgba(23,39,23,.39)');g.fillStyle=shade;g.fillRect(x0,y1,w,face);
      // Grass hangs over the face in varied little curtains.
      for(let i=0;i<110;i++){
        const xx=x0+tr()*w,yy=y1-1,hh=5+tr()*16;
        if(t.passages.some(p=>xx>=p.x0&&xx<=p.x1))continue;
        line(g,xx,yy,xx+(tr()-.5)*6,yy+hh,choice(tr,['#769144','#47652e','#a6b765','#648237']),1.2+tr()*3);
      }
      g.restore();
      // Each walkable band is visibly distinct: deep individual treads with
      // risers, a gradually sloping cobble track, and a bare drop notch.
      for(const p of t.passages){
        const ww=p.x1-p.x0;
        if(p.kind==='drop'){
          // Broken railing and a grassy flat lip, but NO stairs or path up.
          g.fillStyle='#6f8150';g.fillRect(p.x0+3,y1-9,ww-6,9);
          line(g,p.x0+5,y1-1,p.x1-5,y1-1,'#c7c893',3);
          for(let i=0;i<8;i++){const xx=p.x0+7+tr()*(ww-14);ellipse(g,xx,baseY+3+tr()*6,3+tr()*5,2+tr()*2,'#877f64');}
          continue;
        }
        g.save();g.fillStyle='#514c3f';g.fillRect(p.x0-3,y1-2,ww+6,face+5);g.beginPath();g.rect(p.x0+3,y1-1,ww-6,face+3);g.clip();
        if(p.kind==='stair'){
          const n=7,dh=face/n;
          for(let i=0;i<n;i++){
            const yy=y1+i*dh;g.fillStyle=i%2?'#b0a78b':'#c6ba98';g.fillRect(p.x0,yy,ww,dh-2);
            if(stone){g.globalAlpha=.42;g.fillStyle=stone;g.fillRect(p.x0,yy,ww,dh-2);g.globalAlpha=1;}
            line(g,p.x0,yy+1,p.x1,yy+1,'rgba(255,240,201,.72)',1.7);line(g,p.x0,yy+dh-2,p.x1,yy+dh-2,'#6d6655',3);
            for(let xx=p.x0+20+(i%2)*10;xx<p.x1;xx+=29)line(g,xx,yy+3,xx,yy+dh-3,'rgba(88,80,62,.45)',.8);
          }
        }else{
          g.fillStyle='#b9a170';g.fillRect(p.x0,y1,ww,face+3);
          if(pathTile){g.fillStyle=g.createPattern(pathTile,'repeat');g.fillRect(p.x0,y1,ww,face+3);}
          const slope=g.createLinearGradient(0,y1,0,baseY);slope.addColorStop(0,'rgba(220,205,158,.18)');slope.addColorStop(1,'rgba(47,45,29,.26)');g.fillStyle=slope;g.fillRect(p.x0,y1,ww,face+3);
          for(const xx of [p.x0+6,p.x1-6])line(g,xx,y1,xx,baseY,'rgba(78,83,49,.55)',4);
        }
        g.restore();
        line(g,p.x0+2,y1,p.x0+2,baseY,'#827b60',4);line(g,p.x1-2,y1,p.x1-2,baseY,'#8e8567',4);
      }
      // Low broken wood rail on the CLOSED stretches only. Three clear gaps
      // align exactly with the stair, hop-down notch and ramp.
      let x=x0;const rail=(a,b)=>{if(b-a<8)return;for(let xx=a+4;xx<b;xx+=25){line(g,xx+2,y1-2,xx+2,y1-15,'#403d29',5);line(g,xx,y1-2,xx,y1-16,'#a78d55',4);}line(g,a,y1-13,b,y1-13,'#4e4329',5);line(g,a,y1-14,b,y1-14,'#b49a5e',2);};
      for(const p of t.passages){rail(x,p.x0);x=p.x1;}rail(x,x1);
    }
    for(const z of layout?.regions||[])if(z.id==='ruins'||z.id==='grove'||z.id==='cinder'||z.id==='lake'){
      const k=z.core||z;g.save();g.translate(k.x,k.y);g.scale(k.rx*1.33,k.ry*1.33);
      const shade=g.createRadialGradient(0,0,0,0,0,1);
      const ruins=z.id==='ruins',cinder=z.id==='cinder',lake=z.id==='lake';
      shade.addColorStop(0,ruins?'rgba(15,28,42,.65)':cinder?(biomes?'rgba(55,28,26,.27)':'rgba(55,28,26,.76)'):lake?'rgba(24,100,89,.20)':'rgba(13,52,47,.26)');
      shade.addColorStop(.57,ruins?'rgba(18,34,46,.58)':cinder?(biomes?'rgba(56,29,25,.29)':'rgba(56,29,25,.66)'):lake?'rgba(24,100,89,.16)':'rgba(13,52,47,.20)');
      shade.addColorStop(.81,ruins?'rgba(18,34,46,.27)':cinder?'rgba(86,40,25,.29)':lake?'rgba(24,100,89,.09)':'rgba(13,52,47,.10)');
      shade.addColorStop(1,'rgba(18,34,46,0)');circle(g,0,0,1,shade);g.restore();
      for(const p of layout.landmarks.filter(p=>p.region===z.id&&['shrine','crystals'].includes(p.name))){
        softRegion(p.x,p.y-8,p.w*1.55,p.w*.85,ruins?'rgba(43,201,187,.36)':'rgba(71,184,137,.20)');
      }
    }
    drawMosswatchRealmRoads(g,terrain,q,layout?.mosswatch?.realm,layout);
    drawWhisperwoodGround(g,terrain,q,layout?.whisperwood,groveHill,layout);
    drawCinderGround(g,q,layout?.cinderfall,cinderArt?.materials,cinderArt?.ridge,cinderArt?.nature,cinderArt?.buildings);
    drawLilyLand(g,q,layout,lilyArt);
    drawLivingGrass(g,q,layout,terrain,biomes,lilyArt,grovePropsImage,mosswatchFloor,cinderArt);
    drawWorldPolish(g,q,layout,terrain,biomes,lilyArt,cinderArt,mosswatchFloor);
    naturalCollars(g,q,layout,terrain,lilyArt);
    drawPlotSeats(g,q,layout,terrain,lilyArt);
    await checkpoint(5/8);
    const roadLayer=drawRoadNetwork(g,q,layout,terrain,lilyArt,cinderArt,villageGround,mosswatchFloor);
    // These hand-painted surfaces sit physically above the outdoor roadbed.
    drawMosswatch(g,terrain,q,layout?.mosswatch);
    drawMosswatchFloor(g,q,layout?.mosswatch?.realm,mosswatchFloor);
    drawWhisperwoodRelief(g,q,layout?.whisperwood,groveHill);
    drawCinderRelief(g,q,layout?.cinderfall,cinderArt?.ridge,cinderArt?.buildings);
    naturalPorchPaving(g,q,layout,terrain);
    for(const p of layout?.pools||[]){
      const lava=p.type==='lava';
      if(p.cinderRidgeLava&&cinderArt?.ridge)continue;
      if(p.spring&&groveSpring&&p.artBounds){
        const b=p.artBounds;g.drawImage(groveSpring,b.x,b.y,b.w,b.h);
        // Reuse the same unified road pixels over the painted dry banks.
        // Never paint the road over the water itself.
        if(roadLayer){g.save();g.beginPath();
          for(const pts of p.approaches||[]){const xs=pts.map(v=>v[0]),ys=pts.map(v=>v[1]);g.rect(Math.min(...xs)-10,Math.min(...ys)-12,Math.max(...xs)-Math.min(...xs)+20,Math.max(...ys)-Math.min(...ys)+24);}
          g.clip();g.beginPath();g.rect(b.x,b.y,b.w,b.h);p.poly.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.clip('evenodd');g.drawImage(roadLayer,q.x,q.y);g.restore();}
        continue;
      }
      softRegion(p.x,p.y,p.rx*(p.cinder?1.18:1.65),p.ry*(p.cinder?1.08:1.65),lava?'rgba(244,91,23,.64)':p.spring?'rgba(93,169,114,.25)':'rgba(57,219,179,.32)');
      const tracePool=()=>{
        // Smooth the authored shared collision contour; conservative stratum
        // boxes remain inside the wide visible shoreline.
        const pts=p.poly,n=pts.length;
        g.beginPath();g.moveTo((pts[n-1][0]+pts[0][0])/2,(pts[n-1][1]+pts[0][1])/2);
        for(let i=0;i<n;i++){const a=pts[i],b=pts[(i+1)%n];g.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2);}
        g.closePath();
      };
      g.lineJoin='round';tracePool();g.strokeStyle=lava?(p.cinder?'#3b302b':'#483331'):p.spring?'#334d36':'#668061';g.lineWidth=p.cinder?23:p.spring?24:35;g.stroke();
      tracePool();g.strokeStyle=lava?(p.cinder?'#5e3a2a':'#9b482e'):p.spring?'#798765':'#8ca682';g.lineWidth=p.cinder?12:p.spring?13:21;g.stroke();
      tracePool();g.strokeStyle=lava?'#ed7627':p.spring?'#5ea298':'#6dc5ad';g.lineWidth=p.cinder?3:p.spring?3:6;g.stroke();
      g.save();tracePool();g.clip();
      const f=g.createRadialGradient(p.x-p.rx*.2,p.y-p.ry*.2,7,p.x,p.y,p.rx*1.2);
      f.addColorStop(0,lava?'#ffc341':'#47c6c5');f.addColorStop(.55,lava?'#f46518':'#148b9c');f.addColorStop(1,lava?'#8f3025':'#195d73');
      g.fillStyle=f;g.fillRect(p.x-p.rx-30,p.y-p.ry-25,p.rx*2+60,p.ry*2+50);
      const fluidMat=lava?lavaMaterial:lakeMaterial||river;
      if(fluidMat){g.globalAlpha=lava?.97:lakeMaterial?.91:.48;g.fillStyle=fluidMat;g.fillRect(p.x-p.rx-25,p.y-p.ry-25,p.rx*2+50,p.ry*2+50);g.globalAlpha=1;}
      if(lava&&!lavaMaterial){
        // Irregular tessellated cooling-crust plates, with glowing magma
        // channels between them. Their shape is deterministic across chunks.
        const sites=[],step=p.rx>130?24:19;
        for(let yy=p.y-p.ry-30;yy<=p.y+p.ry+30;yy+=step)for(let xx=p.x-p.rx-30;xx<=p.x+p.rx+30;xx+=step)sites.push([xx+(r()-.5)*step*.87,yy+(r()-.5)*step*.87]);
        const clipHalf=(poly,a,b)=>{
          const dx=b[0]-a[0],dy=b[1]-a[1],midX=(a[0]+b[0])/2,midY=(a[1]+b[1])/2;
          const val=q=>(q[0]-midX)*dx+(q[1]-midY)*dy;
          const out=[];
          for(let i=0;i<poly.length;i++){const x=poly[i],y=poly[(i+1)%poly.length],u=val(x),v=val(y);
            if(u<=0)out.push(x);if((u<=0)!==(v<=0)){const t=u/(u-v);out.push([x[0]+(y[0]-x[0])*t,x[1]+(y[1]-x[1])*t]);}
          }return out;
        };
        for(const a of sites){
          let cell=[[a[0]-step*2,a[1]-step*2],[a[0]+step*2,a[1]-step*2],[a[0]+step*2,a[1]+step*2],[a[0]-step*2,a[1]+step*2]];
          for(const b of sites){if(a===b||Math.abs(a[0]-b[0])>step*3||Math.abs(a[1]-b[1])>step*3)continue;cell=clipHalf(cell,a,b);if(!cell.length)break;}
          if(cell.length<3||r()<.21)continue;
          const crust=.67+r()*.21;
          g.beginPath();for(let i=0;i<cell.length;i++){const q=cell[i],xx=a[0]+(q[0]-a[0])*crust,yy=a[1]+(q[1]-a[1])*crust;i?g.lineTo(xx,yy):g.moveTo(xx,yy);}g.closePath();
          const c=choice(r,['#813822','#994224','#aa4b22','#bd5020','#6c3027','#cc6425']);
          g.fillStyle=c;g.fill();g.strokeStyle='rgba(255,172,46,.65)';g.lineWidth=1.1;g.stroke();
          if(r()<.7)line(g,a[0]-4,a[1]+1,a[0]+5,a[1]-3,'rgba(255,124,32,.48)',1);
        }
        // Thin moving-looking streaks and a semitransparent original stone
        // texture retain fine painterly material, not a featureless flat fill.
        if(stone){g.globalAlpha=.13;g.fillStyle=stone;g.fillRect(p.x-p.rx-25,p.y-p.ry-25,p.rx*2+50,p.ry*2+50);g.globalAlpha=1;}
        for(let j=0;j<35;j++){const xx=p.x+(r()-.5)*2*p.rx,yy=p.y+(r()-.5)*2*p.ry;line(g,xx,yy,xx+5+r()*14,yy-2,'rgba(255,235,114,.34)',.8+r());}
      }else if(!lava){
        for(let j=0;j<55;j++){const xx=p.x+(r()-.5)*2*p.rx,yy=p.y+(r()-.5)*2*p.ry;line(g,xx,yy,xx+5+r()*14,yy+1,'rgba(200,254,234,.25)',.8+r());}
      }
      g.restore();
      // Natural boulders, reeds and fractured rock along an irregular shore.
      for(let i=0;i<p.poly.length;i++){
        const a=p.poly[i],b=p.poly[(i+1)%p.poly.length];
        for(let j=0;j<3;j++){
          const k=(j+r())/3,x=a[0]+(b[0]-a[0])*k,y=a[1]+(b[1]-a[1])*k;
          const dx=x-p.x,dy=y-p.y,d=Math.hypot(dx,dy)||1,off=4+r()*10,xx=x+dx/d*off,yy=y+dy/d*off;
          const w=2+r()*5,h=1.5+r()*3;ellipse(g,xx+1,yy+2,w+1,h+1,'rgba(23,36,32,.40)');
          ellipse(g,xx,yy,w,h,lava?choice(r,['#54342e','#6d463c','#8d4737','#493033']):choice(r,['#829e7d','#9eb497','#607e6d','#a9b79b']));
          if(lava&&r()<.5)line(g,xx-2,yy-1,xx+2,yy-2,'rgba(255,146,56,.65)',1);
          else if(!lava&&r()<.5)for(let m=0;m<3;m++)line(g,xx+m*2-2,yy,xx+m*3-3,yy-5-r()*5,'rgba(69,118,63,.80)',1.2);
        }
      }
    }
    await checkpoint(6/8);
    // A recessed, dangerous-looking ravine: the grass ends at the physical
    // river contour; below it are mossy cliff faces and a darker water bed.
    const plan=getRiver(layout),rr=random(44622),rows=plan.rows,waterRows=plan.waterRows||rows;
    const riverFloor={rows:waterRows};
    const minX=Math.min(...rows.map(p=>p.left))-55,maxX=Math.max(...rows.map(p=>p.right))+55;
    if(q.x+q.w>=minX&&q.x<=maxX){
      g.save();g.lineJoin='round';
      const ribbon=(rs,inset,color)=>{riverTrace(g,rs,inset);g.fillStyle=color;g.fill();};
      for(let n=26;n>=4;n-=4)ribbon(rows,-n,'rgba(34,66,39,.07)');
      // Mottled grass/earth lip. No continuous artificial concrete border.
      for(let y=0;y<size;y+=9+rr()*15){
        const b=bankAt(plan,y);
        for(const side of [-1,1]){
          const x=(side<0?b.left:b.right)+side*(5+rr()*9);
          soft(g,x,y,9+rr()*12,choice(rr,['rgba(73,98,51,.5)','rgba(139,145,86,.43)','rgba(62,95,54,.44)']));
        }
      }
      ribbon(rows,0,'#5f6e54');drawRiverCliffs(g,plan,cliff,size,minX,maxX);
      ribbon(waterRows,0,'#124f61');ribbon(waterRows,5,'#20858e');ribbon(waterRows,14,'#146e83');ribbon(waterRows,24,'#135b78');
      g.save();riverTrace(g,waterRows,1);g.clip();
      if(river){g.globalAlpha=.48;g.fillStyle=river;g.fillRect(minX,0,maxX-minX,size);g.globalAlpha=1;}
      // Dark submerged edges and a broad blue deep-water channel.
      for(const inset of [1,5,10]){
        riverTrace(g,waterRows,inset);g.strokeStyle=inset===1?'rgba(6,29,39,.58)':inset===5?'rgba(7,40,52,.24)':'rgba(10,55,67,.12)';g.lineWidth=inset===1?10:7;g.stroke();
      }
      // A few sections of turquoise refraction, not a neon line around the
      // whole gorge. Shadows still remain visible beneath the moving water.
      for(let y=25;y<size;y+=23+rr()*34){
        const b=bankAt(riverFloor,y);
        for(const side of [-1,1]){
          const x=(side<0?b.left:b.right)-side*(9+rr()*9);
          soft(g,x,y,12+rr()*10,'rgba(80,225,199,.16)');
        }
      }
      for(let i=0;i<320;i++){
        const y=rr()*size,b=bankAt(riverFloor,y),w=b.right-b.left,x=b.left+7+rr()*Math.max(1,w-24);
        line(g,x,y,x+4+rr()*11,y+1+rr()*2,'rgba(170,239,231,.12)',.6+rr()*.7);
      }
      g.restore();
      // Rocky ledges, sparse reeds and wildflowers grow at the TOP of the
      // cliff, with the largest exposed rock faces left deliberately bare.
      for(let y=11;y<size;y+=19+rr()*29){
        if(plan.decks.some(d=>Math.abs(d.y-y)<d.half+34))continue;
        const b=bankAt(plan,y);
        for(const side of [-1,1]){
          const x=side<0?b.left:b.right;
          if(rr()<.46)for(let k=0,n=2+Math.floor(rr()*3);k<n;k++){
            const xx=x+side*(4+rr()*11),yy=y+(rr()-.5)*16,w=2+rr()*4.6,h=1.5+rr()*3.2;
            ellipse(g,xx+1,yy+1.6,w+1,h+1,'rgba(26,52,40,.34)');
            ellipse(g,xx,yy,w,h,choice(rr,['#8d9d80','#a4ae91','#657b63','#a0a18a']));
            ellipse(g,xx-w*.22,yy-h*.36,w*.54,h*.30,'rgba(225,237,196,.36)');
          }
          if(rr()<.43){
            const xx=x+side*(8+rr()*10),yy=y+rr()*9;
            ellipse(g,xx,yy,7,3,'rgba(24,62,38,.22)');
            for(let k=0;k<6;k++){
              const dx=(k-2.5)*2.1,h=6+rr()*11;
              g.beginPath();g.moveTo(xx+dx*.5,yy);g.quadraticCurveTo(xx+dx,yy-h*.7,xx+dx*1.7,yy-h);
              g.strokeStyle=choice(rr,['#478343','#6d963c','#a1b765','#315e39']);g.lineWidth=1.3+rr()*.7;g.stroke();
            }
          }
        }
      }
      // Each bank scene is a different little natural habitat. The moss
      // clings to the cliff lip and follows the exact top-to-water geometry.
      const mossR=random(44719);
      for(const scene of plan.bankScenes||[]){
        const {y,side,kind}=scene,sideName=side<0?'left':'right';
        const lush=kind==='moss'||kind==='lily'||kind==='flowers';
        for(let i=0;i<(lush?46:23);i++){
          const yy=y+(mossR()-.5)*(lush?65:46),t=bankAt(plan,yy),f=bankAt(riverFloor,yy);
          const fct=mossR(),xx=t[sideName]+(f[sideName]-t[sideName])*(fct*.74-.13);
          const rx=2+mossR()*(lush?5.8:3.5),ry=1.5+mossR()*3.4;
          ellipse(g,xx+1,yy+1,rx,ry,'rgba(24,49,26,.24)');
          ellipse(g,xx,yy,rx,ry,choice(mossR,['rgba(66,108,38,.51)','rgba(102,141,54,.62)','rgba(155,164,72,.40)','rgba(39,81,36,.50)']));
          if(lush&&i%4===0){
            g.beginPath();g.moveTo(xx,yy);g.quadraticCurveTo(xx-side*(3+mossR()*5),yy+4,xx-side*(5+mossR()*7),yy+8+mossR()*6);
            g.strokeStyle='rgba(76,120,38,.56)';g.lineWidth=1.45;g.stroke();
            ellipse(g,xx-side*4,yy+4,2.4,1.3,'rgba(119,163,58,.65)');
          }
          if(kind==='flowers'&&i%3===0){
            const bx=t[sideName]+side*(5+mossR()*9);
            line(g,bx,yy+4,bx,yy,'rgba(76,115,44,.69)',.8);
            for(let k=0;k<4;k++)circle(g,bx+Math.cos(k*Math.PI/2)*1.5,yy+Math.sin(k*Math.PI/2)*1.5,1.1,choice(mossR,['#d9b7cb','#ede4ba','#b6c4ee','#e5ce77']));
            circle(g,bx,yy,.8,'#efd487');
          }
        }
      }
      // Deck foundation and abutments: a low baked base for the map and
      // asset-load fallback. The arch facade itself is rendered above water.
      for(const d of plan.decks){
        const {y,left,right,half}=d,x=left-18,w=right-left+36;
        if(bridge&&d.major){
          // The west ceremonial avenue is drawn with the monument below.
          // The east end is a terraced stone landing set
          // into the same cliff; only its far fringe merges into the path.
          const end=d.eastMouth-3,landing=d.eastLanding?.railEnd||end+118,run=landing-end+71,span=landing-end;
          const traceApproach=(expand=0)=>{
            g.beginPath();
            const hw=u=>39-19*smooth01((u-span)/Math.max(1,run-span));
            for(let i=0;i<=40;i++){const t=i/40,xx=end+run*t,ww=hw(run*t)+expand;i?g.lineTo(xx,y-ww):g.moveTo(xx,y-ww);}
            for(let i=40;i>=0;i--){const t=i/40,xx=end+run*t,ww=hw(run*t)+expand;g.lineTo(xx,y+ww);}
            g.closePath();
          };
          for(let k=6;k>0;k-=2){traceApproach(k);g.fillStyle='rgba(64,58,35,.10)';g.fill();}
          traceApproach(1);g.fillStyle='#987a51';g.fill();
          g.save();traceApproach(0);g.clip();
          if(monument||stone){g.fillStyle=monument?g.createPattern(monumentPaving(monument),'repeat'):stone;g.fillRect(end,y-40,run,80);}
          if(projected){
            const k=d.artW/720,sw=78,repeat=sw*k,sy=224,sh=116,dy=y+(sy-560*.49)*k;
            for(let i=0;i<Math.ceil(run/repeat);i++){
              g.save();g.translate(end+i*repeat,dy);g.scale(i%2?1:-1,1);
              g.drawImage(projected,718-sw,sy,sw,sh,i%2?0:-repeat,0,repeat,sh*k);g.restore();
            }
          }
          const pat=pathTile?g.createPattern(pathTile,'repeat'):null;
          if(pat){
            const l=canvas(run,80),a=l.getContext('2d');a.translate(-end,-y+40);a.fillStyle=a.createPattern(pathTile,'repeat');a.fillRect(end,y-40,run,80);
            a.resetTransform();a.globalCompositeOperation='destination-in';const fade=a.createLinearGradient(0,0,run,0);fade.addColorStop(0,'rgba(0,0,0,0)');fade.addColorStop(span/run,'rgba(0,0,0,0)');fade.addColorStop(.86,'rgba(0,0,0,.68)');fade.addColorStop(1,'#000');a.fillStyle=fade;a.fillRect(0,0,run,80);g.drawImage(l,end,y-40);
          }
          g.restore();
          // Low sandstone foundation under the eastern railing, matching
          // the west passage. The grass remains below the raised approach.
          for(const side of [-1,1]){
            const yy=y+side*39;
            g.fillStyle='rgba(49,44,28,.20)';g.fillRect(end,yy+3,span,14);
            g.fillStyle='#755b3c';g.fillRect(end,yy-5,span,12);
            const base=g.createLinearGradient(0,yy-5,0,yy+7);base.addColorStop(0,'#c29b67');base.addColorStop(1,'#725034');g.fillStyle=base;g.fillRect(end,yy-5,span,10);
            for(let i=0;i<3;i++){const xx=landing+i*9,yyy=y+side*(34-i*2.7);slab(g,xx,yyy-3,9,7,rr,['#b59a72','#bc9d70','#a68a62']);}
          }
          // Dark wet water beneath the actual arch. A road-width connection
          // only under the walkway, not beneath the transparent arch hole.
          g.save();riverTrace(g,waterRows,1);g.clip();
          g.translate((left+right)/2,y+52);g.scale(1.0,.62);soft(g,0,0,121,'rgba(9,24,27,.56)');g.restore();
          continue;
        }
        // Soft contact only. The actual bridge is an authored two-layer
        // sprite: the deck sits under actors and the front rail occludes feet.
        g.save();g.translate((left+right)/2,y+24);g.scale(w*.56,half*.92);
        soft(g,0,0,1,'rgba(15,35,28,.48)');g.restore();
        for(const edge of [left-18,right+18]){
          g.save();g.translate(edge,y);g.scale(24,31);const grad=g.createRadialGradient(0,0,.2,0,0,1);grad.addColorStop(0,'rgba(191,167,119,.75)');grad.addColorStop(1,'rgba(191,167,119,0)');circle(g,0,0,1,grad);g.restore();
        }
      }
      g.restore();
    }
    drawLilyFinish(g,q,plan,lilyArt,layout,terrain,cinderArt,roadLayer);
    drawVegetationSeats(g,q,layout,grovePropsImage,mosswatchFloor,baseAtlas,roadLayer);if(roadLayer)roadLayer.width=1;
    await checkpoint(7/8);
    const monumentGate=plan.decks.find(d=>d.major&&d.entrance);
    if(monument){g.imageSmoothingQuality="high";drawMonument(g,C,monument,monumentGate,projected);return c;}
    // Raised circular arena. A low stone retaining wall extends down-screen.
    for(let z=18;z>=3;z-=3)ellipse(g,C+8,C+z+5,213,208,'rgba(29,48,28,.085)');
    for(let z=21;z>=0;z-=2){
      const gr=g.createLinearGradient(C-205,C,C+205,C);gr.addColorStop(0,'#716f5d');gr.addColorStop(.55,'#676b58');gr.addColorStop(1,'#484f40');
      circle(g,C,C+z,205,gr);
      if(z%6===1){g.strokeStyle='rgba(41,49,40,.35)';g.lineWidth=1;g.beginPath();g.arc(C,C+z,205,0,Math.PI);g.stroke();}
    }
    for(let i=0;i<30;i++){const a=i*Math.PI/29,x=C+Math.cos(a)*204,y=C+Math.sin(a)*204;line(g,x,y+1,x,y+20,'#515548',1.2);}
    const floor=g.createRadialGradient(C-85,C-80,10,C,C,218);floor.addColorStop(0,'#c8c0a3');floor.addColorStop(.68,'#b4ac90');floor.addColorStop(1,'#99967a');circle(g,C,C,205,floor);
    g.save();g.beginPath();g.arc(C,C,189,0,Math.PI*2);g.clip();
    if(stone){g.fillStyle=stone;g.fillRect(C-190,C-190,380,380);g.globalAlpha=.12;g.fillStyle=floor;g.fillRect(C-190,C-190,380,380);g.globalAlpha=1;}
    else for(let row=0,y=C-190;y<C+195;y+=16,row++){
      for(let x=C-200-(row%2)*12;x<C+205;x+=24)slab(g,x,y,24,16,r,['#bab39b','#c4bca1','#b0aa92','#cec4a6','#a8a38e','#bdb59a']);
    }
    // Moss hides seams near the perimeter instead of covering playable geometry.
    for(let i=0;i<550;i++){
      const a=r()*Math.PI*2,d=156+r()*43,x=C+Math.cos(a)*d,y=C+Math.sin(a)*d;
      if(r()<.42)ellipse(g,x,y,1+r()*4,.8+r()*2,'rgba(96,138,63,.48)');
    }
    g.restore();
    for(let i=0;i<40;i++){
      const a=i*Math.PI/20,b=(i+1)*Math.PI/20;
      g.beginPath();g.arc(C,C,204,a+.004,b-.004);g.arc(C,C,190,b-.004,a+.004,true);g.closePath();
      g.fillStyle=choice(r,['#b6b29a','#c4bea4','#a7a58d','#d0c7ad','#a4a289']);g.fill();
      g.strokeStyle='#777a66';g.lineWidth=1.2;g.stroke();
      g.beginPath();g.arc(C,C,203,a+.008,b-.008);g.strokeStyle='rgba(245,233,195,.55)';g.stroke();
    }
    for(const rad of [100,126]){
      g.strokeStyle='#827043';g.lineWidth=4.5;g.beginPath();g.arc(C,C,rad,0,Math.PI*2);g.stroke();
      g.strokeStyle='#d5b86a';g.lineWidth=2.6;g.stroke();
      g.strokeStyle='rgba(255,227,150,.7)';g.lineWidth=.9;g.beginPath();g.arc(C,C-1,rad,3.2,6.1);g.stroke();
    }
    for(let i=0;i<12;i++){
      const a=i*Math.PI/6,x=C+Math.cos(a)*153,y=C+Math.sin(a)*153;
      g.fillStyle='rgba(67,66,49,.28)';g.fillRect(x-15,y-13,31,31);
      slab(g,x-15,y-15,30,30,r,['#c8bb91']);
      g.fillStyle='#bba167';g.fillRect(x-11,y-11,22,22);g.fillStyle='#e3cb88';g.fillRect(x-8,y-8,16,16);
      g.save();g.translate(x,y);g.rotate(Math.PI/4);g.strokeStyle='#9f8547';g.lineWidth=1.5;g.strokeRect(-5,-5,10,10);g.fillStyle='#e9d8a1';g.fillRect(-2,-2,4,4);g.restore();
    }
    const gate=plan.decks.find(d=>d.major&&d.entrance);
    for(let i=0;i<8;i++){
      if(i===0&&gate)continue;
      const a=i*Math.PI/4;g.save();g.translate(C,C);g.rotate(a);
      g.fillStyle='rgba(42,50,37,.4)';g.fillRect(199,-24,36,48);
      for(let k=4;k>=0;k--){
        const x=198+k*6;
        g.fillStyle=choice(r,['#ada990','#beb69b','#c6bea3']);g.fillRect(x,-23,8,46);
        g.fillStyle='#777966';g.fillRect(x+6,-23,2,46);
        line(g,x,-22,x,-23+44,'#e0d8bc',1.8);
        line(g,x,-7,x+7,-7,'rgba(105,103,84,.34)',.8);line(g,x,8,x+7,8,'rgba(105,103,84,.34)',.8);
      }
      g.restore();
    }
    if(gate){
      // East wall of the monument opens into a broad formal stone
      // threshold. The bridge meets it directly at x = center + 207.
      // Tone and pavers are from the arena, not the tan road texture.
      const {x0,x1,y,half}=gate.entrance,gr=random(44861);
      const outline=(margin=0)=>{
        g.beginPath();g.moveTo(x0-8,y-25-margin);g.quadraticCurveTo(x0+18,y-half-margin,x0+24,y-half-margin);
        g.lineTo(x1,y-half-margin);g.lineTo(x1,y+half+margin);g.lineTo(x0+24,y+half+margin);
        g.quadraticCurveTo(x0+18,y+half+margin,x0-8,y+25+margin);g.closePath();
      };
      // A shallow attached stone plinth replaces the exposed circle rim
      // across the entrance opening, visually one piece with the arena.
      outline(5);g.fillStyle='#777b65';g.fill();
      outline(1);g.fillStyle='#c2b79a';g.fill();
      g.save();outline(0);g.clip();
      if(stone){g.fillStyle=stone;g.fillRect(x0-12,y-half-3,x1-x0+18,half*2+6);}
      g.fillStyle='rgba(202,189,145,.13)';g.fillRect(x0-12,y-half-3,x1-x0+18,half*2+6);g.restore();
      for(const side of [-1,1]){
        // Flared side coping follows the circular temple rim toward the
        // bridge wall. No freestanding rail across the usable opening.
        for(let x=x0+15;x<x1;x+=8){
          const yy=y+side*(half-2),ww=Math.min(8,x1-x);
          slab(g,x,yy-3,ww,7,gr,['#c3bca0','#b6ad91','#abac92']);
          line(g,x,yy-side*3,x+ww,yy-side*3,'rgba(237,211,137,.7)',1);
        }
      }
      // Small worn stone lintel at the exact joint, with gold inset lines.
      const edge=gate.westMouth;
      g.fillStyle='rgba(119,109,77,.38)';g.fillRect(edge-7,y-half+5,9,half*2-10);
      for(let j=0;j<4;j++)slab(g,edge-7,y-half+5+j*(half*2-10)/4,8,(half*2-10)/4,gr,['#b7b49b','#c4bb9e','#c7bfa5']);
      line(g,edge-7,y-half+5,edge-7,y+half-5,'#e1c97e',1.8);
    }
    return c;
  }
  function gradientSprite(inner,outer){
    const c=canvas(128),g=c.getContext('2d');soft(g,64,64,63,inner,outer);return c;
  }
  // The emissive lines follow each stone's existing carved design. They are
  // separate transparent light textures, so the original painted rock remains.
  function awakenedRune(name){
    const c=canvas(160),g=c.getContext('2d');
    g.scale(1.6,1.6);g.lineCap='round';g.lineJoin='round';
    const paths={
      groveStone:'M52 74 Q48 60 41 54 Q34 43 45 37 Q53 35 59 26 Q57 36 62 44 Q69 56 56 64 L52 74 M52 67 Q50 52 54 42 M51 54 Q41 50 42 43 M54 51 Q63 47 61 39 M52 64 Q63 61 63 55',
      discoveryRune:'M58 31 Q66 39 55 44 Q43 49 48 59 Q53 68 55 57 Q56 50 61 46 M57 42 Q46 35 47 49 M49 64 Q46 70 48 74',
      castleRune:'M51 25 L49 45 M50 32 Q61 34 54 40 Q46 45 48 51 M48 28 L54 30',
      ruinShrine:'M52 39 L52 55 M45 43 Q52 49 58 43 M49 47 L45 51 M55 47 L59 51 M52 37 L52 34',
      shrine:'M50 30 L50 59 M42 39 L50 33 L58 39 L50 48 Z M43 54 L50 59 L57 54'
    };
    const path=new Path2D(paths[name]||paths.shrine);
    g.strokeStyle='rgba(36,228,190,.37)';g.lineWidth=7;g.shadowColor='#44facf';g.shadowBlur=8;g.stroke(path);
    g.shadowBlur=3;g.strokeStyle='#7dffdc';g.lineWidth=2.8;g.stroke(path);
    g.shadowBlur=0;g.strokeStyle='#ebfff2';g.lineWidth=1.05;g.stroke(path);return c;
  }
  function flame(frame){
    const c=canvas(64,84),g=c.getContext('2d'),f=frame*Math.PI/4;
    const sway=Math.sin(f)*5,tipY=5+Math.cos(f)*3;
    const draw=(s,base,top,colors)=>{
      const gr=g.createLinearGradient(32,base,32,top);colors.forEach(([p,col])=>gr.addColorStop(p,col));
      g.fillStyle=gr;g.beginPath();g.moveTo(32-18*s,base-3);g.bezierCurveTo(12,base-23,13+Math.sin(f)*3,top+37,23+sway*.5,top+22);
      g.bezierCurveTo(21,top+37,31+Math.sin(f+.8)*7,top+13,32+sway,top);
      g.bezierCurveTo(41+sway,top+17,30+sway,top+32,45+sway*.4,top+27);
      g.bezierCurveTo(39+sway,top+37,58,base-25,32+18*s,base-3);g.quadraticCurveTo(32,base+5,32-18*s,base-3);g.fill();
    };
    draw(1,76,tipY,[[0,'#f47721'],[.45,'#ffb522'],[.83,'#ffd457'],[1,'#ffe08a']]);
    draw(.62,75,tipY+23,[[0,'#ffd052'],[.68,'#fff0ad'],[1,'#ffcf51']]);
    ellipse(g,32,71,6,3,'#fff5b0');return c;
  }
  // Town pennants: one small atlas is baked once. The pole stays fixed,
  // while the tensioned cloth changes its silhouette and fold lighting.
  const bannerFrameCount=32,bannerFrameW=112,bannerFrameH=64;
  function bannerCloth(){
    const c=canvas(bannerFrameW*8,bannerFrameH*4),g=c.getContext('2d');
    for(let i=0;i<bannerFrameCount;i++){
      const phase=i*Math.PI*2/bannerFrameCount,end=102+Math.sin(phase+.3)*4;
      g.save();g.translate((i%8)*bannerFrameW,Math.floor(i/8)*bannerFrameH);
      const points=Array.from({length:26},(_,j)=>{
        const u=j/25,x=4+u*end,amp=u*8.6;
        return [x,12+amp*Math.sin(phase-u*7),44+amp*Math.sin(phase-u*7+.48)-u*2];
      });
      const tip=points[points.length-1],notch=[tip[0]-19,(tip[1]+tip[2])/2+Math.sin(phase)*2];
      const outline=()=>{g.beginPath();points.forEach(([x,y],j)=>j?g.lineTo(x,y):g.moveTo(x,y));g.lineTo(...notch);for(const [x,_,y] of points.slice().reverse())g.lineTo(x,y);g.closePath();};
      outline();const cloth=g.createLinearGradient(0,7,0,50);cloth.addColorStop(0,'#e6914d');cloth.addColorStop(.12,'#ba4436');cloth.addColorStop(.48,'#a22726');cloth.addColorStop(1,'#6d2528');g.fillStyle=cloth;g.fill();
      g.save();outline();g.clip();
      for(let j=0;j<110;j+=2){
        const u=j/104,fold=Math.sin(phase-u*7+.5)*u;
        g.fillStyle=fold>0?'rgba(255,199,119,'+(fold*.23)+')':'rgba(34,12,22,'+(-fold*.22)+')';g.fillRect(j,0,2.1,64);
      }
      // A simple stitched gold edge and Emberbrook lozenge, painted into the
      // moving frame rather than floating over the cloth.
      for(const row of [1,2]){g.beginPath();points.forEach((v,j)=>j?g.lineTo(v[0],v[row]+(row===1?2.3:-2.3)):g.moveTo(v[0],v[row]+(row===1?2.3:-2.3)));g.strokeStyle='#e7b969';g.lineWidth=1.6;g.stroke();}
      const q=points[10],cx=q[0],cy=(q[1]+q[2])/2;
      g.save();g.translate(cx,cy);g.rotate(Math.sin(phase-2.8)*.10);
      g.beginPath();g.moveTo(0,-10);g.lineTo(7,0);g.lineTo(0,10);g.lineTo(-7,0);g.closePath();g.fillStyle='#edbf66';g.fill();g.strokeStyle='#79452a';g.lineWidth=1.3;g.stroke();
      g.fillStyle='#fff0a8';g.fillRect(-1.3,-4,2.6,8);g.restore();
      g.restore();outline();g.strokeStyle='rgba(67,29,24,.75)';g.lineWidth=1.15;g.stroke();
      g.fillStyle='#dcc198';g.fillRect(2,12,3,7);g.fillRect(2,37,3,7);g.restore();
    }
    return c;
  }
  const royalFlagFrames=24,royalFlagW=128,royalFlagH=164;
  // Reuse the original dark iron basin, but seat it on the monument's
  // own sandstone masonry instead of another large heraldic pedestal.
  function dawnFireMount(source){
    const c=canvas(112,126),g=c.getContext('2d');
    g.save();
    g.beginPath();g.moveTo(20,46);g.lineTo(92,46);g.lineTo(96,60);g.lineTo(89,61);g.lineTo(89,103);g.lineTo(96,108);g.lineTo(96,125);g.lineTo(16,125);g.lineTo(16,108);g.lineTo(23,103);g.lineTo(23,61);g.lineTo(16,60);g.closePath();g.clip();
    g.drawImage(source,1002,613,264,301,16,46,80,80);
    // Muted sandstone and carved relief, with only a small gold emblem.
    g.globalCompositeOperation='source-atop';g.fillStyle='rgba(99,81,62,.12)';g.fillRect(16,46,80,80);g.restore();
    g.drawImage(source,184,18,452,224,1,0,110,55);
    return c;
  }
  function royalFlagSheet(source){
    const c=canvas(royalFlagW*6,royalFlagH*4),g=c.getContext('2d');
    const [sx,sy,sw,sh]=[248,536,330,471];
    for(let i=0;i<royalFlagFrames;i++){
      const phase=i*Math.PI*2/royalFlagFrames,fx=(i%6)*royalFlagW,fy=Math.floor(i/6)*royalFlagH;
      // The top edge stays rigidly pinned to the crossbar. Only the textile
      // lower on the banner waves, including its painted heraldry and tails.
      for(let j=0;j<156;j+=2){
        const t=j/156,amp=smooth01((t-.05)/.95),dx=amp*(5.1*Math.sin(phase-t*5.4)+1.4*Math.sin(phase*2-t*8));
        const stretch=1-.035*amp*Math.sin(phase-t*5.7);
        g.drawImage(source,sx,sy+j*sh/156,sw,Math.min(2,156-j)*sh/156,fx+64-55*stretch+dx,fy+4+j,110*stretch,Math.min(2,156-j)+.1);
      }
    }
    return c;
  }
  function bannerPole(){
    const c=canvas(36,164),g=c.getContext('2d');
    ellipse(g,19,157,15,5,'#4d4a39');ellipse(g,18,153,15,5,'#92866b');
    ellipse(g,18,150,12,5,'#d0bc93');g.fillStyle='#70614b';g.fillRect(12,143,12,7);ellipse(g,18,143,8,2.5,'#c7af84');
    const wood=g.createLinearGradient(13,0,23,0);wood.addColorStop(0,'#46321f');wood.addColorStop(.34,'#c29b61');wood.addColorStop(.65,'#84603a');wood.addColorStop(1,'#493122');
    g.fillStyle=wood;g.fillRect(13.5,11,8.5,136);
    for(let y=21;y<140;y+=19)line(g,15,y,15.8,y+12,'rgba(77,47,24,.5)',.7);
    for(const y of [16,132,142]){g.fillStyle='#61482d';g.fillRect(12,y,12,4);line(g,13,y+1,23,y+1,'#e1bb79',1.4);}
    ellipse(g,18,10,8,8,'#76502c');ellipse(g,17,8,6,6,'#cf9d4c');ellipse(g,15,6,2.5,2.5,'#fff0a6');
    return c;
  }
  // Emberbrook 2.5D pilot: the actual village footprint, not a new layout.
  // Alpha bounds were measured from the original transparent 1536x1024 sheet.
  const emberbrookPilotFrames={
    oak:[1043,10,473,476],
    goldoak:[29,525,471,479],pine:[589,516,358,489],rock:[1082,648,379,238]
  };
  const emberbrookHouseFrames={house:[6,79,736,870],house2:[788,115,741,837]};
  const emberbrookFrames={...emberbrookPilotFrames,...emberbrookHouseFrames};
  function emberbrookPilotArea(x,y,layout){
    const p=layout?.villagePlate;if(!p)return false;
    return (x>=p.x&&x<=p.x+p.w&&y>=p.y&&y<=p.y+p.h)||
      (x>=15&&x<=322&&y>=1500&&y<=2420)||
      (x>=15&&x<=1255&&y>=2235&&y<=2440);
  }
  function emberbrookPilotSize(name,w,h){
    const f=emberbrookFrames[name];if(!f)return {w,h};
    // Keep collision-sized footprint; bring roofs and canopies forward in
    // volume without allowing wildly taller art to swallow adjacent lanes.
    const natural=w*f[3]/f[2];
    return {w,h:name.startsWith('house')?Math.min(h*1.12,natural):name==='rock'?Math.min(h*1.06,natural):Math.max(h*.92,Math.min(h*1.17,natural))};
  }
  async function create(scene,layout=null,report=async()=>{}){
    const tex=scene.textures;if(!tex.exists('valley-atlas'))return null;
    const bakedGround=!scene.useRuntimeTerrain;
    if(bakedGround)for(const y of [0,1800])for(const x of [0,1800]){const k='valley-ground-'+x+'-'+y;if(!tex.exists(k))throw new Error('Missing terrain tile '+k);}
    const at=tex.get('valley-atlas');
    const pilotKey='valley-emberbrook-pilot',pilotHouseKey='valley-emberbrook-houses',pilot=scene.emberbrookPilot!==false&&tex.exists(pilotKey)?tex.get(pilotKey):null;
    const pilotHouses=scene.emberbrookPilot!==false&&tex.exists(pilotHouseKey)?tex.get(pilotHouseKey):null;
    for(const [texture,table] of [[pilot,emberbrookPilotFrames],[pilotHouses,emberbrookHouseFrames]])if(texture)for(const [name,[x,y,w,h]] of Object.entries(table))if(!texture.has(name))texture.add(name,0,x,y,w,h);
    for(const [name,[x,y,w,h]] of Object.entries(frames))if(!at.has(name))at.add(name,0,x,y,w,h);
    const discoveryAtlas=tex.exists('valley-discoveries')?tex.get('valley-discoveries'):null;
    if(discoveryAtlas)for(const [name,[x,y,w,h]] of Object.entries(discoveryFrames))if(!discoveryAtlas.has(name))discoveryAtlas.add(name,0,x,y,w,h);
    const fantasyDiscoveryAtlas=tex.exists('valley-discoveries-fantasy')?tex.get('valley-discoveries-fantasy'):null;
    if(fantasyDiscoveryAtlas)for(const [name,[x,y,w,h]] of Object.entries(fantasyDiscoveryFrames))if(!fantasyDiscoveryAtlas.has(name))fantasyDiscoveryAtlas.add(name,0,x,y,w,h);

    const regionAtlas=tex.exists('valley-regions')?tex.get('valley-regions'):null;
    if(regionAtlas)for(const [name,[x,y,w,h]] of Object.entries(regionFrames))if(!regionAtlas.has(name))regionAtlas.add(name,0,x,y,w,h);
    const mosswatchAtlas=tex.exists('valley-mosswatch')?tex.get('valley-mosswatch'):null;
    if(mosswatchAtlas)for(const [name,[x,y,w,h]] of Object.entries(mosswatchFrames))if(!mosswatchAtlas.has(name))mosswatchAtlas.add(name,0,x,y,w,h);
    const mosswatchDetails=tex.exists('valley-mosswatch-details')?tex.get('valley-mosswatch-details'):null;
    if(mosswatchDetails)for(const [name,[x,y,w,h]] of Object.entries(mosswatchDetailFrames))if(!mosswatchDetails.has(name))mosswatchDetails.add(name,0,x,y,w,h);
    const mosswatchOutskirts=tex.exists('valley-mosswatch-outskirts')?tex.get('valley-mosswatch-outskirts'):null;
    if(mosswatchOutskirts)for(const [name,[x,y,w,h]] of Object.entries(mosswatchOutskirtsFrames))if(!mosswatchOutskirts.has(name))mosswatchOutskirts.add(name,0,x,y,w,h);
    const mosswatchVariety=tex.exists('valley-mosswatch-variety')?tex.get('valley-mosswatch-variety'):null;
    if(mosswatchVariety)for(const [name,[x,y,w,h]] of Object.entries(mosswatchVarietyFrames))if(!mosswatchVariety.has(name))mosswatchVariety.add(name,0,x,y,w,h);
    const mosswatchFloor=tex.exists('valley-mosswatch-floor')?tex.get('valley-mosswatch-floor').getSourceImage():null;
    const cinderNature=tex.exists('valley-cinderfall-nature')?tex.get('valley-cinderfall-nature'):null;
    const cinderBuildingsRaw=tex.exists('valley-cinderfall-buildings')?tex.get('valley-cinderfall-buildings'):null;
    if(cinderBuildingsRaw&&!tex.exists('valley-cinderfall-buildings-seated'))tex.addCanvas('valley-cinderfall-buildings-seated',seatCinderAtlas(cinderBuildingsRaw.getSourceImage(),cinderBuildingFrames));
    if(tex.exists('valley-cinderfall-forge')&&!tex.exists('valley-cinderfall-forge-seated'))tex.addCanvas('valley-cinderfall-forge-seated',seatTerrainCutout(tex.get('valley-cinderfall-forge').getSourceImage(),true));
    const cinderBuildings=tex.exists('valley-cinderfall-buildings-seated')?tex.get('valley-cinderfall-buildings-seated'):null;
    for(const [source,table] of [[cinderBuildings,cinderBuildingFrames],[cinderNature,cinderNatureFrames]])if(source)for(const [name,[x,y,w,h]] of Object.entries(table))if(!source.has(name))source.add(name,0,x,y,w,h);
    await report(.06,'PREPARING REGION ART…');
    const cinderArt={materials:tex.exists('valley-cinderfall-ground')?tex.get('valley-cinderfall-ground').getSourceImage():null,
      ridge:tex.exists('valley-cinderfall-ridge')?seatTerrainCutout(tex.get('valley-cinderfall-ridge').getSourceImage()):null,
      nature:cinderNature?.getSourceImage(),buildings:cinderBuildingsRaw?.getSourceImage()};
    const lilyArt={};
    for(const key of ['houses','props','nature','shore','waterfall','ground','expansion','ridge']){
      const t='valley-lilyglass-'+key;if(!tex.exists(t))continue;
      const source=tex.get(t);lilyArt[key]=key==='ground'||key==='ridge'?gradeLegacyGrass(source.getSourceImage(),.65):source.getSourceImage();
      for(const [name,[x,y,w,h]] of Object.entries(lilyFrames[key]||{}))if(!source.has(name))source.add(name,0,x,y,w,h);
    }
    const lilyKey=name=>Object.keys(lilyFrames).find(k=>lilyFrames[k][name]&&lilyArt[k]);
    const groveHill=tex.exists('valley-whisperwood-hill')?gradeLegacyGrass(tex.get('valley-whisperwood-hill').getSourceImage(),.85):null;
    const springCutout=tex.exists('valley-whisperwood-spring')?seatTerrainCutout(tex.get('valley-whisperwood-spring').getSourceImage()):null;
    const groveSpring=gradeLegacyGrass(springCutout,.7);if(springCutout)springCutout.width=springCutout.height=1;
    if(tex.exists('valley-whisperwood-rootbank')&&!tex.exists('valley-whisperwood-rootbank-seated'))tex.addCanvas('valley-whisperwood-rootbank-seated',seatTerrainCutout(tex.get('valley-whisperwood-rootbank').getSourceImage(),true,true));
    const groveTrees=tex.exists('valley-whisperwood-trees')?tex.get('valley-whisperwood-trees'):null,groveProps=tex.exists('valley-whisperwood-props')?tex.get('valley-whisperwood-props'):null,groveWater=tex.exists('valley-whisperwood-water')?tex.get('valley-whisperwood-water'):null;
    const groveHomesKey='valley-whisperwood-homes-seated';
    if(tex.exists('valley-whisperwood-homes')&&!tex.exists(groveHomesKey))tex.addCanvas(groveHomesKey,seatGroveHomes(tex.get('valley-whisperwood-homes').getSourceImage()));
    const groveHomes=tex.exists(groveHomesKey)?tex.get(groveHomesKey):null,groveRabbitAtlas=tex.exists('valley-whisperwood-rabbits')?tex.get('valley-whisperwood-rabbits'):null;
    for(const [source,table] of [[groveHomes,groveHomeFrames],[groveRabbitAtlas,groveRabbitFrames],[groveTrees,groveTreeFrames],[groveProps,grovePropFrames],[groveWater,groveWaterFrames]])if(source)for(const [name,[x,y,w,h]] of Object.entries(table))if(!source.has(name))source.add(name,0,x,y,w,h);
    await report(.12,'PREPARING REGION ART…');
    const lifeAtlas=tex.exists('valley-life')?tex.get('valley-life'):null;
    if(lifeAtlas)for(const [name,[x,y,w,h]] of Object.entries(lifeFrames))if(!lifeAtlas.has(name))lifeAtlas.add(name,0,x,y,w,h);
    const buildingAtlas=tex.exists('valley-buildings')?tex.get('valley-buildings'):null;
    const villageAtlas=tex.exists('valley-village-props')?tex.get('valley-village-props'):null;
    const farmAtlas=tex.exists('valley-farm')?tex.get('valley-farm'):null;
    const villageGround=tex.exists('valley-village-ground')?gradeLegacyGrass(tex.get('valley-village-ground').getSourceImage()):null;
    for(const [source,table] of [[villageAtlas,villageFrames],[farmAtlas,farmFrames],[buildingAtlas,buildingFrames]])if(source)for(const [name,[x,y,w,h]] of Object.entries(table))if(!source.has(name))source.add(name,0,x,y,w,h);
    const terrain=tex.exists('valley-terrain')?tex.get('valley-terrain').getSourceImage():null;
    const biomes=tex.exists('valley-biomes')?tex.get('valley-biomes').getSourceImage():null;
    const cliff=tex.exists('valley-cliff')?tex.get('valley-cliff').getSourceImage():null;
    const royalFlames=tex.exists('valley-royal-flames')?tex.get('valley-royal-flames'):null;
    if(royalFlames)for(let i=0;i<8;i++){const name='royalFlame'+i;if(!royalFlames.has(name))royalFlames.add(name,0,(i%4)*176,Math.floor(i/4)*220,176,220);}
    const royalAtlas=tex.exists('valley-royal-props')?tex.get('valley-royal-props'):null;
    const royal=royalAtlas?.getSourceImage();
    if(royalAtlas)for(const [name,[x,y,w,h]] of Object.entries({ironBrazier:[190,20,443,475],royalPillar:[954,10,362,496],royalTerminal:[877,613,510,301]}))if(!royalAtlas.has(name))royalAtlas.add(name,0,x,y,w,h);
    if(royal&&!tex.exists('valley-iron-dawn'))tex.addCanvas('valley-iron-dawn',dawnFireMount(royal));
    if(royal&&!tex.exists('valley-royal-banner')){
      tex.addCanvas('valley-royal-banner',royalFlagSheet(royal));
      const t=tex.get('valley-royal-banner');
      for(let i=0;i<royalFlagFrames;i++)t.add('royal'+i,0,(i%6)*royalFlagW,Math.floor(i/6)*royalFlagH,royalFlagW,royalFlagH);
    }
    const monumentAtlas=tex.exists('valley-monument')?tex.get('valley-monument'):null;
    const monument=bakedGround?!!monumentAtlas:gradeHeritageStone(monumentAtlas?.getSourceImage());
    if(monumentAtlas)for(const [name,[x,y,w,h]] of Object.entries({dawnPillar:[1205,16,213,527],dawnBrazier:[1168,601,288,368]}))if(!monumentAtlas.has(name))monumentAtlas.add(name,0,x,y,w,h);
    const bridge=tex.exists('valley-bridge-projected')?true:tex.exists('valley-grand-bridge')?gradeHeritageStone(tex.get('valley-grand-bridge').getSourceImage()):null;
    if(bridge&&!tex.exists('valley-bridge-projected'))tex.addCanvas('valley-bridge-projected',bridgePlate(bridge,terrain));
    const size=layout?.size||defaultSize,C=layout?.center||defaultCenter,R=layout?.river||defaultRiver,bridges=layout?.bridges||defaultBridges;
    const chunkSize=1800,totalChunks=Math.ceil(size/chunkSize)**2;
    let chunkIndex=0;
    await report(.18,bakedGround?'ASSEMBLING TERRAIN…':'RENDERING TERRAIN…');
    for(let y=0;y<size;y+=chunkSize)for(let x=0;x<size;x+=chunkSize){
      const terrainProgress=part=>report(.18+.64*(chunkIndex+part)/totalChunks,bakedGround?'ASSEMBLING TERRAIN…':'RENDERING TERRAIN…');
      const key='valley-ground-'+x+'-'+y;
      if(!tex.exists(key))tex.addCanvas(key,await ground(terrain,layout,{x,y,w:Math.min(chunkSize,size-x),h:Math.min(chunkSize,size-y)},biomes,cliff,villageGround,bridge,monument,bridge?tex.get('valley-bridge-projected').getSourceImage():null,mosswatchFloor,groveHill,groveSpring,cinderArt,lilyArt,groveProps?.getSourceImage()||null,terrainProgress,at.getSourceImage()));
      scene.add.image(x,y,key).setOrigin(0).setDepth(0);
      await terrainProgress(1);chunkIndex++;
    }
    // Scratch graded plates are never uploaded as new GPU textures; release their backing stores.
    for(const plate of [villageGround,groveHill,groveSpring,lilyArt.ground,cinderArt.ridge,monument,bridge])if(plate?.getContext)plate.width=plate.height=1;
    // Premultiplied colour-grading on separate original atlases (also works in
    // Canvas mode, where WebGL tint is not guaranteed). Loot & actors stay bright.
    for(const [key,source,grade,table] of [['valley-atlas-night',at,'#8e9da8',frames],['valley-regions-night',regionAtlas,'#a4aeb9',regionFrames],['valley-atlas-grove',at,'#afcbb5',frames]]){
      if(!source||tex.exists(key))continue;
      const raw=source.getSourceImage(),c=canvas(raw.width,raw.height),g=c.getContext('2d');
      g.drawImage(raw,0,0);g.globalCompositeOperation='multiply';g.fillStyle=grade;g.fillRect(0,0,c.width,c.height);
      g.globalCompositeOperation='destination-in';g.drawImage(raw,0,0);g.globalCompositeOperation='source-over';
      tex.addCanvas(key,c);const t=tex.get(key);for(const [name,[x,y,w,h]] of Object.entries(table))if(!t.has(name))t.add(name,0,x,y,w,h);
    }
    if(terrain&&!tex.exists('valley-current'))tex.addCanvas('valley-current',materialTile(terrain,1,1,128));
    if(!tex.exists('valley-shadow'))tex.addCanvas('valley-shadow',gradientSprite('rgba(18,33,23,.60)','rgba(18,33,23,0)'));
    if(!tex.exists('valley-light'))tex.addCanvas('valley-light',gradientSprite('rgba(255,183,63,.42)','rgba(255,156,32,0)'));
    for(let i=0;i<8;i++)if(!tex.exists('valley-fire-'+i)){
      // The monument's original painted flame atlas is now the shared material
      // for campfires, torches and braziers, including the Canvas renderer.
      if(royalFlames){const c=canvas(64,84);c.getContext('2d').drawImage(royalFlames.getSourceImage(),(i%4)*176,Math.floor(i/4)*220,176,220,0,0,64,84);tex.addCanvas('valley-fire-'+i,c);}
      else tex.addCanvas('valley-fire-'+i,flame(i));
    }

    await report(.86,'PREPARING RIVERS & LIGHTING…');
    // Segment masks use the exact sampled banks; water never flows over land or bridge decks.
    const currents=[],waterLights=[],riverPlan=getRiver(layout),riverFloor={rows:riverPlan.waterRows||riverPlan.rows},riverRocks=riverPlan.rocks||[];
    if(!tex.exists('valley-riverglow'))tex.addCanvas('valley-riverglow',gradientSprite('rgba(139,255,231,.78)','rgba(47,236,205,0)'));
    const waterSegments=riverPlan.segments.flatMap(seg=>{
      const ir=riverPlan.lily?.islandRows;if(!ir||seg.b<=ir[0].y||seg.a>=ir.at(-1).y)return [seg];
      return [{a:seg.a,b:ir[0].y},{a:ir[0].y,b:ir.at(-1).y,side:'left'},{a:ir[0].y,b:ir.at(-1).y,side:'right'},{a:ir.at(-1).y,b:seg.b}].filter(p=>p.b-p.a>2);
    });
    for(const {a,b,side} of waterSegments){
      for(let i=0;i<7;i++){
        const y=a+(b-a)*(i+.5)/7,bank={...bankAt(riverFloor,y)},ib=side?bankAt({rows:riverPlan.lily.islandRows},y):null;if(ib){if(side==='left')bank.right=ib.left-5;else bank.left=ib.right+5;}const x=bank.left+11+(bank.right-bank.left-22)*((i*37%83)/83);
        const glow=scene.add.image(x,y,'valley-riverglow').setDisplaySize(27,20).setDepth(.43).setAlpha(.68);
        waterLights.push({glow,a,b,i,side,phase:i*1.83+a*.007});
      }
      if(!tex.exists('valley-current'))continue;
      const rs=riverRows(riverFloor,a,b).map(r=>{
        if(!side)return r;const ib=bankAt({rows:riverPlan.lily.islandRows},r.y);
        return side==='left'?{...r,right:ib.left-4}:{...r,left:ib.right+4};
      }),left=Math.min(...rs.map(p=>p.left)),right=Math.max(...rs.map(p=>p.right));
      const mask=scene.make?.graphics?.({x:0,y:0,add:false});
      if(!mask?.createGeometryMask)continue;
      mask.fillStyle(0xffffff,1);mask.fillPoints(riverPolygon(rs,5),true);
      const layer=scene.add.tileSprite((left+right)/2,(a+b)/2,right-left,b-a,'valley-current').setDepth(.32).setAlpha(.69);
      layer.setMask(mask.createGeometryMask());currents.push(layer);
    }
    // Two new original rock cutouts extend behind the untouched waterfall.
    // These are also the silhouette-traced physical mountain walls.
    const mountainFrames={north:[10,126,1262,450],east:[1358,10,433,579]};
    for(const wall of layout?.lilyglass?.mountainWalls||[]){
      const k='valley-lilyglass-ridge-'+wall.key,frame=mountainFrames[wall.key];
      if(lilyArt.ridge&&frame){
        if(!tex.exists(k)){
          const plate=canvas(frame[2],frame[3]),pg=plate.getContext('2d');
          pg.drawImage(lilyArt.ridge,...frame,0,0,frame[2],frame[3]);
          tex.addCanvas(k,seatTerrainCutout(plate,true));plate.width=1;
        }
        scene.add.image(wall.x,wall.y,k).setOrigin(0,0).setDisplaySize(wall.w,wall.h).setDepth(wall.key==='east'?.503:.501);
      }else{
        // If the optional art fails to load, obstruction stays visible.
        const rock=scene.add.graphics().setDepth(.50);
        rock.fillStyle(0x686b55,1);rock.fillPoints(wall.poly.map(([x,y])=>({x,y})),true);
      }
    }
    await report(.90,'PREPARING WATERFALLS & BRIDGES…');
    const bigFalls=layout?.lilyglass?.falls,fallCurrents=[];
    if(bigFalls&&lilyArt.waterfall){
      const seated='valley-lilyglass-waterfall-seated';
      if(!tex.exists(seated)){
        const gx=Math.floor((bigFalls.x-bigFalls.w*.5)/chunkSize)*chunkSize,gy=Math.floor((bigFalls.y-bigFalls.h)/chunkSize)*chunkSize;
        const under=tex.get('valley-ground-'+gx+'-'+gy)?.getSourceImage();
        tex.addCanvas(seated,lilyFallsSeated(lilyArt.waterfall,bigFalls,riverFloor,under,gx,gy));
      }
      scene.add.image(bigFalls.x,bigFalls.y,seated).setOrigin(.5,1).setDisplaySize(bigFalls.w,bigFalls.h).setDepth(.51);
      if(!tex.exists('valley-lilyglass-fall-flow'))tex.addCanvas('valley-lilyglass-fall-flow',lilyFallFlow());
      const P=(u,v)=>({x:bigFalls.x-bigFalls.w*.5+bigFalls.w*u,y:bigFalls.y-bigFalls.h+bigFalls.h*v});
      const strips=[
        [[.420,.178],[.515,.187],[.500,.249],[.494,.312],[.474,.374],[.462,.435],[.432,.474],[.400,.496],[.322,.495],[.288,.478],[.302,.442],[.321,.384],[.340,.329],[.359,.277],[.380,.216]],
        [[.244,.529],[.365,.539],[.374,.572],[.357,.637],[.343,.699],[.323,.756],[.302,.817],[.276,.862],[.247,.872],[.157,.860],[.102,.835],[.124,.794],[.153,.732],[.166,.660],[.189,.604],[.214,.553]]
      ];
      for(const [i,uv] of strips.entries()){
        const pts=uv.map(([u,v])=>P(u,v)),xs=pts.map(n=>n.x),ys=pts.map(n=>n.y),left=Math.min(...xs),right=Math.max(...xs),top=Math.min(...ys),bottom=Math.max(...ys);
        const mask=scene.make?.graphics?.({x:0,y:0,add:false});if(!mask?.createGeometryMask)continue;
        mask.fillStyle(0xffffff,1);mask.fillPoints(pts,true);
        const layer=scene.add.tileSprite((left+right)/2,(top+bottom)/2,right-left,bottom-top,'valley-lilyglass-fall-flow').setDepth(.535).setAlpha(.72);
        layer.setMask(mask.createGeometryMask());fallCurrents.push({layer,speed:i?86:104,phase:i*49});
      }
    }
    // Rocks rise out of the recessed river. Shadows and flowing whitewater
    // are separate from the baked ground and retain proper depth ordering.
    for(const p of riverRocks){
      scene.add.image(p.x+3,p.y+5,'valley-shadow').setDisplaySize(p.w*1.27,p.h*.72).setDepth(.44).setAlpha(.68);
      const log=p.kind==='log'&&lifeAtlas;
      const obj=scene.add.image(p.x,p.y,log?'valley-life':'valley-atlas',log?'mossLog':'rock').setOrigin(.5,.71).setDisplaySize(p.w,p.h).setDepth(.61);
      if(log)obj.setRotation(.20*Math.sin(p.y));
    }
    // Existing crossing and rail colliders are unchanged. Art is centered
    // on the 64-unit walk lane; its foreground masonry sits at the front rail.
    for(const d of riverPlan.decks.filter(d=>!d.major)){
      const x=(d.left+d.right)/2,w=d.artW+12;
      if(tex.exists('valley-riverbridge-deck')&&tex.exists('valley-riverbridge-rail')){
        scene.add.image(x,d.y-54.5,'valley-riverbridge-deck').setOrigin(.5,0).setDisplaySize(w,86.5).setDepth(.79);
        scene.add.image(x,d.y+32,'valley-riverbridge-rail').setOrigin(.5,0).setDisplaySize(w,37.5).setDepth(3.1+(d.y+32)*.00015);
      }
    }
    if(bridge)for(const d of riverPlan.decks.filter(d=>d.major)){
      const w=d.artW,h=w*560/720,x=(d.left+d.right)/2;
      const proj=tex.get('valley-bridge-projected').getSourceImage();
      if(!tex.exists('valley-bridge-back-wet')){
        const wet=submergedMasonry(proj,d,riverFloor,x-w/2,d.y-h*.49,w,h);
        tex.addCanvas('valley-bridge-back-wet',bridgeBackPlate(wet));
        tex.addCanvas('valley-bridge-front',bridgeFrontPlate(wet));
      }
      const footing=tex.exists('valley-bridge-footings')?{w:d.artW+92,h:272,originY:112/272}:bridgeFootings(cliff,at.getSourceImage(),d,riverFloor);
      if(footing.image)tex.addCanvas('valley-bridge-footings',footing.image);
      scene.add.image(x,d.y,'valley-bridge-footings').setOrigin(.5,footing.originY).setDisplaySize(footing.w,footing.h).setDepth(.55);
      if(monument&&d.entrance){
        const art=tex.get('valley-bridge-projected').getSourceImage();
        for(const east of [false,true])for(const front of [false,true]){
          const rail=causewayMasonry(art,d,front,east),key=(east?'valley-east-causeway-':'valley-causeway-')+(front?'front':'back');
          const e=east?d.eastLanding:d.entrance,yy=d.y+(front?e.railFront:e.railBack);
          if(!tex.exists(key))tex.addCanvas(key,rail.image);
          scene.add.image(rail.x,rail.y,key).setOrigin(0,0).setDisplaySize(rail.w,rail.h).setDepth(3.1+yy*.00015);
          // Low sandstone piers terminate the rail at the arena. Use the
          // matching carved original pillar, sized to keep the gate clear.
          if(east&&royalAtlas){
            // Short, wide masonry end caps replace the tall loose pillars.
            // Their outer edges finish at the bridge rail and their bases
            // exactly follow the projected parapet footing.
            scene.add.image(e.railEnd-20,yy+(front?14:19),'valley-royal-props','royalTerminal').setOrigin(.5,1).setDisplaySize(42,25).setDepth(3.1+(yy+2)*.00015+.00005);
          }else scene.add.image(east?e.railEnd-1:e.railStart+1,yy+10,'valley-monument','dawnPillar').setOrigin(.5,1).setDisplaySize(28,66).setDepth(3.1+(yy+2)*.00015);
        }
      }
      // Transparent arch opening and its separate depth-sorted near wall.
      scene.add.image(x,d.y,'valley-bridge-back-wet').setOrigin(.5,.49).setDisplaySize(w,h).setDepth(.69);
      scene.add.image(x,d.y,'valley-bridge-front').setOrigin(.5,.49).setDisplaySize(w,h).setDepth(3.1+(d.y+29)*.00015);
    }
    await report(.94,'PREPARING WORLD EFFECTS…');
    const poolCurrents=[];
    if(biomes){
      for(const [key,col,row,tile] of [['valley-magma-current',0,0,195],['valley-lake-current',1,1,175]])if(!tex.exists(key))tex.addCanvas(key,materialTile(biomes,col,row,tile));
      for(const p of layout?.pools||[]){
        // Use the exact same authored shape, inset slightly to preserve the
        // bright shore. Keep the older moving caustic strokes as renderer fallback.
        const mask=scene.make?.graphics?.({x:0,y:0,add:false});
        if(!mask?.createGeometryMask)continue;
        const poly=p.poly.map(([x,y])=>({x:(p.spring||p.cinder)?x:p.x+(x-p.x)*.91,y:(p.spring||p.cinder)?y:p.y+(y-p.y)*.91}));
        mask.fillStyle(0xffffff,1);mask.fillPoints(poly,true);
        const tile=scene.add.tileSprite(p.x,p.y,p.rx*2+36,p.ry*2+30,p.type==='lava'?'valley-magma-current':'valley-lake-current').setDepth(.18).setAlpha(p.cinderRidgeLava?.14:p.type==='lava'?.39:p.spring?.17:.49);
        if(!tile.setMask){tile.destroy?.();mask.destroy?.();continue;}
        tile.setMask(mask.createGeometryMask());poolCurrents.push({tile,p});
      }
    }
    if(!tex.exists('valley-magic-glow'))tex.addCanvas('valley-magic-glow',gradientSprite('rgba(101,255,224,.8)','rgba(36,220,192,0)'));
    if(!tex.exists('valley-warm-ground'))tex.addCanvas('valley-warm-ground',gradientSprite('rgba(255,215,125,.78)','rgba(249,125,36,0)'));
    if(!tex.exists('valley-lava-light'))tex.addCanvas('valley-lava-light',gradientSprite('rgba(255,105,29,.64)','rgba(241,51,10,0)'));
    if(!tex.exists('valley-banner-cloth')){
      tex.addCanvas('valley-banner-cloth',bannerCloth());
      const b=tex.get('valley-banner-cloth');
      for(let i=0;i<bannerFrameCount;i++)b.add('wave'+i,0,(i%8)*bannerFrameW,Math.floor(i/8)*bannerFrameH,bannerFrameW,bannerFrameH);
    }
    if(!tex.exists('valley-banner-pole'))tex.addCanvas('valley-banner-pole',bannerPole());
    const groveLanterns=[],props=[],grasses=[],fires=[],houses=[],landmarkLights=[],reactiveRunes=[],wells=[],canopies=[],groundLights=[],lilies=[],boats=[],flags=[],detail=random(4261);
    // Glowing magma illuminates the nearby rock and ash on a separate animated layer.
    for(const p of layout?.pools||[])if(p.type==='lava'){
      const glow=scene.add.image(p.x,p.y,'valley-lava-light').setDisplaySize(p.rx*3.12,p.ry*3.15).setDepth(.24).setAlpha(.54);
      groundLights.push({glow,x:p.x,y:p.y,w:p.rx*3.12,h:p.ry*3.15,phase:detail()*6.28,kind:'lava'});
    }
    if(lifeAtlas)for(const p of layout?.pools||[])if(p.type==='water'){
      for(let i=0;i<(p.rx>100?6:2);i++){
        const a=i*2.39996+.7,x=p.x+Math.cos(a)*p.rx*.61,y=p.y+Math.sin(a)*p.ry*.65,w=24+(i%3)*8;
        const img=scene.add.image(x,y,'valley-life','lilies').setOrigin(.5,.5).setDisplaySize(w,w*.79).setDepth(.58);
        lilies.push({img,x,y,phase:i*1.8});
      }
    }
    const depth=y=>3.1+y*.00015;
    const shadow=(x,y,w,h,opacity=1)=>scene.add.image(x,y,'valley-shadow').setDisplaySize(w,h).setAlpha(opacity).setDepth(.65);
    const regionAt=(x,y)=>(layout?.regions||[]).find(z=>{const p=z.shape==='squircle'?4:2;return Math.abs((x-z.x)/z.rx)**p+Math.abs((y-z.y)/z.ry)**p<=1;})?.id;
    const usePilot=(name,x,y)=>!!(name.startsWith('house')?pilotHouses:pilot)&&!!emberbrookFrames[name]&&emberbrookPilotArea(x,y,layout);
    function pilotSprite(name,x,y,w,h,d){
      const size=emberbrookPilotSize(name,w,h);
      return scene.add.image(x,y,name.startsWith('house')?pilotHouseKey:pilotKey,name).setOrigin(.5,1).setDisplaySize(size.w,size.h).setDepth(d).setFlipX(name==='house2');
    }
    function pilotSeat(x,foot,w,h,kind){
      // Soft projected shade and tighter contact are separate. No dark
      // circular halo; light comes from upper left like the new sprites.
      const building=kind==='house',rock=kind==='rock';
      shadow(x+w*(building?.17:.19),foot+(building?2:6),w*(building?1.26:1.04),Math.max(9,h*(building?.42:rock?.38:.34)),building?.68:.49);
      shadow(x,foot-2,w*(building?.86:rock?.75:.43),Math.max(8,w*(building?.17:.19)),building?.9:.88);
    }
    const sprite=(name,x,y,w,h,d=depth(y))=>{
      const frame=frames[name],height=h||w*frame[3]/frame[2],id=regionAt(x,y);
      const graded=!['closed','open','brazier','pillar','house','house2'].includes(name);
      const key=graded&&id==='ruins'&&tex.exists('valley-atlas-night')?'valley-atlas-night':graded&&id==='grove'&&tex.exists('valley-atlas-grove')?'valley-atlas-grove':'valley-atlas';
      const image=scene.add.image(x,y,key,name).setOrigin(.5,1).setDisplaySize(w,height).setDepth(d);
      // A restrained daylight tint only on ungraded outdoor nature (WebGL).
      // Canvas mode keeps the same baked ground contact and original approved pixels.
      if(key==='valley-atlas'&&['oak','goldoak','pine','grass','rock','bush'].includes(name))image.setTint?.(0xf0f2e7);
      return image;
    };
    const register=(image,x,y,w,h,occlusionY=y)=>{props.push({image,x,y,w,h,occlusionY});return image;};
    function tree(x,y,i,shape=null){
      const name=shape?.name||['oak','goldoak','pine'][i%3],w=shape?.w||(name==='pine'?59+detail()*11:72+detail()*14),h=shape?.h||w*frames[name][3]/frames[name][2];
      const night=regionAt(x,y)==='ruins',newArt=!shape?.artVariant&&usePilot(name,x,y);
      const size=newArt?emberbrookPilotSize(name,w,h):{w,h};
      if(newArt)pilotSeat(x,y+23,w,size.h,'tree');else{shadow(x+w*.16,y+18,w*(night?1.38:1.12),h*(night?.62:.47),night?.72:.48);shadow(x,y+21,Math.min(56,w*.61),Math.max(12,w*.19),.97);}
      const image=register(newArt?pilotSprite(name,x,y+23,w,h,depth(y+12)):groveTrees&&shape?.artVariant?scene.add.image(x,y+23,'valley-whisperwood-trees',shape.artVariant).setOrigin(.5,1).setDisplaySize(w,h).setDepth(depth(y+12)):sprite(name,x,y+23,w,h,depth(y+12)),x,newArt?y+23:y+13,w,size.h,y+13);
      if(groveTrees&&shape?.artVariant)image.setTint?.(0xd4e1ce);
      canopies.push({image,x,y,phase:detail()*6.28,amp:name==='pine'?.011:.017});
      if(groveProps&&shape?.groveLantern){
        const p={x:x+w*.19,y:y+23-h*.50,w:9,h:23},d=depth(y+12);
        const lantern=scene.add.image(p.x,p.y,'valley-whisperwood-props','groveLantern').setOrigin(.5,0).setDisplaySize(p.w,p.h).setDepth(d+.002),light=scene.add.image(p.x,p.y+p.h*.8,'valley-light').setDisplaySize(36,31).setDepth(d+.003).setAlpha(.46);
        groveLanterns.push({lantern,light,...p,phase:detail()*6.28,tree:image});
      }
      return image;
    }
    function house(x,y,w,h,i,style=null){
      const name=i%2?'house2':'house',ww=w+13,hh=h+38,foot=y+h;
      if(!style&&usePilot(name,x+w/2,foot)){
        const size=emberbrookPilotSize(name,ww,hh);
        // Match the existing road/door anchor rather than recenter the collision.
        const desired=i%2?.69:.421,actual=i%2?.58:.24,cx=x+w/2+Math.min(.10,(desired-actual)*.65)*ww;
        pilotSeat(cx,foot+3,ww,size.h,'house');
        const image=register(pilotSprite(name,cx,foot+4,ww,hh,depth(foot-8)),cx,foot+4,ww,size.h,foot);
        houses.push({x:cx+ww*(i%2?.27:-.20),y:foot-size.h+9,phase:i*1.1});
        return image;
      }
      shadow(x+w*.6+9,foot,ww*1.3,hh*.64,.8);
      const source=style&&buildingFrames[style]&&buildingAtlas?buildingAtlas:tex.get('valley-atlas'),frame=style&&buildingFrames[style]&&buildingAtlas?buildingFrames[style]:frames[name],key='valley-seated-'+(style||name);
      if(!tex.exists(key))tex.addCanvas(key,seatedBuilding(source.getSourceImage(),frame,style==='guildHall'?.515:style==='smithy'?.285:style==='farmhouse'?.35:style==='barn'?.37:i%2?.69:.421));
      const drawn=scene.add.image(x+w/2,foot+4,key).setOrigin(.5,1).setDisplaySize(ww,hh).setDepth(depth(foot-8));
      const image=register(drawn,x+w/2,foot,ww,hh);
      houses.push({x:x+w*(i%2?.72:.29),y:foot-hh+9,phase:i*1.1});
      if(style==='smithy'){
        // The forge already contains painted coals; add a small warm glow
        // over its mouth, gently flickering without inventing a new hazard.
        const gx=x+w*.70,gy=foot-hh*.28,radius=57;
        const glow=scene.add.image(gx,gy,'valley-light').setDisplaySize(radius,radius*.76).setDepth(depth(foot-8)+.004).setAlpha(.46);
        landmarkLights.push({glow,x:gx,y:gy,radius,warm:true,phase:detail()*6.28,name:'smithy',night:false});
      }
      return image;
    }
    function farmPart(p){
      const {name,x,y,w,h,ground}=p;
      if(!farmAtlas){
        const g=scene.add.graphics().setDepth(ground?.15:depth(y));
        g.fillStyle(ground?0x795133:name.startsWith('fence')?0x9b713a:0x62913b);
        g.fillRect?.(x-w/2,y-h,w,h);return g;
      }
      const image=scene.add.image(x,y,'valley-farm',name).setOrigin(.5,1).setDisplaySize(w,h).setDepth(ground?.12:depth(y));
      if(!ground&&['cabbage','carrot','wheat','scarecrow'].includes(name))canopies.push({image,x,y,phase:detail()*6.28,amp:name==='wheat'?.028:.014});
      if(!ground&&name.startsWith('fence'))register(image,x,y,w,h);
      return image;
    }
    function pennant(x,y,w,h,d){
      const phase=Math.floor(detail()*bannerFrameCount),img=scene.add.image(x,y,'valley-banner-cloth','wave'+phase).setOrigin(0,.28).setDisplaySize(w,h).setDepth(d);
      flags.push({image:img,x,y,phase,frame:phase});return img;
    }
    function banner(p){
      const {x,y,w,h}=p,d=depth(y);
      shadow(x+8,y+2,37,17,.6);
      const pole=scene.add.image(x,y,'valley-banner-pole').setOrigin(.5,1).setDisplaySize(18,h).setDepth(d);
      pennant(x+1,y-h+10,w,34,d+.002);
      return pole;
    }
    function registerRune(p,name,baseDepth,w=p.w,h=p.h){
      const key='valley-awakened-'+name;
      if(!tex.exists(key))tex.addCanvas(key,awakenedRune(name));
      const face=name==='castleRune'?.63:name==='ruinShrine'?.52:name==='groveStone'?.49:.53;
      const gx=p.x,gy=p.y-h*face,radius=Math.max(54,w*1.35);
      const pool=scene.add.image(gx,p.y-4,'valley-riverglow').setDisplaySize(radius*1.5,radius*.65).setDepth(.73).setAlpha(.04);
      const glow=scene.add.image(gx,gy,'valley-magic-glow').setDisplaySize(radius,radius*.87).setDepth(baseDepth+.004).setAlpha(.07);
      const glyph=scene.add.image(p.x,p.y,key).setOrigin(.5,1).setDisplaySize(w,h).setDepth(baseDepth+.006).setAlpha(0).setFlipX(!!p.flip);
      reactiveRunes.push({p,name,x:gx,y:gy,radius,glow,pool,glyph,a:0});
    }
    function landmark(p){
      const {x,y}=p,variant=p.artVariant&&mosswatchVariety&&mosswatchVarietyFrames[p.artVariant],name=variant?p.artVariant:p.name,w=variant?p.artW:p.w,h=variant?p.artH:p.h,baseDepth=depth(y);
      if(name==='banner')return banner(p);
      if(p.healingCamp&&scene.weather==='rain'){
        shadow(x+4,y-4,w*.91,Math.max(10,h*.27),.72);
        const ash=scene.add.graphics().setDepth(baseDepth);ash.fillStyle(0x29302d,1);ash.fillEllipse(x,y-5,w*.8,h*.65);
        ash.lineStyle(3,0x646861,1);ash.strokeEllipse(x,y-5,w*.73,h*.57);
        ash.lineStyle(4,0x4c3f31,1);ash.lineBetween(x-8,y-11,x+8,y-1);ash.lineBetween(x-8,y-1,x+8,y-11);
        ash.fillStyle(0x171b19,1);ash.fillCircle(x,y-6,5);return ash;
      }
      if(discoveryFrames[name]){
        const site=layout?.discoveries?.sites.find(s=>s.id===p.site),contact=y-3;
        let img;
        if(fantasyDiscoveryAtlas&&fantasyDiscoveryFrames[name])img=scene.add.image(x,y,'valley-discoveries-fantasy',name).setOrigin(.5,1).setDisplaySize(w,h).setDepth(baseDepth).setFlipX(!!p.flip);
        else if(discoveryAtlas)img=scene.add.image(x,y,'valley-discoveries',name).setOrigin(.5,1).setDisplaySize(w,h).setDepth(baseDepth).setFlipX(!!p.flip);
        else if(regionAtlas&&['discoveryTent','discoveryRune','discoveryFence'].includes(name)){
          const fallback={discoveryTent:'stall',discoveryRune:'shrine',discoveryFence:'wall'}[name];
          img=scene.add.image(x,y,'valley-regions',fallback).setOrigin(.5,1).setDisplaySize(w,h).setDepth(baseDepth);
        }else if(farmAtlas&&name!=='discoveryFire')img=scene.add.image(x,y,'valley-farm','crate').setOrigin(.5,1).setDisplaySize(w,h).setDepth(baseDepth);
        else img=sprite('rock',x,y,w,h,baseDepth);
        shadow(x+4,y-4,w*.91,Math.max(10,h*.27),.72);
        register(img,x,y,w,h,contact);
        if(name==='discoveryFire'&&(site?.kind==='warm-camp'||p.healingCamp)){
          const gy=y-h*.56,light=scene.add.image(x,gy,'valley-light').setDisplaySize(78,57).setDepth(baseDepth+.004).setAlpha(.68),
            fire=scene.add.image(x,gy,'valley-fire-0').setOrigin(.5,.91).setDisplaySize(24,30).setDepth(baseDepth+.008);
          fires.push({x,y:gy,phase:(x%77)*.08,light,fire,fw:24,fh:30,lw:78,lh:57});
        }
        if(name==='discoveryRune')registerRune(p,name,baseDepth,w,h);
        return img;
      }

      const lk=lilyKey(name);
      if(lk){
        const key='valley-lilyglass-'+lk,contact=p.contactY??y,d=p.deck?.83:p.waterOnly?.65:depth(contact);
        let img;
        if(p.waterHouse){
          const wetKey='valley-lilyglass-'+name+'-support-'+Math.round(x)+'-'+Math.round(y);
          if(!tex.exists(wetKey))tex.addCanvas(wetKey,lilyWetBridge(lilyArt[lk],lilyFrames[lk][name],p,riverPlan));
          img=scene.add.image(x,y,wetKey).setOrigin(.5,1).setDisplaySize(w,h).setDepth(d);
        }else if(p.groundSeated){
          const seated='valley-seated-'+name,door={lilyCottage:.775,lilyRoseCottage:.84,lilyFlowerCottage:.46,lilyManor:.66,lilyFishShed:.57,lilyGazebo:.28,lilyShrine:.59}[name]||.66;
          if(!tex.exists(seated))tex.addCanvas(seated,seatedBuilding(lilyArt[lk],lilyFrames[lk][name],door));
          img=scene.add.image(x,y,seated).setOrigin(.5,1).setDisplaySize(w,h).setDepth(d);
        }else if(p.deck&&(name==='lilyRopeBridge'||name==='lilyStoneBridge')){
          const wetKey='valley-lilyglass-'+name+'-wet'+(p.south?'-south':'');
          if(!tex.exists(wetKey))tex.addCanvas(wetKey,lilyWetBridge(lilyArt[lk],lilyFrames[lk][name],p,riverPlan));
          img=scene.add.image(x,y,wetKey).setOrigin(.5,1).setDisplaySize(w,h).setDepth(d);
        }else img=scene.add.image(x,y,key,name).setOrigin(.5,1).setDisplaySize(w,h).setDepth(d);
        if(p.flip)img.setFlipX(true);
        if(/^(lilyCherry|lilyCherryPale|lilyBirch|lilyWillow)$/.test(name))img.setTint?.(0xe4eee0);
        if(p.bob){const ripple=scene.add.image(x,y-h*.20,'valley-riverglow').setDisplaySize(w*1.35,h*.55).setDepth(.64).setAlpha(.27);boats.push({img,ripple,x,y,w,h,phase:detail()*6.28});}
        if(!p.deck&&!p.waterHouse&&!p.waterOnly&&p.bodies.length)shadow(x,y-5,w*.8,Math.max(10,h*.23),.37);
        if(!p.deck&&!p.waterOnly&&p.bodies.length)register(img,x,y,w,h,contact);
        if(['lilyCherry','lilyCherryPale','lilyWillow','lilyBirch'].includes(name))canopies.push({image:img,x,y,phase:detail()*6.28,amp:.017});
        return img;
      }
      if(name==='cinderForge'&&tex.exists('valley-cinderfall-forge-seated')){
        const contact=p.frontContactY??y,d=depth(contact),img=register(scene.add.image(x,y,'valley-cinderfall-forge-seated').setOrigin(.5,1).setDisplaySize(w,h).setDepth(d),x,y,w,h,contact);
        const gx=x+w*.019,gy=y-h*.46,radius=w*.45,glow=scene.add.image(gx,gy,'valley-light').setDisplaySize(radius,radius).setDepth(d+.001).setAlpha(.28);
        landmarkLights.push({glow,x:gx,y:gy,radius,warm:true,phase:detail()*6.28,name});
        return img;
      }
      if((cinderBuildingFrames[name]&&cinderBuildings)||(cinderNatureFrames[name]&&cinderNature)){
        const key=cinderBuildingFrames[name]?'valley-cinderfall-buildings-seated':'valley-cinderfall-nature';
        const img=scene.add.image(x,y,key,name).setOrigin(.5,1).setDisplaySize(w,h).setDepth(p.waterDeck?.81:baseDepth);
        if(p.flip)img.setFlipX(true);
        if(!p.waterDeck&&p.bodies.length){shadow(x,y-5,w*.8,Math.max(10,h*.25),.41);register(img,x,y,w,h);}
        if(['cinderBrazier','cinderEmberCrystal','cinderMine','cinderAnvil'].includes(name)){
          const gx=x,gy=y-h*(name==='cinderBrazier'?.64:.40),radius=w*(name==='cinderBrazier'?1.5:.80),glow=scene.add.image(gx,gy,'valley-light').setDisplaySize(radius,radius).setDepth(baseDepth+.001).setAlpha(.24);
          landmarkLights.push({glow,x:gx,y:gy,radius,warm:true,phase:detail()*6.28,name});
        }
        if(['cinderDryShrub','cinderRustGrass'].includes(name))canopies.push({image:img,x,y,phase:detail()*6.28,amp:.02});
        return img;
      }
      if(name==='groveSacredTree'&&tex.exists('valley-whisperwood-tree')){
        const contactY=p.frontContactY??y,treeDepth=depth(contactY);
        shadow(x+8,y-26,w*.77,105,.65);
        const img=register(scene.add.image(x,y,'valley-whisperwood-tree').setOrigin(.5,1).setDisplaySize(w,h).setDepth(treeDepth),x,y,w,h,contactY);
        const gx=x+w*.019,gy=y-h*.34,radius=137,glow=scene.add.image(gx,gy,'valley-magic-glow').setDisplaySize(radius,radius*.79).setDepth(treeDepth+.0004).setAlpha(.43);
        landmarkLights.push({glow,x:gx,y:gy,radius,warm:false,phase:detail()*6.28,name,night:true});
        for(const [dx,dy,r] of [[-.19,.21,72],[.17,.23,65],[-.34,.10,56],[.32,.07,48]]){
          const xx=x+w*dx,yy=y-h*dy,glow=scene.add.image(xx,yy,'valley-magic-glow').setDisplaySize(r,r*.85).setDepth(treeDepth+.0004).setAlpha(.3);
          landmarkLights.push({glow,x:xx,y:yy,radius:r,warm:false,phase:detail()*6.28,name,night:false});
        }
        if(groveProps)for(const p of layout.whisperwood.lanterns){
          const lantern=scene.add.image(p.x,p.y,'valley-whisperwood-props','groveLantern').setOrigin(.5,0).setDisplaySize(p.w,p.h).setDepth(treeDepth+.0006);
          const light=scene.add.image(p.x,p.y+p.h*.80,'valley-light').setDisplaySize(39,35).setDepth(treeDepth+.0008).setAlpha(.48);
          groveLanterns.push({lantern,light,...p,phase:detail()*6.28,tree:img});
        }
        return img;
      }
      if(p.compoundPart&&tex.exists('valley-whisperwood-rootbank'))return null;
      if(name==='groveRootbank'){
        if(!tex.exists('valley-whisperwood-rootbank'))return null;
        return register(scene.add.image(x,y,'valley-whisperwood-rootbank-seated').setOrigin(.5,1).setDisplaySize(w,h).setDepth(depth(p.frontContactY??y)),x,y,w,h,p.frontContactY??y);
      }
      if(p.waterDeck&&tex.exists('valley-whisperwood-plankbridge')){
        return scene.add.image(x,y,'valley-whisperwood-plankbridge').setOrigin(.5,1).setDisplaySize(w,h).setDepth(.81);
      }
      if(groveHomes&&groveHomeFrames[name]){
        shadow(x,y-8,w*.92,h*.35,.46);shadow(x,y-5,w*.68,12,.54);
        const img=register(scene.add.image(x,y,groveHomesKey,name).setOrigin(.5,1).setDisplaySize(w,h).setDepth(baseDepth),x,y,w,h);
        if(name==='groveBurrowA'||name==='groveBurrowB'){
          const radius=w*.40,gx=x,gy=y-h*.46,glow=scene.add.image(gx,gy,'valley-light').setDisplaySize(radius,radius).setDepth(baseDepth+.002).setAlpha(.32);
          landmarkLights.push({glow,x:gx,y:gy,radius,warm:true,phase:detail()*6.28,name});
        }
        return img;
      }
      if(groveWater&&groveWaterFrames[name]){
        const img=scene.add.image(x,y,'valley-whisperwood-water',name).setOrigin(.5,1).setDisplaySize(w,h).setDepth(p.waterDeck?.81:p.waterPlant?.49:baseDepth);
        if(p.waterPlant)lilies.push({img,x,y,phase:detail()*6.28});
        if(name==='groveWaterfall')register(img,x,y,w,h);
        return img;
      }
      if(groveProps&&grovePropFrames[name]){
        shadow(x,y-2,w*.92,Math.max(9,h*.31),.65);
        const img=scene.add.image(x,y,'valley-whisperwood-props',name).setOrigin(.5,1).setDisplaySize(w,h).setDepth(baseDepth);
        if(p.bodies.length)register(img,x,y,w,h);
        if(name==='groveStone')registerRune(p,name,baseDepth,w,h);
        return img;
      }
      // A stretched ambient/contact shadow adds the same apparent depth as the
      // village houses, while the actual footprint remains at the prop's feet.
      shadow(x+w*.08,y-5,w*(p.castle?1.12:p.region==='ruins'?1.5:1.12),Math.max(20,h*(p.castle?.22:p.region==='ruins'?.58:.39)),p.region==='ruins'?1:.74);
      shadow(x,y-4,w*.7,15,.72);
      let img;
      if(variant){const key='valley-seated-'+name;if(!tex.exists(key))tex.addCanvas(key,seatedBuilding(mosswatchVariety.getSourceImage(),mosswatchVarietyFrames[name],.53));img=scene.add.image(x,y,key).setOrigin(.5,1).setDisplaySize(w,h).setDepth(baseDepth);
      }else if(mosswatchOutskirtsFrames[name]&&mosswatchOutskirts){
        img=scene.add.image(x,y,'valley-mosswatch-outskirts',name).setOrigin(.5,1).setDisplaySize(w,h).setDepth(baseDepth);
      }else if(mosswatchDetailFrames[name]&&mosswatchDetails){
        img=scene.add.image(x,y,'valley-mosswatch-details',name).setOrigin(.5,1).setDisplaySize(w,h).setDepth(baseDepth);
      }else if(mosswatchFrames[name]&&mosswatchAtlas){
        img=scene.add.image(x,y,'valley-mosswatch',name).setOrigin(.5,1).setDisplaySize(w,h).setDepth(baseDepth);
      }else if(villageFrames[name]&&villageAtlas){
        img=scene.add.image(x,y,'valley-village-props',name).setOrigin(.5,1).setDisplaySize(w,h).setDepth(baseDepth);
      }else if(farmFrames[name]&&farmAtlas){
        img=scene.add.image(x,y,'valley-farm',name).setOrigin(.5,1).setDisplaySize(w,h).setDepth(baseDepth);
      }else if(lifeFrames[name]&&lifeAtlas){
        img=scene.add.image(x,y,'valley-life',name).setOrigin(.5,1).setDisplaySize(w,h).setDepth(baseDepth);
      }else if(regionFrames[name]&&regionAtlas){
        img=scene.add.image(x,y,p.region==='ruins'&&tex.exists('valley-regions-night')?'valley-regions-night':'valley-regions',name).setOrigin(.5,1).setDisplaySize(w,h).setDepth(baseDepth);
      }else{
        const fallback={ruinCottage:'house',ruinGuardhouse:'house2',ruinShrine:'pillar',ruinDeadOak:'oak',castleGate:'pillar',castleSideWest:'rock',castleSideEast:'rock',castleRubble:'rock',castleWall:'rock',castleCorner:'rock',castleRune:'pillar',arch:'pillar',wall:'rock',well:'house',stall:'house2',shrine:'pillar',crystals:'bush',lamp:'brazier',basalt:'rock',deadTree:'pine',mossLog:'rock',torch:'brazier'}[name]||'rock';
        img=sprite(fallback,x,y,w,h,baseDepth);
      }
      if(name!=='crystals')register(img,x,y,w,h);
      if(['ruinShrine','castleRune','shrine'].includes(name))registerRune(p,name,baseDepth,w,h);
      if(name==='ruinCottage'||name==='ruinGuardhouse'||name==='ruinDeadOak'){
        const dx=name==='ruinCottage'?.08:name==='ruinGuardhouse'?-.075:name==='ruinDeadOak'?.10:0,dy=name==='ruinDeadOak'?.17:name==='ruinGuardhouse'?.34:.49,radius=name==='ruinShrine'?64:44,gx=x+w*dx,gy=y-h*dy,phase=detail()*6.28;
        const glow=scene.add.image(gx,gy,'valley-magic-glow').setDisplaySize(radius,radius*.85).setDepth(baseDepth+.004).setAlpha(.28);landmarkLights.push({glow,x:gx,y:gy,radius,warm:false,phase,name,night:false});
      }
      if(name==='castleGate'||name==='castleCorner'){
        const spots=name==='castleGate'?[[0,.57,95],[-.15,.28,35],[.15,.28,35]]:name==='castleRune'?[[0,.55,54]]:[[-.19,.12,48],[.09,.28,43]];
        for(const [dx,dy,radius] of spots){
          const gx=x+w*dx,gy=y-h*dy,phase=detail()*6.28,glow=scene.add.image(gx,gy,'valley-magic-glow').setDisplaySize(radius,radius*.90).setDepth(baseDepth+.004).setAlpha(.38);
          landmarkLights.push({glow,x:gx,y:gy,radius,warm:false,phase,name,night:true});
          const pool=scene.add.image(gx,y-5,'valley-riverglow').setDisplaySize(radius*1.35,radius*.72).setDepth(.72).setAlpha(.3);
          groundLights.push({glow:pool,x:gx,y:y-5,w:radius*1.35,h:radius*.72,phase,kind:'river'});
        }
      }
      if(name==='watchtower'){
        const tipY=y-h+5;
        scene.add.image(x,tipY,'valley-banner-pole').setOrigin(.5,1).setDisplaySize(8,28).setDepth(baseDepth+.006);
        pennant(x+1,tipY-23,42,27,baseDepth+.007);
      }
      if(name==='crystals'||(name==='stall'||name==='blueStall'||name==='watchtower')){
        const warm=['stall','blueStall','watchtower'].includes(name),gx=warm?x-w*.40:x,gy=warm?y-h*.53:y-h*(name==='shrine'?.48:.35),radius=warm?44:name==='shrine'?w*1.23:w*1.52;
        const glow=scene.add.image(gx,gy,warm?'valley-light':'valley-magic-glow').setDisplaySize(radius,radius*.90).setDepth(baseDepth+.004).setAlpha(.38);
        landmarkLights.push({glow,x:gx,y:gy,radius:p.region==='ruins'?radius*1.43:radius,warm,phase:detail()*6.28,name,night:p.region==='ruins'});
      }
      if(['lamp','torch','basalt'].includes(name)){
        const lamp=name==='lamp',torch=name==='torch',gx=lamp?x+w*.29:x,gy=lamp?y-h*.64:torch?y-h*.87:y-h*.35;
        const radius=lamp?60:torch?77:62,groundW=lamp?160:torch?188:w*1.99;
        const glow=scene.add.image(gx,gy,'valley-light').setDisplaySize(radius,radius).setDepth(baseDepth+.009).setAlpha(.6);
        landmarkLights.push({glow,x:gx,y:gy,radius,warm:true,phase:detail()*6.28,name,night:p.region==='ruins'});
        const pool=scene.add.image(gx,y-8,'valley-warm-ground').setDisplaySize(groundW,groundW*.61).setAlpha(.55).setDepth(.72);
        groundLights.push({glow:pool,x:gx,y:y-8,w:groundW,h:groundW*.61,phase:detail()*6.28,kind:name});
        if(torch){
          const flame=scene.add.image(gx,gy-3,'valley-fire-0').setOrigin(.5,.91).setDisplaySize(24,30).setDepth(baseDepth+.02);
          fires.push({x:gx,y:gy-3,phase:detail()*6.28,light:glow,fire:flame,fw:24,fh:30,lw:77,lh:70});
        }
      }
      if(name==='well')wells.push({x,y:y-h*.30,w:w*.44,phase:detail()*6.28});
      return img;
    }
    function pillar(x,y){
      shadow(x+5,y+7,35,19,.58);
      if(monumentAtlas)return scene.add.image(x,y+9,'valley-monument','dawnPillar').setOrigin(.5,1).setDisplaySize(29,66).setDepth(depth(y+7));
      return sprite('pillar',x,y+12,31,60,4);
    }
    function monumentBanner(x,y,phase){
      shadow(x+5,y+7,38,19,.68);
      if(royalAtlas){
        const d=depth(y+7),h=81,w=59,foot=y+9,bar=foot-h+h*.222;
        const post=register(scene.add.image(x,foot,'valley-royal-props','royalPillar').setOrigin(.5,1).setDisplaySize(w,h).setDepth(d),x,foot,w,h);
        const frame=Math.floor(phase*3)%royalFlagFrames;
        const cloth=register(scene.add.image(x,bar-2,'valley-royal-banner','royal'+frame).setOrigin(.5,0).setDisplaySize(65,65).setDepth(d+.001),x,foot,w,h);
        flags.push({image:cloth,x,y,phase:frame,frame,count:royalFlagFrames,prefix:'royal',speed:126});
        return post;
      }
      return pillar(x,y);
    }
    function torch(x,y,phase){
      if(royalAtlas){
        shadow(x+4,y+8,43,22,.55);
        const w=55,h=62,foot=y+9,top=foot-h+15;
        const p=register(scene.add.image(x,foot,'valley-iron-dawn').setOrigin(.5,1).setDisplaySize(w,h).setDepth(depth(y+10)),x,foot,w,h);
        const light=scene.add.image(x,top+7,'valley-light').setDisplaySize(110,84).setDepth(5).setAlpha(.72);
        const glow=scene.add.image(x,y-4,'valley-warm-ground').setDisplaySize(90,65).setDepth(.62).setAlpha(.49);
        groundLights.push({glow,x,y:y-4,w:90,h:65,phase,kind:'monumentFire'});
        const extra=(royalFlames?[]:[[-10,3,22,32],[10,2,21,30]]).map(([dx,dy,w,h],i)=>({img:scene.add.image(x+dx,top+dy,'valley-fire-'+(i*3+2)).setOrigin(.5,.91).setDisplaySize(w,h).setDepth(5.09),dx,dy,w,h,i}));
        const fire=royalFlames?scene.add.image(x,top,'valley-royal-flames','royalFlame0').setOrigin(.5,.94).setDisplaySize(49,52).setDepth(5.1):scene.add.image(x,top,'valley-fire-0').setOrigin(.5,.91).setDisplaySize(42,49).setDepth(5.1);
        fires.push({x,y:top,phase,light,fire,extra,painted:!!royalFlames,fw:royalFlames?49:42,fh:royalFlames?52:49,lw:110,lh:84});return p;
      }
      shadow(x+10,y+13,49,36,.85);
      const p=monumentAtlas?scene.add.image(x,y+10,'valley-monument','dawnBrazier').setOrigin(.5,1).setDisplaySize(40,51.1).setDepth(depth(y+10)):sprite('brazier',x,y+16,43,53,depth(y+11));
      const top=monumentAtlas?y-35:y-29,light=scene.add.image(x,top+9,'valley-light').setDisplaySize(98,73).setDepth(5).setAlpha(.85);
      const fire=scene.add.image(x,top,'valley-fire-0').setOrigin(.5,.91).setDisplaySize(35,42).setDepth(5.1);
      fires.push({x,y:top,phase,light,fire});return p;
    }
    function placeGrass(xx,yy,w,h,depthValue=4,windStrength=.025){
      const image=sprite('grass',xx,yy,w,h,depthValue);
      grasses.push({image,x:xx,y:yy,phase:detail()*6.28,scale:image.scaleX,windStrength});return image;
    }
    // Existing high-quality atlas elements become unique modular scenes.
    // Lower cliff/water props stay below the player; plants sway at the lip.
    const bankDecor=[],bankScenes=riverPlan.bankScenes||[];
    for(const p of riverPlan.bankDecor||[]){
      if(p.y>1950&&(p.kind==='lilies'||p.kind==='ledgeRock'||p.kind==='edgeLog'))continue;
      if(bankDecor.some(a=>a.water===p.water&&Math.hypot(a.x-p.x,a.y-p.y)<(a.w+p.w)*.48+8))continue;
      bankDecor.push(p);
    }
    const bankFlow=bankDecor.filter(p=>p.kind==='rubble');
    for(const p of bankDecor){
      if(p.kind==='grass'){
        placeGrass(p.x,p.y,p.w,p.h,depth(p.y)+.001,.038);
      }else if(p.kind==='lilies'&&lifeAtlas){
        const img=scene.add.image(p.x,p.y,'valley-life','lilies').setOrigin(.5,.5).setDisplaySize(p.w,p.h).setDepth(.58);
        lilies.push({img,x:p.x,y:p.y,phase:p.phase});
        const glow=scene.add.image(p.x,p.y,'valley-riverglow').setDisplaySize(p.w*1.15,p.h*1.05).setDepth(.46).setAlpha(.10);
        groundLights.push({glow,x:p.x,y:p.y,w:p.w*1.7,h:p.h*1.6,phase:p.phase,kind:'river'});
      }else if(p.kind!=='lilies'){
        const log=p.kind==='edgeLog'&&lifeAtlas;
        scene.add.image(p.x+2,p.y+5,'valley-shadow').setDisplaySize(p.w*1.10,p.h*.64).setDepth(.49).setAlpha(.58);
        const item=scene.add.image(p.x,p.y,log?'valley-life':'valley-atlas',log?'mossLog':'rock').setOrigin(.5,.68).setDisplaySize(p.w,p.h).setDepth(.63);
        if(log)item.setRotation(p.side*.58);
        else item.setRotation(Math.sin(p.phase)*.20);
      }
    }
    const lilyWater=[];
    for(const p of layout?.lilyglass?.aquatic||[]){
      if(riverRocks.some(a=>Math.hypot(a.x-p.x,a.y-p.y)<(a.w+p.w)*.48+8)||lilyWater.some(a=>Math.hypot(a.x-p.x,a.y-p.y)<(a.w+p.w)*.60+(p.y<2900?20:9)))continue;
      lilyWater.push(p);
      const lk=lilyKey(p.name);if(!lk)continue;
      const img=scene.add.image(p.x,p.y,'valley-lilyglass-'+lk,p.name).setOrigin(.5,.5).setDisplaySize(p.w,p.h).setDepth(.62);
      lilies.push({img,x:p.x,y:p.y,phase:p.phase});
    }
    for(const p of layout?.lilyglass?.critters||[]){
      const lk=lilyKey(p.name);if(lk)scene.add.image(p.x,p.y,'valley-lilyglass-'+lk,p.name).setOrigin(.5,1).setDisplaySize(p.w,p.h).setDepth(depth(p.y));
    }
    function coverPatch(z){
      if(z.kind==='lilyFlowers'&&lilyArt.nature){
        const {x,y,w,h}=z;
        for(const [dx,dy,k,n] of [[.28,.45,.73,'lilyPinkFlowers'],[.7,.43,.70,'lilyWildFlowers'],[.49,.72,.72,'lilyPinkShrub']]){
          const xx=x+w*dx,yy=y+h*dy+5,ww=w*k,img=scene.add.image(xx,yy,'valley-lilyglass-nature',n).setOrigin(.5,1).setDisplaySize(ww,ww*.67).setDepth(depth(yy)+.001);
          canopies.push({image:img,x:xx,y:yy,phase:detail()*6.28,amp:.02});
        }return;
      }
      if(z.kind==='cinderRustGrass'&&cinderNature){
        const {x,y,w,h}=z;
        for(const [dx,dy,k] of [[.24,.55,.63],[.64,.52,.71],[.46,.86,.72],[.80,.84,.50]]){
          const xx=x+w*dx,yy=y+h*dy+5,ww=w*k,img=scene.add.image(xx,yy,'valley-cinderfall-nature','cinderRustGrass').setOrigin(.5,1).setDisplaySize(ww,ww*.79).setDepth(depth(yy)+.001);
          canopies.push({image:img,x:xx,y:yy,phase:detail()*6.28,amp:.024});
        }return;
      }

      const {x,y,w,h,kind}=z;
      shadow(x+w/2,y+h*.83,w*1.04,h*.52,.40);
      if(kind==='groveFern'&&groveProps){
        for(const [dx,dy,k] of [[.28,.6,.62],[.68,.7,.62],[.47,.96,.58]]){const xx=x+w*dx,yy=y+h*dy+8,ww=w*k,img=scene.add.image(xx,yy,'valley-whisperwood-props','groveFern').setOrigin(.5,1).setDisplaySize(ww,ww*.81).setDepth(4);canopies.push({image:img,x:xx,y:yy,phase:detail()*6.28,amp:.022});}
        return;
      }
      if(kind==='fern'&&mosswatchDetails){
        const image=scene.add.image(x+w/2,y+h+3,'valley-mosswatch-details','castleFern').setOrigin(.5,1).setDisplaySize(w*1.24,h*1.32).setDepth(4);
        canopies.push({image,x:x+w/2,y:y+h,phase:detail()*6.28,amp:.012});
        return;
      }
      if(kind==='bush'){
        const ww=w*1.15;
        sprite('bush',x+w*.49,y+h+5,ww,ww*frames.bush[3]/frames.bush[2],4);
        return;
      }
      // A loose natural cluster; the hiding ellipse follows the visible grass rather than a square grid.
      for(const [dx,dy,k] of [[.27,.57,.53],[.68,.56,.52],[.44,.86,.54],[.78,.85,.39],[.17,.82,.39]]){
        const ww=w*k;
        placeGrass(x+w*dx+(detail()-.5)*3,y+h*dy+8,ww,ww*.86);
      }
    }
    function grassPatch(x,y,w,h){coverPatch({x,y,w,h,kind:'grass'});}
    function ambient(d){
      if(d.name==='grass')placeGrass(d.x,d.y,d.w,d.h,depth(d.y)+.001,d.windStrength||.025);
      else if(farmAtlas&&farmFrames[d.name]){
        if(!d.ground)shadow(d.x+2,d.y-2,d.w*1.17,Math.max(7,d.h*.34),.48);
        const image=scene.add.image(d.x,d.y,'valley-farm',d.name).setOrigin(.5,1).setDisplaySize(d.w,d.h).setDepth(d.ground?.13:depth(d.y));
        if(['cabbage','carrot','wheat'].includes(d.name))canopies.push({image,x:d.x,y:d.y,phase:detail()*6.28,amp:.022});
      }else if(d.name==='rock'&&usePilot('rock',d.x,d.y)){pilotSeat(d.x,d.y,d.w,d.h,'rock');pilotSprite('rock',d.x,d.y,d.w,d.h,depth(d.y));}
      else sprite(d.name,d.x,d.y,d.w,d.h,depth(d.y));
    }
    if(mosswatchDetails)for(const p of layout?.mosswatch?.seamRubble||[])scene.add.image(p.x,p.y,'valley-mosswatch-details','castleRubble').setOrigin(.5,1).setDisplaySize(p.w,p.h).setDepth(depth(p.y)+.001);
    if(mosswatchDetails)for(const p of [...(layout?.mosswatch?.plants||[]),...(layout?.mosswatch?.realm?.plants||[])]){
      const image=scene.add.image(p.x,p.y,'valley-mosswatch-details','castleFern').setOrigin(.5,1).setDisplaySize(p.w,p.h).setDepth(depth(p.y)-.002);
      canopies.push({image,x:p.x,y:p.y,phase:p.phase,amp:.009});
      if(Math.floor(p.phase*2)%3===0){
        const glow=scene.add.image(p.x-p.w*.14,p.y-p.h*.30,'valley-magic-glow').setDisplaySize(p.w*.7,p.w*.5).setDepth(depth(p.y)+.001).setAlpha(.28);
        landmarkLights.push({glow,x:p.x-p.w*.14,y:p.y-p.h*.30,radius:p.w*.65,warm:false,phase:p.phase,name:'castleFern',night:false});
      }
    }
    if(groveProps)for(const p of layout?.whisperwood?.dressing||[]){
      const image=scene.add.image(p.x,p.y,'valley-whisperwood-props',p.name).setOrigin(.5,1).setDisplaySize(p.w,p.h).setDepth(depth(p.y)-.002);
      if(p.wind)canopies.push({image,x:p.x,y:p.y,phase:p.phase,amp:.032});
      if(p.name==='groveMushrooms'&&p.w>=22){
        const radius=p.w*1.25,gx=p.x,gy=p.y-p.h*.48,glow=scene.add.image(gx,gy,'valley-magic-glow').setDisplaySize(radius,radius*.7).setDepth(depth(p.y)+.001).setAlpha(.35);
        landmarkLights.push({glow,x:gx,y:gy,radius,warm:false,phase:p.phase,name:p.name,night:false});
      }
    }
    if(cinderNature)for(const p of layout?.cinderfall?.dressing||[]){
      const img=scene.add.image(p.x,p.y,'valley-cinderfall-nature',p.name).setOrigin(.5,1).setDisplaySize(p.w,p.h).setDepth(depth(p.y)-.002);
      if(p.wind)canopies.push({image:img,x:p.x,y:p.y,phase:p.phase,amp:.025});
    }
    const cinderSmoke=[];
    if(layout?.cinderfall){
      if(!tex.exists('valley-cinder-smoke'))tex.addCanvas('valley-cinder-smoke',gradientSprite('rgba(158,147,135,.45)','rgba(76,67,61,0)'));
      const cf=layout.cinderfall,sites=cf.vents.map(p=>({x:p.x,y:p.y-p.h*.48,w:p.w*.82}));
      if(cf.forge)sites.push({x:cf.forge.x+cf.forge.w*.36,y:cf.forge.y-cf.forge.h*.88,w:41});
      for(const p of sites)for(let i=0;i<4;i++){const img=scene.add.image(p.x,p.y,'valley-cinder-smoke').setDisplaySize(p.w,p.w).setDepth(4.4).setAlpha(0);cinderSmoke.push({img,...p,i,phase:detail()*6.28});}
    }
    const water=scene.add.graphics().setDepth(.4),pierWater=scene.add.graphics().setDepth(3.9),air=scene.add.graphics().setDepth(5.3);
    const fallVapour=[],fallFoam=bigFalls?scene.add.graphics().setDepth(.55):null;
    if(bigFalls){
      if(!tex.exists('valley-fall-vapour'))tex.addCanvas('valley-fall-vapour',gradientSprite('rgba(222,255,247,.40)','rgba(139,241,230,0)'));
      for(const [u,v,w,h] of layout.lilyglass.fallMist||[]){
        const x=bigFalls.x-bigFalls.w/2+bigFalls.w*u,y=bigFalls.y-bigFalls.h+bigFalls.h*v;
        for(let i=0;i<3;i++){
          const img=scene.add.image(x,y,'valley-fall-vapour').setDisplaySize(w,h).setDepth(.56).setAlpha(.18);
          fallVapour.push({img,x,y,w,h,phase:detail()*6.28+i*2.08});
        }
      }
    }
    const mist=[],ruins=layout?.regions?.find(z=>z.id==='ruins');
    if(ruins){
      if(!tex.exists('valley-mist'))tex.addCanvas('valley-mist',gradientSprite('rgba(149,198,202,.55)','rgba(67,117,131,0)'));
      const core=ruins.core||ruins;
      for(let i=0;i<18;i++){
        const a=i*2.39996,d=Math.sqrt((i+.5)/18)*.91,x=core.x+Math.cos(a)*d*core.rx,y=core.y+Math.sin(a)*d*core.ry;
        const img=scene.add.image(x,y,'valley-mist').setDisplaySize(170+(i%4)*40,53+(i%3)*15).setDepth(2.45).setAlpha(.38);
        mist.push({img,x,y,phase:i*1.618});
      }
      if(ruins.core){
        // Broad low clouds follow old lanes, tree roots and the outer
        // forest. Keep the sky clear of a hard fog overlay or HUD effects.
        const fogSites=[[130,2530],[330,2570],[540,2540],[820,2555],[1070,2530],[1170,2635],[85,2700],[240,2740],[405,2730],[65,2870],[225,2885],[350,2860],[85,3020],[210,3055],[345,3100],[105,3165],[255,3200],[370,3245],[90,3330],[230,3385],[420,3350],[560,3315],[745,3330],[930,3300],[1095,3300],[1200,3340],[100,3485],[290,3505],[460,3510],[620,3490],[810,3520],[995,3500],[1170,3500],[1290,3430],[1200,2910],[1215,3060]];
        for(const [i,[x,y]] of fogSites.entries()){
          const img=scene.add.image(x,y,'valley-mist').setDisplaySize(230+(i%5)*30,72+(i%4)*14).setDepth(2.45).setAlpha(.30);
          mist.push({img,x,y,phase:i*2.39996,realm:true});
        }
      }
    }
    if(tex.exists('valley-mist'))for(const s of bankScenes.filter(s=>s.kind==='lily')){
      const img=scene.add.image(s.x-s.side*14,s.y,'valley-mist').setDisplaySize(83,31).setDepth(.55).setAlpha(.18);
      mist.push({img,x:s.x-s.side*14,y:s.y,phase:s.phase,river:true});
    }
    if(tex.exists('valley-mist'))for(const [i,[x,y,rx,ry]] of (layout?.whisperwood?.glades||[]).entries()){
      const img=scene.add.image(x,y,'valley-mist').setDisplaySize(rx*1.5,ry*.58).setDepth(2.45).setAlpha(.14);
      mist.push({img,x,y,phase:i*2.39996,grove:true});
    }
    const rabbits=[];
    if(groveRabbitAtlas)for(const p of layout?.whisperwood?.rabbits||[]){
      const {x,y}=p.points[0],img=scene.add.image(x,y,'valley-whisperwood-rabbits','rabbit0').setOrigin(.5,1).setDisplaySize(p.w,p.w*1.18).setDepth(depth(y)+.002);
      const sh=shadow(x,y,p.w*1.4,p.w*.55,.66),glow=scene.add.image(x,y-p.w*.4,'valley-magic-glow').setDisplaySize(p.w*1.8,p.w*1.35).setDepth(depth(y)+.001).setAlpha(.17);
      rabbits.push({...p,img,sh,glow});
    }
    // Light and weather are local to the authored world, not a screen overlay.
    // Dappled light lies below characters and foliage; camp vapour rises above it.
    const livingLight=[],campVapour=[],livingSites=typeof ValleyLife==='undefined'?[]:ValleyLife.discoveries(layout||{});
    if(livingSites.length){
      if(!tex.exists('valley-dapple')){
        const shade=canvas(128,96),g=shade.getContext('2d');
        for(const [x,y,r,a] of [[37,42,27,.29],[66,29,25,.33],[82,51,28,.32],[54,59,25,.24],[101,43,17,.19],[28,63,14,.18]]){
          soft(g,x,y,r,'rgba(255,235,150,'+a+')','rgba(255,235,150,0)');
        }
        tex.addCanvas('valley-dapple',shade);
      }
      if(!tex.exists('valley-camp-vapour'))tex.addCanvas('valley-camp-vapour',gradientSprite('rgba(222,212,191,.52)','rgba(160,150,133,0)'));
      for(const [i,[x,y,rx,ry]] of (layout.whisperwood?.glades||[]).entries()){
        const img=scene.add.image(x,y,'valley-dapple').setDisplaySize(rx*1.55,ry*1.18).setDepth(.53).setAlpha(.38);
        livingLight.push({img,x,y,w:rx*1.55,h:ry*1.18,phase:i*2.39});
      }
      for(const p of layout.landmarks.filter(p=>p.name==='discoveryFire')){
        if(scene.weather==='rain'||!livingSites.some(s=>s.id===p.site&&s.kind==='warm-camp'))continue;
        const light=scene.add.image(p.x,p.y+4,'valley-light').setDisplaySize(137,82).setDepth(.56).setAlpha(.66);
        livingLight.push({img:light,x:p.x,y:p.y+4,w:137,h:82,phase:p.x*.04,warm:true});
        for(let i=0;i<4;i++){
          const img=scene.add.image(p.x,p.y-p.h*.62,'valley-camp-vapour').setDisplaySize(24,18).setDepth(4.6).setAlpha(0);
          campVapour.push({img,x:p.x,y:p.y-p.h*.62,phase:i/4+p.x*.001});
        }
      }
    }
    const roamingAnimals=[];
    for(const p of layout?.discoveries?.animals||[]){
      const rabbit=p.name==='rabbit',fantasy=!!(fantasyDiscoveryAtlas&&fantasyDiscoveryFrames[p.name]),key=rabbit?'valley-whisperwood-rabbits':fantasy?'valley-discoveries-fantasy':'valley-discoveries';
      if(rabbit?!groveRabbitAtlas:!fantasy&&!discoveryAtlas)continue;
      const frame=rabbit?'rabbit0':p.name,f=rabbit?groveRabbitFrames[frame]:fantasy?fantasyDiscoveryFrames[frame]:discoveryFrames[frame],ratio=f[3]/f[2],{x,y}=p.points[0];
      const img=scene.add.image(x,y,key,frame).setOrigin(.5,1).setDisplaySize(p.w,p.w*ratio).setDepth(depth(y)+.002);
      const sh=shadow(x+2,y,p.w*.85,p.w*.37,.65);
      roamingAnimals.push({...p,img,sh,ratio,rabbit});
    }
    const wildlife=scene.add.graphics().setDepth(3.12),birdShadows=scene.add.graphics().setDepth(.66);
    const birds=(layout?.regions||[]).filter(z=>z.id!=='cinder'&&z.id!=='ruins').flatMap((z,i)=>Array.from({length:z.id==='lake'?7:4},(_,j)=>({x:z.x+(j-2)*67,y:z.y-90+(j%3)*75,phase:i*2.3+j*1.53})));
    const spiders=(layout?.landmarks||[]).filter(p=>(p.region==='ruins'||p.region==='grove')&&['mossLog','groveLog'].includes(p.name)).map((p,i)=>({x:p.x+p.w*.48,y:p.y+18,phase:i*2.18}));
    function insidePool(p,x,y){let inside=false;for(let i=0,j=p.poly.length-1;i<p.poly.length;j=i++){const [xi,yi]=p.poly[i],[xj,yj]=p.poly[j];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)inside=!inside;}return inside;}
    let lastFrame=-Infinity;
    function update(now,player){
      // Gate the whole decorative pass, not just its Graphics redraw.
      // All phases use absolute time; slowing the pass never slows gameplay.
      if(now-lastFrame<(scene.ambientFrameMs||33))return;lastFrame=now;
      const tileNearby=layer=>Math.abs(layer.x-player.x)<650+layer.displayWidth/2&&Math.abs(layer.y-player.y)<650+layer.displayHeight/2;

      for(const {layer,speed,phase} of fallCurrents){
        layer.setVisible(tileNearby(layer));if(!layer.visible)continue;
        layer.tilePositionY=-(now*speed/1000+phase)%192;layer.tilePositionX=Math.sin(now/1240+phase)*1.5;
        layer.setAlpha(.76+.08*Math.sin(now/420+phase));
      }
      for(const b of boats){
        const t=now/1400+b.phase,dx=Math.sin(t*.51)*2.1,dy=Math.sin(t)*1.5;
        b.img.setPosition(b.x+dx,b.y+dy).setRotation(Math.sin(t*.79)*.035);
        b.ripple.setPosition(b.x+dx,b.y-b.h*.20).setDisplaySize(b.w*(1.3+.10*Math.sin(t)),b.h*.55).setAlpha(.22+.07*Math.sin(t));
      }
      for(const v of fallVapour){
        const t=(now/3100+v.phase)%1,near=Math.hypot(v.x-player.x,v.y-player.y)<780;
        v.img.setPosition(v.x+Math.sin(v.phase+t*4)*12,v.y-14*t).setDisplaySize(v.w*(1+t*.18),v.h*(1+t*.28)).setAlpha(near?.34*Math.sin(Math.PI*t):0);
      }
      for(const r of rabbits){
        const t=now/r.cycle+r.phase,hop=Math.floor(t),u=t-hop,a=r.points[hop%r.points.length],b=r.points[(hop+1)%r.points.length];
        const f=Math.max(0,Math.min(1,(u-.32)/.56)),x=a.x+(b.x-a.x)*f,y=a.y+(b.y-a.y)*f,lift=Math.sin(Math.PI*f)*10;
        const frame=u<.29?0:u<.43?1:u<.73?2:3,size=[1,1.15,1.34,1.15][frame]*r.w,ratio=groveRabbitFrames['rabbit'+frame][3]/groveRabbitFrames['rabbit'+frame][2],near=Math.hypot(x-player.x,y-player.y)<720;
        r.img.setFrame('rabbit'+frame).setPosition(x,y-lift).setDisplaySize(size,size*ratio).setDepth(depth(y)+.002).setFlipX(b.x<a.x).setAlpha(near?1:0);
        r.sh.setPosition(x,y).setDisplaySize(r.w*(1.4-lift*.025),r.w*.48).setAlpha(near?.58-lift*.025:0);
        r.glow.setPosition(x,y-lift-r.w*.35).setDepth(depth(y)+.001).setAlpha(near?.19+.08*Math.sin(t*5):0);
      }
      for(const r of roamingAnimals){
        if(typeof ValleyLife!=='undefined'){
          if(!r.motion)r.motion=ValleyLife.animalState(r,now);
          const q=ValleyLife.animalStep(r,r.motion,now,player),{x,y,moving,mode,face}=q,near=Math.hypot(x-player.x,y-player.y)<760;
          const hurried=mode==='flee',step=moving?Math.sin(now/(hurried?57:r.rabbit?70:115)+r.phase):0;
          const lift=r.rabbit?Math.abs(step)*(hurried?7:4):Math.abs(step)*(hurried?3.5:1.6);
          const frame=r.rabbit?'rabbit'+(moving?1+Math.floor(now/(hurried?70:110))%3:0):r.name;
          const ratio=r.rabbit?groveRabbitFrames[frame][3]/groveRabbitFrames[frame][2]:r.ratio;
          if(r.rabbit)r.img.setFrame(frame);
          const breath=moving?0:Math.sin(now/620+r.phase)*.012,alert=mode==='alert'?1.045:1;
          r.img.setPosition(x,y-lift).setDisplaySize(r.w*(1+breath)/alert,r.w*ratio*(1-breath)*alert).setDepth(depth(y)+.002)
            .setFlipX(face>0).setRotation(moving?step*(hurried?.045:.018):mode==='alert'?0:Math.sin(now/920+r.phase)*.014).setAlpha(near?1:0);
          r.sh.setPosition(x+2,y).setDisplaySize(r.w*(.90-lift*.024),r.w*.37).setAlpha(near?.57-lift*.035:0);
          continue;
        }
        const t=now/r.cycle+r.phase,hop=Math.floor(t),u=t-hop,a=r.points[hop%r.points.length],b=r.points[(hop+1)%r.points.length],
          f=smooth01((u-.34)/.61),x=a.x+(b.x-a.x)*f,y=a.y+(b.y-a.y)*f,near=Math.hypot(x-player.x,y-player.y)<760,
          moving=u>.34&&u<.95,step=moving?Math.sin(now/(r.rabbit?65:105)+r.phase):0,
          bob=r.rabbit?Math.abs(step)*4:Math.abs(step)*1.8;
        const frame=r.rabbit?'rabbit'+(moving?(u<.58?1:u<.80?2:3):0):r.name;
        const ratio=r.rabbit?groveRabbitFrames[frame][3]/groveRabbitFrames[frame][2]:r.ratio;
        if(r.rabbit)r.img.setFrame(frame);
        const idle=moving?0:Math.sin(now/620+r.phase)*.012;
        r.img.setPosition(x,y-bob).setDisplaySize(r.w*(1+idle),r.w*ratio*(1-idle)).setDepth(depth(y)+.002)
          .setFlipX(b.x>a.x).setRotation(moving?step*.019:Math.sin(now/920+r.phase)*.018).setAlpha(near?1:0);
        r.sh.setPosition(x+2,y).setDisplaySize(r.w*(.90-bob*.028),r.w*.37).setAlpha(near?.57-bob*.04:0);
      }
      for(const p of livingLight){
        const near=Math.hypot(p.x-player.x,p.y-player.y)<830,t=now/4300+p.phase;
        const a=p.warm?.60+.12*Math.sin(now/180+p.phase):.40+.16*Math.sin(t);
        p.img.setPosition(p.x+(p.warm?0:Math.sin(t)*9),p.y+(p.warm?0:Math.cos(t*.8)*5))
          .setDisplaySize(p.w*(1+.045*Math.sin(t)),p.h*(1+.045*Math.sin(t))).setAlpha(near?a:0);
      }
      for(const p of campVapour){
        const q=((now/4000+p.phase)%1+1)%1,near=Math.hypot(p.x-player.x,p.y-player.y)<700;
        p.img.setPosition(p.x+q*(18+10*ValleyLife.wind(now,p.x,p.y))+Math.sin(q*5+p.phase)*6,p.y-q*68)
          .setDisplaySize(13+q*33,12+q*27).setAlpha(near?Math.sin(Math.PI*q)*.34:0);
      }
      // A slow continuous downward drift in the real water texture, with slight lateral motion.
      for(const layer of currents){layer.setVisible(tileNearby(layer));if(!layer.visible)continue;layer.tilePositionY=-(now*.005)%256;layer.tilePositionX=Math.sin(now/5700)*2;layer.setAlpha(.39+Math.sin(now/3600)*.022);}
      for(const {tile,p} of poolCurrents){
        const near=Math.hypot(p.x-player.x,p.y-player.y)<950&&tileNearby(tile);
        tile.setVisible(near);if(!near)continue;
        tile.tilePositionX=now*(p.type==='lava'?.009:.004)%390;tile.tilePositionY=now*(p.cinder?-.012:p.type==='lava'?.005:p.spring?-.012:.003)%390;
        tile.setAlpha(near?(p.cinderRidgeLava?.14:p.type==='lava'?.36:p.spring?.17:.46)+.04*Math.sin(now/1100):0);
      }
      // Stable world-space luminous wisps drift downstream without crossing bridges.
      for(const f of waterLights){
        const span=f.b-f.a-14,offset=((f.i*span/7+now*.0055)%span+span)%span;
        const y=f.a+7+offset,bank={...bankAt(riverFloor,y)},ib=f.side?bankAt({rows:riverPlan.lily.islandRows},y):null;if(ib){if(f.side==='left')bank.right=ib.left-5;else bank.left=ib.right+5;}const x=bank.left+11+(bank.right-bank.left-22)*((f.i*37%83)/83)+Math.sin(now/2400+f.phase)*3;
        const fade=Math.min(1,offset/19,(span-offset)/19),pulse=.49+.17*Math.sin(now/1050+f.phase);
        f.glow.setPosition(x,y).setAlpha(Math.abs(player.x-x)<570&&Math.abs(player.y-y)<570?pulse*fade:0);
      }
      // Softly fade large overhead props if they overlap the local hero from behind.
      for(const p of props){
        if(Math.abs(p.x-player.x)>650||Math.abs(p.y-player.y)>650){if(p.image.alpha!==1)p.image.setAlpha(1);continue;}
        const behind=player.y<p.occlusionY-2&&player.y>p.y-p.h-8&&Math.abs(player.x-p.x)<p.w*.46;
        p.image.setAlpha(behind?((p.image.texture?.key==='valley-whisperwood-tree'||p.image.key==='valley-whisperwood-tree')?.72:.47):1);
      }
      // Breathe slowly in the wind; the bottom pivot keeps every trunk rooted.
      for(const f of groveLanterns){
        const near=Math.hypot(f.x-player.x,f.y-player.y)<580,angle=Math.sin(now/930+f.phase)*.12+Math.sin(now/500+f.phase)*.035;
        f.lantern.setRotation(angle).setAlpha(f.tree.alpha);f.light.setPosition(f.x-Math.sin(angle)*f.h*.8,f.y+Math.cos(angle)*f.h*.8).setAlpha(near?f.tree.alpha*(.55+.10*Math.sin(now/460+f.phase)):0);
      }
      for(const a of canopies)if(Math.abs(a.x-player.x)<520&&Math.abs(a.y-player.y)<520)a.image.setRotation(a.amp*(Math.sin(now/1450+a.phase)+.25*Math.sin(now/710+a.phase)));
      for(const a of grasses)if(Math.abs(a.x-player.x)<450&&Math.abs(a.y-player.y)<450){
        const gust=typeof ValleyLife!=='undefined'?ValleyLife.wind(now,a.x,a.y):1;
        const wind=gust*(Math.sin(now/1080-(a.x+a.y)*.009+a.phase*.24)+.25*Math.sin(now/575+a.phase));
        a.image.setRotation(wind*a.windStrength);
      }
      for(const flag of flags)if(Math.abs(flag.x-player.x)<650&&Math.abs(flag.y-player.y)<650){
        const frame=(Math.floor(now/(flag.speed||112))+flag.phase)%(flag.count||bannerFrameCount);
        if(frame!==flag.frame){flag.frame=frame;flag.image.setFrame((flag.prefix||'wave')+frame);}
      }
      for(const f of groundLights){
        const near=Math.hypot(f.x-player.x,f.y-player.y)<950,pulse=f.kind==='lava'?.60+.14*Math.sin(now/1150+f.phase):f.kind==='river'?.27+.12*Math.sin(now/1500+f.phase):.68+.13*Math.sin(now/280+f.phase)+.04*Math.sin(now/83+f.phase);
        f.glow.setAlpha(near?pulse:0).setDisplaySize(f.w*(1+.07*pulse),f.h*(1+.06*pulse));
      }
      for(const l of lilies)if(Math.hypot(l.x-player.x,l.y-player.y)<650)l.img.setPosition(l.x+Math.sin(now/1700+l.phase)*2,l.y+Math.cos(now/2200+l.phase)*1.5).setRotation(Math.sin(now/2300+l.phase)*.045);
      for(const f of fires){
        if(Math.hypot(f.x-player.x,f.y-player.y)>780)continue;
        const w=Math.sin(now/410+f.phase);
        const fi=Math.floor(now/128+f.phase)%8;
        if(f.painted)f.fire.setFrame('royalFlame'+fi);else f.fire.setTexture('valley-fire-'+fi);
        f.fire.setDisplaySize((f.fw||35)+w*2,(f.fh||42)+w*3);
        f.light.setAlpha(.73+w*.095).setDisplaySize((f.lw||98)+w*6,(f.lh||73)+w*3);
        for(const z of f.extra||[]){
          const wave=Math.sin(now/360+f.phase+z.i*2.7);
          z.img.setTexture('valley-fire-'+(Math.floor(now/109+f.phase+z.i*3+8)%8)).setPosition(f.x+z.dx+wave*1.6,f.y+z.dy).setDisplaySize(z.w+wave*1.7,z.h+wave*4);
        }
      }
      // Low ground fog drifts between the stones, below characters and loot.
      for(const f of mist){
        const near=Math.hypot(f.x-player.x,f.y-player.y)<850;
        f.img.setPosition(f.x+Math.sin(now/5300+f.phase)*(f.river?11:45),f.y+Math.cos(now/7100+f.phase)*(f.river?6:18)).setAlpha(near?(f.river?.16+.06*Math.sin(now/2800+f.phase):f.grove?.13+.055*Math.sin(now/3900+f.phase):f.realm?.26+.09*Math.sin(now/3900+f.phase):.34+.12*Math.sin(now/2800+f.phase)):0);
      }
      for(const p of cinderSmoke){const f=(now/3300+p.i/4)%1,near=Math.hypot(p.x-player.x,p.y-player.y)<650;p.img.setPosition(p.x+f*20+Math.sin(f*3+p.phase)*6,p.y-f*49).setDisplaySize(p.w*(.75+f),p.w*(.55+f)).setAlpha(near?Math.sin(f*Math.PI)*.34:0);}
      // Only emissive details move; stone and timber stay planted.
      for(const f of landmarkLights){
        const near=Math.hypot(f.x-player.x,f.y-player.y)<580;
        const pulse=f.warm?.43+.13*Math.sin(now/190+f.phase)+.05*Math.sin(now/73+f.phase):Math.min(.95,(f.night?.69:.38)+.16*Math.sin(now/1050+f.phase));
        f.glow.setAlpha(near?pulse:0).setDisplaySize(f.radius*(1+pulse*.1),f.radius*.9*(1+pulse*.12));
      }
      for(const f of reactiveRunes){
        const a=typeof ValleyLife!=='undefined'?ValleyLife.runeStrength(player,f.p,now):0;
        f.a=a;
        f.glyph.setAlpha(a*.98);
        f.glow.setAlpha(.07+a*.80).setDisplaySize(f.radius*(1+a*.16),f.radius*(.87+a*.11));
        f.pool.setAlpha(.04+a*.47);
      }
      // Cap atmospheric animation redraws to ~30Hz and only near the camera.
      air.clear();water.clear();pierWater.clear();wildlife.clear();birdShadows.clear();fallFoam?.clear();
      // The base of the lower fall disperses gently into the true lagoon;
      // transient foam trails continue over the feathered painted edge.
      if(fallFoam&&Math.hypot(player.x-bigFalls.x,player.y-bigFalls.y)<760){
        const bx=bigFalls.x-bigFalls.w*.5,by=bigFalls.y-bigFalls.h;
        for(let i=0;i<18;i++){
          const t=(now/2450+i/18)%1,u=.10-.145*t+Math.sin(i*2.39)*.024,v=.886+.092*t+Math.cos(i*1.83)*.012;
          const x=bx+bigFalls.w*u,y=by+bigFalls.h*v,row=bankAt(riverFloor,y);
          if(x<row.left+8||x>row.right-8)continue;
          const a=Math.sin(t*Math.PI)*(1-t)*.48,len=4+8*t;
          fallFoam.lineStyle(2.6,0x82e2e4,a*.60);fallFoam.lineBetween(x,y,x-len,y+2);
          fallFoam.lineStyle(1.05,0xe3fff9,a);fallFoam.lineBetween(x-1,y,x-len*.85,y+1);
        }
      }
      // Follow the painted cascades and let small foam glints drift along
      // the actual source-to-outlet course, never over the bridge or shore.
      const spring=layout?.whisperwood?.spring;
      if(spring&&Math.hypot(spring.x-player.x,spring.y-player.y)<600&&spring.flow){
        for(let i=0;i<24;i++){
          const f=(now/4100+i/24)%1,t=f*(spring.flow.length-1),k=Math.min(spring.flow.length-2,Math.floor(t)),u=t-k,a=spring.flow[k],b=spring.flow[k+1];
          const x=a[0]+(b[0]-a[0])*u+Math.sin(i*2.39+f*10)*3,y=a[1]+(b[1]-a[1])*u;
          if(!insidePool(spring,x,y)||!insidePool(spring,x,y+3))continue;
          water.lineStyle(.85,0xd7fff7,.30+.32*Math.sin(f*Math.PI));water.lineBetween(x,y,x+.7,y+3.5);
        }
      }
      const cinder=layout?.cinderfall;
      if(cinder&&Math.hypot(player.x-3100,player.y-550)<950){
        for(const p of cinder.flow)for(let i=0;i<26;i++){
          const f=(now/5700+i/26)%1,t=f*(p.flow.length-1),k=Math.min(p.flow.length-2,Math.floor(t)),u=t-k,a=p.flow[k],b=p.flow[k+1],x=a[0]+(b[0]-a[0])*u+Math.sin(i*2.39+f*8)*3,y=a[1]+(b[1]-a[1])*u;
          if(insidePool(p,x,y)&&insidePool(p,x,y+3)){water.lineStyle(1.3,0xffd77b,.27+.25*Math.sin(f*Math.PI));water.lineBetween(x,y,x+1,y+4);}
        }
        const sites=[...cinder.vents,{x:cinder.forge.x,y:cinder.forge.y-cinder.forge.h*.42},...cinder.flow.map(p=>({x:p.x,y:p.y}))];
        for(let i=0;i<sites.length;i++){const p=sites[i];if(Math.hypot(player.x-p.x,player.y-p.y)>610)continue;for(let j=0;j<7;j++){
          const f=(now/3000+j/7+i*.37)%1,x=p.x+(j-3)*9+Math.sin(f*4+j)*12+f*17,y=p.y-f*65;
          air.fillStyle(0xffa04e,(1-f)*.5);air.fillCircle(x,y,.8+Math.sin(f*Math.PI)*.7);
        }}
      }
      // Real world-space moving surface highlights; no effects spill over shore.
      for(const p of layout?.pools||[])if(Math.hypot(p.x-player.x,p.y-player.y)<850){
        const lava=p.type==='lava',count=lava?18:33;
        for(let i=0;i<count;i++){
          const t=now/(lava?2800:3800)+i*.83,x=p.x+Math.sin(t*.62+i*2.16)*p.rx*.81,y=p.y+Math.cos(t*.49+i*1.83)*p.ry*.78;
          const len=8+6*Math.sin(t+i),alpha=.25+.22*(1+Math.sin(t*1.5+i));
          if(!insidePool(p,x,y)||!insidePool(p,x+len,y+2))continue;
          water.lineStyle(lava?3.5:2.6,lava?0xff7c1d:0x79f7d8,alpha*.65);water.lineBetween(x,y,x+len,y+2);
          water.lineStyle(1.3,lava?0xffe98a:0xd9fff2,alpha);water.lineBetween(x+1,y,x+len-1,y+1);
          if(lava&&i%3===0){const rise=(now/1900+i/7)%1;air.fillStyle(0xff9a42,(1-rise)*.72);air.fillCircle(x+Math.sin(rise*5)*6,y-rise*24,1.5);}
        }
      }
      // Birds cross the meadow with individually beating wings, and small
      // spiders creep around fallen logs. Decorative only: no damage or AI.
      for(const b of birds){
        const t=now/4300+b.phase,x=b.x+Math.sin(t)*165,y=b.y+Math.cos(t*.89)*89,wing=5+4*Math.sin(now/90+b.phase);
        if(Math.hypot(x-player.x,y-player.y)>650)continue;
        birdShadows.fillStyle(0x10231c,.24);birdShadows.fillEllipse(x+2,y+24,18,6);
        const dir=Math.cos(t)>0?1:-1;
        air.fillStyle(0x303b36,.95);air.fillEllipse(x,y,9,5);air.fillTriangle(x-2*dir,y,x-9*dir,y-wing,x+3*dir,y-2);air.fillTriangle(x-2*dir,y,x-9*dir,y+wing,x+3*dir,y+2);
        air.fillStyle(0xf4e5c4,.92);air.fillEllipse(x+2*dir,y,5,3);air.fillStyle(0xf7cb68,1);air.fillCircle(x+5*dir,y,.9);
      }
      for(const b of spiders){
        const t=now/1800+b.phase,x=b.x+Math.sin(t)*16,y=b.y+Math.cos(t*.93)*10;
        if(Math.hypot(x-player.x,y-player.y)>520)continue;
        wildlife.fillStyle(0x0e1720,.45);wildlife.fillEllipse(x,y+3,14,7);
        wildlife.lineStyle(1.2,0x211c23,1);
        for(let i=0;i<4;i++){const dx=-4+i*2.6,step=Math.sin(now/105+i*1.8+b.phase)*2;for(const side of [-1,1]){wildlife.lineBetween(x+dx,y,x+dx+step,y+side*5);wildlife.lineBetween(x+dx+step,y+side*5,x+dx+step-2,y+side*8);}}
        wildlife.fillStyle(0x35252a,1);wildlife.fillEllipse(x,y,10,7);wildlife.fillStyle(0x67423b,1);wildlife.fillCircle(x+2,y-1,2.4);
      }
      if(Math.abs(player.x-(bankAt(riverPlan,player.y).left+bankAt(riverPlan,player.y).right)/2)<850){
        for(let i=0;i<34;i++){
          const yy=Math.floor((player.y-510)/31)*31+i*31,phase=Math.floor(yy/31)*2.7+.0013*now;
          if(yy<0||yy>size||riverPlan.decks.some(d=>Math.abs(d.y-yy)<d.half+7))continue;
          const bank=bankAt(riverFloor,yy),x=bank.left+8+(bank.right-bank.left-26)*((Math.abs(Math.floor(yy/31))*19%72)/72)+Math.sin(phase)*2;
          water.lineStyle(3,0x68f9d9,.13+.04*Math.sin(phase));water.lineBetween(x,yy,x+10+Math.sin(phase)*3,yy+1.5);water.lineStyle(1.1,0xd4fff0,.38+.14*Math.sin(phase));water.lineBetween(x+1,yy,x+8+Math.sin(phase)*3,yy+1);
        }
      }
      // Small rapids form only where the current hits an outcrop. Two
      // faint expanding wakes travel clearly downstream around each rock.
      for(const p of [...riverRocks,...bankFlow]){
        if(Math.hypot(player.x-p.x,player.y-p.y)>610)continue;
        for(let band=0;band<3;band++){
          const t=(now/2300+band/3+p.y*.003)%1,y=p.y-p.h*.30+t*(p.h*.95+13),r=p.w*.42+t*8;
          const alpha=(1-t)*.77;
          water.lineStyle(2.4,0x68ded7,alpha*.65);
          for(const side of [-1,1]){
            let prev=null;
            for(let k=0;k<=7;k++){
              const f=k/7,xx=p.x+side*(r*(.78+.22*Math.sin(f*Math.PI))+f*4),yy=y+f*10;
              const row=bankAt(riverFloor,yy);
              if(xx<row.left+4||xx>row.right-4){prev=null;continue;}
              if(prev)water.lineBetween(prev[0],prev[1],xx,yy);prev=[xx,yy];
            }
            const xx=p.x+side*r,row=bankAt(riverFloor,y+4);
            if(xx>row.left+5&&xx<row.right-5){water.lineStyle(1.25,0xe3fff3,alpha);water.lineBetween(xx,y,xx+side*2,y+6);}
          }
        }
      }
      // A restrained magical atmosphere: tiny warm/cyan fireflies in
      // flowering glades and lily coves, rather than uniform particles.
      // Thin, animated wakes hug the two wet interior rope-bridge piers.
      for(const p of layout?.lilyglass?.props||[]){
        if(p.name!=='lilyRopeBridge'||Math.hypot(player.x-p.x,player.y-p.y)>680)continue;
        for(const u of [.345,.655]){
          const x=p.x+(u-.5)*p.w,y=p.y-p.h*.25,b=bankAt(riverFloor,y);
          if(x<b.left+8||x>b.right-8)continue;
          for(let k=0;k<2;k++){
            const t=(now/2050+k*.5+u)%1,a=(1-t)*.35,rx=9+t*11,ry=2+t*3;
            pierWater.lineStyle(1.2,0xa7eee3,a);
            let prev=null;
            for(let j=0;j<=12;j++){const v=j/12,xx=x+rx*(2*v-1),yy=y+3+t*10+ry*Math.sin(Math.PI*v);if(prev)pierWater.lineBetween(prev[0],prev[1],xx,yy);prev=[xx,yy];}
          }
        }
      }
      for(const d of riverPlan.decks.filter(d=>d.major)){
        if(Math.hypot((d.left+d.right)/2-player.x,d.y-player.y)>650)continue;
        for(const u of [.225,.765]){
          const cx=d.westMouth+d.artW*u,level=waterline(d,cx),phase=now/1400+u*5;
          for(let i=0;i<3;i++){
            const t=(now/2450+i/3+u)%1,rx=16+t*9,ry=3+t*5,alpha=(1-t)*.39;
            pierWater.lineStyle(2.0,0x68dcd6,alpha*.65);
            let prev=null;
            for(let j=0;j<=16;j++){
              const f=j/16,xx=cx+(2*f-1)*rx,yy=level+4+t*19+ry*Math.sin(Math.PI*f)+Math.sin(f*7+phase)*1.3,b=bankAt(riverFloor,yy);
              if(xx<b.left+2||xx>b.right-2){prev=null;continue;}
              if(prev)pierWater.lineBetween(prev[0],prev[1],xx,yy);prev=[xx,yy];
            }
            pierWater.lineStyle(.85,0xd4fff5,alpha);
            for(const sign of [-1,1]){
              const yy=level+5+t*18,b=bankAt(riverFloor,yy),xx=cx+sign*rx*.62;
              if(xx>b.left+3&&xx<b.right-3&&xx+sign*5>b.left+3&&xx+sign*5<b.right-3)pierWater.lineBetween(xx,yy,xx+sign*5,yy+1.5);
            }
          }
        }
      }
      for(const s of bankScenes){
        if(!['moss','lily','flowers'].includes(s.kind)||Math.hypot(s.x-player.x,s.y-player.y)>550)continue;
        for(let i=0;i<5;i++){
          const phase=s.phase+i*2.39,t=now/2150+phase,x=s.x+s.side*(8+13*Math.sin(t*.73))+Math.cos(t*1.03)*6,y=s.y+Math.sin(t*.83+i)*26-5;
          const alpha=.24+.57*Math.pow(.5+.5*Math.sin(now/780+phase),2);
          air.fillStyle(0x99f5c2,alpha*.10);air.fillCircle(x,y,5.1);
          air.fillStyle(0xc9f6b3,alpha*.24);air.fillCircle(x,y,2.6);
          air.fillStyle(i%3?0xeaffbb:0xa0ffed,alpha);air.fillCircle(x,y,1.05);
        }
      }
      for(const f of fires)if(Math.hypot(f.x-player.x,f.y-player.y)<780){
        for(let i=0;i<6;i++){
          const q=((now/1650+i/6+f.phase)%1+1)%1;
          air.fillStyle(i%2?0xffdc83:0xff9f36,(1-q)*.8);
          air.fillCircle(f.x+Math.sin(6*q+i+f.phase)*8,f.y-14-q*35,1.2);
        }
      }
      for(const h of houses)if(Math.hypot(h.x-player.x,h.y-player.y)<550){
        for(let i=0;i<4;i++){const q=((now/2800+i/4+h.phase)%1+1)%1;air.fillStyle(0xdde0c7,.21*(1-q));air.fillCircle(h.x+q*12,h.y-q*45,3+q*8);}
      }
      for(const w of wells)if(Math.hypot(w.x-player.x,w.y-player.y)<480){
        // A little moving reflection inside the well, without rocking the entire prop.
        const a=.27+.16*Math.sin(now/820+w.phase);
        air.lineStyle(1.3,0xfff0bc,a);air.lineBetween(w.x-w.w*.22,w.y,w.x+w.w*.18,w.y+.5);
        air.lineStyle(1,0xc0fff0,a*.75);air.lineBetween(w.x-w.w*.13,w.y+4,w.x+w.w*.26,w.y+3.5);
      }
      for(const f of landmarkLights)if(!f.warm&&Math.hypot(f.x-player.x,f.y-player.y)<480){
        for(let i=0;i<3;i++){const q=(now/3100+i/3+f.phase)%1,xx=f.x+Math.sin(5*q+f.phase+i)*17,yy=f.y+12-q*31;
          air.fillStyle(0x74ffe0,(1-q)*.38);air.fillCircle(xx,yy,2.4);
          air.fillStyle(0xddffea,(1-q)*.68);air.fillCircle(xx,yy,.85);}
      }
      // World-anchored fireflies drift through the grove, and old ruins shed
      // the occasional bright dust mote. Region effects stop outside camera range.
      for(const z of layout?.regions||[])if((z.id==='grove'||z.id==='ruins'||z.id==='lake')&&Math.hypot(z.x-player.x,z.y-player.y)<(z.id==='grove'?1150:z.core?1120:740)){
        const grove=z.id==='grove',count=grove?122:z.core?78:45;
        for(let i=0;i<count;i++){
          const a=i*2.39996,d=Math.sqrt((i+.5)/count),xx=z.x+Math.cos(a)*z.rx*d*.87+Math.sin(now/2100+i*1.7)*12,yy=z.y+Math.sin(a)*z.ry*d*.81+Math.cos(now/2600+i)*10;
          if(xx<0||yy<0||xx>(layout?.size||defaultSize)||yy>(layout?.size||defaultSize)||Math.hypot(xx-player.x,yy-player.y)>620)continue;
          const twinkle=.17+.32*(.5+.5*Math.sin(now/870+i*1.8))**3;
          air.fillStyle(grove?(i%3?0xffde82:0x77ffd8):0x79deeb,twinkle*.32);air.fillCircle(xx,yy,3.8);
          air.fillStyle(grove?(i%3?0xfff6bd:0xb9ffe6):0xd9fbff,twinkle);air.fillCircle(xx,yy,1.3);
        }
      }
      // A few wind-carried leaves fall slowly through the woodland, at fixed
      // world positions rather than following the player.
      const grove=layout?.regions?.find(z=>z.id==='grove');
      if(grove&&Math.hypot(grove.x-player.x,grove.y-player.y)<1100){
        for(let i=0;i<9;i++){
          const q=(now/6500+i/9)%1,a=i*2.39996,xx=grove.x+Math.cos(a)*grove.rx*.67+q*24+Math.sin(q*7+i)*8,yy=grove.y+Math.sin(a)*grove.ry*.67+q*42;
          const fade=Math.min(q*5,(1-q)*5,1)*.52;
          air.lineStyle(2.4,i%2?0xa9d36b:0xe3c76e,fade);air.lineBetween(xx,yy,xx+3*Math.cos(q*8+i),yy+2);
        }
      }
      // A few spatially anchored motes at the waystations. Reuse the
      // existing air pass (no extra render objects, no audio spam).
      for(const p of layout?.worldPolish?.motes||[]){
        if(Math.hypot(p.x-player.x,p.y-player.y)>490)continue;
        const t=now/3800+p.phase,xx=p.x+Math.sin(t*1.7)*14,yy=p.y-13+Math.cos(t*1.3)*9;
        const a=.15+.25*(.5+.5*Math.sin(t*3));
        air.fillStyle(p.kind==='magic'?0x9ee7db:p.kind==='warm'?0xf6ce88:0xe9e9a1,a*.35);air.fillCircle(xx,yy,3);
        air.fillStyle(p.kind==='magic'?0xd6fff2:0xffeac8,a);air.fillCircle(xx,yy,1.05);
      }
      // The wards wake only as a traveller approaches. No quest-marker or
      // circular UI: scattered turquoise sparks rise directly from the stone.
      for(const f of reactiveRunes){
        const a=f.a;if(a<.03)continue;
        for(let i=0;i<12;i++){
          const q=(now/2400+i/12)%1,angle=i*2.39996+q*1.2,xx=f.x+Math.cos(angle)*(f.radius*.11+q*f.radius*.29),yy=f.y+17-q*(f.p.h*.65+25)+Math.sin(angle)*7;
          const v=a*Math.sin(q*Math.PI);air.fillStyle(0x71ffdd,v*.28);air.fillCircle(xx,yy,4.7);
          air.fillStyle(0xe0fff0,v*.94);air.fillCircle(xx,yy,1.55);
        }
      }
      // Butterflies follow irregular loops through the sheltered clearings.
      // Wings close and open from their body, and drift with local wind.
      for(const s of livingSites){
        if(s.mat!=='grove'&&s.kind!=='warm-camp')continue;
        if(Math.hypot(s.x-player.x,s.y-player.y)>600)continue;
        for(let j=0;j<3;j++){
          const t=now/2600+j*2.39+s.x*.02,x=s.x+Math.sin(t*.79)*38+Math.sin(t*1.9)*14,
            y=s.y+37+Math.cos(t*.63)*27+Math.sin(t*2.1)*12,wing=.7+2.35*Math.abs(Math.sin(now/69+j));
          const color=j%2?0xf9d894:0xf5b8c5;
          air.fillStyle(0x704b36,.85);air.fillEllipse(x,y,1.7,5.1);
          air.fillStyle(color,.92);air.fillEllipse(x-wing*.8,y-1,wing*1.65,4.6);air.fillEllipse(x+wing*.8,y-1,wing*1.65,4.6);
          air.fillStyle(j%2?0xb7773c:0xb26d8d,.72);air.fillEllipse(x-wing*.7,y+1.6,wing*1.2,2.4);air.fillEllipse(x+wing*.7,y+1.6,wing*1.2,2.4);
        }
      }
      // Tiny world-anchored particles inherit local biome colours: not a
      // constant blanket of golden pollen in the mine or the ruins.

      for(let gy=Math.floor((player.y-650)/170);gy<=Math.floor((player.y+650)/170);gy++)
        for(let gx=Math.floor((player.x-650)/170);gx<=Math.floor((player.x+650)/170);gx++){
          const phase=gx*7.31+gy*13.47,q=((now/7200+phase)%1+1)%1;
          const x=gx*170+72+Math.sin(phase)*46+q*38,y=gy*170+76+Math.cos(phase)*46+Math.sin(q*6+phase)*17;
          if(x<0||y<0||x>size||y>size||Math.hypot(x-C,y-C)<225||Math.hypot(x-player.x,y-player.y)>680)continue;
          const z=layout?.regions?.find(r=>Math.abs((x-r.x)/r.rx)**(r.shape==='squircle'?4:2)+Math.abs((y-r.y)/r.ry)**(r.shape==='squircle'?4:2)<=1);
          const id=z?.id,fade=Math.sin(q*Math.PI),a=(.18+.16*Math.sin(now/900+phase))*fade;
          if(id==='cinder'){air.lineStyle(1.35,0xc3b2a1,a*.82);air.lineBetween(x,y,x+2.6,y-1.6);}
          else if(id==='ruins'){air.fillStyle(0x91cfc9,a*.73);air.fillCircle(x,y,1);}
          else if(id==='lake'){air.fillStyle(0xffccdb,a);air.fillEllipse(x,y,2.9,1.45);}
          else{air.fillStyle(0xffe8a4,a);air.fillCircle(x,y,1);}
        }
    }
    function chestArt(x,y){shadow(x+3,y+9,43,22,.86);return sprite('closed',x,y+13,31,27,depth(y+6));}
    function drawChest(c,near){
      const image=c.art,g=c.g,x=c.x,y=c.y;
      image.setFrame(c.opened?'open':'closed').setDisplaySize(31,c.opened?37:27);
      g.clear();g.setDepth(depth(y+7)+.001);
      if(near){g.lineStyle(1.6,0xffd66a,.9);g.strokeEllipse(x,y+10,36,13);}
      if(c.opened&&c.items.length){g.fillStyle(0xffd877,.9);g.fillCircle(x-4,y-4,1.6);g.fillCircle(x+4,y-5,1.5);}
      return true;
    }
    return {pilotActive:!!pilot,pilotHousesActive:!!pilotHouses,emberbrookPilotFrames,emberbrookHouseFrames,emberbrookPilotArea,emberbrookPilotSize,tree,house,landmark,farmPart,pillar,monumentBanner,torch,grassPatch,coverPatch,ambient,chestArt,drawChest,update,frames,regionFrames,mosswatchFrames,mosswatchDetailFrames,mosswatchOutskirtsFrames,mosswatchVarietyFrames,groveTreeFrames,grovePropFrames,groveWaterFrames,groveHomeFrames,groveRabbitFrames,discoveryFrames,fantasyDiscoveryFrames,cinderBuildingFrames,cinderNatureFrames,lilyFrames,lifeFrames,villageFrames,farmFrames,buildingFrames};
  }
  return {create,ground,frames,emberbrookPilotFrames,emberbrookHouseFrames,emberbrookPilotArea,emberbrookPilotSize,roadNetwork,roadDistanceField,drawRoadNetwork,organicRoadCurve,volcanicRoadWeight,vegetationSeats,vegetationSeatWeight,legacyGrassPixel,gradeLegacyGrass,heritageStonePixel,masonrySeats};
})();
