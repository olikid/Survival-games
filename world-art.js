/* The Fallen Valley — original 2.5D world assets, independent of collision/gameplay. */
const ValleyArt=(()=>{
  const frames={"oak":[12,8,200,207],"goldoak":[243,9,185,206],"pine":[489,9,142,206],"grass":[681,23,206,177],"pillar":[59,233,105,206],"closed":[233,246,206,180],"open":[472,233,175,206],"brazier":[700,233,167,206],"house":[11,457,202,206],"house2":[239,457,194,206],"rock":[457,489,206,141],"bush":[681,483,206,154]};
  const regionFrames={"arch":[5,15,245,225],"wall":[262,62,244,132],"well":[536,5,207,245],"stall":[6,268,244,232],"crystals":[262,278,244,212],"shrine":[517,262,245,243]};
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
  function ground(terrain=null,layout=null,chunk=null){
    const size=layout?.size||defaultSize,C=layout?.center||defaultCenter,R=layout?.river||defaultRiver;
    const q=chunk||{x:0,y:0,w:size,h:size};
    const c=canvas(q.w,q.h),g=c.getContext('2d'),r=random(426);
    g.translate(-q.x,-q.y);
    const meadowTile=materialTile(terrain,0,0,245),pathTile=materialTile(terrain,0,1,156);
    if(meadowTile){
      const ctx=meadowTile.getContext('2d'),im=ctx.getImageData(0,0,meadowTile.width,meadowTile.height),d=im.data;
      // Fresh spring-green highlights, preserving painted shadows and texture.
      for(let i=0;i<d.length;i+=4){d[i]=d[i]*.96+5;d[i+1]=d[i+1]*1.09+6;d[i+2]=d[i+2]*1.035+3;}
      ctx.putImageData(im,0,0);
    }
    const meadow=meadowTile?g.createPattern(meadowTile,'repeat'):null,stone=material(g,terrain,1,0,215),river=material(g,terrain,1,1,170);
    // Painterly meadow: big light pools and subtle organic color around them.
    const base=g.createLinearGradient(0,0,size,size);base.addColorStop(0,'#618b38');base.addColorStop(.4,'#789b42');base.addColorStop(1,'#476b32');
    g.fillStyle=meadow||base;g.fillRect(0,0,size,size);
    for(let i=0;i<550;i++){
      const x=r()*size,y=r()*size,d=36+r()*145;
      soft(g,x,y,d,choice(r,['rgba(135,187,78,.24)','rgba(48,91,36,.25)','rgba(163,188,85,.12)','rgba(31,82,52,.18)']),'rgba(91,127,45,0)');
    }
    // Grass strokes and tiny botanical clusters; not a checkerboard of pixels.
    g.lineCap='round';
    for(let i=0;i<(meadow?13000:64000);i++){
      const x=r()*size,y=r()*size,h=1.5+r()*4,dx=(r()-.5)*3;
      line(g,x,y,x+dx,y-h,choice(r,['rgba(42,86,38,.22)','rgba(178,198,92,.29)','rgba(100,135,49,.46)','rgba(72,113,38,.4)']),.6+r()*.9);
    }
    for(let i=0;i<(meadow?1600:4000);i++){
      const x=r()*size,y=r()*size;
      ellipse(g,x,y,1+r()*3,1+r()*1.5,'rgba(60,86,35,.18)');
      if(r()<.33){circle(g,x,y-1,1.3,choice(r,['#e7d99c','#e5b752','#d3c4df','#b7cf86']));}
    }
    // Give each place a distinct material palette and a natural transition into
    // the meadow. The same ground texture remains visible under the colour.
    const softRegion=(x,y,rx,ry,col)=>{
      g.save();g.translate(x,y);g.scale(rx,ry);soft(g,0,0,1,col,'rgba(25,57,38,0)');g.restore();
    };
    for(const z of layout?.regions||[]){
      if(z.id==='village'){
        softRegion(z.x,z.y,z.rx*1.12,z.ry*1.1,'rgba(192,139,70,.36)');
        for(const h of layout.houses||[])softRegion(h.x+h.w/2,h.y+h.h+15,h.w*.71,82,'rgba(184,145,83,.68)');
        for(const p of layout.landmarks.filter(p=>p.region===z.id))softRegion(p.x,p.y-17,p.w*.9,p.h*.78,'rgba(187,151,84,.58)');
      }else if(z.id==='grove'){
        softRegion(z.x,z.y,z.rx*1.18,z.ry*1.18,'rgba(17,69,55,.63)');
        for(const t of layout.trees.filter(t=>((t.x-z.x)/z.rx)**2+((t.y-z.y)/z.ry)**2<1))softRegion(t.x,t.y-10,t.w*.9,t.h*.74,'rgba(10,48,37,.34)');
        for(let i=0;i<200;i++){
          const a=r()*Math.PI*2,d=Math.sqrt(r()),x=z.x+Math.cos(a)*d*z.rx,y=z.y+Math.sin(a)*d*z.ry;
          if(r()<.4)ellipse(g,x,y,1+r()*3,1+r()*2,'rgba(157,237,169,.28)');
          else ellipse(g,x,y,2+r()*4,1+r()*2,'rgba(26,86,57,.22)');
        }
      }else if(z.id==='ruins'){
        // Broad, layered shadow underneath the haunted forest. No rectangular
        // lighting boundary and no loss of terrain texture or collision cues.
        softRegion(z.x,z.y,z.rx*1.26,z.ry*1.30,'rgba(12,28,40,.90)');
        softRegion(z.x-150,z.y+40,z.rx*.84,z.ry*.87,'rgba(22,39,42,.61)');
        for(const t of layout.trees.filter(t=>((t.x-z.x)/z.rx)**2+((t.y-z.y)/z.ry)**2<1))softRegion(t.x,t.y-16,t.w*1.22,t.h*.85,'rgba(8,19,29,.63)');
        for(const p of layout.landmarks.filter(p=>p.region===z.id&&p.name!=='crystals')){
          const x=p.x,y=p.y-12,rx=p.w*.78,ry=Math.max(34,p.h*.53);
          g.save();g.beginPath();
          for(let j=0;j<15;j++){const a=j*Math.PI*2/15,k=.82+r()*.18,px=x+Math.cos(a)*rx*k,py=y+Math.sin(a)*ry*k;j?g.lineTo(px,py):g.moveTo(px,py);}g.closePath();
          g.fillStyle='rgba(23,39,42,.91)';g.fill();g.clip();g.globalAlpha=.78;g.fillStyle=stone||'#aaa286';g.fillRect(x-rx,y-ry,rx*2,ry*2);g.globalAlpha=1;
          g.fillStyle='rgba(15,35,48,.48)';g.fillRect(x-rx,y-ry,rx*2,ry*2);
          for(let j=0;j<32;j++)ellipse(g,x+(r()-.5)*rx*2,y+(r()-.5)*ry*2,2+r()*8,1+r()*4,'rgba(52,87,68,.44)');g.restore();
        }
      }
    }
    // Curved approaches meet the three fixed bridge decks horizontally at both banks.
    const roads=layout?.roads||Array.from({length:8},(_,i)=>{const a=i*Math.PI/4;return [[C+Math.cos(a)*198,C+Math.sin(a)*198],[C+Math.cos(a)*1320,C+Math.sin(a)*1320]];});
    const trace=(ctx,points)=>{
      ctx.beginPath();ctx.moveTo(...points[0]);
      for(let i=1;i<points.length-1;i++){
        const [a,b,c]=points.slice(i-1,i+2),d1=Math.hypot(b[0]-a[0],b[1]-a[1]),d2=Math.hypot(c[0]-b[0],c[1]-b[1]),r=Math.min(16,d1*.3,d2*.3);
        ctx.lineTo(b[0]+(a[0]-b[0])*r/d1,b[1]+(a[1]-b[1])*r/d1);
        ctx.quadraticCurveTo(b[0],b[1],b[0]+(c[0]-b[0])*r/d2,b[1]+(c[1]-b[1])*r/d2);
      }
      ctx.lineTo(...points[points.length-1]);
    };
    g.lineJoin='round';g.lineCap='round';
    for(const t of layout?.trails||[]){
      for(const [w,color] of [[t.width+7,'#667548'],[t.width+3,'#9b875d'],[t.width,'#c7af78']]){
        trace(g,t.points);g.strokeStyle=color;g.lineWidth=w;g.stroke();
      }
    }
    for(const points of roads)for(const [w,color] of [[54,'#667548'],[49,'#927d55'],[44,'#c7af78'],[40,'#b9a170']]){
      trace(g,points);g.strokeStyle=color;g.lineWidth=w;g.stroke();
    }
    // Some mobile Canvas implementations render a patterned stroke as a flat
    // colour. Mask a regular tiled fill instead, then composite it onto the map.
    if(pathTile){
      const layer=canvas(q.w,q.h),road=layer.getContext('2d');road.translate(-q.x,-q.y);
      road.lineJoin='round';road.lineCap='round';road.strokeStyle='#fff';road.lineWidth=40;
      for(const points of roads){trace(road,points);road.stroke();}
      for(const t of layout?.trails||[]){road.lineWidth=t.width;trace(road,t.points);road.stroke();}
      road.globalCompositeOperation='source-in';road.fillStyle=road.createPattern(pathTile,'repeat');road.fillRect(0,0,size,size);
      g.drawImage(layer,q.x,q.y);layer.width=1;layer.height=1;
    }
    for(const z of layout?.regions||[])if(z.id==='ruins'||z.id==='grove'){
      g.save();g.translate(z.x,z.y);g.scale(z.rx*1.33,z.ry*1.33);
      const shade=g.createRadialGradient(0,0,0,0,0,1);
      const ruins=z.id==='ruins';
      shade.addColorStop(0,ruins?'rgba(15,28,42,.65)':'rgba(13,52,47,.26)');
      shade.addColorStop(.57,ruins?'rgba(18,34,46,.58)':'rgba(13,52,47,.20)');
      shade.addColorStop(.81,ruins?'rgba(18,34,46,.27)':'rgba(13,52,47,.10)');
      shade.addColorStop(1,'rgba(18,34,46,0)');circle(g,0,0,1,shade);g.restore();
      for(const p of layout.landmarks.filter(p=>p.region===z.id&&['shrine','crystals'].includes(p.name))){
        softRegion(p.x,p.y-8,p.w*1.55,p.w*.85,ruins?'rgba(43,201,187,.36)':'rgba(71,184,137,.20)');
      }
    }
    // Turquoise river with submerged shore and foamy banks. Its physics remain unchanged.
    let water=g.createLinearGradient((R+0),0,(R+110),0);water.addColorStop(0,'#71bdb0');water.addColorStop(.10,'#359f9f');water.addColorStop(.35,'#157986');water.addColorStop(.65,'#21889b');water.addColorStop(.89,'#42b3b0');water.addColorStop(1,'#8bd2af');
    g.fillStyle='#676d46';g.fillRect((R-3),0,116,size);g.fillStyle=water;g.fillRect((R+0),0,110,size);if(river){g.globalAlpha=.72;g.fillStyle=river;g.fillRect((R+0),0,110,size);g.globalAlpha=1;}
    // Luminous turquoise banks, behind the bridge abutments and the moving surface.
    for(const x of [(R+1),(R+109)]){
      const aura=g.createLinearGradient(x-14,0,x+14,0);
      aura.addColorStop(0,'rgba(96,238,202,0)');aura.addColorStop(.5,'rgba(126,255,225,.45)');aura.addColorStop(1,'rgba(96,238,202,0)');
      g.fillStyle=aura;g.fillRect(x-14,0,28,size);
    }
    for(let i=0;i<840;i++){
      const x=(R+3)+r()*104,y=r()*size;
      line(g,x,y,x+4+r()*12,y+1+r()*2,'rgba(201,247,224,.13)',.8+r());
    }
    for(let y=0;y<size;y+=7+r()*8){
      for(const x of [(R+2),(R+108)]){
        ellipse(g,x+(r()-.5)*3,y,3+r()*4,2+r()*3,choice(r,['#777e61','#a7aa82','#8e9474','#697e6b']));
        if(r()<.6)line(g,x+(x<(R+50)?4:-5),y,x+(x<(R+50)?9:-9),y+4,'rgba(182,241,221,.54)',1);
      }
    }
    for(const y of layout?.bridges||defaultBridges){
      // Stone landing at each mouth; the road's centre is exactly the deck's centre.
      for(const x of [(R-24),(R+120)]){
        g.fillStyle='#777b61';g.fillRect(x,y-27,14,54);
        g.fillStyle='#baab87';g.fillRect(x+1,y-25,12,50);
        line(g,x+2,y-23,x+2,y+23,'#d7c6a2',1.8);
        for(let k=-15;k<=15;k+=15)line(g,x+2,y+k,x+12,y+k,'#93896f',.75);
      }
      g.fillStyle='rgba(25,49,39,.32)';g.fillRect((R-12),y-34,142,82);
      g.fillStyle='#624b32';g.fillRect((R-15),y-42,140,84);
      for(let x=(R-11);x<(R+122);x+=10){
        g.fillStyle=choice(r,['#b78a54','#be9559','#c59b63','#a97d46']);g.fillRect(x,y-38,9,76);
        line(g,x+1,y-36,x+1,y+36,'#e0b777',1);
        line(g,x+8,y-36,x+8,y+36,'#8c6338',1);
        for(let k=0;k<2;k++)line(g,x+3,y-30+r()*60,x+4,y-30+r()*60,'rgba(109,73,43,.22)',.6);
      }
      for(const yy of [y-39,y+38]){
        g.fillStyle='#744d2e';g.fillRect((R-13),yy-2,136,5);
        line(g,(R-12),yy-2,(R+121),yy-2,'#d0a364',1.8);
        for(let x=(R-10);x<=(R+120);x+=26){g.fillStyle='#6d4d31';g.fillRect(x-2,yy-4,5,8);g.fillStyle='#ddb272';g.fillRect(x-2,yy-5,5,2);}
      }
    }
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
    for(let i=0;i<8;i++){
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
    return c;
  }
  function gradientSprite(inner,outer){
    const c=canvas(128),g=c.getContext('2d');soft(g,64,64,63,inner,outer);return c;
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
  function create(scene,layout=null){
    const tex=scene.textures;if(!tex.exists('valley-atlas'))return null;
    const at=tex.get('valley-atlas');
    for(const [name,[x,y,w,h]] of Object.entries(frames))if(!at.has(name))at.add(name,0,x,y,w,h);
    const regionAtlas=tex.exists('valley-regions')?tex.get('valley-regions'):null;
    if(regionAtlas)for(const [name,[x,y,w,h]] of Object.entries(regionFrames))if(!regionAtlas.has(name))regionAtlas.add(name,0,x,y,w,h);
    const terrain=tex.exists('valley-terrain')?tex.get('valley-terrain').getSourceImage():null;
    const size=layout?.size||defaultSize,C=layout?.center||defaultCenter,R=layout?.river||defaultRiver,bridges=layout?.bridges||defaultBridges;
    const chunkSize=1800;
    for(let y=0;y<size;y+=chunkSize)for(let x=0;x<size;x+=chunkSize){
      const key='valley-ground-'+x+'-'+y;
      if(!tex.exists(key))tex.addCanvas(key,ground(terrain,layout,{x,y,w:Math.min(chunkSize,size-x),h:Math.min(chunkSize,size-y)}));
      scene.add.image(x,y,key).setOrigin(0).setDepth(0);
    }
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
    for(let i=0;i<8;i++)if(!tex.exists('valley-fire-'+i))tex.addCanvas('valley-fire-'+i,flame(i));

    // Flow under fixed bridges. The static bank remains visible on both sides.
    const currents=[],waterLights=[];
    const riverSegments=[];let riverStart=0;
    for(const y of bridges){riverSegments.push([riverStart,y-42]);riverStart=y+42;}riverSegments.push([riverStart,size]);
    if(!tex.exists('valley-riverglow'))tex.addCanvas('valley-riverglow',gradientSprite('rgba(139,255,231,.78)','rgba(47,236,205,0)'));
    for(const [a,b] of riverSegments)for(let i=0;i<7;i++){
      const glow=scene.add.image(R+15+(i*29)%80,a+(b-a)*(i+.5)/7,'valley-riverglow').setDisplaySize(27,20).setDepth(.43).setAlpha(.68);
      waterLights.push({glow,a,b,i,phase:i*1.83+a*.007});
    }
    if(tex.exists('valley-current')){
      for(const [a,b] of riverSegments){
        const layer=scene.add.tileSprite(R+55,(a+b)/2,100,b-a,'valley-current').setDepth(.32).setAlpha(.69);
        currents.push(layer);
      }
    }
    if(!tex.exists('valley-magic-glow'))tex.addCanvas('valley-magic-glow',gradientSprite('rgba(101,255,224,.8)','rgba(36,220,192,0)'));
    const props=[],grasses=[],fires=[],houses=[],landmarkLights=[],wells=[],canopies=[],detail=random(4261);
    const depth=y=>3.1+y*.00015;
    const shadow=(x,y,w,h,opacity=1)=>scene.add.image(x,y,'valley-shadow').setDisplaySize(w,h).setAlpha(opacity).setDepth(.65);
    const regionAt=(x,y)=>(layout?.regions||[]).find(z=>((x-z.x)/z.rx)**2+((y-z.y)/z.ry)**2<=1)?.id;
    const sprite=(name,x,y,w,h,d=depth(y))=>{
      const frame=frames[name],height=h||w*frame[3]/frame[2],id=regionAt(x,y);
      const graded=!['closed','open','brazier','pillar','house','house2'].includes(name);
      const key=graded&&id==='ruins'&&tex.exists('valley-atlas-night')?'valley-atlas-night':graded&&id==='grove'&&tex.exists('valley-atlas-grove')?'valley-atlas-grove':'valley-atlas';
      return scene.add.image(x,y,key,name).setOrigin(.5,1).setDisplaySize(w,height).setDepth(d);
    };
    const register=(image,x,y,w,h)=>{props.push({image,x,y,w,h});return image;};
    function tree(x,y,i,shape=null){
      const name=shape?.name||['oak','goldoak','pine'][i%3],w=shape?.w||(name==='pine'?59+detail()*11:72+detail()*14),h=shape?.h||w*frames[name][3]/frames[name][2];
      const night=regionAt(x,y)==='ruins';shadow(x+13,y+15,w*(night?1.65:1.12),h*(night?.86:.61),night?1:.8);shadow(x,y+13,42,18,.9);
      const image=register(sprite(name,x,y+23,w,h,depth(y+12)),x,y+13,w,h);
      canopies.push({image,x,y,phase:detail()*6.28,amp:name==='pine'?.011:.017});
      return image;
    }
    function house(x,y,w,h,i){
      const name=i%2?'house2':'house',ww=w+13,hh=h+38,foot=y+h;
      shadow(x+w*.6+9,foot,ww*1.3,hh*.64,.8);
      const image=register(sprite(name,x+w/2,foot+4,ww,hh,depth(foot-8)),x+w/2,foot,ww,hh);
      houses.push({x:x+w*(i%2?.72:.29),y:foot-hh+9,phase:i*1.1});return image;
    }
    function landmark(p){
      const {x,y,w,h,name}=p,baseDepth=depth(y);
      // A stretched ambient/contact shadow adds the same apparent depth as the
      // village houses, while the actual footprint remains at the prop's feet.
      shadow(x+w*.12,y-5,w*(p.region==='ruins'?1.5:1.12),Math.max(20,h*(p.region==='ruins'?.58:.39)),p.region==='ruins'?1:.74);
      shadow(x,y-4,w*.7,15,.72);
      let img;
      if(regionAtlas){
        img=scene.add.image(x,y,p.region==='ruins'&&tex.exists('valley-regions-night')?'valley-regions-night':'valley-regions',name).setOrigin(.5,1).setDisplaySize(w,h).setDepth(baseDepth);
      }else{
        const fallback={arch:'pillar',wall:'rock',well:'house',stall:'house2',shrine:'pillar',crystals:'bush'}[name];
        img=sprite(fallback,x,y,w,h,baseDepth);
      }
      if(name!=='crystals')register(img,x,y,w,h);
      if(name==='shrine'||name==='crystals'||name==='stall'){
        const warm=name==='stall',gx=warm?x-w*.40:x,gy=warm?y-h*.53:y-h*(name==='shrine'?.48:.35),radius=warm?44:name==='shrine'?w*1.23:w*1.52;
        const glow=scene.add.image(gx,gy,warm?'valley-light':'valley-magic-glow').setDisplaySize(radius,radius*.90).setDepth(baseDepth+.004).setAlpha(.38);
        landmarkLights.push({glow,x:gx,y:gy,radius:p.region==='ruins'?radius*1.43:radius,warm,phase:detail()*6.28,name,night:p.region==='ruins'});
      }
      if(name==='well')wells.push({x,y:y-h*.30,w:w*.44,phase:detail()*6.28});
      return img;
    }
    function pillar(x,y){
      shadow(x+12,y+10,57,38,.83);
      return sprite('pillar',x,y+16,40,78,4);
    }
    function torch(x,y,phase){
      shadow(x+10,y+13,49,36,.85);
      const p=sprite('brazier',x,y+16,43,53,depth(y+11));
      const top=y-29,light=scene.add.image(x,top+9,'valley-light').setDisplaySize(98,73).setDepth(5).setAlpha(.85);
      const fire=scene.add.image(x,top,'valley-fire-0').setOrigin(.5,.91).setDisplaySize(35,42).setDepth(5.1);
      fires.push({x,y:top,phase,light,fire});return p;
    }
    function placeGrass(xx,yy,w,h,depthValue=4){
      const image=sprite('grass',xx,yy,w,h,depthValue);
      grasses.push({image,x:xx,y:yy,phase:detail()*6.28,scale:image.scaleX});return image;
    }
    function coverPatch(z){
      const {x,y,w,h,kind}=z;
      shadow(x+w/2,y+h*.68,w*1.04,h*.65,.35);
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
      if(d.name==='grass')placeGrass(d.x,d.y,d.w,d.h,depth(d.y)+.001);
      else sprite(d.name,d.x,d.y,d.w,d.h,depth(d.y));
    }
    const water=scene.add.graphics().setDepth(.4),air=scene.add.graphics().setDepth(5.3);
    const mist=[],ruins=layout?.regions?.find(z=>z.id==='ruins');
    if(ruins){
      if(!tex.exists('valley-mist'))tex.addCanvas('valley-mist',gradientSprite('rgba(149,198,202,.55)','rgba(67,117,131,0)'));
      for(let i=0;i<18;i++){
        const a=i*2.39996,d=Math.sqrt((i+.5)/18)*.91,x=ruins.x+Math.cos(a)*d*ruins.rx,y=ruins.y+Math.sin(a)*d*ruins.ry;
        const img=scene.add.image(x,y,'valley-mist').setDisplaySize(170+(i%4)*40,53+(i%3)*15).setDepth(2.45).setAlpha(.38);
        mist.push({img,x,y,phase:i*1.618});
      }
    }
    let lastFrame=-1;
    function update(now,player){
      // A slow continuous downward drift in the real water texture, with slight lateral motion.
      for(const layer of currents){layer.tilePositionY=-(now*.005)%256;layer.tilePositionX=Math.sin(now/5700)*2;layer.setAlpha(.73+Math.sin(now/3600)*.018);}
      // Stable world-space luminous wisps drift downstream without crossing bridges.
      for(const f of waterLights){
        const span=f.b-f.a-14,offset=((f.i*span/7+now*.0055)%span+span)%span;
        const y=f.a+7+offset,x=R+16+(f.i*29)%78+Math.sin(now/2400+f.phase)*4;
        const fade=Math.min(1,offset/19,(span-offset)/19),pulse=.49+.17*Math.sin(now/1050+f.phase);
        f.glow.setPosition(x,y).setAlpha(Math.abs(player.x-(R+55))<570&&Math.abs(player.y-y)<570?pulse*fade:0);
      }
      // Softly fade large overhead props if they overlap the local hero from behind.
      for(const p of props){
        if(Math.abs(p.x-player.x)>650||Math.abs(p.y-player.y)>650){if(p.image.alpha!==1)p.image.setAlpha(1);continue;}
        const behind=player.y<p.y-2&&player.y>p.y-p.h-8&&Math.abs(player.x-p.x)<p.w*.46;
        p.image.setAlpha(behind?.47:1);
      }
      // Breathe slowly in the wind; the bottom pivot keeps every trunk rooted.
      for(const a of canopies)if(Math.abs(a.x-player.x)<520&&Math.abs(a.y-player.y)<520)a.image.setRotation(a.amp*(Math.sin(now/1450+a.phase)+.25*Math.sin(now/710+a.phase)));
      for(const a of grasses)if(Math.abs(a.x-player.x)<450&&Math.abs(a.y-player.y)<450)a.image.setRotation(Math.sin(now/620+a.phase)*.025);
      for(const f of fires){
        const w=Math.sin(now/410+f.phase);
        f.fire.setTexture('valley-fire-'+(Math.floor(now/128+f.phase)%8)).setDisplaySize(35+w*2,42+w*3);
        f.light.setAlpha(.73+w*.095).setDisplaySize(98+w*6,73+w*3);
      }
      // Low ground fog drifts between the stones, below characters and loot.
      for(const f of mist){
        const near=Math.hypot(f.x-player.x,f.y-player.y)<850;
        f.img.setPosition(f.x+Math.sin(now/5300+f.phase)*45,f.y+Math.cos(now/7100+f.phase)*18).setAlpha(near?.34+.12*Math.sin(now/2800+f.phase):0);
      }
      // Only emissive details move; stone and timber stay planted.
      for(const f of landmarkLights){
        const near=Math.hypot(f.x-player.x,f.y-player.y)<580;
        const pulse=f.warm?.43+.13*Math.sin(now/190+f.phase)+.05*Math.sin(now/73+f.phase):(f.night?.69:.38)+.16*Math.sin(now/1050+f.phase);
        f.glow.setAlpha(near?pulse:0).setDisplaySize(f.radius*(1+pulse*.1),f.radius*.9*(1+pulse*.12));
      }
      // Cap atmospheric animation redraws to ~30Hz and only near the camera.
      const frame=Math.floor(now/33);if(lastFrame===frame)return;lastFrame=frame;
      air.clear();water.clear();
      if(Math.abs(player.x-(R+55))<570){
        for(let i=0;i<34;i++){
          const yy=Math.floor((player.y-510)/31)*31+i*31,phase=Math.floor(yy/31)*2.7+.0013*now;
          if(yy<0||yy>size||bridges.some(y=>Math.abs(y-yy)<49))continue;
          const x=R+16+(i*19)%72+Math.sin(phase)*5;
          water.lineStyle(3,0x68f9d9,.13+.04*Math.sin(phase));water.lineBetween(x,yy,x+10+Math.sin(phase)*3,yy+1.5);water.lineStyle(1.1,0xd4fff0,.38+.14*Math.sin(phase));water.lineBetween(x+1,yy,x+8+Math.sin(phase)*3,yy+1);
        }
      }
      for(const f of fires){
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
      for(const z of layout?.regions||[])if(z.id!=='village'&&Math.hypot(z.x-player.x,z.y-player.y)<600){
        const grove=z.id==='grove',count=grove?39:45;
        for(let i=0;i<count;i++){
          const a=i*2.39996,d=Math.sqrt((i+.5)/count),xx=z.x+Math.cos(a)*z.rx*d*.87+Math.sin(now/2100+i*1.7)*12,yy=z.y+Math.sin(a)*z.ry*d*.81+Math.cos(now/2600+i)*10;
          const twinkle=.17+.32*(.5+.5*Math.sin(now/870+i*1.8))**3;
          air.fillStyle(grove?0x77ffd8:0x79deeb,twinkle*.32);air.fillCircle(xx,yy,3.8);
          air.fillStyle(grove?0xb9ffe6:0xd9fbff,twinkle);air.fillCircle(xx,yy,1.3);
        }
      }
      // A few wind-carried leaves fall slowly through the woodland, at fixed
      // world positions rather than following the player.
      const grove=layout?.regions?.find(z=>z.id==='grove');
      if(grove&&Math.hypot(grove.x-player.x,grove.y-player.y)<600){
        for(let i=0;i<9;i++){
          const q=(now/6500+i/9)%1,a=i*2.39996,xx=grove.x+Math.cos(a)*grove.rx*.67+q*24+Math.sin(q*7+i)*8,yy=grove.y+Math.sin(a)*grove.ry*.67+q*42;
          const fade=Math.min(q*5,(1-q)*5,1)*.52;
          air.lineStyle(2.4,i%2?0xa9d36b:0xe3c76e,fade);air.lineBetween(xx,yy,xx+3*Math.cos(q*8+i),yy+2);
        }
      }
      // Tiny floating pollen in the meadow, never obscuring HUD or actor.
      for(let i=0;i<16;i++){
        const x=player.x-270+((i*137+now*.009)%540),y=player.y-320+((i*79+Math.sin(now/1000+i)*16+640)%640);
        if(Math.hypot(x-C,y-C)<225)continue;
        air.fillStyle(0xffe6a3,.17+.14*(1+Math.sin(now/900+i)));air.fillCircle(x,y,.8+i%2*.35);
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
    return {tree,house,landmark,pillar,torch,grassPatch,coverPatch,ambient,chestArt,drawChest,update,frames,regionFrames};
  }
  return {create,ground,frames};
})();
