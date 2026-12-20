/* The Fallen Valley — original 2.5D world assets, independent of collision/gameplay. */
const ValleyArt=(()=>{
  const frames={"oak":[12,8,200,207],"goldoak":[243,9,185,206],"pine":[489,9,142,206],"grass":[681,23,206,177],"pillar":[59,233,105,206],"closed":[233,246,206,180],"open":[472,233,175,206],"brazier":[700,233,167,206],"house":[11,457,202,206],"house2":[239,457,194,206],"rock":[457,489,206,141],"bush":[681,483,206,154]};
  const size=1800,center=900;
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
  function ground(terrain=null){
    const c=canvas(size),g=c.getContext('2d'),r=random(426),C=center;
    const meadow=material(g,terrain,0,0,245),stone=material(g,terrain,1,0,215),path=material(g,terrain,0,1,156),river=material(g,terrain,1,1,170);
    // Painterly meadow: big light pools and subtle organic color around them.
    const base=g.createLinearGradient(0,0,size,size);base.addColorStop(0,'#618b38');base.addColorStop(.4,'#789b42');base.addColorStop(1,'#476b32');
    g.fillStyle=meadow||base;g.fillRect(0,0,size,size);
    for(let i=0;i<165;i++){
      const x=r()*size,y=r()*size,d=36+r()*145;
      soft(g,x,y,d,choice(r,['rgba(147,171,67,.28)','rgba(48,91,36,.25)','rgba(196,174,79,.14)','rgba(31,82,52,.18)']),'rgba(91,127,45,0)');
    }
    // Grass strokes and tiny botanical clusters; not a checkerboard of pixels.
    g.lineCap='round';
    for(let i=0;i<(meadow?4200:33000);i++){
      const x=r()*size,y=r()*size,h=1.5+r()*4,dx=(r()-.5)*3;
      line(g,x,y,x+dx,y-h,choice(r,['rgba(42,86,38,.22)','rgba(178,198,92,.29)','rgba(100,135,49,.46)','rgba(72,113,38,.4)']),.6+r()*.9);
    }
    for(let i=0;i<(meadow?500:1500);i++){
      const x=r()*size,y=r()*size;
      ellipse(g,x,y,1+r()*3,1+r()*1.5,'rgba(60,86,35,.18)');
      if(r()<.33){circle(g,x,y-1,1.3,choice(r,['#e7d99c','#e5b752','#d3c4df','#b7cf86']));}
    }
    // 8 accessible paths: genuine bevels and weathered flagstone, exact existing widths.
    for(let i=0;i<8;i++){
      const a=i*Math.PI/4;g.save();g.translate(C,C);g.rotate(a);
      g.fillStyle='#6b713d';g.fillRect(193,-27,1260,54);
      g.fillStyle='#9e8957';g.fillRect(193,-24,1260,48);
      g.fillStyle=path||'#b8a271';g.fillRect(193,-20,1260,40);
      if(!path)for(let y=-19;y<20;y+=13)for(let x=198-(Math.round((y+19)/13)%2)*10;x<1450;x+=20){
        slab(g,x,y,19,12,r,['#b6a27a','#c3ae84','#a99671','#d0b98b','#bfa77d']);
      }
      line(g,195,-22,1460,-22,'rgba(244,214,155,.48)',1.5);
      line(g,195,22,1460,22,'rgba(73,64,43,.48)',2);
      for(let j=0;j<220;j++){const x=195+r()*1250,y=(r()<.5?-1:1)*(23+r()*5);ellipse(g,x,y,2+r()*3,1+r()*2,choice(r,['#7f9449','#66833c','#8da256']));}
      g.restore();
    }
    // Turquoise river with submerged shore and foamy banks. Its physics remain unchanged.
    let water=g.createLinearGradient(1250,0,1360,0);water.addColorStop(0,'#71bdb0');water.addColorStop(.10,'#359f9f');water.addColorStop(.35,'#157986');water.addColorStop(.65,'#21889b');water.addColorStop(.89,'#42b3b0');water.addColorStop(1,'#8bd2af');
    g.fillStyle='#676d46';g.fillRect(1247,0,116,size);g.fillStyle=water;g.fillRect(1250,0,110,size);if(river){g.globalAlpha=.72;g.fillStyle=river;g.fillRect(1250,0,110,size);g.globalAlpha=1;}
    for(let i=0;i<420;i++){
      const x=1253+r()*104,y=r()*size;
      line(g,x,y,x+4+r()*12,y+1+r()*2,'rgba(201,247,224,.13)',.8+r());
    }
    for(let y=0;y<size;y+=7+r()*8){
      for(const x of [1252,1358]){
        ellipse(g,x+(r()-.5)*3,y,3+r()*4,2+r()*3,choice(r,['#777e61','#a7aa82','#8e9474','#697e6b']));
        if(r()<.6)line(g,x+(x<1300?4:-5),y,x+(x<1300?9:-9),y+4,'rgba(182,241,221,.54)',1);
      }
    }
    for(const y of [450,900,1350]){
      g.fillStyle='rgba(25,49,39,.32)';g.fillRect(1238,y-34,142,82);
      g.fillStyle='#624b32';g.fillRect(1235,y-42,140,84);
      for(let x=1239;x<1372;x+=10){
        g.fillStyle=choice(r,['#b78a54','#be9559','#c59b63','#a97d46']);g.fillRect(x,y-38,9,76);
        line(g,x+1,y-36,x+1,y+36,'#e0b777',1);
        line(g,x+8,y-36,x+8,y+36,'#8c6338',1);
        for(let k=0;k<2;k++)line(g,x+3,y-30+r()*60,x+4,y-30+r()*60,'rgba(109,73,43,.22)',.6);
      }
      for(const yy of [y-39,y+38]){
        g.fillStyle='#744d2e';g.fillRect(1237,yy-2,136,5);
        line(g,1238,yy-2,1371,yy-2,'#d0a364',1.8);
        for(let x=1240;x<=1370;x+=26){g.fillStyle='#6d4d31';g.fillRect(x-2,yy-4,5,8);g.fillStyle='#ddb272';g.fillRect(x-2,yy-5,5,2);}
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
  function create(scene){
    const tex=scene.textures;if(!tex.exists('valley-atlas'))return null;
    const at=tex.get('valley-atlas');
    for(const [name,[x,y,w,h]] of Object.entries(frames))if(!at.has(name))at.add(name,0,x,y,w,h);
    const terrain=tex.exists('valley-terrain')?tex.get('valley-terrain').getSourceImage():null;
    if(!tex.exists('valley-ground'))tex.addCanvas('valley-ground',ground(terrain));
    if(terrain&&!tex.exists('valley-current'))tex.addCanvas('valley-current',materialTile(terrain,1,1,128));
    if(!tex.exists('valley-shadow'))tex.addCanvas('valley-shadow',gradientSprite('rgba(18,33,23,.60)','rgba(18,33,23,0)'));
    if(!tex.exists('valley-light'))tex.addCanvas('valley-light',gradientSprite('rgba(255,183,63,.42)','rgba(255,156,32,0)'));
    for(let i=0;i<8;i++)if(!tex.exists('valley-fire-'+i))tex.addCanvas('valley-fire-'+i,flame(i));
    scene.add.image(0,0,'valley-ground').setOrigin(0).setDepth(0);
    // Flow under fixed bridges. The static bank remains visible on both sides.
    const currents=[];
    if(tex.exists('valley-current')){
      for(const [a,b] of [[0,408],[492,858],[942,1308],[1392,1800]]){
        const layer=scene.add.tileSprite(1305,(a+b)/2,100,b-a,'valley-current').setDepth(.32).setAlpha(.69);
        currents.push(layer);
      }
    }
    const props=[],grasses=[],fires=[],houses=[],detail=random(4261);
    const depth=y=>3.1+y*.0003;
    const shadow=(x,y,w,h,opacity=1)=>scene.add.image(x,y,'valley-shadow').setDisplaySize(w,h).setAlpha(opacity).setDepth(.65);
    const sprite=(name,x,y,w,h,d=depth(y))=>{
      const frame=frames[name],height=h||w*frame[3]/frame[2];
      return scene.add.image(x,y,'valley-atlas',name).setOrigin(.5,1).setDisplaySize(w,height).setDepth(d);
    };
    const register=(image,x,y,w,h)=>{props.push({image,x,y,w,h});return image;};
    function tree(x,y,i){
      const name=['oak','goldoak','pine'][i%3],w=name==='pine'?59+detail()*11:72+detail()*14,h=w*frames[name][3]/frames[name][2];
      shadow(x+13,y+15,w*1.12,h*.61,.8);shadow(x,y+13,42,18,.9);
      return register(sprite(name,x,y+23,w,h,depth(y+12)),x,y+13,w,h);
    }
    function house(x,y,w,h,i){
      const name=i%2?'house2':'house',ww=w+13,hh=h+38,foot=y+h;
      shadow(x+w*.6+9,foot,ww*1.3,hh*.64,.8);
      const image=register(sprite(name,x+w/2,foot+4,ww,hh,depth(foot-8)),x+w/2,foot,ww,hh);
      houses.push({x:x+w*(i%2?.72:.29),y:foot-hh+9,phase:i*1.1});return image;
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
    function grassPatch(x,y,w,h){
      const cols=Math.ceil(w/29),rows=Math.ceil(h/27);
      for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
        const xx=x+w*(i+.5)/cols+(detail()-.5)*5,yy=y+h*(j+.8)/rows;
        const ww=35+detail()*12;
        shadow(xx,yy-2,ww,14,.34);
        const image=sprite('grass',xx,yy,ww,ww*.84,4);
        grasses.push({image,x:xx,y:yy,phase:detail()*6.28,scale:image.scaleX});
      }
    }
    const water=scene.add.graphics().setDepth(.4),air=scene.add.graphics().setDepth(5.3);
    let lastFrame=-1;
    function update(now,player){
      // A slow continuous downward drift in the real water texture, with slight lateral motion.
      for(const layer of currents){layer.tilePositionY=-(now*.016)%256;layer.tilePositionX=Math.sin(now/3000)*3;layer.setAlpha(.68+Math.sin(now/1800)*.025);}
      // Softly fade large overhead props if they overlap the local hero from behind.
      for(const p of props){
        const behind=player.y<p.y-2&&player.y>p.y-p.h-8&&Math.abs(player.x-p.x)<p.w*.46;
        p.image.setAlpha(behind?.47:1);
      }
      for(const a of grasses)if(Math.abs(a.x-player.x)<450&&Math.abs(a.y-player.y)<450)a.image.setRotation(Math.sin(now/620+a.phase)*.025);
      for(const f of fires){
        const w=Math.sin(now/410+f.phase);
        f.fire.setTexture('valley-fire-'+(Math.floor(now/128+f.phase)%8)).setDisplaySize(35+w*2,42+w*3);
        f.light.setAlpha(.73+w*.095).setDisplaySize(98+w*6,73+w*3);
      }
      // Cap atmospheric animation redraws to ~30Hz and only near the camera.
      const frame=Math.floor(now/33);if(lastFrame===frame)return;lastFrame=frame;
      air.clear();water.clear();
      if(Math.abs(player.x-1305)<570){
        for(let i=0;i<34;i++){
          const yy=player.y-510+i*31,phase=i*2.7+.004*now;
          if(yy<0||yy>1800||[450,900,1350].some(y=>Math.abs(y-yy)<49))continue;
          const x=1266+(i*19)%72+Math.sin(phase)*5;
          water.lineStyle(1.1,0xc0f4e3,.23+.08*Math.sin(phase));water.lineBetween(x,yy,x+8+Math.sin(phase)*3,yy+1.5);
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
      // Tiny floating pollen in the meadow, never obscuring HUD or actor.
      for(let i=0;i<16;i++){
        const x=player.x-270+((i*137+now*.009)%540),y=player.y-320+((i*79+Math.sin(now/1000+i)*16+640)%640);
        if(Math.hypot(x-900,y-900)<225)continue;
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
    return {tree,house,pillar,torch,grassPatch,chestArt,drawChest,update,frames};
  }
  return {create,ground,frames};
})();
