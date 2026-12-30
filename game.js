const MATCH_COUNTDOWN_MS=5000; // Shared Solo and Online pre-match countdown.
/* Shared original fantasy item art: one rendering for inventory and world loot. */
const armorLimits={Leather:100,Iron:175,Gold:250};
const isArmor=item=>item&&(item.kind==='Helmet'||item.kind==='Chestplate');
function initCondition(item){
  if(isArmor(item)){
    item.maxDurability=armorLimits[item.name.split(' ')[0]]||100;
    item.durability=Number.isFinite(item.durability)?Math.max(0,Math.min(item.maxDurability,item.durability)):item.maxDurability;
  }
  return item;
}
const itemArtCache=new Map();
// Shared hand-painted finish for the existing directional equipment rig.
function paintMaterial(c,amount=1){
  const g=c.getContext('2d');g.save();g.setTransform(1,0,0,1,0,0);
  const im=g.getImageData(0,0,c.width,c.height),d=im.data,w=c.width,h=c.height;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const i=(y*w+x)*4;if(d[i+3]<8)continue;
    const r=d[i],gg=d[i+1],b=d[i+2],grey=r*.29+gg*.52+b*.19;
    const grain=(Math.sin(x*1.67+y*.61)*Math.cos(y*1.41-x*.36)*4.1+Math.sin(x*.31-y*.44)*3.9)*amount;
    const shade=(.5-y/h)*15*amount,blend=.24*amount;
    d[i]=r+(grey-r)*blend+grain+shade+2*amount;
    d[i+1]=gg+(grey-gg)*blend+grain+shade;
    d[i+2]=b+(grey-b)*blend+grain+shade-4*amount;
  }
  g.putImageData(im,0,0);g.restore();return c;
}
function makeItemArt(item){
  if(itemArtCache.has(item.name))return itemArtCache.get(item.name);
  const c=document.createElement('canvas');c.width=c.height=96;
  const g=c.getContext('2d');
  if(paintedItemAtlas&&['Sword','Helmet','Chestplate'].includes(item.kind)){
    const col=['Sword','Helmet','Chestplate'].indexOf(item.kind),row=paintedGearTier(item)-1;
    g.imageSmoothingQuality='high';
    g.drawImage(paintedItemAtlas,col*PAINTED_ITEM_CELL,row*PAINTED_ITEM_CELL,PAINTED_ITEM_CELL,PAINTED_ITEM_CELL,0,0,96,96);
    itemArtCache.set(item.name,c);return c;
  }
  g.scale(1.5,1.5);g.lineJoin='round';g.lineCap='round';
  const gold=item.name.startsWith('Gold'),iron=item.name.startsWith('Iron');
  const potion=item.kind.includes('Potion'),healing=item.kind.startsWith('Healing');
  const colors=gold?['#fff5b0','#f4bd38','#b36513','#673c15']:iron?['#f5fbff','#b3c9de','#637e9a','#344652']:['#f7cf8e','#b77b45','#77472b','#492b22'];
  const [light,mid,shade,dark]=colors;
  const gradient=(x,y,x2,y2,stops)=>{const a=g.createLinearGradient(x,y,x2,y2);stops.forEach(([p,col])=>a.addColorStop(p,col));return a;};
  const metal=gradient(13,7,47,51,[[0,light],[.25,mid],[.48,light],[.7,mid],[1,shade]]);
  const side=gradient(10,12,53,56,[[0,mid],[1,dark]]);
  const path=(d,fill,stroke='#251c20',width=2.2)=>{const p=new Path2D(d);if(fill){g.fillStyle=fill;g.fill(p);}if(stroke){g.strokeStyle=stroke;g.lineWidth=width;g.stroke(p);}};
  const line=(d,stroke,w=1.5)=>path(d,null,stroke,w);
  const dot=(x,y,r,fill)=>{g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fillStyle=fill;g.fill();};
  if(item.kind==='Sword'){
    path('M7 49 L14 56 L11 61 L5 60 L2 54 Z',side);
    path('M11 45 L19 37 L25 43 L16 52 Z',gradient(9,43,22,49,[[0,'#e1ac68'],[.45,'#7c3d27'],[1,'#3f2523']]));
    for(let i=0;i<3;i++)line('M'+(12+i*2)+' '+(46-i*2)+' l5 5','#e3b478',1.5);
    path('M19 36 L45 7 L58 4 L56 18 L28 45 Z',metal);
    path('M19 36 L58 4 L29 45 Z',shade,null);
    line('M24 37 L53 9',light,2.4);
    if(!gold&&!iron){line('M35 24 L46 14 M32 31 L40 24 M43 22 L50 15','#9b572f',1.5);}
    path('M13 31 L34 49 L29 54 L24 48 L17 42 L8 36 Z',gradient(9,31,34,53,[[0,'#fff0a5'],[.5,'#c38d35'],[1,'#74451f']]));
    dot(21,42,2.4,'#ffe89a');
  }else if(item.kind==='Helmet'){
    path('M11 28 Q11 9 32 7 Q53 9 54 28 L54 49 L44 56 L38 49 L38 37 L26 37 L26 49 L20 56 L10 49 Z',side);
    path('M12 29 Q13 10 32 9 Q50 10 52 28 L47 34 L38 32 L26 32 L17 34 Z',metal);
    path('M13 31 L21 36 L21 50 L16 53 L12 48 Z',metal);
    path('M51 31 L43 36 L43 50 L48 53 L52 48 Z',side);
    path('M17 29 L24 31 L32 26 L40 31 L47 29 L47 36 L39 39 L32 35 L25 39 L17 36 Z',gradient(16,28,47,39,[[0,light],[.5,mid],[1,shade]]));
    path('M30 11 L34 11 L36 27 L32 31 L28 27 Z',gold||iron?light:shade,dark,1.2);
    line('M16 24 Q20 13 27 13',light,2.2);
    for(const x of [17,47]){dot(x,42,1.8,dark);dot(x-.5,41.5,.9,light)}
    if(!gold&&!iron)line('M17 20 L19 18 M21 16 L23 15 M41 16 L43 18 M45 20 L47 22','#ffe0a6',1.4);
  }else if(item.kind==='Chestplate'){
    path('M20 9 L7 13 L3 28 L14 35 L18 28 L17 54 Q32 60 47 54 L46 28 L50 35 L61 28 L57 13 L44 9 L39 16 L25 16 Z',side);
    path('M20 10 L7 14 L4 26 L14 31 L19 24 L24 16 Z',metal);
    path('M44 10 L57 14 L60 26 L50 31 L45 24 L40 16 Z',metal);
    path('M20 13 Q24 23 32 24 Q40 23 44 13 L47 37 L42 47 L22 47 L17 37 Z',metal);
    path('M20 37 L32 42 L44 37 L43 43 L32 48 L21 43 Z',side);
    path('M19 46 Q32 50 45 46 L46 54 Q32 59 18 54 Z',metal);
    line('M23 18 Q32 31 41 18 M21 32 L32 37 L43 32',light,2);
    if(!iron&&!gold){line('M22 25 L22 34 M42 25 L42 34','#f9d29a',1.5);path('M18 45 L46 45 L46 50 L18 50 Z','#5e382a',null);path('M29 44 L35 44 L35 51 L29 51 Z','#d9af66','#56391f',1);}
    else{dot(10,20,1.7,light);dot(54,20,1.7,light);line('M25 51 L39 51',light,1.5);}
  }else if(potion){
    const liquid=healing?['#ffb1a3','#ea3651','#7f173a']:['#adf5ff','#2599ed','#2149ac'];
    path('M24 11 L40 11 L40 24 Q56 34 55 45 Q54 58 32 59 Q10 58 9 45 Q8 34 24 24 Z',gradient(11,14,54,58,[[0,'#e7fcff'],[.34,'#97d8e6'],[.6,'#3b769d'],[1,'#b4eaf3']]),'#223c4c',2.4);
    path('M13 39 Q21 33 32 39 T51 39 L51 46 Q49 54 32 55 Q15 54 13 46 Z',gradient(14,35,49,55,[[0,liquid[0]],[.38,liquid[1]],[1,liquid[2]]]),null);
    line('M13 39 Q21 33 32 39 T51 39',liquid[0],1.7);
    path('M23 5 L41 5 L40 16 L24 16 Z',gradient(23,5,41,16,[[0,'#f1cb85'],[1,'#986035']]));
    path('M22 16 L42 16 L42 20 L22 20 Z','#d7eaf0','#365a6c',1.5);
    line('M24 26 Q16 31 15 37 M14 41 L15 45','#f5ffff',2.8);
    dot(40,47,2.2,liquid[0]);dot(36,43,1.2,liquid[0]);
    if(healing)line('M32 43 V51 M28 47 H36','#ffefe0',2);
    else path('M33 40 L28 47 L33 47 L31 53 L39 44 L34 44 Z','#d1f6ff',null);
  }
  paintMaterial(c,.85);itemArtCache.set(item.name,c);return c;
}
// Rarity is a presentation of existing material tiers, not a change to loot odds.
function lootRarity(item){
  if(item.kind.includes('Potion'))return {id:'consumable',label:'CONSUMABLE',color:item.kind.startsWith('Healing')?'#ff8b89':'#65c9ff'};
  if(item.name.startsWith('Gold'))return {id:'rare',label:'RARE',color:'#ffc65b'};
  if(item.name.startsWith('Iron'))return {id:'uncommon',label:'UNCOMMON',color:'#6ce89a'};
  return {id:'common',label:'COMMON',color:'#c7cdd0'};
}
function applyItemRarity(element,item){
  if(!item){delete element.dataset.rarity;element.style.removeProperty('--rarityColor');return;}
  const rarity=lootRarity(item);element.dataset.rarity=rarity.id;element.style.setProperty('--rarityColor',rarity.color);
}
function itemTile(b,item){
  initCondition(item);
  const gold=item.name.startsWith('Gold'),iron=item.name.startsWith('Iron'),potion=item.kind.includes('Potion');
  const color=potion?(item.kind.startsWith('Healing')?'#ff808c':'#73caff'):gold?'#ffd66e':iron?'#c8dce9':'#dfa873';
  const rarity=lootRarity(item);b.classList.add('itemTile');if(gold)b.classList.add('rareItem');applyItemRarity(b,item);b.style.setProperty('--itemColor',color);
  const art=document.createElement('span');art.className='itemArt';const canvas=makeItemArt(item).cloneNode();canvas.getContext('2d').drawImage(makeItemArt(item),0,0);canvas.setAttribute('aria-hidden','true');art.append(canvas);
  const name=document.createElement('span');name.className='itemName';const title=document.createElement('span');title.className='itemTitle';title.textContent=item.name;const tier=document.createElement('small');tier.className='itemRarity';tier.textContent=rarity.label;name.append(title,tier);b.append(art,name);
}
/* A single illustrated sprite for every loadout. All clothing and equipment
   share the same silhouette and transform; physics uses the original body. */
const heroArtCache=new Map();
const heroFrameCacheLimit=220;
function cacheHeroArt(key,art){
  heroArtCache.delete(key);heroArtCache.set(key,art);
  while(heroArtCache.size>heroFrameCacheLimit)heroArtCache.delete(heroArtCache.keys().next().value);
  return art;
}
const heroArtSize=136;
// Larger weapons need more transparent margin, not a larger character or hitbox.
const heroCanvasSize=(equipment,attackPose=0)=>equipment.Sword?(attackPose?240:184):(attackPose?176:heroArtSize);
function drawHeldSword(g,item,x,y,angle){
  const rank=item.name.startsWith('Gold')?2:item.name.startsWith('Iron')?1:0;
  const length=[44,55,66][rank],halfWidth=[6,7,8][rank],tip=-length-8;
  const palette=[['#fff0bb','#d29a55','#a36634','#5c3927'],['#f7feff','#c6dfef','#7694ac','#344b64'],['#fff7b0','#ffda65','#d08a27','#74451e']][rank];
  const path=(d,fill,stroke='#39362d',width=2.0)=>{const p=new Path2D(d);if(fill){g.fillStyle=fill;g.fill(p);}if(stroke){g.strokeStyle=stroke;g.lineWidth=width;g.stroke(p);}};
  const gradient=(x,y,x2,y2,stops)=>{const a=g.createLinearGradient(x,y,x2,y2);stops.forEach(([p,col])=>a.addColorStop(p,col));return a;};
  g.save();g.translate(x,y);g.rotate(angle);g.lineJoin='round';g.lineCap='round';
  // Broad, clearly edged blade. Length increases by material tier; hit ranges remain gameplay data.
  path('M'+(-halfWidth)+' -10 L'+(-halfWidth)+' '+(tip+10)+' L0 '+tip+' L'+halfWidth+' '+(tip+10)+' L'+halfWidth+' -10 Z',
    gradient(-halfWidth,0,halfWidth,0,[[0,palette[0]],[.44,palette[1]],[.52,palette[2]],[1,palette[3]]]));
  path('M'+(-halfWidth+2)+' -14 L'+(-halfWidth+2)+' '+(tip+11)+' L0 '+(tip+3),null,palette[0],2.2);
  if(rank===0){path('M1 -20 L1 '+(tip+15)+' M-2 -18 L-1 -30',null,'#86502d',1.5);}
  else{path('M0 -15 L0 '+(tip+11),null,palette[0],1.6);}
  // Full grip, crossguard and pommel stay attached to the palm through every swing.
  path('M-3 -8 H3 V13 Q0 16 -3 13 Z','#71452e');
  path('M-3 3 L3 1 M-3 8 L3 6',null,'#d1a26d',1.5);
  path('M-5 12 L0 10 L5 12 L5 16 L0 18 L-5 16 Z',rank===0?'#b57c45':palette[1], '#182331',2);
  const guard=rank===0?['#e7bd7d','#986138']:rank===1?['#e6f4fb','#829bb0']:['#fff1a2','#cf902e'];
  path('M-12 -12 Q-7 -10 -4 -9 L4 -9 Q7 -10 12 -12 L13 -6 Q7 -4 0 -5 Q-7 -4 -13 -6 Z',
    gradient(0,-12,0,-4,[[0,guard[0]],[1,guard[1]]]),'#182331',2.4);
  g.restore();
  // Small hand in front of the handle, so the blade never reads as a floating icon.
  path('M'+(x-4)+' '+(y-3)+' Q'+x+' '+(y-6)+' '+(x+5)+' '+(y-2)+' L'+(x+5)+' '+(y+4)+' L'+(x-3)+' '+(y+5)+' Z','#efba85','#573b32',1.6);
}
const heroArtKey=(e,frame=0,view='south',running=false,attackPose=0,role='player')=>['Helmet','Chestplate','Sword'].map(k=>e[k]?.name||'-').join('|')+'|'+view+'|'+frame+'|'+(running?'run':'walk')+'|'+attackPose+'|'+role;
// Identity colors remain visible under all armor tiers and from all directions.
const playerCloth={'#e95154':'#4386b0','#a52947':'#2364b1','#501f38':'#15365e','#ff9581':'#a1c8d6','#ffb08d':'#b1d1dc','#a52d4a':'#205b99','#d84850':'#437a9d','#ffab89':'#a7eaff','#ff836d':'#9abfcf','#da414d':'#467fa2','#ff9d87':'#abc9d1','#771f3b':'#1c518d'};
const rivalCloth={'#a2bccf':'#e98b75','#4a78a9':'#aa403b','#183b79':'#582631','#a5c1d3':'#efaa8a','#4875a6':'#a5423c','#173367':'#582531','#9cb9ce':'#eaa17d','#477ab3':'#ae413c','#2456a4':'#783039','#1b3168':'#4c2634','#78b8f5':'#e3987d','#8dccff':'#e79172','#3767a5':'#83343c','#8bc1f4':'#e7967a','#526e9e':'#775366','#4e6794':'#775366','#324d79':'#633b4b'};
const actorTone=(value,role)=>typeof value==='string'?((role==='rival'?rivalCloth:playerCloth)[value]||value):value;
function outlineHeroArt(c,role='player'){
  paintMaterial(c);
  const outlined=document.createElement('canvas');outlined.width=outlined.height=c.width;
  const o=outlined.getContext('2d');
  for(let i=0;i<16;i++){const a=i*Math.PI/8;o.drawImage(c,Math.cos(a)*.65,Math.sin(a)*.65);}
  o.globalCompositeOperation='source-in';o.fillStyle=role==='rival'?'#46362e':'#333c32';o.fillRect(0,0,c.width,c.height);
  o.globalCompositeOperation='source-over';o.drawImage(c,0,0);return outlined;
}
// Painted, modular adventurer kit. The same geometry drives both factions:
// only the identifying cloth changes. No body, reach, loot or timing changes.
const PAINTED_ACTOR_CELL=240,PAINTED_ITEM_CELL=128;
let paintedActorAtlas=null,paintedRivalAtlas=null,paintedItemAtlas=null,paintedSwordAtlas=null;
const paintedGearTier=item=>!item?0:item.name.startsWith('Gold')?3:item.name.startsWith('Iron')?2:1;
function preparePaintedActors(scene){
  const source=key=>scene.textures.exists(key)?scene.textures.get(key).getSourceImage():null;
  const actors=source('valley-painted-actors'),items=source('valley-painted-items'),swords=source('valley-painted-swords');
  if(actors&&!paintedActorAtlas){
    // Recolor only blue cloth once per loaded kit, retaining skin, gold,
    // iron and leather. Future friendly roles use the blue/original atlas.
    const blue=document.createElement('canvas');blue.width=actors.width;blue.height=actors.height;blue.getContext('2d').drawImage(actors,0,0);
    const red=document.createElement('canvas');red.width=actors.width;red.height=actors.height;
    const g=red.getContext('2d',{willReadFrequently:true});g.drawImage(actors,0,0);
    const im=g.getImageData(0,0,red.width,red.height),d=im.data;
    for(let i=0;i<d.length;i+=4){
      if(d[i+3]<8)continue;
      const r=d[i],gg=d[i+1],b=d[i+2],low=Math.min(r,gg,b),span=b-low;
      if(b<=r+12||b<=gg+6||span<22)continue;
      const a=Math.min(1,(b-r-12)/17,(b-gg-6)/12,(span-22)/15);
      d[i]=r+(Math.min(255,b*1.26+18)-r)*a;
      d[i+1]=gg+(low*.82+span*.14-gg)*a;
      d[i+2]=b+(low*.75+span*.12-b)*a;
    }
    g.putImageData(im,0,0);paintedActorAtlas=blue;paintedRivalAtlas=red;heroArtCache.clear();
  }
  const copy=image=>{const c=document.createElement('canvas');c.width=image.width;c.height=image.height;c.getContext('2d').drawImage(image,0,0);return c;};
  if(items&&!paintedItemAtlas){paintedItemAtlas=copy(items);itemArtCache.clear();}
  if(swords&&!paintedSwordAtlas)paintedSwordAtlas=copy(swords);
}
function drawPaintedSword(g,item,x,y,angle){
  if(!paintedSwordAtlas||!item)return;
  const rank=paintedGearTier(item)-1,h=[60,73,86][rank],w=h*48/128;
  // The atlas pivot is the middle of the visible grip, not the sprite center.
  g.save();g.translate(x,y);g.rotate(angle);g.imageSmoothingQuality='high';
  g.drawImage(paintedSwordAtlas,rank*48,0,48,128,-w/2,-h*.83,w,h);g.restore();
}
// Canonical 120px rig, cut from the same painted 0.7.16 characters.
// Shoulder, wrist and hip pivots keep independent armor slots and feet grounded.
const ACTOR_GAIT_FRAMES=12;
function actorGait(distance,moved,running){
  const cycle=running?78:66;
  const travel=moved>.06&&moved<40?(distance+moved)%cycle:0;
  return {distance:travel,frame:moved>.06&&moved<40?1+Math.min(ACTOR_GAIT_FRAMES-1,Math.floor(travel/cycle*ACTOR_GAIT_FRAMES)):0};
}
function actorVisualFrame(frame,now,offset=0){
  // Six low-cost breathing poses. Never turn idle into an accidental walk
  // if the painted atlases did not load and the old renderer is in use.
  return frame||(!paintedActorAtlas?0:ACTOR_GAIT_FRAMES+1+Math.floor(((now+offset)%960)/160));
}
function actorFlinch(now,until){
  const remaining=Math.max(0,Math.min(205,(until||0)-now));
  return Math.sin(remaining/205*Math.PI)*.085;
}
const PAINTED_JOINTS={
  south:{neck:40,core:[[41,39],[76,39],[79,52],[76,67],[80,75],[61,79],[41,75],[43,61],[40,50]],arms:[
    {pivot:[44,45],hand:[39,68],poly:[[42,40],[50,45],[46,59],[46,75],[30,79],[27,56],[34,44]]},
    {pivot:[76,45],hand:[82,68],poly:[[71,40],[80,43],[88,52],[90,75],[74,79],[72,63],[70,48]]}
  ],hips:[50,69],sword:1},
  east:{neck:38,core:[[48,36],[72,36],[78,49],[76,75],[64,79],[42,78],[36,70],[40,53]],arms:[
    {pivot:[73,47],hand:[78,63],poly:[[69,43],[76,44],[83,53],[84,69],[72,72],[68,57]]},
    {pivot:[53,46],hand:[55,69],poly:[[49,42],[59,42],[63,53],[63,75],[48,77],[48,63],[47,51]]}
  ],hips:[53,66],sword:1},
  north:{neck:37,core:[[42,36],[77,36],[78,54],[84,71],[77,77],[44,78],[37,70],[42,54]],arms:[
    {pivot:[44,45],hand:[37,69],poly:[[41,40],[49,45],[46,60],[45,76],[28,79],[27,56],[34,44]]},
    {pivot:[76,45],hand:[82,69],poly:[[71,40],[80,43],[88,52],[90,77],[74,79],[72,62],[70,48]]}
  ],hips:[50,69],sword:1}
};
function makePaintedHeroArt(e,frame,view,running,attackPose,role){
  const c=document.createElement('canvas');c.width=c.height=heroCanvasSize(e,attackPose);
  const g=c.getContext('2d'),pad=(c.width-120)/2;g.translate(pad,pad);
  g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
  const atlas=role==='rival'?paintedRivalAtlas:paintedActorAtlas;
  const col=view==='north'?2:view==='east'?1:0,head=paintedGearTier(e.Helmet),body=paintedGearTier(e.Chestplate);
  const rig=PAINTED_JOINTS[view]||PAINTED_JOINTS.south,neck=rig.neck;
  const part=(row,x,y,w,h,dx=x,dy=y,dw=w,dh=h)=>g.drawImage(atlas,col*PAINTED_ACTOR_CELL+x*2,row*PAINTED_ACTOR_CELL+y*2,w*2,h*2,dx,dy,dw,dh);
  const polygon=points=>{g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.clip();};
  const move=frame>0&&frame<=ACTOR_GAIT_FRAMES,phase=move?(frame-1)*Math.PI*2/ACTOR_GAIT_FRAMES:0;
  const step=move?Math.sin(phase):0,weight=running&&move?1.32:1;
  const strike=attackArmSwing[attackPose]||0,breath=frame>ACTOR_GAIT_FRAMES?Math.sin((frame-ACTOR_GAIT_FRAMES-1)*Math.PI*2/6):0;
  const hipSway=step*weight,contact=move?Math.cos(phase*2):0;
  const leg=(right)=>{
    const swing=(right?1:-1)*step,px=rig.hips[right?1:0],side=view==='east',split=side?62:60;
    const raised=Math.max(0,swing),near= view==='north'?-swing:swing;
    // Keep hips physically attached, then bend from the knee with a separate
    // boot roll. Foreshortening suggests travel toward/away from the camera.
    const sway=side?swing*2.6*weight:(right?1:-1)*swing*1.5*weight;
    const lift=raised*3.4*weight,knee=raised*(side?.34:.17)*weight;
    const kneeX=px,kneeY=87;
    const mask=right?[[62,76],[78,76],[86,99],[65,99],[64,96],[62,87]]:[[44,76],[62,76],[62,87],[64,96],[65,99],[70,108],[41,110],[40,91]];
    const segment=(y,h)=>{
      if(side){g.save();polygon(mask);part(0,0,y,120,h);g.restore();}
      else part(0,right?split:0,y,right?120-split:split,h);
    };
    g.save();g.translate(px+sway,75-lift+contact*.45);
    g.rotate((side?.38:.16)*swing*weight);g.scale(1+(side?0:near*.035),1+(side?-.025*raised:.075*near)-.06*raised);g.translate(-px,-75);
    segment(76,13);
    g.save();g.translate(kneeX,kneeY);g.rotate((side?-1: (right?1:-1)) * knee);g.translate(-kneeX,-kneeY);
    segment(87,33);g.restore();g.restore();
  };
  if(step>=0){leg(false);leg(true);}else{leg(true);leg(false);}
  const bob=move?(-Math.abs(Math.cos(phase))*2.6+Math.max(0,step*step-.55)*1.2)*weight:breath*1.1;
  // Counter-rotation and shoulder sway; attacks visibly wind up and follow through.
  g.save();g.translate(60+step*1.6*weight+strike*2.5,75+bob-Math.abs(strike)*1.8);
  g.rotate(hipSway*.061+strike*.15+(running&&move&&view==='east'?.12:0));g.scale(1+Math.abs(hipSway)*.022+breath*.012,1-Math.abs(hipSway)*.018-breath*.014);g.translate(-60,-75);
  const arm=(i)=>{
    const a=rig.arms[i],weapon=i===rig.sword&&e.Sword,side=view==='east',sign=i?1:-1;
    const stride=(i?-step:step)*weight;
    const swing=side?stride*.37:stride*.24;
    const hit=i===rig.sword?strike*(side?-.95:.65):strike*-.21;
    const [px,py]=a.pivot,[hx,hy]=a.hand;
    g.save();g.translate(px+sign*strike*(side&&i===rig.sword?3:.9),py+stride*1.6);
    g.rotate(swing+hit);g.translate(-px,-py);
    const elbowY=py+12,elbowX=(px+hx)*.5;
    // Draw the shoulder and upper arm, then bend the forearm independently.
    g.save();polygon(a.poly);part(body,0,neck,120,Math.max(1,elbowY-neck+2));g.restore();
    g.save();g.translate(elbowX,elbowY);
    const bend=(side?-stride*.20:stride*sign*.12)+(i===rig.sword?strike*(side?-.24:.25):-strike*.12)+(move?0:breath*.035);
    g.rotate(bend);g.translate(-elbowX,-elbowY);
    // Blade behind the palm; forearm, hand and weapon use the same joint.
    if(weapon){
      const base=side?.93:view==='north'?.67:.58;
      const poses=side?attackBladeEast:view==='north'?attackBladeNorth:attackBladeSouth;
      const angle=base+(poses[attackPose]||0)*(side?1.35:.62)+stride*.16;
      if(paintedSwordAtlas)drawPaintedSword(g,e.Sword,hx,hy,angle);else drawHeldSword(g,e.Sword,hx,hy,angle);
    }
    g.save();polygon(a.poly);part(body,0,elbowY-1,120,81-elbowY);g.restore();g.restore();g.restore();
  };
  // Arms behind body, then the foreground arm. The shoulder/body overlap
  // hides the joints; no duplicate resting hands are drawn.
  arm(0);
  g.save();polygon(rig.core);
  // Fabric follows the torso with a small delay rather than staying perfectly
  // rigid. The overlapping bands suggest cape weight without extra textures.
  const clothLag=move&&view!=='south'?Math.sin(phase-.85)*1.65*weight+(running&&view==='east'?-1.1:0):0;
  if(clothLag){part(body,0,neck,120,54-neck);part(body,0,53,120,14,clothLag*.32,53);part(body,0,66,120,13,clothLag*.78,66);}
  else part(body,0,neck,120,79-neck);
  g.restore();
  if(view==='east'){
    // Fill the small hidden-torso area with its own adjacent painted
    // material. The near shoulder/arm lands over it throughout the cycle.
    g.save();polygon([[45,48],[60,47],[63,70],[47,73]]);
    part(body,60,48,11,26,45,48,18,26);g.restore();
  }
  arm(1);
  // A small head nod opposite the shoulder movement keeps it from looking
  // as if the entire character is a rigid bouncing cardboard cutout.
  g.save();g.translate(60-step*.65,neck+breath*.7+contact*.35);g.rotate(-step*.040-strike*.052+breath*.017);g.translate(-60,-neck);
  part(head,0,0,120,neck+1);g.restore();
  g.restore();return c;
}

function makeHeroArt(e,frame=0,view='south',running=false,attackPose=0,role='player'){
  const key=heroArtKey(e,frame,view,running,attackPose,role);
  if(heroArtCache.has(key))return heroArtCache.get(key);
  if(paintedActorAtlas&&paintedRivalAtlas)return cacheHeroArt(key,makePaintedHeroArt(e,frame,view,running,attackPose,role));
  if(frame>0)frame=1+Math.floor((Math.min(frame,ACTOR_GAIT_FRAMES)-1)*8/ACTOR_GAIT_FRAMES);
  if(view!=='south'){
    return cacheHeroArt(key,makeDirectionalHeroArt(e,frame,view,running,attackPose,role));
  }
  const c=document.createElement('canvas');c.width=c.height=heroCanvasSize(e,attackPose);
  const g=c.getContext('2d'),pad=(c.width-120)/2;g.translate(pad,pad);g.lineJoin='round';g.lineCap='round';
  const strike=attackArmSwing[attackPose]||0;
  const ink='#4b4538',skin='#d8ae83';
  const phase=frame?(frame-1)*Math.PI/4:0;
  const swing=frame?Math.sin(phase)*(running?1.26:1):0;
  const sway=frame?Math.cos(phase)*(running?2.3:1.6):0;
  // Transform each limb around its own joint. At rest every transform is identity.
  const limb=(x,y,angle,dx=0,dy=0)=>{g.save();g.translate(x+dx,y+dy);g.rotate(angle);g.translate(-x,-y);};
  const leg=(left)=>{
    const step=(left?1:-1)*swing;
    limb(left?46:74,79,(left?1:-1)*step*.19,(left?-1:1)*step*1.7,-Math.max(0,step)*8+Math.max(0,-step)*2.5);
  };
  const arm=(left)=>{
    const step=(left?1:-1)*swing;
    limb(left?37:83,52,(left?1:-1)*step*.13+(left?-.10:.58)*strike,left?0:strike*3,step*2.7-(left?0:Math.abs(strike)*3));
  };
  const grad=(x,y,x2,y2,stops)=>{const a=g.createLinearGradient(x,y,x2,y2);stops.forEach(([p,col])=>a.addColorStop(p,actorTone(col,role)));return a;};
  const shape=(d,fill,stroke=ink,w=1.2)=>{const p=new Path2D(d);if(fill){g.fillStyle=actorTone(fill,role);g.fill(p);}if(stroke){g.strokeStyle=actorTone(stroke,role);g.lineWidth=w;g.stroke(p);}};
  const line=(d,col,w=2)=>shape(d,null,col,w);
  const dot=(x,y,r,col)=>{g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fillStyle=col;g.fill();};
  const armor=item=>{
    const gold=item?.name.startsWith('Gold'),iron=item?.name.startsWith('Iron');
    return gold?['#fff5b4','#efbd45','#ad651e','#633a21']:iron?['#f5faff','#b5cadc','#5e788e','#354a61']:['#f6c88c','#b97846','#78452e','#482f25'];
  };
  const sheen=(a,x,y,x2,y2)=>grad(x,y,x2,y2,[[0,a[0]],[.4,a[1]],[.62,a[1]],[1,a[2]]]);
  // Legs have separate boots; cape and bright cloth stay visible in every loadout.
  shape('M41 47 Q30 53 24 68 L'+(18+sway)+' '+(92-Math.abs(swing)*2)+' L'+(33+sway)+' 89 L'+(44+sway)+' 96 L55 90 L'+(69+sway)+' 95 L81 87 L'+(90+sway)+' '+(91-Math.abs(swing)*2)+' L83 55 L69 47 Z',
    grad(23,50,82,94,[[0,'#e95154'],[.46,'#a52947'],[1,'#501f38']]));
  line('M30 62 L'+(24+sway)+' 86 M77 63 L'+(84+sway)+' 85','#ff9581',2.4);
  // The lifted foot bends up while the other reaches the ground.
  const drawLeftLeg=()=>{
    leg(true);
    shape('M39 76 L57 78 L56 96 L52 103 L35 103 L33 98 Z',grad(34,75,56,103,[[0,'#4e6794'],[1,'#1f2c4c']]));
    shape('M34 94 Q44 97 55 94 L55 102 L50 105 L33 105 L31 102 Z','#283247');
    line('M35 100 L50 100','#95accb',1.8);
    g.restore();
  };
  const drawRightLeg=()=>{
    leg(false);
    shape('M63 78 L80 76 L87 98 L83 104 L65 104 L62 96 Z',grad(62,75,84,104,[[0,'#4e6794'],[1,'#1f2c4c']]));
    shape('M63 94 Q75 97 84 94 L87 102 L84 105 L65 105 L62 102 Z','#283247');
    line('M66 100 L82 100','#95accb',1.8);
    g.restore();
  };
  if(swing>=0){drawLeftLeg();drawRightLeg();}else{drawRightLeg();drawLeftLeg();}
  // Upper body counterbalances the walking legs. Pivot at the waist, not the
  // image center: boots stay grounded, and arms/armor/sword follow the torso.
  const bodyBob=frame?-(running?3.2:2.5)*Math.abs(Math.cos(phase)):0;
  const bodySway=frame?swing*1.6:0;
  const bodyLean=(frame?swing*.048:0)+strike*.055;
  limb(60,83,bodyLean,bodySway+strike*1.6,bodyBob-Math.abs(strike)*1.5);
  // Torso, articulated arms and gloves (not a single rectangular block).
  arm(true);
  shape('M42 45 L30 50 Q22 55 24 66 L28 79 L40 77 L43 62 L47 54 Z',grad(23,51,43,78,[[0,'#a2bccf'],[.45,'#4a78a9'],[1,'#183b79']]));
  shape('M27 72 L38 71 L41 78 L37 86 L27 85 L24 80 Z',grad(24,73,40,86,[[0,skin],[1,'#c58052']]));
  g.restore();
  arm(false);
  shape('M78 45 L91 52 Q97 58 94 69 L90 80 L78 75 L77 59 Z',grad(77,47,94,80,[[0,'#a5c1d3'],[.4,'#4875a6'],[1,'#173367']]));
  shape('M80 71 L92 72 L96 80 L91 86 L80 84 L77 78 Z',grad(78,72,95,85,[[0,skin],[1,'#c58052']]));
  g.restore();
  shape('M42 45 L78 45 L82 65 L77 83 Q60 88 43 83 L37 65 Z',grad(39,44,80,85,[[0,'#9cb9ce'],[.3,'#477ab3'],[.68,'#2456a4'],[1,'#1b3168']]));
  line('M43 54 L48 78 M76 52 L72 78','#78b8f5',1.1);
  line('M46 59 Q53 64 57 62 M67 69 Q73 66 75 61 M48 74 Q60 78 71 74','#3c5670',1.1);
  if(e.Chestplate){
    const a=armor(e.Chestplate);
    arm(true);shape('M38 48 L28 51 L24 61 L36 68 L45 56 Z',sheen(a,27,48,42,66));dot(31,57,2,a[0]);g.restore();
    arm(false);shape('M82 48 L92 51 L96 61 L84 68 L75 56 Z',sheen(a,78,47,94,67));dot(89,57,2,a[0]);g.restore();
    shape('M42 45 L49 53 Q60 59 71 53 L78 45 L83 61 L77 78 L60 84 L43 78 L37 61 Z',sheen(a,39,47,80,82));
    shape('M45 61 L60 66 L75 61 L73 70 L60 75 L47 70 Z',a[2],a[3],1.6);
    line('M46 59 L60 64 L74 59',a[0],1.55);line('M47 76 L60 80 L73 76',a[0],1.15);line('M46 54 L49 56 M69 70 L72 67 M57 73 L61 74',a[3],.65);

  }
  // The vivid red scarf is a consistent identifying accent, even in gold armor.
  shape('M43 46 Q60 53 77 46 L75 54 Q60 61 43 54 Z',grad(43,46,74,57,[[0,'#ffb08d'],[.42,'#e95154'],[1,'#a52d4a']]));
  shape('M70 53 L83 59 L78 70 L72 64 L66 56 Z','#d84850');
  line('M73 55 L79 60 L76 65','#ffab89',1.7);
  shape('M42 80 Q60 85 78 80 L77 86 Q60 91 43 86 Z','#462e35');
  shape('M55 81 L65 81 L65 88 L55 88 Z','#efd391','#6c4632',1.8);
  // The head follows the shoulders with a small delayed nod and counter-tilt.
  // Both the face and helmet share this local neck joint.
  const headNod=frame?1.35*Math.cos(phase*2-.55):0;
  const headLean=frame?-.026*Math.sin(phase-.4):0;
  limb(60,48,headLean,-swing*.65,headNod);g.translate(60,48);g.scale(.79,.81);g.translate(-60,-48);
  // Face remains readable, with a bright rounded nose and eyes under an open helmet.
  shape('M43 17 Q60 7 77 17 L81 30 L77 44 L69 51 L51 51 L43 44 L39 30 Z',
    grad(42,15,80,50,[[0,'#ffe9bd'],[.45,skin],[1,'#df975f']]));
  shape('M41 31 L37 23 Q36 10 51 9 L59 5 L74 8 Q84 13 83 26 L79 32 L75 21 L64 25 L58 19 L48 25 L45 32 Z',
    grad(38,7,82,32,[[0,'#ac6b38'],[.4,'#704125'],[1,'#3b2b2a']]));
  line('M44 16 Q51 10 59 11 M63 11 L73 13','#e0a564',2.2);
  if(e.Helmet){
    const a=armor(e.Helmet);
    shape('M39 32 L37 22 Q39 4 60 4 Q81 4 83 22 L81 32 L76 39 L72 34 L72 28 L48 28 L48 34 L44 39 Z',sheen(a,38,5,81,38));
    shape('M47 23 Q60 18 73 23 L77 29 L43 29 Z',a[2],a[3],1.9);
    line('M43 20 Q47 9 57 9',a[0],2.7);
    line('M60 7 L60 19',a[0],2.8);
    dot(43,28,2,a[0]);dot(77,28,2,a[0]);
  }
  shape('M47 34 Q50 31 54 34 L53 36 L48 36 Z','#49372c',null);
  shape('M66 34 Q70 31 73 34 L72 36 L67 36 Z','#49372c',null);
  dot(50.5,34.5,.65,'#efdbc1');dot(69.5,34.5,.65,'#efdbc1');
  line('M59 37 Q57 40 61 41','#9b6c4a',1.4);line('M56 45 Q60 45.5 64 44.6','#754a3b',1.0);
  g.restore(); // neck
  if(e.Sword){
    arm(false);
    drawHeldSword(g,e.Sword,88,80,.64+(attackBladeSouth[attackPose]||0));
    g.restore();
  }
  g.restore(); // waist
  // Padded silhouette keeps every helmet and sword inside the texture.
  return cacheHeroArt(key,outlineHeroArt(c,role));
}

/* Back and side views use the same proportions, materials, cloth and joint
   motions as the front sprite. East is mirrored for west. */
function makeDirectionalHeroArt(e,frame,view,running=false,attackPose=0,role='player'){
  const c=document.createElement('canvas');c.width=c.height=heroCanvasSize(e,attackPose);
  const g=c.getContext('2d'),pad=(c.width-120)/2;g.translate(pad,pad);g.lineJoin='round';g.lineCap='round';
  const strike=attackArmSwing[attackPose]||0;
  const ink='#4b4538',skin='#d8ae83';
  const phase=frame?(frame-1)*Math.PI/4:0,swing=frame?Math.sin(phase)*(running?1.26:1):0,sway=frame?Math.cos(phase)*(running?2.3:1.6):0;
  const bob=frame?-(running?3.2:2.5)*Math.abs(Math.cos(phase)):0;
  const nod=frame?1.35*Math.cos(phase*2-.55):0;
  const swayHead=frame?-.026*Math.sin(phase-.4):0;
  const grad=(x,y,x2,y2,stops)=>{const a=g.createLinearGradient(x,y,x2,y2);stops.forEach(([p,col])=>a.addColorStop(p,actorTone(col,role)));return a;};
  const shape=(d,fill,stroke=ink,w=1.2)=>{const p=new Path2D(d);if(fill){g.fillStyle=actorTone(fill,role);g.fill(p);}if(stroke){g.strokeStyle=actorTone(stroke,role);g.lineWidth=w;g.stroke(p);}};
  const line=(d,col,w=2)=>shape(d,null,col,w);
  const dot=(x,y,r,col)=>{g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fillStyle=col;g.fill();};
  const joint=(x,y,angle,dx=0,dy=0)=>{g.save();g.translate(x+dx,y+dy);g.rotate(angle);g.translate(-x,-y);};
  const armor=item=>item?.name.startsWith('Gold')?['#fff5b4','#efbd45','#ad651e','#633a21']:item?.name.startsWith('Iron')?['#f5faff','#b5cadc','#5e788e','#354a61']:['#f6c88c','#b97846','#78452e','#482f25'];
  const sheen=(a,x,y,x2,y2)=>grad(x,y,x2,y2,[[0,a[0]],[.4,a[1]],[.62,a[1]],[1,a[2]]]);
  const blue=grad(33,45,83,85,[[0,'#8dccff'],[.36,'#477ab3'],[1,'#1b3168']]);
  const cloth=grad(30,48,80,95,[[0,'#ff836d'],[.3,'#da414d'],[.7,'#a52947'],[1,'#501f38']]);
  const pants=grad(34,75,80,105,[[0,'#526e9e'],[1,'#1f2c4c']]);
  const hide=grad(40,8,82,49,[[0,'#ac6b38'],[.4,'#704125'],[1,'#3b2b2a']]);
  const face=grad(47,15,85,53,[[0,'#ffe9bd'],[.45,skin],[1,'#df975f']]);
  const sword=(x,y)=>{
    if(!e.Sword)return;
    const angle=(view==='north'?.63:.94)+((view==='north'?attackBladeNorth:attackBladeEast)[attackPose]||0);
    drawHeldSword(g,e.Sword,x,y,angle);
  };
  if(view==='north'){
    // Rear silhouette: heels, red cape across the back, shoulder guards and closed helmet back.
    const backLeg=left=>{
      const step=(left?1:-1)*swing;
      joint(left?46:74,79,(left?1:-1)*step*.19,(left?-1:1)*step*1.7,-Math.max(0,step)*8+Math.max(0,-step)*2.5);
      if(left){
        shape('M39 76 L57 78 L56 96 L52 103 L35 103 L33 98 Z',pants);
        shape('M34 94 Q44 97 55 94 L55 102 L50 105 L33 105 L31 102 Z','#283247');line('M35 100 L50 100','#95accb',1.8);
      }else{
        shape('M63 78 L80 76 L87 98 L83 104 L65 104 L62 96 Z',pants);
        shape('M63 94 Q75 97 84 94 L87 102 L84 105 L65 105 L62 102 Z','#283247');line('M66 100 L82 100','#95accb',1.8);
      }g.restore();
    };
    if(swing>=0){backLeg(true);backLeg(false);}else{backLeg(false);backLeg(true);}
    joint(60,83,swing*.048+strike*.05,swing*1.6+strike*1.5,bob-Math.abs(strike)*1.5);
    const backArm=(left)=>{
      const step=(left?1:-1)*swing;
      joint(left?37:83,52,(left?1:-1)*step*.13+(left?-.1:.53)*strike,left?0:strike*3,step*2.7-(left?0:Math.abs(strike)*3));
      if(left){
        shape('M42 45 L30 50 Q22 55 24 66 L28 79 L40 77 L43 62 L47 54 Z',blue);
        shape('M27 72 L38 71 L41 78 L37 86 L27 85 L24 80 Z',face);
      }else{
        shape('M78 45 L91 52 Q97 58 94 69 L90 80 L78 75 L77 59 Z',blue);
        shape('M80 71 L92 72 L96 80 L91 86 L80 84 L77 78 Z',face);
      }
      if(e.Chestplate){
        const a=armor(e.Chestplate);
        if(left){shape('M38 48 L28 51 L24 61 L36 68 L45 56 Z',sheen(a,27,48,42,66));dot(31,57,2,a[0]);}
        else{shape('M82 48 L92 51 L96 61 L84 68 L75 56 Z',sheen(a,78,47,94,67));dot(89,57,2,a[0]);}
      }
      if(!left)sword(88,80);g.restore();
    };
    backArm(true);backArm(false);
    shape('M42 45 L78 45 L82 65 L77 83 Q60 88 43 83 L37 65 Z',blue);
    if(e.Chestplate){
      const a=armor(e.Chestplate);shape('M42 45 L78 45 L83 62 L76 81 L60 85 L44 81 L37 62 Z',sheen(a,39,45,82,83));
      line('M42 61 Q60 66 78 61',a[0],2.5);line('M45 77 L75 77',a[2],2);
    }
    shape('M43 46 Q60 52 77 46 L75 56 Q60 61 43 56 Z',cloth);
    // Cape is foreground on the rear view; armor shoulders remain visible.
    shape('M42 50 Q60 55 78 50 L'+(84+sway)+' '+(91-Math.abs(swing)*2)+' L'+(72+sway)+' 93 L'+(60+sway)+' 89 L'+(45+sway)+' 94 L'+(33+sway)+' 90 Z',cloth);
    line('M45 57 L'+(41+sway)+' 89 M75 57 L'+(77+sway)+' 89','#ff9d87',2);
    line('M60 59 Q'+(60+sway)+' 77 '+(60+sway)+' 89','#771f3b',1.65);
    line('M51 58 Q47 71 '+(48+sway)+' 87 M68 59 Q72 71 '+(69+sway)+' 86','#acbac1',.70);
    shape('M56 59 L60 55 L64 59 L60 64 Z','#f5ce85','#873544',1.3);
    joint(60,48,swayHead,-swing*.65,nod);g.translate(60,48);g.scale(.79,.81);g.translate(-60,-48);
    // No facial features on the north-facing view.
    shape('M43 18 Q59 9 77 18 L81 31 L76 45 L68 51 L52 51 L44 45 L39 31 Z',face);
    shape('M40 36 L36 23 Q36 10 51 9 L59 5 L74 8 Q84 13 83 26 L79 39 L72 47 L63 50 L55 46 L48 48 L41 40 Z',hide);
    line('M44 16 Q54 8 62 12 M46 21 Q57 16 70 17 M75 19 L77 30','#d69c5c',2);
    if(e.Helmet){
      const a=armor(e.Helmet);
      shape('M39 35 L37 22 Q39 4 60 4 Q81 4 83 22 L81 37 L74 46 Q60 50 46 46 Z',sheen(a,38,5,81,46));
      shape('M42 31 Q60 37 78 31 L78 39 Q60 46 42 39 Z',a[2],a[3],1.6);
      line('M44 19 Q48 8 57 8 M60 7 L60 31',a[0],2.5);
      line('M46 35 Q60 39 74 35',a[0],1.8);dot(45,34,1.9,a[0]);dot(75,34,1.9,a[0]);
    }
    g.restore();g.restore();
  }else{
    // East-facing portrait: feet stride horizontally, cape trails to the left.
    const sideLeg=(far)=>{
      const step=(far?-1:1)*swing;
      const x=far?64:55;
      joint(x,79,step*.24,step*6,-Math.max(0,step)*5);
      shape(far?'M56 76 L71 77 L71 94 L80 99 L80 103 L60 103 L55 98 Z':'M45 76 L62 78 L62 94 L72 99 L72 105 L48 105 L43 100 Z',far?'#324d79':pants);
      shape(far?'M58 93 L70 94 L81 99 L82 103 L60 104 L55 101 Z':'M46 94 L61 95 L73 100 L74 105 L48 105 L43 102 Z',far?'#233249':'#283247');
      line(far?'M61 100 L77 100':'M48 101 L69 101','#95accb',1.8);
      g.restore();
    };
    sideLeg(true);sideLeg(false);
    joint(60,83,(frame?(running?.075:.032)+swing*.022:0)+strike*.06,(frame?swing*.9:0)+strike*2,bob-Math.abs(strike)*1.5);
    // Far arm, cape, and torso.
    joint(70,53,-swing*.16,-swing*2.5,swing*1.5);
    shape('M65 47 L75 49 L82 63 L80 77 L69 77 L66 66 L61 56 Z','#3767a5');
    shape('M73 70 L82 73 L84 80 L78 85 L70 81 Z',face);
    if(e.Chestplate){const a=armor(e.Chestplate);shape('M66 48 L77 50 L82 59 L75 66 L65 58 Z',sheen(a,65,48,82,66));}
    g.restore();
    shape('M48 47 L39 54 L'+(27+sway)+' '+(85-Math.abs(swing)*2)+' L'+(35+sway)+' 91 L'+(46+sway)+' 86 L55 92 L60 58 Z',cloth);
    line('M44 56 L'+(33+sway)+' 84','#ff9581',2.4);
    shape('M49 44 L70 46 L78 60 L73 82 Q61 88 48 82 L43 62 Z',blue);
    line('M49 57 L49 77 M72 56 L71 75','#8bc1f4',2);
    if(e.Chestplate){
      const a=armor(e.Chestplate);
      shape('M48 46 Q60 54 68 46 L76 51 L80 61 L73 79 L61 84 L48 79 L43 61 Z',sheen(a,45,45,79,83));
      shape('M65 61 L77 57 L74 72 L63 77 L59 72 Z',a[2],a[3],1.7);
      line('M64 60 L75 55 M64 76 L72 73',a[0],2.1);
    }
    shape('M46 46 Q60 52 73 46 L75 54 Q62 59 45 54 Z',cloth);
    shape('M45 51 L33 56 L39 66 L48 57 Z','#d84850');line('M44 54 L37 57','#ffab89',1.7);
    shape('M47 80 Q60 85 73 80 L72 87 Q59 90 47 86 Z','#462e35');
    shape('M66 81 L73 81 L73 88 L66 88 Z','#efd391','#6c4632',1.8);
    // Character's near arm and sword share the shoulder joint.
    joint(54,52,swing*.16-strike*.55,swing*3+strike*4,-swing*1.6-Math.abs(strike)*3);
    shape('M47 48 L58 50 L65 65 L64 78 L52 82 L46 69 L43 57 Z',blue);
    if(e.Chestplate){
      const a=armor(e.Chestplate);shape('M46 47 L58 49 L64 60 L57 69 L44 64 L41 56 Z',sheen(a,43,47,64,69));
      line('M45 53 L56 54',a[0],2.1);dot(47,60,2,a[0]);
    }
    shape('M53 72 L63 71 L67 79 L62 87 L51 85 L49 78 Z',face);
    sword(61,79);g.restore();
    // Side-facing head: visible cheek, one eye and distinct nose.
    joint(60,48,swayHead,-swing*.65,nod);g.translate(60,48);g.scale(.79,.81);g.translate(-60,-48);
    shape('M45 17 Q58 7 73 14 L80 22 L81 32 L87 37 L82 41 L79 46 L72 51 L58 51 L49 44 L43 31 Z',face);
    shape('M43 35 L39 24 Q37 11 52 9 L60 5 L73 8 Q82 12 82 24 L78 27 L72 20 L64 26 L57 23 L53 36 L47 41 Z',hide);
    line('M44 16 Q52 10 60 11 M63 12 L72 14','#e0a564',2.2);
    if(e.Helmet){
      const a=armor(e.Helmet);
      shape('M42 37 L38 22 Q40 4 60 4 Q81 4 84 22 L82 28 L72 28 L68 33 L62 45 L48 44 Z',sheen(a,39,5,84,45));
      shape('M63 23 Q74 18 82 22 L87 27 L82 31 L68 30 Z',a[2],a[3],1.9);
      line('M43 20 Q47 9 58 9 M60 7 L65 21',a[0],2.7);
      shape('M46 28 L61 30 L61 43 L49 45 L44 38 Z',a[1],a[3],1.6);dot(53,34,2.1,a[0]);
    }
    // Eye, cheek, and profile mouth stay visible through the visor.
    shape('M73 33 Q76 30 80 33 L79 35 L74 35 Z','#49372c',null);dot(76.5,33.4,.65,'#efdbc1');
    line('M80 43 L76 44','#754a3b',1.7);
    g.restore();g.restore();
  }
  return outlineHeroArt(c,role);
}

/* Survival state is independent of the UI; future combat calls takeDamage
   and spendStamina without needing to know about the HUD. */
const survivalRules=Object.freeze({
  maxHealth:100,maxStamina:100,walkSpeed:172,sprintSpeed:224,
  sprintDrain:12,restDelay:5,passiveRate:3,potionAmount:25,quickHealth:20,quickStamina:15
});
// A single legible nameplate style for local and nearby hostile actors.
function actorNameplate(scene,x,y,name,role='rival'){
  const label=scene.add.text(x,y-(role==='rival'?39:49),name,{fontFamily:'Arial, sans-serif',fontSize:'13px',fontStyle:'bold',color:role==='rival'?'#fff5ee':'#fff9ef',stroke:'#101612',strokeThickness:3,shadow:{offsetX:0,offsetY:1,color:'#0c100d',blur:1,stroke:false,fill:true}}).setOrigin(.5).setDepth(6.7);
  return label;
}
function drawActorNameplate(g,label,x,y,hp,stamina,role,shown=true){
  // Rivals disclose their name only. No health/stamina information is encoded
  // in the marker's color, dimensions, opacity or visibility.
  label?.setPosition(x,y-(role==='rival'?39:49)).setVisible(shown);g.clear();if(!shown||role==='rival')return;
  const h=Math.max(0,Math.min(1,hp/100)),st=Math.max(0,Math.min(1,stamina/100)),w=34;
  // Red is always health, cyan is always stamina; both are readable at
  // mobile scale. The dark backing is only one pixel around the fill.
  g.fillStyle(0x121815,.97);g.fillRoundedRect(x-w/2-1,y-40,w+2,5.2,1.4);
  g.fillStyle(0x4c262b,.95);g.fillRect(x-w/2,y-39,w,3.2);
  if(h>0){g.fillStyle(0xef6163,.98);g.fillRect(x-w/2,y-39,w*h,3.2);}
  g.fillStyle(0x111b20,.98);g.fillRoundedRect(x-w/2-1,y-33.5,w+2,4.6,1.2);
  g.fillStyle(0x254652,.95);g.fillRect(x-w/2,y-32.5,w,2.7);
  if(st>0){g.fillStyle(0x83dcff,.99);g.fillRect(x-w/2,y-32.5,w*st,2.7);}
}

const survivalMethods={
  drawPlayerMeters(){
    const g=this.playerMeters,p=this.player,s=this.survival;if(!g||!p||!s)return;
    const x=p.x,y=p.y-terrainLift(this.valleyLayout,p);
    const sig=[x,y,Math.round(s.health*10),Math.round(s.stamina*10),!!this.playerDead].join(':');
    if(this.playerMeterSignature===sig)return;this.playerMeterSignature=sig;
    drawActorNameplate(g,this.playerNameplate,x,y,s.health,s.stamina,'player',!this.playerDead);
  },
  updateRoundStart(now){
    if(!this.roundStartAt)return;
    // Phaser's clock is first synchronized on update, not in create().
    if(this.roundStartAt===Infinity){
      this.roundStartAt=now+MATCH_COUNTDOWN_MS;
      this.resetMatchInput?.();
    }
    const remaining=this.roundStartAt-now;
    if(remaining<=0&&!this.rankMatchId&&typeof SurvivalRank!=='undefined')this.rankMatchId=SurvivalRank.begin();
    const label=remaining>0?String(Math.ceil(remaining/1000)):remaining>-650?'GO!':'';
    const panel=$('roundStart'),caption=$('roundStartText');
    if(label!==this.roundLabel||panel.hidden!==!label||caption.textContent!==label){
      this.roundLabel=label;caption.textContent=label;panel.hidden=!label;
    }
  },
  setupSurvival(){
    this.survival={health:survivalRules.maxHealth,stamina:survivalRules.maxStamina,still:0,exhausted:false};
    this.sprintHeld=false;this.sprinting=false;this.sprintPointer=null;this.hudSignature='';this.hotSpareSignature=null;
    $('survivalHud').hidden=false;$('sprintButton').hidden=false;$('quickPotions').hidden=false;
    for(const [id,kind] of [['quickHeal','Healing Potion'],['quickStamina','Stamina Potion']]){
      const btn=$(id),art=makeItemArt({kind,name:kind});
      const canvas=art.cloneNode();canvas.getContext('2d').drawImage(art,0,0);canvas.setAttribute('aria-hidden','true');
      btn.querySelector('.quickArt').replaceChildren(canvas);
      // These are the only potion controls, inside the fixed hotbar. Input is match-scoped.
    }
    $('quickHeal').hidden=false;$('quickStamina').hidden=false;$('hotSpare').hidden=false;
    this.refreshSurvivalHUD();
  },
  spendStamina(amount){
    const s=this.survival;
    if(!s||!Number.isFinite(amount)||amount<=0)return false;
    const hadEnough=!s.exhausted&&s.stamina>=amount;
    s.stamina=Math.max(0,s.stamina-amount);s.still=0;
    if(s.stamina<=.000001){s.stamina=0;s.exhausted=true;this.sprinting=false;}
    return hadEnough;
  },
  takeDamage(rawDamage){
    if(this.matchEnded||!this.survival||!Number.isFinite(rawDamage)||rawDamage<=0)return 0;
    const damage=this.wearArmor(rawDamage),s=this.survival,before=s.health;
    s.health=Math.max(0,s.health-damage);
    // Trigger from actual HP loss, including the lethal blow; never from an AI hit animation.
    if(s.health<before)this.sound?.('hurt');
    this.refreshSurvivalHUD();if(s.health===0)this.finishPlayerDeath?.();
    return before-s.health;
  },
  updateSurvival(moved,deltaMs){
    tickActorStamina(this,moved,deltaMs,this.sprinting,!!this.attackState,!!this.moveIntent);
    this.refreshSurvivalHUD();
  },
  usePotion(kind){
    if(this.online)return this.online.action('potion',{kind});
    if(!this.survival||!['Healing Potion','Stamina Potion'].includes(kind)||this.playerDead)return false;
    const has=this.bag.some(q=>q.kind===kind);if(!has)return false;
    const health=kind==='Healing Potion',amount=actorPotion(this,kind);
    if(!amount){this.notice(health?'HEALTH FULL':'STAMINA FULL');return false;}
    this.sound('potion');this.notice('+'+Math.min(survivalRules.potionAmount,Math.round(amount))+(health?' HP':' STAMINA'));
    if(!$('bagPanel').hidden)this.renderBag();this.refreshSurvivalHUD();return true;
  },
  bestSpareSword(){
    return this.bag.filter(q=>q.kind==='Sword').reduce((best,q)=>!best||lootMethods.rank(q)>lootMethods.rank(best)?q:best,null);
  },
  swapHotSword(){
    if(this.online)return this.online.action('swap');
    const next=this.bestSpareSword();if(!next||this.playerDead||!this.equipment)return false;
    const slot=this.bag.indexOf(next),old=this.equipment.Sword;
    // Swap within the same inventory slot, even in a full backpack.
    if(old)this.bag[slot]=old;else this.bag.splice(slot,1);
    this.equipment.Sword=next;
    this.sound('equip');this.notice(next.name.toUpperCase());
    if(!$('bagPanel').hidden)this.renderBag();this.refreshSurvivalHUD();this.updateCombatHUD?.(this.time.now);return true;
  },
  refreshSpareSlot(spare){
    const button=$('hotSpare'),name=spare?.name||'';
    if(this.hotSpareSignature===name)return;this.hotSpareSignature=name;
    button.classList.toggle('is-empty',!spare);button.disabled=!spare;applyItemRarity(button,spare);
    button.setAttribute('aria-disabled',String(!spare));
    button.setAttribute('aria-label',spare?'Equip '+name:'No reserve sword');
    $('hotSpareLabel').textContent=spare?name.split(' ')[0].toUpperCase():'SPARE';
    const target=$('hotSpareArt');target.replaceChildren?.();
    if(spare){
      const art=makeItemArt(spare),c=art.cloneNode();c.getContext('2d').drawImage(art,0,0);c.setAttribute('aria-hidden','true');target.append(c);
    }
  },
  refreshSurvivalHUD(){
    const s=this.survival;if(!s)return;
    const hp=Math.ceil(s.health),sta=Math.ceil(s.stamina);
    const heal=this.bag.find(q=>q.kind==='Healing Potion'),energy=this.bag.find(q=>q.kind==='Stamina Potion');
    const healCount=heal?(heal.qty||1):0,energyCount=energy?(energy.qty||1):0;
    const healUrgent=s.health>0&&s.health<=survivalRules.quickHealth&&healCount>0;
    const energyUrgent=s.stamina<=survivalRules.quickStamina&&energyCount>0;
    const exhausted=!!s.exhausted||s.stamina<=0,restLeft=exhausted?Math.max(0,Math.ceil(survivalRules.restDelay-(s.still||0))):0;
    const recovering=!exhausted&&!this.sprinting&&s.stamina<survivalRules.maxStamina;
    const spare=this.bestSpareSword();this.refreshSpareSlot(spare);
    const sig=[hp,sta,healCount,energyCount,healUrgent,energyUrgent,this.sprinting,recovering,exhausted,restLeft].join('|');
    if(sig===this.hudSignature)return;this.hudSignature=sig;
    $('hpFill').style.width=hp+'%';$('hpValue').textContent=hp+'/100';
    $('staminaFill').style.width=sta+'%';$('staminaValue').textContent=sta+'/100';$('staminaLabel').textContent=exhausted?'REST '+restLeft+'s':'STAMINA';
    $('hpMeter').setAttribute('aria-valuenow',hp);$('staminaMeter').setAttribute('aria-valuenow',sta);
    $('hpMeter').classList.toggle('critical',hp<=survivalRules.quickHealth);
    $('game').classList.toggle('lowHealth',hp>0&&hp<=survivalRules.quickHealth);
    $('staminaMeter').classList.toggle('recovering',recovering);
    $('sprintButton').classList.toggle('running',!!this.sprinting);
    $('sprintButton').classList.toggle('exhausted',exhausted);
    // Urgency only changes a hotbar border, never spawns or repositions a button.
    for(const [id,count,urgent] of [['quickHeal',healCount,healUrgent],['quickStamina',energyCount,energyUrgent]]){
      const btn=$(id);btn.hidden=false;btn.disabled=count===0;
      btn.classList.toggle('is-empty',count===0);btn.classList.toggle('urgent',urgent);applyItemRarity(btn,id==='quickHeal'?heal:energy);
      btn.setAttribute('aria-disabled',String(count===0));
    }
    $('quickHealCount').textContent='×'+healCount;$('quickStaminaCount').textContent='×'+energyCount;
    $('quickHeal').setAttribute('aria-label','Use healing potion, '+healCount+' available');
    $('quickStamina').setAttribute('aria-label','Use stamina potion, '+energyCount+' available');
  }
};

/* Combat numbers match the original loot descriptions. All distances are
   measured in world units; a meter is 30 world units. */
const combatRules=Object.freeze({
  meter:30,halfAngle:Math.PI*65/180,staminaCost:6,fistCost:4,
  cooldown:364,exhaustedCooldown:805,duration:265,impact:95,buffer:115
});
const facingAngle={north:-Math.PI/2,south:Math.PI/2,east:0,west:Math.PI};
// The wind-up and contact pose match each actor's actual damage timing.
function attackPoseIndex(a,now){
  const elapsed=Math.max(0,now-a.start),impact=a.impact??combatRules.impact;
  return elapsed<impact?1+Math.min(2,Math.floor(elapsed/impact*3)):4+Math.min(2,Math.floor((elapsed-impact)/Math.max(1,a.duration-impact)*3));
}
function recoilVector(actor,now){
  const k=actor.recoil,remain=k?Math.max(0,Math.min(1,(k.until-now)/140)):0;
  return {x:(k?.x||0)*remain,y:(k?.y||0)*remain};
}
function attackSpec(item){
  const rank=item?.name.startsWith('Gold')?2:item?.name.startsWith('Iron')?1:0;
  return item?{damage:[15,20,25][rank],range:[1,1.5,2][rank]*combatRules.meter,cost:combatRules.staminaCost,color:[0xe8c696,0xe3f4ff,0xffdc72][rank],sword:true}
    :{damage:5,range:.7*combatRules.meter,cost:combatRules.fistCost,color:0xffe6be,sword:false};
}
function isAttackTarget(origin,target,angle,range){
  if(!target||target.hp<=0)return false;
  const dx=target.x-origin.x,dy=target.y-origin.y,d=Math.hypot(dx,dy),radius=target.radius||0;
  if(d>range+radius)return false;
  if(d<.01)return true;
  return (dx*Math.cos(angle)+dy*Math.sin(angle))/d>=Math.cos(combatRules.halfAngle);
}
function crossesBox(ax,ay,bx,by,box){
  // Segment / AABB slab test; walls block sword hits.
  let lo=0,hi=1;
  for(const [a,d,min,max] of [[ax,bx-ax,box.x,box.x+box.width],[ay,by-ay,box.y,box.y+box.height]]){
    if(Math.abs(d)<1e-8){if(a<=min||a>=max)return false;continue;}
    const t1=(min-a)/d,t2=(max-a)/d;lo=Math.max(lo,Math.min(t1,t2));hi=Math.min(hi,Math.max(t1,t2));
    if(lo>=hi)return false;
  }
  return hi>.015&&lo<.985;
}
// Static walls never move during a match. Only check bodies in bins touched by
// the query segment; retain the exact slab test and each body's enabled state.
function makeStaticBodyIndex(objects,binSize=120){
  const bins=new Map(),key=(x,y)=>x+','+y;
  const visit=(x0,y0,x1,y1,fn)=>{
    for(let y=Math.floor(y0/binSize);y<=Math.floor(y1/binSize);y++)
      for(let x=Math.floor(x0/binSize);x<=Math.floor(x1/binSize);x++)fn(key(x,y));
  };
  for(const o of objects){
    const b=o.body;if(!b)continue;
    visit(b.x,b.y,b.x+b.width,b.y+b.height,k=>{if(!bins.has(k))bins.set(k,[]);bins.get(k).push(o);});
  }
  return (a,b)=>{
    const found=new Set();
    visit(Math.min(a.x,b.x),Math.min(a.y,b.y),Math.max(a.x,b.x),Math.max(a.y,b.y),k=>{
      for(const o of bins.get(k)||[])found.add(o);
    });
    return [...found];
  };
}
const attackArmSwing=[0,-.55,-.9,.18,1,.65,.14];
const attackBladeSouth=[0,-.28,-.85,.64,1.55,.9,.22];
const attackBladeNorth=[0,-.35,-.85,-.15,.85,.58,.15];
const attackBladeEast=[0,-.4,-.92,.34,1.1,.68,.18];
// A quiet clearing at the east edge of Emberbrook's farm area.
const TRAINING_SPOT=Object.freeze({x:1186,y:2226});
const combatMethods={
  setupCombat(walls){
    this.combatWalls=walls;this.combatTargets=[];this.attackState=null;this.nextAttackAt=0;this.attackCooldownLength=0;
    this.combatFx=this.add.graphics().setDepth(8);
    this.warningFx=this.add.graphics().setDepth(2.7);
    this.attackBufferUntil=0;this.playerHitUntil=0;this.recoil=null;
    this.hitEffects=[];this.impactFx=this.add.graphics().setDepth(11);
    $('game').classList.remove('takingHit','lowHealth');
    const button=$('attackButton');button.hidden=false;this.attackHUDKey='';
    // Practice target in the village's farm-side clearing. No AI, no kills awarded.
    const d={...TRAINING_SPOT,radius:12,hp:100,maxHp:100,flashUntil:0,resetAt:0};
    d.g=this.add.graphics().setDepth(2.6);
    // A straw practice dummy already belongs to the valley's painted resource
    // set. Keep its tested body and combat state, only replace the flat art.
    if(this.textures?.exists('valley-farm')&&this.textures.get('valley-farm').has('scarecrow'))
      d.art=this.add.image(d.x,d.y+13,'valley-farm','scarecrow').setOrigin(.5,1).setDisplaySize(39,47).setDepth(3.1+(d.y+13)*.00015);
    d.label=this.add.text(d.x,d.y-43,'TRAINING',{fontSize:'11px',fontStyle:'bold',color:'#ffe5ae',stroke:'#273024',strokeThickness:3}).setOrigin(.5).setDepth(6).setVisible(false);
    d.hpText=this.add.text(d.x,d.y-32,'100/100',{fontSize:'9px',fontStyle:'bold',color:'#fff4d3',stroke:'#273024',strokeThickness:2}).setOrigin(.5).setDepth(6).setVisible(false);
    d.zone=this.add.zone(d.x,d.y+4,18,14);this.physics.add.existing(d.zone,true);this.physics.add.collider(this.player,d.zone);
    this.trainingTarget=d;this.combatTargets.push(d);this.drawTrainingTarget(d,false);
    this.updateCombatHUD(this.time.now);
  },
  tryAttack(){
    if(this.online)return this.online.attack(this);
    const now=this.time.now;
    if(this.matchEnded||!this.player||!this.survival||terrainSurface(this.valleyLayout,this.player).kind==='drop'||this.worldMapOpen||this.survival.health<=0||now<(this.roundStartAt||0)||!$('bagPanel').hidden||!$('lootPanel').hidden)return false;
    if(now<this.nextAttackAt||this.attackState){
      if(this.nextAttackAt-now<=combatRules.buffer)this.attackBufferUntil=now+combatRules.buffer;
      return false;
    }
    this.attackBufferUntil=0;
    const equipment={...this.equipment},spec=attackSpec(equipment.Sword);
    const normal=this.spendStamina(spec.cost),cooldown=normal?combatRules.cooldown:combatRules.exhaustedCooldown;
    const angle=Number.isFinite(this.moveAim)?this.moveAim:facingAngle[this.walkFacing||'south'];
    const facing=cardinalFacing(Math.cos(angle),Math.sin(angle),this.walkFacing||'south');
    this.nextAttackAt=now+cooldown;this.attackCooldownLength=cooldown;this.attackExhausted=!normal;
    this.attackState={start:now,duration:combatRules.duration,impact:combatRules.impact,facing,angle,equipment,spec,hit:false};
    this.sprinting=false;
    this.sound('attack');this.refreshSurvivalHUD();this.updateCombatHUD(now);
    return true;
  },
  attackLineClear(from,target){
    if(!terrainReach(this.valleyLayout,from,target))return false;
    if(!this.combatWalls)return true;
    return !(this.combatWallIndex?this.combatWallIndex(from,target):this.combatWalls.getChildren()).some(o=>{
      const b=o.body;if(!b||!b.enable)return false;
      return crossesBox(from.x,from.y,target.x,target.y,{x:b.x,y:b.y,width:b.width,height:b.height});
    });
  },
  resolveAttack(attack){
    const from=this.player;
    const position=q=>q.bodySprite?{x:q.bodySprite.x,y:q.bodySprite.y,hp:q.hp,radius:q.radius}:q;
    const target=this.combatTargets.filter(q=>isAttackTarget(from,position(q),attack.angle,attack.spec.range)&&this.attackLineClear(from,position(q)))
      .sort((a,b)=>Math.hypot(position(a).x-from.x,position(a).y-from.y)-Math.hypot(position(b).x-from.x,position(b).y-from.y))[0];
    if(!target)return false;
    let damage=attack.spec.damage;
    if(typeof target.takeDamage==='function')damage=target.takeDamage(damage,this.player);
    else target.hp=Math.max(0,target.hp-damage);
    target.flashUntil=this.time.now+135;
    if(target===this.trainingTarget&&target.hp===0)target.resetAt=this.time.now+1750;
    if(target.alive&&target.bodySprite)this.applyRecoil(target,from,position(target),82);
    this.impactFeedback(position(target),from,damage,false,attack.spec.sword);
    return true;
  },
  applyRecoil(actor,from,to,strength){
    const dx=to.x-from.x,dy=to.y-from.y,len=Math.hypot(dx,dy);
    if(len>.01)actor.recoil={x:dx/len*strength,y:dy/len*strength,until:this.time.now+140};
  },
  impactFeedback(target,from,damage,incoming,sword,remote=false){
    if(!Number.isFinite(damage)||damage<=0||remote&&Math.hypot(target.x-this.player.x,target.y-this.player.y)>340)return;
    const now=this.time.now,x=target.x,y=target.y,angle=Math.atan2(y-from.y,x-from.x);
    const heavy=damage>=20;
    if(this.hitEffects){this.hitEffects.push({x,y:y-9,angle,start:now,incoming,sword,heavy});if(this.hitEffects.length>24)this.hitEffects.shift();}
    // Compact, outlined, high-contrast hit confirmation. Fade late, so the
    // real HP loss remains readable even during rapid attacks.
    const side=incoming?-1:1,tx=x+side*24;
    const t=this.add.text(tx,y-31,'−'+Math.max(1,Math.round(damage)),{fontSize:heavy?'27px':'23px',fontFamily:'Arial, sans-serif',fontStyle:'bold',color:incoming?'#ff7868':heavy?'#ffd36a':'#fff9e9',stroke:'#151610',strokeThickness:3.5}).setOrigin(.5).setDepth(12);
    this.tweens.add({targets:t,x:tx+side*12,y:y-62,alpha:0,duration:980,ease:'Quad.easeIn',onComplete:()=>t.destroy()});
    if(incoming){
      this.playerHitUntil=now+205;
      if(!this.online)this.applyRecoil(this,from,target,90);
      if(!this.playerDead){
        const game=$('game');game.classList.remove('takingHit');void game.offsetWidth;game.classList.add('takingHit');
      }
    }
    const reduced=typeof window!=='undefined'&&window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    // Brief, non-restarting micro-kick rather than a full-screen earthquake.
    if(!remote&&!reduced)this.cameras?.main?.shake(incoming?95:heavy?105:80,incoming?.0020:heavy?.0024:.00165,false);
    // Received-hit sound is emitted by takeDamage itself, not the visual effect.
    if(!remote&&!incoming)this.sound(sword?(heavy?'heavyHit':'bladeHit'):'hit');
  },
  drawImpactEffects(now){
    const g=this.impactFx;if(!g)return;g.clear();
    this.hitEffects=this.hitEffects.filter(e=>now-e.start<610);
    const reduced=typeof window!=='undefined'&&window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    for(const e of this.hitEffects){
      const f=Math.max(0,(now-e.start)/610),alpha=(1-f)**.85,c=e.incoming?0xff7965:e.heavy?0xffc954:0xffe6a1;
      const power=e.heavy?.80:.65;
      // Dark outlines separate the strike from bright grass and paving.
      if(f<.30){const burst=(1-f/.30);g.fillStyle(0x171b12,burst*.66);g.fillCircle(e.x,e.y,(14+f*22)*power);g.fillStyle(c,burst*.85);g.fillCircle(e.x,e.y,(10+f*18)*power);g.fillStyle(0xfffdf1,burst);g.fillCircle(e.x,e.y,5*power);}
      const radius=(16+49*f)*power;
      g.lineStyle(2.8,0x211c15,alpha*.8);g.strokeEllipse(e.x,e.y+5,radius*1.35,radius*.92);
      g.lineStyle(1.65,c,alpha*.93);g.strokeEllipse(e.x,e.y+5,radius*1.35,radius*.92);
      const n=reduced?6:e.heavy?20:15;
      for(let i=0;i<n;i++){
        const angle=e.angle+(i/(n-1)-.5)*3.9,r=(9+f*(29+(i%5)*10))*power,tail=(6+(i%4)*3)*(1-f*.83)*power;
        const px=e.x+Math.cos(angle)*r,py=e.y+Math.sin(angle)*r;
        g.lineStyle(i%3===0?3.2:2.4,0x261b10,alpha*.82);
        g.lineBetween(px,py,px-Math.cos(angle)*tail,py-Math.sin(angle)*tail);
        g.lineStyle(i%3===0?2.05:1.45,i%3===0?0xfffcf0:c,alpha);
        g.lineBetween(px,py,px-Math.cos(angle)*tail,py-Math.sin(angle)*tail);
        if(i%3===0){g.fillStyle(c,alpha);g.fillCircle(px,py,1.4);}
      }
    }
  },
  drawRivalWarning(a,p,now){
    const g=this.warningFx;if(!g)return;
    const impact=a.impact??combatRules.impact,q=Math.min(1,Math.max(0,(now-a.start)/impact));
    if(a.hit)return;
    const r=a.spec.range+9,pts=[{x:p.x,y:p.y}],edge=a.angle-combatRules.halfAngle;
    for(let i=0;i<=18;i++){const ang=edge+2*combatRules.halfAngle*i/18;pts.push({x:p.x+Math.cos(ang)*r,y:p.y+Math.sin(ang)*r});}
    g.fillStyle(0xe63c31,.12+.17*q);g.fillPoints(pts,true);
    g.lineStyle(2,0xff8069,.72+.22*q);g.strokePoints(pts,true);
  },
  drawTrainingTarget(d,near){
    const g=d.g,x=d.x,y=d.y;g.clear();
    if(d.art)d.art.setVisible(d.hp>0).setAlpha(this.time.now<d.flashUntil?.74:1);
    g.fillStyle(0x1e2d22,.36);g.fillEllipse(x+2,y+12,31,13);
    if(!d.art||d.hp===0){g.fillStyle(0x573927);g.fillRoundedRect(x-13,y+8,26,6,2);
    g.fillStyle(0x9b6b46);g.fillRect(x-3,y-14,6,26);}
    if(d.hp===0){
      g.fillStyle(0xa98250);g.fillRoundedRect(x-12,y+1,24,9,3);
      g.fillStyle(0xdac286);g.fillCircle(x+12,y+1,6);
    }else{
      if(!d.art){
      const flash=this.time.now<d.flashUntil;
      g.lineStyle(3,0x523c2a);g.lineBetween(x-15,y-11,x+15,y-11);
      g.lineStyle(2,0xd4a263);g.lineBetween(x-14,y-12,x+14,y-12);
      g.fillStyle(0x4a3228);g.fillRoundedRect(x-10,y-17,20,24,4);
      g.fillStyle(flash?0xffe0aa:0xc9a363);g.fillRoundedRect(x-8,y-15,16,19,3);
      g.fillStyle(0x8c5c37);g.fillRect(x-8,y-5,16,5);
      g.fillStyle(0xbc8a44);g.fillCircle(x,y-23,9);
      g.fillStyle(flash?0xfff0cc:0xe9c780);g.fillCircle(x-1,y-24,7);
      g.lineStyle(1.5,0xa37543);g.lineBetween(x-5,y-25,x+4,y-22);g.lineBetween(x-4,y-20,x+4,y-25);
      g.fillStyle(0xa73635);g.fillRect(x-7,y-15,14,4);
      }
      if(near){
        g.fillStyle(0x18251e,.9);g.fillRoundedRect(x-17,y-38,34,5,2);
        g.fillStyle(0xd64b44);g.fillRoundedRect(x-16,y-37,32*d.hp/d.maxHp,3,1);
      }
    }
    d.label.setVisible(near);d.hpText.setVisible(near);d.hpText.setText(d.hp===0?'RESETTING…':d.hp+'/100');
  },
  drawAttackSlash(a,origin,now,alpha=1){
    const elapsed=now-a.start,g=this.combatFx,impact=a.impact??combatRules.impact,begin=impact-42,end=Math.min(a.duration,impact+125);
    if(!g||elapsed<begin||elapsed>=end)return;
    const q=Math.min(1,(elapsed-begin)/(end-begin)),r=a.spec.range+3,edge=a.angle-combatRules.halfAngle,center=edge+2*combatRules.halfAngle*Math.min(1,q*2.15);
    const outer=[],inner=[],length=Math.min(1.25,Math.max(.055,center-edge)),opacity=Math.min(1,q*6)*(1-q*.85)*alpha;
    for(let i=0;i<=12;i++){
      const f=i/12,angle=center-length+length*f,width=(.25+.75*Math.sin(f*Math.PI))*(a.spec.sword?13:7);
      outer.push({x:origin.x+Math.cos(angle)*r,y:origin.y+Math.sin(angle)*r});
      inner.unshift({x:origin.x+Math.cos(angle)*(r-width),y:origin.y+Math.sin(angle)*(r-width)});
    }
    g.fillStyle(a.spec.color,opacity*.23);g.fillPoints(outer.concat(inner.map(p=>({x:origin.x+(p.x-origin.x)*.91,y:origin.y+(p.y-origin.y)*.91}))),true);
    g.fillStyle(a.spec.color,opacity*.72);g.fillPoints(outer.concat(inner),true);
    g.lineStyle(3.2,a.spec.color,opacity*.5);g.strokePoints(outer,false);
    g.lineStyle(1.7,0xfff6df,opacity);g.strokePoints(outer,false);
  },
  updateCombat(now){
    const a=this.attackState,g=this.combatFx;if(!g)return;
    g.clear();this.warningFx?.clear();
    if(a){
      const elapsed=Math.max(0,now-a.start);
      if(!a.hit&&elapsed>=(a.impact??combatRules.impact)){a.hit=true;this.resolveAttack(a);}
      if(elapsed>=a.duration){this.attackState=null;}
      else this.drawAttackSlash(a,this.player,now,this.player.alpha);

    }
    if(!this.attackState&&this.attackBufferUntil&&now>=this.nextAttackAt){
      const queued=now<=this.attackBufferUntil;this.attackBufferUntil=0;if(queued)this.tryAttack();
    }
    this.drawImpactEffects(now);
    const d=this.trainingTarget;
    if(d){
      if(d.resetAt&&now>=d.resetAt){d.hp=d.maxHp;d.resetAt=0;d.flashUntil=0;}
      const near=Math.hypot(d.x-this.player.x,d.y-this.player.y)<95;
      const signature=[near,d.hp,now<d.flashUntil].join('|');
      if(d.signature!==signature){d.signature=signature;this.drawTrainingTarget(d,near);}
    }
    this.updateCombatHUD(now);
  },
  updateCombatHUD(now){
    const b=$('attackButton');if(!b)return;
    const remaining=Math.max(0,this.nextAttackAt-now);
    const pct=this.attackCooldownLength?Math.round(100*(1-remaining/this.attackCooldownLength)):100;
    const sword=this.equipment.Sword,name=sword?.name||'Fist';
    const signature=[name,pct,remaining>0,this.attackExhausted].join('|');
    if(signature===this.attackHUDKey)return;this.attackHUDKey=signature;
    b.classList.toggle('cooling',remaining>0);b.classList.toggle('tired',remaining>0&&this.attackExhausted);
    $('attackReady').style.width=Math.max(0,pct)+'%';
    if(b.dataset.weapon!==name){
      b.dataset.weapon=name;
      const art=$('attackArt');art.replaceChildren();
      if(sword){
        const src=makeItemArt(sword),c=src.cloneNode();c.getContext('2d').drawImage(src,0,0);c.setAttribute('aria-hidden','true');art.append(c);
      }else{
        const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');
        const p=new Path2D('M17 28 L17 19 Q17 14 22 14 Q26 14 26 19 V14 Q26 9 31 9 Q36 9 36 14 V16 Q36 11 41 11 Q46 11 46 16 V21 Q46 16 51 18 Q55 19 55 25 V38 Q55 48 45 52 L43 58 H21 L21 48 Q13 42 13 34 Q13 28 17 28 Z');
        const grad=g.createLinearGradient(14,10,53,56);grad.addColorStop(0,'#ffe8b7');grad.addColorStop(.55,'#d99b60');grad.addColorStop(1,'#975634');
        g.fillStyle=grad;g.fill(p);g.strokeStyle='#352a2a';g.lineWidth=3;g.lineJoin='round';g.stroke(p);
        g.strokeStyle='#8c583d';g.lineWidth=2;g.beginPath();g.moveTo(26,19);g.lineTo(26,30);g.moveTo(36,16);g.lineTo(36,29);g.moveTo(46,21);g.lineTo(46,32);g.stroke();
        g.fillStyle='#ffe0a6';g.fillRect(22,51,21,5);art.append(c);
      }
      b.setAttribute('aria-label','Attack with '+name);
      const slot=$('hotWeapon');applyItemRarity(slot,sword);slot.setAttribute('aria-label','Equipped: '+name);
      $('hotWeaponLabel').textContent=sword?name.split(' ')[0].toUpperCase():'FISTS';
      const source=art.firstElementChild,target=$('hotWeaponArt');
      if(source){const c=source.cloneNode();c.getContext('2d').drawImage(source,0,0);c.setAttribute('aria-hidden','true');target.replaceChildren(c);}
    }
  }
};

/* Shared actor rules, used by the player and the rival without special bonuses. */
function armorDamage(equipment,bag,rawDamage){
  if(!Number.isFinite(rawDamage)||rawDamage<=0)return {damage:0,broken:[]};
  const rank=item=>!item?-1:item.name.startsWith('Gold')?2:item.name.startsWith('Iron')?1:0;
  let protection=0,broken=[];
  for(const kind of ['Helmet','Chestplate']){
    const item=equipment[kind];if(!item)continue;initCondition(item);
    protection+=(kind==='Helmet'?[.05,.10,.15]:[.10,.20,.30])[rank(item)];
    item.durability=Math.max(0,item.durability-rawDamage);
    if(item.durability===0){
      delete equipment[kind];broken.push(item);
      const spare=bag.filter(q=>q.kind===kind&&initCondition(q).durability>0).sort((a,b)=>rank(b)-rank(a)||b.durability-a.durability)[0];
      if(spare){bag.splice(bag.indexOf(spare),1);equipment[kind]=spare;}
    }
  }
  return {damage:Math.max(0,rawDamage*(1-protection)),broken};
}
function tickActorStamina(actor,moved,deltaMs,sprinting,attacking,movingIntent=false){
  const s=actor.survival;if(!s)return;
  const seconds=Math.min(.1,Math.max(0,(Number.isFinite(deltaMs)?deltaMs:16.67)/1000));
  const moving=moved>.06,rate=survivalRules.passiveRate;
  // Zero is a latched exhaustion state, not just a transient low number.
  if(s.stamina<=0&&!s.exhausted){s.stamina=0;s.exhausted=true;s.still=0;}
  if(s.exhausted){
    actor.sprinting=false;
    if(moving||movingIntent||attacking){s.still=0;return;}
    s.still=(s.still||0)+seconds;
    if(s.still+1e-9<survivalRules.restDelay)return;
    const remainder=Math.max(0,s.still-survivalRules.restDelay);
    s.exhausted=false;s.still=0;s.stamina=Math.max(.001,rate*remainder);
    return;
  }
  // Constant passive recovery, even when fighting/running; sprint has net drain.
  s.still=0;
  const drain=sprinting&&moving?survivalRules.sprintDrain:0;
  s.stamina=Math.min(survivalRules.maxStamina,Math.max(0,s.stamina+(rate-drain)*seconds));
  if(s.stamina<=.000001){s.stamina=0;s.exhausted=true;actor.sprinting=false;}
}
function actorPotion(actor,kind){
  const item=actor.bag.find(q=>q.kind===kind);
  if(!item||!actor.survival||!['Healing Potion','Stamina Potion'].includes(kind))return 0;
  const key=kind==='Healing Potion'?'health':'stamina',max=key==='health'?survivalRules.maxHealth:survivalRules.maxStamina;
  const before=actor.survival[key];if(before>=max||key==='health'&&before<=0)return 0;
  actor.survival[key]=Math.min(max,before+survivalRules.potionAmount);
  if(key==='stamina'){actor.survival.exhausted=false;actor.survival.still=0;}
  if((item.qty||1)>1)item.qty--;else actor.bag.splice(actor.bag.indexOf(item),1);
  return actor.survival[key]-before;
}
function setHeroTexture(scene,g,eq,frame,view,running,attackPose,role='player'){
  const key='hero-loadout:'+heroArtKey(eq,frame,view,running,attackPose,role);
  if(g.texture?.key===key&&scene.textures.exists(key))return;
  if(!scene.textures.exists(key))scene.textures.addCanvas(key,makeHeroArt(eq,frame,view,running,attackPose,role));
  const size=heroCanvasSize(eq,attackPose);g.setTexture(key).setDisplaySize(56*size/120,56*size/120);
  const recent=scene.heroTextureKeys||(scene.heroTextureKeys=new Map());
  recent.delete(key);recent.set(key,true);
  // All live actors share textures: never evict a texture still in use.
  if(recent.size>heroFrameCacheLimit){
    const protectedKeys=[g.texture.key,scene.gear?.texture?.key,...(scene.rivals||[scene.rival]).map(b=>b?.gear?.texture?.key)];
    const oldest=[...recent.keys()].find(k=>!protectedKeys.includes(k));
    if(oldest){recent.delete(oldest);scene.textures.remove(oldest);heroArtCache.delete(oldest.slice('hero-loadout:'.length));}
  }
}
function cardinalFacing(dx,dy,previous='south'){
  const ax=Math.abs(dx),ay=Math.abs(dy),verticalBefore=previous==='north'||previous==='south';
  const vertical=ay>ax*1.12||(ay>=ax/1.12&&verticalBefore);
  return vertical?(dy<0?'north':'south'):(dx<0?'west':'east');
}
/* Lightweight static navigation grid. The bot uses the same physical bodies and
   directed monument entry rule as the player; paths end next to a chest. */
const VALLEY_SIZE=3600,VALLEY_CENTER=VALLEY_SIZE/2,VALLEY_RIVER=2450,VALLEY_BRIDGES=[850,1800,2750];
const rivalNavStep=24,rivalNavWidth=Math.ceil(VALLEY_SIZE/rivalNavStep);
// Author terrain in projected map coordinates (the character's world X/Y is
// its visible foot location). The separate elevation is used for movement,
// navigation and interaction, not a second offset applied to the entire map.
const FLAT_SURFACE=Object.freeze({z:0,kind:'ground',terrace:null});
function terrainPolygonContains(poly,p){
  let inside=false;
  for(let i=0,j=poly.length-1;i<poly.length;j=i++){
    const [x,y]=poly[i],[xx,yy]=poly[j];
    if((y>p.y)!==(yy>p.y)&&p.x<(xx-x)*(p.y-y)/(yy-y)+x)inside=!inside;
  }
  return inside;
}
// Project a point onto the curved, hand-authored route, then measure its
// cumulative progress. The rendered stairs and ramp share these very points.
function terrainRouteProgress(route,p){
  let total=0,best=Infinity,at=0;
  for(let i=1;i<route.length;i++){
    const [x,y]=route[i-1],[u,v]=route[i],dx=u-x,dy=v-y,len=Math.hypot(dx,dy);
    if(!len)continue;
    const f=Math.max(0,Math.min(1,((p.x-x)*dx+(p.y-y)*dy)/(len*len)));
    const dist=(x+dx*f-p.x)**2+(y+dy*f-p.y)**2;
    if(dist<best){best=dist;at=total+len*f;}total+=len;
  }
  return Math.max(0,Math.min(1,(at/Math.max(1,total)-.075)/.85));
}
// A single continuous surface for Whisperwood. The painted trail, steps
// and grassy shoulders now share elevation rather than separate z strips.
// Distance is measured in an anisotropic metric: on the long southern
// hillside elevation fades gradually, on the north/west it falls faster.
function groveHillSurface(t,p){
  const onTop=terrainPolygonContains(t.topPoly,p),pass=t.passages.find(q=>terrainPolygonContains(q.poly,p));
  if(!onTop&&terrainPolygonContains(t.cliffPoly,p))return {z:t.height/2,kind:'cliff',terrace:t};
  let z=t.height;
  if(!onTop){
    const u=Math.max(0,Math.min(1,(p.y-345)/160)),ry=110+175*u*u*(3-2*u),rx=135;
    let dist=Infinity;
    for(let i=0;i<t.topPoly.length;i++){
      const [x,y]=t.topPoly[i],[xx,yy]=t.topPoly[(i+1)%t.topPoly.length],dx=(xx-x)/rx,dy=(yy-y)/ry,px=(p.x-x)/rx,py=(p.y-y)/ry,den=dx*dx+dy*dy;
      if(!den)continue;
      const f=Math.max(0,Math.min(1,(px*dx+py*dy)/den));
      dist=Math.min(dist,Math.hypot(px-dx*f,py-dy*f));
    }
    const f=Math.max(0,1-dist);z=t.height*f*f*(3-2*f);
  }
  // Kind describes the visible surface, not a separate height boundary.
  return {z,kind:pass?.kind||(onTop?'top':z>.001?'slope':'ground'),terrace:t,pass,progress:pass?terrainRouteProgress(pass.route,p):undefined};
}
function terrainSurface(layout,p,continuous=false){
  for(const t of layout?.terraces||[]){
    const B=t.bounds||{x:t.x0,y:t.y0,w:t.x1-t.x0,h:t.y1+t.face-t.y0};
    if(p.x<B.x||p.x>B.x+B.w||p.y<B.y||p.y>B.y+B.h)continue;
    if(t.grovePlate)return groveHillSurface(t,p);
    if(t.cinderPlate)return cinderHillSurface(t,p,continuous);
    if(t.artPlate){
      const pass=t.passages.find(q=>terrainPolygonContains(q.poly,p));
      if(pass){const progress=terrainRouteProgress(pass.route,p);return {z:(pass.z0??t.height)+((pass.z1??0)-(pass.z0??t.height))*progress,kind:pass.kind,terrace:t,progress,pass};}
      if(terrainPolygonContains(t.topPoly,p))return {z:t.height,kind:'top',terrace:t};
      if(terrainPolygonContains(t.cliffPoly,p))return {z:t.height/2,kind:'cliff',terrace:t};
      if(t.softShoulders){
        let distance=Infinity;
        for(let i=0;i<t.topPoly.length;i++){
          const [x,y]=t.topPoly[i],[u,v]=t.topPoly[(i+1)%t.topPoly.length],dx=u-x,dy=v-y,len=dx*dx+dy*dy;
          if(!len)continue;
          const f=Math.max(0,Math.min(1,((p.x-x)*dx+(p.y-y)*dy)/len));
          distance=Math.min(distance,Math.hypot(p.x-x-dx*f,p.y-y-dy*f));
        }
        if(distance<t.softShoulders){const f=1-distance/t.softShoulders;return {z:t.height*f*f*(3-2*f),kind:'slope',terrace:t};}
      }
      continue;
    }
    if(p.y<=t.y1&&(t.topPoly?terrainPolygonContains(t.topPoly,p):p.x>=t.x0&&p.x<=t.x1&&p.y>=t.y0))return {z:t.height,kind:'top',terrace:t};
    if(p.y<t.y1||p.x<t.x0||p.x>t.x1||p.y>t.y1+t.face){
      if(t.sideFaces?.some(poly=>terrainPolygonContains(poly,p)))return {z:t.height/2,kind:'cliff',terrace:t};
      continue;
    }
    const f=(p.y-t.y1)/t.face,z=t.height*(1-f);
    // Inset the collision corridor so a character's feet fit inside the art.
    const pass=t.passages.find(q=>p.x>=q.x0+8&&p.x<=q.x1-8);
    return {z,kind:pass?.kind||'cliff',terrace:t,progress:f,pass};
  }
  return FLAT_SURFACE;
}
function terrainBounds(t){return t.bounds||{x:t.x0,y:t.y0,w:t.x1-t.x0,h:t.y1+t.face-t.y0};}
function terrainNearSegment(layout,a,b,pad=0){
  return (layout?.terraces||[]).some(t=>{const B=terrainBounds(t);
    return Math.max(a.x,b.x)+pad>=B.x&&Math.min(a.x,b.x)-pad<=B.x+B.w&&Math.max(a.y,b.y)+pad>=B.y&&Math.min(a.y,b.y)-pad<=B.y+B.h;
  });
}
function terrainSegment(layout,a,b,interaction=false){
  if(!terrainNearSegment(layout,a,b))return true;
  const dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy);
  let prev=terrainSurface(layout,a,true);
  // Even a sub-pixel physics separation must respect the rock mask. The
  // former len<.001 shortcut could ratchet an actor inside solid rock,
  // making every subsequent move and sword interaction invalid.
  if(prev.kind==='cliff')return false;
  if(len===0)return !interaction||prev.kind!=='drop';
  const steps=Math.max(1,Math.ceil(len/2.5));
  for(let i=1;i<=steps;i++){
    const next=terrainSurface(layout,i===steps?b:{x:a.x+dx*i/steps,y:a.y+dy*i/steps},true);
    if(next.kind==='cliff'||prev.kind==='cliff')return false;
    if(Math.abs(next.z-prev.z)>7)return false;
    if(next.kind==='drop'||prev.kind==='drop'){
      // A deliberately marked ledge, one way down, no midair attacks or looting.
      if(interaction||dy<=0)return false;
      if(next.kind==='drop'&&prev.kind!=='drop'&&prev.kind!=='top')return false;
      if(prev.kind==='drop'&&next.kind!=='drop'&&next.kind!=='ground')return false;
    }
    prev=next;
  }
  return true;
}
function terrainReach(layout,a,b){
  return Math.abs(terrainSurface(layout,a,true).z-terrainSurface(layout,b,true).z)<=13&&terrainSegment(layout,a,b,true);
}
function terrainLift(layout,p){const s=terrainSurface(layout,p);return s.kind==='drop'?Math.sin(Math.PI*s.progress)*17:0;}
// Both player and rivals use one swept projected-foot motion rule. The eight
// monument entrances keep the existing one-way outward descent policy.
function terrainMotionAllowed(layout,a,b){
  return navMonumentEdge(a,b)&&terrainSegment(layout,a,b);
}
// The endpoint (not an arbitrary 45ms lookahead) is tested first. On contact,
// a binary search finds the actual last safe point instead of stopping short.
function terrainSafePrefix(layout,a,dx,dy){
  const test=f=>terrainMotionAllowed(layout,a,{x:a.x+dx*f,y:a.y+dy*f});
  if(test(1))return 1;
  let lo=0,hi=1;
  for(let i=0;i<11;i++){const m=(lo+hi)*.5;if(test(m))lo=m;else hi=m;}
  return lo;
}
// Estimate the inward normal from the local collision contour. Reject just
// the component pointing into solid rock and keep the tangential component.
// No axis snapping / forced steering up the staircase.
function terrainSlide(layout,p,dx,dy){
  const distance=Math.hypot(dx,dy);
  if(distance<.001)return {x:0,y:0};
  if(terrainMotionAllowed(layout,p,{x:p.x+dx,y:p.y+dy}))return {x:dx,y:dy};
  const f=terrainSafePrefix(layout,p,dx,dy),x=dx*f,y=dy*f,q={x:p.x+x,y:p.y+y};
  const remain={x:dx*(1-f),y:dy*(1-f)};
  if(Math.hypot(remain.x,remain.y)<.01)return {x,y};
  let nx=0,ny=0,count=0;
  // Samples focus on the contact, not the far end of a proposed movement.
  const radius=2.2;
  for(let i=0;i<16;i++){
    const a=i*Math.PI/8,ux=Math.cos(a),uy=Math.sin(a);
    if(!terrainMotionAllowed(layout,q,{x:q.x+ux*radius,y:q.y+uy*radius})){nx+=ux;ny+=uy;count++;}
  }
  const n=Math.hypot(nx,ny);
  if(count&&n>.3){
    nx/=n;ny/=n;
    const into=remain.x*nx+remain.y*ny;
    if(into>0){
      const tx=remain.x-nx*into,ty=remain.y-ny*into;
      // Do not drift sideways with a straight-on input. Tangents are useful
      // only when the original input has a component along the edge.
      if(Math.hypot(tx,ty)>.10&&Math.hypot(tx,ty)>=Math.hypot(remain.x,remain.y)*.13){
        const qf=terrainSafePrefix(layout,q,tx,ty),sx=x+tx*qf,sy=y+ty*qf;
        // Arcade integrates a single velocity vector, so the final straight
        // segment must also be clear, not just the two-leg candidate.
        if(terrainMotionAllowed(layout,p,{x:p.x+sx,y:p.y+sy}))return {x:sx,y:sy};
        const safe=terrainSafePrefix(layout,p,sx,sy);
        if(safe*Math.hypot(sx,sy)>Math.hypot(x,y)+.01)return {x:sx*safe,y:sy*safe};
      }
    }
  }
  return {x,y};
}
function terrainVelocity(layout,p,vx,vy,dt=1/60){
  const s=terrainSurface(layout,p,true);
  // Automatic descent after committing to the marked drop; keeps it one-way
  // even when a player releases the stick or presses back during the hop.
  if(s.kind==='drop')return {x:0,y:245};
  const step=Math.max(1/120,Math.min(.045,Number.isFinite(dt)?dt:1/60));
  if(s.terrace?.grovePlate||s.terrace?.cinderPlate){
    // Smooth walking speed across every shoulder; the gradient, not a
    // corridor's categorical stair flag, controls climb resistance.
    const d=Math.hypot(vx,vy)*step;
    if(d>.001){const next=terrainSurface(layout,{x:p.x+vx*step,y:p.y+vy*step},true),grade=Math.abs(next.z-s.z)/d,f=1-Math.min(.22,grade*.42);vx*=f;vy*=f;}
  }else if(s.kind==='stair'||s.kind==='ramp'){vx*=.82;vy*=.82;}
  const v=terrainSlide(layout,p,vx*step,vy*step);
  return {x:v.x/step,y:v.y/step};
}
function terrainLegalFoot(layout,p){
  return !!p&&Number.isFinite(p.x)&&Number.isFinite(p.y)&&terrainSurface(layout,p,true).kind!=='cliff';
}
function terrainResetFoot(p,q){
  if(p.body?.reset)p.body.reset(q.x,q.y);
  // Keep the game-object and its physical body in agreement after a reset.
  if(p.x!==q.x||p.y!==q.y){if(p.setPosition)p.setPosition(q.x,q.y);else{p.x=q.x;p.y=q.y;}}
  p.setVelocity?.(0,0);
}
function terrainNearestExit(layout,p,nav){
  // Emergency only: if there is no recorded legal position (e.g. corrupt
  // state), use nearby walkable ground with clearance. Never use this to
  // traverse a wall from a legal position or bypass a staircase.
  const legal=q=>q.x>=18&&q.y>=18&&q.x<=VALLEY_SIZE-18&&q.y<=VALLEY_SIZE-18&&
    terrainReach(layout,q,q)&&(!nav||nav.segment(q,q));
  for(const r of [2,4,8,12,18,24,36,48,64,96,128,192]){
    for(let i=0;i<24;i++){
      const a=i*Math.PI/12,q={x:p.x+Math.cos(a)*r,y:p.y+Math.sin(a)*r};
      if(!legal(q))continue;
      if(!nav)return q;
      const id=nav.cell(q),cell=nav.point(id);
      if(nav.free[id]&&nav.neighbors(id).length&&nav.segment(q,cell))return q;
    }
  }
  // The actual game always has a shared navigation grid. This last resort
  // is used only for already-illegal positions without a legal history.
  if(nav){
    let best=null,dist=Infinity;
    for(let id=0;id<nav.free.length;id++){
      if(!nav.free[id])continue;
      const q=nav.point(id),d=Math.hypot(q.x-p.x,q.y-p.y);
      if(d<dist&&legal(q)&&nav.neighbors(id).length){dist=d;best=q;}
    }
    return best;
  }
  return null;
}
function keepTerrainPosition(layout,p,nav){
  let prev=p.terrainPosition||{x:p.x,y:p.y};
  if(!terrainLegalFoot(layout,prev)){
    // Repair an invalid position before attempting any swept motion. An
    // actor stuck inside solid terrain cannot escape by normal movement.
    const anchor=p.terrainSafePosition,q=terrainLegalFoot(layout,anchor)?anchor:terrainNearestExit(layout,p,nav);
    if(!q){p.setVelocity?.(0,0);return false;}
    terrainResetFoot(p,q);p.terrainPosition={x:q.x,y:q.y};p.terrainSafePosition={...p.terrainPosition};
    return true;
  }
  if(!terrainMotionAllowed(layout,prev,p)){
    // Physics separation/recoil must not squeeze actors across a cliff,
    // even on a long frame. Preserve the valid portion of the movement.
    const dx=p.x-prev.x,dy=p.y-prev.y,f=terrainSafePrefix(layout,prev,dx,dy);
    const q={x:prev.x+dx*f,y:prev.y+dy*f};
    terrainResetFoot(p,terrainLegalFoot(layout,q)&&terrainMotionAllowed(layout,prev,q)?q:prev);
  }
  if(!terrainLegalFoot(layout,p))terrainResetFoot(p,prev);
  p.terrainPosition={x:p.x,y:p.y};p.terrainSafePosition={...p.terrainPosition};
  return false;
}
// Reusable farm recipe. Every soil bed, crop, fence section and accessory is
// an individual game object; no baked garden sprites. Openings are authored
// by omitting fence segments, rather than invisible barriers.
function composeFarm(layout,{id,x,y,rows,cols=3,cell=28,crops=['cabbage','carrot','wheat'],open=[1],decor=[]}){
  const w=cols*cell,h=rows*cell,parts=[],box={x:x-14,y:y-14,w:w+28,h:h+30};
  if(layout.reserved.some(r=>layout.overlap(r.box,box)))return false;
  const add=(name,xx,yy,ww,hh,solid=null,ground=false)=>{
    parts.push({name,x:xx,y:yy,w:ww,h:hh,ground,region:'village',farm:id,box:{x:xx-ww/2,y:yy-hh,w:ww,h:hh},bodies:solid?[solid]:[]});
  };
  for(let r=0;r<rows;r++){
    for(let c=0;c<cols;c++){
      const xx=x+(c+.5)*cell,yy=y+(r+1)*cell;
      if(c%2===0){const count=Math.min(2,cols-c);add('soilBed',x+(c+count/2)*cell,yy,count*cell+2,cell+1,null,true);}
      const crop=crops[c%crops.length];
      if(crop&&((r+c)%5!==4||r===0)){
        const scale=1+(((r*7+c*3)%5)-2)*.045;
        add(crop,xx+((r+c)%3-1)*1.5,yy-5,cell*.76*scale,cell*(crop==='wheat'?1.05:.68)*scale);
      }
    }
  }
  for(let c=0;c<cols;c++){
    const xx=x+(c+.5)*cell;
    if(c%2===0){const count=Math.min(2,cols-c),fw=count*cell;add('fenceH',x+(c+count/2)*cell,y+4,fw+2,19,[x+c*cell,y-3,fw,7]);}
    if(!open.includes(c))add('fenceH',xx,y+h+5,cell+2,18,[xx-cell/2,y+h-3,cell,7]);
  }
  for(let r=0;r<rows;r++)for(const xx of [x,x+w]){
    const yy=y+(r+1)*cell;
    add('fenceV',xx,yy+4,13,cell+10,[xx-3,yy-cell,6,cell]);
  }
  // Gate opening at least two tiles when the designer requests it.
  for(const d of decor){const [name,c,r,ww,hh]=d;add(name,x+(c+.5)*cell,y+(r+1)*cell,ww,hh);}
  layout.farms.push({id,x,y,w,h,rows,cols,parts,box,open:open.slice()});
  layout.reserved.push({kind:'farm',box});return true;
}
function installEmberbrookTerrace(l){
  const scale=1003.2/730,ox=230,oy=1286;
  const P=(x,y)=>[ox+x*scale,oy+y*scale],Q=(x,y)=>[(x-ox)/scale,(y-oy)/scale],poly=pts=>pts.map(([x,y])=>P(x,y));
  l.villagePlate={x:ox,y:oy,w:1003.2,h:1003.2};
  const t={id:'emberbrook-overlook',artPlate:true,height:58,
    bounds:{x:ox,y:oy,w:755,h:460},
    topPoly:poly([[83,32],[130,20],[220,22],[290,22],[352,41],[395,50],[432,61],[465,89],[453,108],[420,131],[386,148],[343,162],[288,166],[263,161],[184,164],[160,160],[113,148],[73,128],[52,103],[52,66]]),
    cliffPoly:poly([[75,20],[220,12],[344,29],[423,41],[465,50],[501,76],[528,106],[553,145],[552,182],[533,220],[501,249],[471,270],[451,293],[428,314],[364,316],[361,281],[315,279],[278,300],[273,323],[169,323],[166,286],[111,278],[58,253],[26,229],[10,189],[19,140],[32,86],[49,47]]),
    passages:[
      {kind:'stair',poly:poly([[185,155],[256,155],[266,325],[178,325]]),route:poly([[220,155],[221,325]])},
      {kind:'ramp',poly:poly([[408,55],[441,49],[475,60],[509,87],[523,117],[514,147],[490,178],[463,200],[442,226],[428,257],[422,282],[423,322],[368,322],[370,289],[385,252],[405,221],[424,199],[447,179],[472,154],[480,129],[473,108],[451,89],[418,76],[400,70]]),route:poly([[411,63],[451,68],[482,89],[500,117],[494,143],[467,174],[442,197],[417,226],[399,258],[392,291],[394,322]])},
      {kind:'drop',poly:poly([[302,160],[343,156],[346,289],[302,303]]),route:poly([[322,156],[323,302]])}
    ]};
  l.terraces=[t];
  const rect=(x,y,w,h)=>({x,y,w,h}),areas=[l.villagePlate,{x:15,y:1500,w:307,h:920},{x:15,y:2235,w:1240,h:205}];
  const overlaps=b=>areas.some(a=>l.overlap(a,b)),chestBox=c=>rect(c.x-19,c.y-26,38,43),coverBox=c=>rect(c.x-10,c.y-27,c.w+20,c.h+37);
  const oldHouseBoxes=new Set(l.houses.flatMap(h=>[JSON.stringify(rect(h.x-11,h.y-39,h.w+22,h.h+47)),JSON.stringify(h.door.approach)]));
  const removed=new Set([...l.landmarks.filter(q=>q.region==='village').map(q=>JSON.stringify(q.box)),...l.outerChests.filter(q=>q.region==='village').map(q=>JSON.stringify(chestBox(q))),...oldHouseBoxes]);
  l.reserved=l.reserved.filter(r=>!overlaps(r.box)&&!removed.has(JSON.stringify(r.box)));
  for(const key of ['trees','ambient','landmarks'])l[key]=l[key].filter(q=>!overlaps(q.box)&&!removed.has(JSON.stringify(q.box)));
  l.covers=l.covers.filter(q=>!overlaps(coverBox(q)));
  l.outerChests=l.outerChests.filter(c=>!overlaps(chestBox(c))&&c.region!=='village');
  l.houses=[];l.farms=[];l.villagePaths=[];l.villageSquares=[];l.villagePlantings=[];
  l.trails=l.trails.filter(q=>!([735,770].includes(q.points[0][0])&&q.points[0][1]===1800));
  const reserve=(kind,box)=>{if(l.reserved.some(q=>l.overlap(q.box,box)))return false;l.reserved.push({kind,box});return true;};
  const path=(width,points,opts={})=>l.villagePaths.push({width,points:poly(points),...opts});
  const street=(width,points,opts={})=>l.villagePaths.push({width,points,...opts});
  const house=(px,py,w,h,front,style=null,doorFraction=null)=>{
    const [x,y]=P(px,py),left=x-w/2,top=y-h,i=l.houses.length;
    // The two painted buildings have different door positions. Derive the
    // path anchor from the actual atlas frame, not the centre of its body.
    const fraction=doorFraction??(i%2?.69:.421),doorX=x+(w+13)*(fraction-.5),door=rect(doorX-25,y+8,50,37),box=rect(left-11,top-39,w+22,h+47);
    if(l.reserved.some(q=>l.overlap(q.box,box)||l.overlap(q.box,door)))throw Error('Emberbrook house overlap');
    l.houses.push({x:left,y:top,w,h,i,style,doorFraction:fraction,door:{x:doorX,y,approach:door}});
    l.reserved.push({kind:'house',box},{kind:'door',box:door});
    l.villagePaths.push({width:25,house:i,points:[[doorX,y+1],[doorX,y+18],...poly(front)],fadeEnd:38});
  };
  const prop=(name,px,py,w,h,fw,fh)=>{
    const [x,y]=P(px,py),box=name==='banner'?rect(x-9,y-h-3,w+12,h+6):rect(x-w/2-3,y-h-3,w+6,h+6);
    if(!reserve('landmark',box))return false;
    l.landmarks.push({name,x,y,w,h,box,bodies:fw&&fh?[[x-fw/2,y-fh,fw,fh]]:[],region:'village'});return true;
  };
  // Each cottage leads out over its real front step, then into the street.
  house(637,150,155,102,[[627,166],[596,181],[583,183],[575,195],[571,209]]);
  house(657,287,156,102,[[679,306],[663,318],[603,319],[556,318],[528,319],[505,317],[494,332],[475,348]]);
  house(145,572,164,108,[[131,586],[105,577],[75,557],[44,543],[43,529],[55,505]]);
  house(400,604,164,110,[[424,622],[411,630],[382,635],[338,627],[278,620],[257,615],[253,600]]);
  house(653,516,154,103,[[643,535],[615,544],[587,540],[568,528],[558,516],[550,500]]);
  // The watchtower and terrain routes stay exactly where they were in 0.4.35.
  prop('watchtower',212,137,123,176,77,43);
  path(28,[[212,137],[221,159]],{fadeEnd:12});
  // Keep the approved well on its own square. The merchants move to a
  // separate working courtyard in the western district.
  prop('well',365,402,90,109,58,33);
  const wp=(name,x,y,w,h,fw,fh)=>prop(name,...Q(x,y),w,h,fw,fh);
  const wh=(x,y,w,h,front,style=null,fraction=null)=>house(...Q(x,y),w,h,front.map(([x,y])=>Q(x,y)),style,fraction);
  l.villageSquares.push({id:'west-market',points:[[42,1846],[86,1831],[157,1828],[227,1834],[289,1832],[330,1852],[348,1884],[346,1910],[355,1938],[350,1962],[326,1987],[307,2005],[293,2023],[275,2029],[254,2015],[218,2014],[165,2023],[106,2009],[64,1987],[34,1960],[48,1927],[30,1892]]});
  // Real market enclosure with a shared forecourt and buildings facing it.
  wp('stall',125,1920,97,82,72,30);
  wp('blueStall',260,1920,102,86,74,31);
  wh(130,1717,184,145,[[133,1765],[165,1798]],'guildHall',.515);
  wh(130,2130,180,112,[[89,2160],[120,2174],[203,2172],[279,2160]],'smithy',.285);
  wh(222,2380,154,108,[[197,2402],[197,2418]],'farmhouse',.35);
  wh(650,2381,154,104,[[637,2404],[637,2418]]);
  wh(930,2380,184,110,[[900,2404],[900,2418]],'barn',.37);
  // One connected street network, joining into the original painted roads
  // well inside their surfaces. Endpoints fade only into existing paving.
  street(62,[[0,1800],[170,1800],[230,1800],[330,1800],[410,1800]],{fadeEnd:65,mainConnector:'west'});
  street(57,[[1150,1800],[1235,1800],[1300,1800],[1380,1800]],{fadeStart:55,fadeEnd:65,mainConnector:'east'});
  street(48,[[202,1800],[204,1849],[205,1875]],{fadeStart:30,fadeEnd:28});
  street(43,[[291,1970],[279,1998],[270,2028],[271,2058],[278,2098],[284,2136],[282,2173],[278,2208],[306,2250],[345,2310],[343,2375],[342,2418]],{fadeStart:65,fadeEnd:30,marketExit:true});
  street(48,[P(245,630),P(222,657),P(195,674),[511,2244],[518,2290],[520,2355],[520,2418]],{fadeStart:55,fadeEnd:32});
  street(48,[[190,2418],[264,2423],[342,2418],[432,2412],[520,2418],[605,2421],[675,2418],[770,2426],[840,2421],[900,2418],[978,2423],[1050,2418],[1148,2390],[1190,2332],[1194,2270],[1190,2208],[1176,2148],[1185,2080],[1164,2045],[1121,2014]],{fadeStart:32,fadeEnd:33});
  // Market light and supplies stay at the edges, leaving the plaza walkable.
  wp('lamp',50,1959,31,66,12,12);wp('lamp',315,1980,31,66,12,12);
  wp('banner',35,1832,49,82,12,12);
  wp('barrel',75,1968,24,30,15,12);wp('crate',89,1955,29,25,18,12);
  wp('lamp',245,2215,31,66,12,12);wp('lamp',504,2350,31,66,12,12);
  wp('hayBale',1034,2373,34,25,22,12);
  wp('lamp',1098,2410,31,66,12,12);
  l.villageMarket={id:'west-market',center:[200,1930],w:311,h:190};
  l.villageNativeCurve=poly([[195,406],[177,420],[171,433],[157,447],[136,459],[110,467],[85,480],[64,495],[50,512],[43,528]]);
  for(const [x,y] of [[169,332],[514,348],[230,495],[592,194],[342,642],[288,139],[579,468]])prop('lamp',x,y,31,66,12,12);
  // Six wind-animated civic pennants frame the well square. Leave the
  // well, road centre, ramp and stair entrances, and branching lanes clear.
  // Position their bases on the outer boundary of the paving, away from the well.
  l.villagePlazaBanners=[];
  for(const [x,y] of [[285,338],[456,326],[508,419],[430,490],[260,480],[214,432]]){
    if(!prop('banner',x,y,49,82,12,12))throw Error('Emberbrook plaza banner overlap '+x+','+y);
    l.villagePlazaBanners.push(P(x,y));
  }
  // Two farms are built from the same modular recipe, intentionally different
  // dimensions and plants. Room between rows and a wide south-facing opening.
  for(const spec of [{id:'orchard-kitchen',px:74,py:640,cols:4,rows:2,cell:33,crops:['cabbage','carrot','cabbage','wheat'],open:[1,2],decor:[['scarecrow',0,0,20,37]]},
    {id:'south-field',px:560,py:584,cols:4,rows:3,cell:33,crops:['wheat','wheat','carrot','cabbage'],open:[1,2],decor:[['hayBale',3,2,24,17]]}]){
    const [x,y]=P(spec.px,spec.py);composeFarm(l,{...spec,x,y});
  }
  // The barn's adjacent field uses the same modular fence/crop recipe.
  composeFarm(l,{id:'barn-field',x:1080,y:2260,cols:3,rows:2,cell:29,crops:['wheat','carrot','wheat'],open:[0,1],decor:[]});
  // Local clutter stays grouped by a reason: goods at the market and tools
  // beside the farms. No random repeating buildings, wells or rock rows.
  for(const [name,x,y,w,h,fw,fh] of [['hayBale',208,659,31,23,21,12],['wateringCan',536,631,19,17,0,0],['crate',621,312,29,23,18,12]])prop(name,x,y,w,h,fw,fh);
  for(const [px,py,name,w] of [[34,99,'pine',74],[687,58,'oak',89],[696,684,'goldoak',84],[45,678,'oak',89],[27,494,'goldoak',81],[485,678,'pine',70],[560,41,'pine',68],[700,409,'oak',78]]){
    const [x,y]=P(px,py),h=w*(name==='pine'?206/142:name==='oak'?207/200:206/185),box=rect(x-w/2,y+23-h,w,h);
    if(reserve('tree',box))l.trees.push({x,y,name,w,h,box});
  }
  for(const [px,py] of [[32,571],[684,600],[494,565],[32,322],[582,59]]){
    const [cx,cy]=P(px,py),w=66,h=50,c={x:cx-w/2,y:cy-h/2,w,h,kind:'bush',shape:'ellipse'};
    if(reserve('cover',coverBox(c)))l.covers.push(c);
  }
  let placed=0;
  for(const [px,py] of [[329,110],[133,121],[603,170],[670,330],[536,464],[197,467],[71,596],[270,630],[503,638],[684,557],[510,281],[164,681],[290,533],[671,188]]){
    if(placed>=10)break;
    const [x,y]=P(px,py),c={x,y,region:'village'},surface=terrainSurface(l,c);
    if(!['top','ground'].includes(surface.kind))continue;
    if(reserve('chest',chestBox(c))){l.outerChests.push(c);placed++;}
  }
  // Intentional trees and sheltered corners form a soft village perimeter,
  // rather than the old expanse of empty lawn. Keep the approved forest/ruins.
  for(const [x,y,name,w] of [[48,1535,'pine',76],[43,2224,'oak',78],[115,2295,'goldoak',84],[401,2350,'oak',83],[775,2340,'pine',72],[1225,2360,'goldoak',81],[122,2410,'pine',70],[425,2262,'pine',63],[785,2255,'oak',72]]){
    const h=w*(name==='pine'?206/142:name==='oak'?207/200:206/185),box=rect(x-w/2,y+23-h,w,h);
    if(reserve('tree',box))l.trees.push({x,y,name,w,h,box});
  }
  for(const [x,y] of [[65,2185],[104,2260],[405,2410],[740,2270],[1230,2276],[100,2030],[70,1475],[180,1490],[50,2335],[1195,2410],[420,2460]]){
    const c={x:x-34,y:y-25,w:68,h:50,kind:'bush',shape:'ellipse'};
    if(reserve('cover',coverBox(c)))l.covers.push(c);
  }
  for(const [x,y] of [[236,1737],[210,2020],[91,2195],[353,2320],[730,2400],[1060,2340]]){
    const c={x,y,region:'village'};if(reserve('chest',chestBox(c)))l.outerChests.push(c);
  }
  // Update the place name's actual extent only after the other regions have
  // been generated; it no longer cuts off the southern street or west market.
  Object.assign(l.regions.find(z=>z.id==='village'),{x:625,y:1905,rx:660,ry:600});
  l.belts=l.belts.map(b=>b[0]===660&&b[1]===2350?[660,2540,370,135]:b);
  // Wind-touched, rooted grass clumps in planted margins only, not over
  // roads, the stairs/ramp, door approaches, loot or physical obstacles.
  const windTufts=[[95,62],[134,45],[166,55],[263,57],[315,88],[352,100],[98,125],[120,146],[281,132],
    [47,281],[71,282],[112,304],[55,330],[30,414],[108,431],[140,446],[69,480],
    [211,493],[237,518],[180,500],[85,530],[56,574],[235,586],[264,661],[291,680],
    [369,530],[374,547],[465,549],[483,606],[438,655],[469,657],[515,687],
    [569,75],[625,205],[684,209],[678,347],[617,350],[673,423],[599,489],[676,574],[704,641]];
  for(const [i,[px,py]] of windTufts.entries()){
    const [x,y]=P(px,py),w=25+(i*13)%17,h=w*.78,box=rect(x-w/2,y-h,w,h);
    const surface=terrainSurface(l,{x,y});
    if(!['top','ground'].includes(surface.kind))continue;
    if(l.villagePaths.some(p=>p.points.some(([xx,yy],j)=>{if(!j)return false;const [ax,ay]=p.points[j-1],dx=xx-ax,dy=yy-ay,t=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy||1)));return Math.hypot(x-ax-t*dx,y-ay-t*dy)<p.width*.55+w*.5;})))continue;
    if(reserve('ambient',box))l.ambient.push({x,y,w,h,box,name:'grass',windStrength:.079+(i%3)*.011});
  }
  // Lived-in corners, grouped by the purpose of each property. Most are
  // small decorative sprites, not new collider obstacles or loot locations.
  const townPathNear=(x,y,r=0)=>l.roadBlocked(rect(x-r,y-r,2*r,2*r),29)||l.villagePaths.some(p=>p.points.some(([xx,yy],j)=>{
    if(!j)return false;const [ax,ay]=p.points[j-1],dx=xx-ax,dy=yy-ay,t=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy||1)));
    return Math.hypot(x-ax-t*dx,y-ay-t*dy)<p.width*.55+r;
  }));
  function detailAt(name,x,y,w,h,group,allowPaving=false){
    const box=rect(x-w/2-2,y-h-2,w+4,h+4);
    if(box.x<13||box.y<14||box.x+box.w>l.size-14||box.y+box.h>l.size-14)return false;
    if(!allowPaving&&townPathNear(x,y,w*.55))return false;
    if(terrainSurface(l,{x,y}).kind!=='ground'||!reserve('ambient',box))return false;
    l.ambient.push({name,x,y,w,h,box,decorGroup:group,...(name==='grass'?{windStrength:.075}:{})});
    return true;
  }
  // Alternate a closed, tiny decorative object with softer foliage around
  // the barn's loading corner, kitchen gardens and the guild/market margin.
  // Search only a few hand-picked neighbouring spots, never a distant field.
  function detailNear(name,x,y,w,h,group,allowPaving=false){
    for(const [dx,dy] of [[0,0],[-13,0],[14,2],[0,16],[-16,15],[17,18],[-22,-11],[23,-10]]){
      if(detailAt(name,x+dx,y+dy,w,h,group,allowPaving))return true;
    }
    return false;
  }
  const groups=[
    ['guild-yard',[
      ['barrel',76,1748,22,28],['crate',97,1751,25,24],['grass',176,1749,23,18],['rock',200,1753,17,12],
      ['grass',231,1719,25,20]]],
    ['market-margin',[
      ['barrel',41,1994,22,28],['grass',32,2010,28,21],['grass',58,2024,25,20],['rock',22,1979,20,13],
      ['grass',22,1886,25,18],['grass',21,1931,21,17],['grass',326,2018,26,20]]],
    ['smithy-yard',[
      ['crate',230,2167,25,23],['barrel',214,2180,23,29],['rock',149,2189,25,17],['grass',168,2192,27,21],
      ['hayBale',109,2251,31,23]]],
    ['kitchen-garden',[
      ['wateringCan',310,2260,20,18],['cabbage',334,2271,23,19],['grass',367,2263,30,23],['rock',312,2300,17,12],
      ['grass',546,2241,27,21],['grass',567,2229,22,17],['cabbage',590,2247,23,20],['grass',711,2218,28,23],
      ['grass',720,2255,24,19],['rock',688,2239,20,14]]],
    ['barn-yard',[
      ['hayBale',831,2244,33,25],['hayBale',860,2235,27,19],['barrel',1026,2371,25,31],['crate',1047,2366,25,24],
      ['wateringCan',1055,2336,19,17],['hayBale',1005,2202,28,22],['grass',872,2199,29,23],['grass',815,2203,25,21],
      ['grass',1036,2258,27,22],['rock',1051,2241,17,12]]],
    ['south-verges',[
      ['grass',451,2467,36,26],['grass',478,2476,28,22],['rock',518,2461,24,17],['grass',587,2464,30,23],
      ['grass',621,2486,31,24],['grass',713,2470,32,25],['rock',746,2486,22,16],['grass',785,2469,36,28],
      ['grass',820,2492,25,20],['grass',879,2469,31,24],['rock',909,2481,24,17],['grass',955,2470,27,22],
      ['grass',1058,2486,30,22],['grass',1116,2454,30,23],['rock',1141,2471,22,16],['grass',1210,2423,25,20]]]
  ];
  for(const [group,items] of groups)for(const [name,x,y,w,h] of items)detailNear(name,x,y,w,h,group,group==='market-margin'&&name==='barrel');
  // Compact garden and storage compositions made with the original modular
  // sprite kit, so the open strip between the houses has some personality.
  // Keep the decorative beds low enough to walk straight over them.
  function microYard(group,x,y,parts){
    const bounds=parts.reduce((b,[name,dx,dy,w,h])=>({l:Math.min(b.l,dx-w/2),r:Math.max(b.r,dx+w/2),t:Math.min(b.t,dy-h),b:Math.max(b.b,dy)}),{l:Infinity,r:-Infinity,t:Infinity,b:-Infinity});
    for(const [dx,dy] of [[0,0],[-14,0],[14,0],[0,-14],[0,14],[-20,18],[20,18],[-28,-15],[28,-15],[-34,10],[34,10]]){
      const cx=x+dx,cy=y+dy,box=rect(cx+bounds.l-3,cy+bounds.t-3,bounds.r-bounds.l+6,bounds.b-bounds.t+6);
      if(box.x<13||box.y<14||box.x+box.w>l.size-14||box.y+box.h>l.size-14||l.reserved.some(q=>l.overlap(q.box,box)))continue;
      if(parts.some(([n,px,py,w,h])=>townPathNear(cx+px,cy+py,w*.55)||terrainSurface(l,{x:cx+px,y:cy+py}).kind!=='ground'))continue;
      l.reserved.push({kind:'ambient',box});
      for(const [name,px,py,w,h] of parts)l.ambient.push({name,x:cx+px,y:cy+py,w,h,box:rect(cx+px-w/2,cy+py-h,w,h),decorGroup:group,ground:name==='soilBed'});
      return true;
    }
    return false;
  }
  microYard('cottage-herbs',665,2188,[['soilBed',0,0,50,27],['cabbage',-15,-4,18,16],['carrot',0,-3,17,19],['cabbage',15,-3,17,15]]);
  microYard('barn-storage',1110,2240,[['hayBale',-10,0,22,18],['hayBale',10,1,22,18]]);
  microYard('garden-tools',800,2245,[['barrel',-9,0,20,25],['wateringCan',12,3,18,16]]);
  microYard('smithy-storage',110,2225,[['barrel',-10,0,22,28],['crate',12,3,25,24]]);
  // Subtle ground-scale flower/earth beds with space between them, not loose
  // evenly spaced rows of props. The little beds never cover the path centre.
  for(const [x,y,rx,ry,kind] of [
    [72,1750,28,18,'yard'],[198,1745,35,23,'flower'],
    [29,1860,17,25,'flower'],[26,1921,18,31,'flower'],[49,2003,33,20,'flower'],[100,2031,30,18,'flower'],
    [160,2192,36,22,'yard'],[306,2267,26,19,'flower'],
    [580,2221,40,26,'flower'],[696,2215,33,20,'flower'],[720,2265,27,19,'flower'],
    [816,2239,36,25,'yard'],[925,2209,36,21,'flower'],[1047,2355,27,23,'yard'],
    [451,2472,42,19,'wild'],[603,2482,49,26,'wild'],[790,2475,55,26,'wild'],
    [930,2485,51,24,'wild'],[1100,2480,41,23,'wild']
  ])if(!townPathNear(x,y,Math.min(rx,ry)*.62))l.villagePlantings.push({x,y,rx,ry,kind});
  return l;
}
// The river is a single authored world-space plan. The exact same sampled
// banks are used by ground art, collision, nav, minimap and moving water.
// All three bridge decks keep their existing horizontal road connections.
function makeRiverPlan(size=VALLEY_SIZE,bridgeYs=VALLEY_BRIDGES,grand=true){
  const grandY=bridgeYs[Math.floor(bridgeYs.length/2)];
  const anchors=[
    [0,2638,142],[220,2510,151],[415,2345,169],[610,2335,140],
    [770,2505,110],[930,2505,110],
    [1110,2680,153],[1330,2670,177],[1550,2395,145],
    [grand?1680:1720,grand?2320:2505,grand?250:110],[grand?1920:1880,grand?2320:2505,grand?250:110],
    [2090,2420,163],[2310,2340,157],[2510,2410,143],
    [2670,2505,110],[2830,2505,110],
    [3010,2365,172],[3250,2250,151],[3460,2420,148],[size,2480,137]
  ];
  const smooth=t=>t*t*(3-2*t);
  function at(y){
    let i=1;while(i<anchors.length-1&&y>anchors[i][0])i++;
    const [ay,ax,aw]=anchors[i-1],[by,bx,bw]=anchors[i],t=smooth(Math.max(0,Math.min(1,(y-ay)/(by-ay))));
    const x=ax+(bx-ax)*t,w=aw+(bw-aw)*t;
    const edgeFade=Math.min(1,Math.max(0,Math.min(...bridgeYs.map(b=>Math.abs(b-y)-(grand&&b===grandY?120:80)))/90));
    // Different left/right bank contours, with restrained small-scale bends.
    // The two broad scour pockets immediately downstream of the grand
    // bridge wrap the actual shoreline around its outer foundation feet.
    // They taper into the original river, and leave the deck's center and
    // the other crossings exactly where they were.
    const clamp=v=>Math.max(0,Math.min(1,v));
    const off=y-grandY,scour=grand?smooth(clamp((off-42)/45))*(1-smooth(clamp((off-118)/76))):0;
    const left=x-w/2+edgeFade*(3.3*Math.sin(y*.024)+2.4*Math.sin(y*.011+.7))-35*scour;
    const right=x+w/2+edgeFade*(4.4*Math.sin(y*.018+2)+2*Math.sin(y*.039))+40*scour;
    return {y,left,right};
  }
  const decks=bridgeYs.map(y=>{
    const major=grand&&y===grandY,bank=at(y),half=major?58:42,walkHalf=major?30:32;
    const artW=bank.right-bank.left+(major?112:36),x=(bank.left+bank.right)/2;
    return {y,left:bank.left,right:bank.right,half,walkHalf,major,artW,
      westMouth:x-artW/2,eastMouth:x+artW/2,
      ...(major?{entrance:{x0:VALLEY_CENTER+182,x1:x-artW/2+12,y,half:39,railStart:VALLEY_CENTER+198,railEnd:x-artW/2,railBack:-40,railFront:37},eastLanding:{railStart:x+artW/2,railEnd:x+artW/2+118,half:39,railBack:-40,railFront:37}}:{})};
  });
  const ys=new Set([0,size,...anchors.map(a=>a[0]),...decks.flatMap(d=>[d.y-d.half,d.y,d.y+d.half])]);
  for(let y=0;y<size;y+=12)ys.add(y);
  const rows=[...ys].sort((a,b)=>a-b).map(at);
  const segments=[];let start=0;
  for(const d of decks){segments.push({a:start,b:d.y-d.half});start=d.y+d.half;}
  segments.push({a:start,b:size});
  const bodies=[];
  for(let i=1;i<rows.length;i++){
    const a=rows[i-1],b=rows[i],ym=(a.y+b.y)/2;
    if(decks.some(d=>Math.abs(ym-d.y)<d.half))continue;
    const left=Math.min(a.left,b.left),right=Math.max(a.right,b.right);
    bodies.push([left,a.y,right-left,b.y-a.y]);
  }
  // Two low parapet colliders per bridge keep the feet on the visible
  // deck without blocking either approach or creating a gap in the ravine.
  for(const d of decks){const margin=d.major?34:12,w=d.right-d.left+margin*2,x=d.left-margin;
    bodies.push([x,d.y-d.half,w,d.half-d.walkHalf],[x,d.y+d.walkHalf,w,d.half-d.walkHalf]);}
  // The new continuous low walls are solid along the land approach too.
  // Stop at the existing parapet colliders, leaving the central gate open.
  for(const d of decks)if(d.major&&d.entrance){
    const e=d.entrance,x=e.railStart,w=d.left-34-x;
    bodies.push([x,d.y+e.railBack-5,w,13],[x,d.y+e.railFront-5,w,13]);
    const east=d.eastLanding,ex=d.right+34,ew=east.railEnd-ex;
    bodies.push([ex,d.y+east.railBack-5,ew,13],[ex,d.y+east.railFront-5,ew,13]);
  }
  const poly=rows.map(r=>[r.left,r.y]).concat(rows.slice().reverse().map(r=>[r.right,r.y]));
  // The collision contour remains the cliff TOP. The lower, narrower water
  // surface uses its own sampled outline inside it; this is visual depth,
  // not a new walkable strip or a new falling mechanic.
  const waterRows=rows.map((r,i)=>{
    const y=r.y,d=Math.min(...bridgeYs.map(b=>Math.abs(b-y)));
    const bridgeT=.62+.38*smooth(Math.max(0,Math.min(1,(d-48)/100)));
    const bump=(c,w)=>Math.exp(-Math.pow((y-c)/w,2)); 
    let leftFace=(20+8*Math.sin(y*.010+1)+5*Math.sin(y*.039)+3*Math.sin(y*.091)+15*bump(399,105)+16*bump(1410,120)+17*bump(3100,90))*bridgeT;
    let rightFace=(22+9*Math.sin(y*.009+3)+5*Math.sin(y*.047+1)+3*Math.sin(y*.107)+18*bump(1140,100)+15*bump(2320,100)+14*bump(3420,75))*bridgeT;
    const limit=(r.right-r.left-49)/(leftFace+rightFace);
    if(limit<1){leftFace*=limit;rightFace*=limit;}
    return {y,left:r.left+leftFace,right:r.right-rightFace};
  });
  const floor={rows:waterRows};
  // Deliberately spaced, authored obstacles. The river is already solid, so
  // these need no new colliders or AI navigation rules.
  const rocks=[];
  for(const [y,t,w,h,companion] of [[228,.39,37,29,true],[472,.67,45,36,false],[673,.49,33,27,true],[1091,.56,43,35,true],[1355,.39,53,40,true],[1559,.63,38,27,false],[2012,.44,37,28,true],[2264,.61,52,40,true],[2478,.39,32,25,false],[2965,.55,48,38,true],[3215,.43,43,32,true],[3438,.63,38,31,false]]){
    const row=riverBankAt(floor,y),width=row.right-row.left;
    const ww=Math.min(w,width-10),x=row.left+ww/2+5+(width-ww-10)*t;
    rocks.push({x,y,w:ww,h:h*ww/w,kind:'boulder'});
    if(companion){const yy=y+21,rr=riverBankAt(floor,yy),sw=Math.min(w*.53,rr.right-rr.left-10),margin=sw/2+4,xx=Math.max(rr.left+margin,Math.min(rr.right-margin,x+(t<.5?17:-17)));rocks.push({x:xx,y:yy,w:sw,h:h*.53,kind:'stone'});}
  }
  for(const [y,t] of [[584,.41],[1440,.62],[2374,.50],[3320,.42]]){
    const row=riverBankAt(floor,y),w=Math.min(53,row.right-row.left-12),x=row.left+w/2+6+(row.right-row.left-w-12)*t;
    rocks.push({x,y,w,h:w*.67,kind:'log'});
  }
  // A small number of intentionally composed riverbank scenes: quiet
  // lily coves, fallen woodland, flow-carved scree and mystical flower banks.
  const bankScenes=[],bankDecor=[];
  if(grand){
    const scenes=[[295,-1,'lily'],[415,1,'moss'],[555,-1,'fallen'],[696,1,'flowers'],
      [1030,-1,'scree'],[1182,1,'fallen'],[1295,-1,'lily'],[1460,1,'moss'],[1560,-1,'flowers'],[1645,1,'flowers'],
      [1958,-1,'moss'],[2050,1,'lily'],[2180,-1,'scree'],[2410,1,'moss'],[2570,-1,'fallen'],
      [2895,1,'flowers'],[3075,-1,'lily'],[3245,1,'scree'],[3440,-1,'moss']];
    let n=0;
    const makePoint=(y,side,offset,base=rows)=>{
      const b=riverBankAt({rows:base},y);return (side<0?b.left:b.right)+side*offset;
    };
    function fitWater(y,side,w,h,kind){
      const samples=[y-h*.56,y,y+h*.56].map(yy=>riverBankAt(floor,yy));
      const l=Math.max(...samples.map(r=>r.left))+w/2+4,r=Math.min(...samples.map(r=>r.right))-w/2-4;
      if(r<l)return;
      const x=side<0?l:r;
      if(rocks.some(p=>Math.hypot(p.x-x,p.y-y)<(w+p.w)*.40+6)||bankDecor.some(p=>p.water&&Math.hypot(p.x-x,p.y-y)<(p.w+w)*.42+4))return;
      bankDecor.push({kind,x,y,w,h,side,water:true,phase:n++*1.73});
    }
    for(const [y,side,kind] of scenes){
      const x=makePoint(y,side,3);
      if(decks.some(d=>Math.abs(d.y-y)<(d.major?145:105)))continue;
      bankScenes.push({x,y,side,kind,phase:n++*1.73});
      const grassCount=kind==='flowers'?6:kind==='scree'?2:4;
      // The deep river edge is already unwalkable; these rooted plants
      // hug the lip. No new solid collision or hiding mechanic.
      for(let i=0;i<grassCount;i++){
        const yy=y-20+i*9+Math.sin(i*2.7+y)*5,w=18+(i*7%14)+(kind==='flowers'?6:0);
        const xx=makePoint(yy,side,5+(i%3)*6);
        bankDecor.push({kind:'grass',x:xx,y:yy,w,h:w*.82,side,phase:n++*1.73});
      }
      if(kind==='lily'||kind==='moss'||kind==='flowers'){
        fitWater(y-9,side,kind==='lily'?27:22,kind==='lily'?21:17,'lilies');fitWater(y+17,side,kind==='lily'?22:18,kind==='lily'?17:14,'lilies');
        if(kind==='lily')fitWater(y+40,side,25,19,'lilies');
      }
      if(kind==='scree'||kind==='fallen'){
        const top=makePoint(y,side,0),bottom=makePoint(y,side,0,waterRows);
        const w=kind==='scree'?43:64;
        bankDecor.push({kind:kind==='scree'?'ledgeRock':'edgeLog',x:top+(bottom-top)*.48,y:y+4,w,h:w*(kind==='scree'?.70:.63),side,phase:n++*1.73});
        fitWater(y+22,side,24,17,'rubble');fitWater(y+39,side,17,13,'rubble');fitWater(y-19,side,16,12,'rubble');
      }
    }
  }
  return {rows,waterRows,poly,decks,segments,bodies,rocks,bankScenes,bankDecor};
}
function riverBankAt(plan,y){
  const rows=plan.rows;
  if(y<=rows[0].y)return rows[0];if(y>=rows[rows.length-1].y)return rows[rows.length-1];
  let lo=0,hi=rows.length-1;
  while(hi-lo>1){const m=(lo+hi)>>1;if(rows[m].y<=y)lo=m;else hi=m;}
  const a=rows[lo],b=rows[hi],t=(y-a.y)/(b.y-a.y);
  return {y,left:a.left+(b.left-a.left)*t,right:a.right+(b.right-a.right)*t};
}
function riverOverlaps(plan,box,margin=0){
  const y0=box.y-margin,y1=box.y+box.h+margin,x0=box.x-margin,x1=box.x+box.w+margin;
  const a=riverBankAt(plan,y0),b=riverBankAt(plan,y1);
  let left=Math.min(a.left,b.left),right=Math.max(a.right,b.right);
  for(const r of plan.rows){if(r.y<y0)continue;if(r.y>y1)break;left=Math.min(left,r.left);right=Math.max(right,r.right);}
  return x0<right&&x1>left;
}
// A hand-authored castle, not another randomized landmark scatter. Install
// after the procedural valley and Emberbrook so all other regions stay put.
function installMosswatchCastle(l){
  const rect=(x,y,w,h)=>({x,y,w,h}),chestBox=c=>rect(c.x-19,c.y-26,38,43),coverBox=c=>rect(c.x-10,c.y-27,c.w+20,c.h+37);
  const old=new Set([...l.landmarks.filter(p=>p.region==='ruins').map(p=>JSON.stringify(p.box)),...l.outerChests.filter(c=>c.region==='ruins').map(c=>JSON.stringify(chestBox(c)))]);
  const court={x:390,y:2505,w:800,h:735},approach={x:745,y:3175,w:520,h:120},entryBend={x:1140,y:3000,w:205,h:275};
  const clear=b=>[court,approach,entryBend].some(a=>l.overlap(a,b));
  l.reserved=l.reserved.filter(r=>!old.has(JSON.stringify(r.box))&&(!['tree','cover','ambient'].includes(r.kind)||!clear(r.box)));
  l.landmarks=l.landmarks.filter(p=>p.region!=='ruins');
  l.outerChests=l.outerChests.filter(c=>c.region!=='ruins');
  l.trees=l.trees.filter(t=>!clear(t.box));l.covers=l.covers.filter(c=>!clear(coverBox(c)));l.ambient=l.ambient.filter(a=>!clear(a.box));
  l.trails=l.trails.filter(t=>!(t.points[0][0]===1280&&t.points[0][1]===2700)&&!(t.points[0][0]===830&&t.points[0][1]===3000));
  const spec=l.mosswatch={gate:{x:800,y:3140},center:{x:800,y:2895},
    outline:[[510,2740],[590,2695],[725,2705],[857,2689],[1000,2707],[1090,2760],[1108,2895],[1100,3050],[1040,3150],[910,3168],[770,3170],[620,3160],[500,3110],[476,2980],[490,2830]],
    paths:[
      {width:50,points:[[1360,3000],[1289,3040],[1235,3100],[1170,3190],[1080,3240],[956,3250],[847,3230],[800,3192],[800,3140],[800,3020],[800,2900]],fadeStart:45},
      {width:36,points:[[800,2890],[746,2840],[709,2780],[682,2730],[653,2660],[610,2615]],fadeEnd:58},
      {width:37,points:[[800,2900],[858,2960],[924,3020],[1000,3055],[1080,3055],[1160,3065]],fadeEnd:60}
    ],exit:{x:682,y:2710},chests:[]};
  const reserve=(kind,box)=>{if(l.reserved.some(p=>l.overlap(p.box,box))||l.roadBlocked(box,10)||riverOverlaps(l.riverPlan,box,8))return false;l.reserved.push({kind,box});return true;};
  const prop=(name,x,y,w,h,bodies,required=true)=>{
    const box=rect(x-w/2-2,y-h-2,w+4,h+4);
    const reservation=name==='castleGate'?rect(x-w/2-2,y-35,w+4,39):box;
    if(!reserve('landmark',reservation)){if(required)throw Error('Mosswatch overlap '+name+' '+x+','+y);return false;}
    l.landmarks.push({name,x,y,w,h,box,bodies,region:'ruins',castle:true});return true;
  };
  const wall=(name,x,y,w,h)=>prop(name,x,y,w,h,[[x-w*.44,y-23,w*.88,23]]);
  // The actual portal aperture is open. The two stone wings have independent
  // collision boxes, leaving a 64-unit passage through the painted gate.
  prop('castleGate',800,3140,340,278,[[625,3108,143,34],[832,3108,146,34]]);
  // The actual masonry joins overlap by several units, even before adding
  // any hero/AI collision radius. Only the 64-unit doorway is a passage.
  prop('castleWall',553,3140,145,81,[[488,3115,145,25]]);
  prop('castleWall',1048,3140,145,81,[[973,3115,145,25]]);
  spec.seamRubble=[{x:625,y:3141,w:34,h:22},{x:977,y:3141,w:34,h:22}];
  wall('castleWall',800,2757,218,122);
  prop('castleCorner',555,2828,180,137,[[479,2783,37,43],[516,2809,108,19]]);
  prop('castleCorner',1045,2828,180,137,[[969,2809,112,19],[1081,2783,37,45]]);
  // Side wall feet run north/south, unlike the front-facing masonry.
  prop('castleSideWest',506,2995,78,163,[[508,2870,26,38],[496,2907,27,42],[485,2948,28,47]]);
  prop('castleSideEast',1094,2996,70,164,[[1075,2871,26,38],[1086,2908,28,42],[1097,2949,27,47]]);
  // The broken sides leave a navigable breach below each wall.
  prop('castleRubble',651,2938,80,54,[[624,2919,51,19]]);
  prop('castleRubble',933,2950,72,48,[[909,2933,48,17]]);
  prop('castleRubble',697,3053,96,55,[[665,3035,64,18]]);
  prop('castleRubble',913,3085,68,44,[[892,3070,42,15]]);
  // A pair of broken rune sentinels by the inner court, not on the doorway.
  prop('castleRune',685,2857,58,87,[[665,2839,40,18]]);
  prop('castleRune',915,2857,58,87,[[895,2839,40,18]]);
  prop('castleCorner',480,2699,136,104,[[426,2678,29,21],[454,2683,81,16]],false);
  prop('castleCorner',1130,2705,137,105,[[1075,2690,81,15],[1156,2681,25,24]],false);
  // Fallen timber, debris and luminous mineral growth sit at collapsed walls.
  for(const [name,x,y,w,h,fw,fh] of [
    ['mossLog',564,2910,93,63,71,20],['mossLog',1035,3061,86,57,65,20],['mossLog',705,2670,89,61,64,20],
    ['crystals',609,3027,45,34,0,0],['crystals',1010,2948,46,35,0,0],['crystals',846,2803,46,35,0,0],
    ['crystals',618,3205,38,29,0,0],['crystals',1152,2815,51,39,0,0]
  ])prop(name,x,y,w,h,fw?[[x-fw/2,y-fh,fw,fh]]:[],false);
  for(const [x,y] of [[800,2804],[585,2965],[1005,2875],[1024,3020],[558,3205],[1095,3186],[780,2596]]){
    const c={x,y,region:'ruins'};if(!reserve('chest',chestBox(c)))throw Error('Mosswatch chest overlap '+x+','+y);
    l.outerChests.push(c);spec.chests.push(c);
  }
  // Organically clustered regrowth around the walls and the two breach routes.
  const tree=(x,y,name,w)=>{const h=w*(name==='pine'?206/142:207/200),box=rect(x-w/2,y+23-h,w,h);if(!l.overlap(box,rect(630,2862,340,280))&&reserve('tree',box))l.trees.push({x,y,name,w,h,box});};
  const cover=(x,y,kind,w,h)=>{const c={x:x-w/2,y:y-h/2,w,h,kind,shape:'ellipse'};if(reserve('cover',coverBox(c)))l.covers.push(c);};
  for(const [x,y,name,w] of [[432,2670,'pine',90],[580,2630,'pine',98],[845,2600,'oak',102],[1000,2640,'pine',84],[1160,2640,'pine',96],[430,2835,'oak',98],[390,2970,'pine',97],[420,3120,'pine',87],[1198,2880,'oak',94],[1188,2980,'pine',85],[480,3270,'oak',93],[650,3320,'pine',92],[1010,3375,'pine',80],[1190,3310,'oak',89]])tree(x,y,name,w);
  const hides=[[437,2750],[610,2708],[775,2640],[910,2664],[1148,2736],[422,2910],[475,3045],[573,3073],[1028,2886],[1135,2914],[1167,3019],[1144,3145],[505,3200],[635,3270],[725,3210],[934,3180],[1101,3290],[840,3325],[401,3250],[560,2807],[1120,2870],[1310,3160]];
  for(const [i,[x,y]] of hides.entries())cover(x,y,i%3?'bush':'grass',i%3?58:70,i%3?43:48);
  for(const [x,y,w,h] of [[742,2920,44,32],[860,2920,44,32],[850,3010,44,32],[565,3044,46,34],[1040,3062,46,34],[468,3060,46,34],[1168,3030,48,36],[724,2665,45,33],[642,3202,56,41],[972,3205,54,38]])cover(x,y,'fern',w,h);
  // Non-solid, low regrowth deliberately overlaps the foot of the wall
  // masonry, as moss and roots would on an actual derelict castle.
  spec.plants=[[500,2836,86],[610,2834,66],[755,2762,69],[872,2766,74],[1000,2836,83],[1102,2842,75],[482,2945,70],[528,2983,62],[1098,2960,75],[1125,2984,68],[541,3136,78],[618,3144,72],[983,3147,80],[1074,3145,72],[673,2943,59],[936,2955,56],[687,3055,67],[924,3093,57],[459,3086,67],[1145,3103,68],[585,2706,70],[963,2704,72]].map(([x,y,w],i)=>({x,y,w,h:w*.65,phase:i*1.91}));
  // Low moss, scattered fallen chips and ferns at cracks: tightly grouped,
  // never in a straight line or over the painted walkable doorway.
  const roots=[[477,2854],[544,3001],[592,3070],[649,3182],[976,3180],[1030,3170],[1100,3008],[1148,2846],[720,2772],[880,2780],[575,2730],[421,2695],[955,2640],[529,3200],[1120,3090],[620,3318],[1232,2995]];
  for(const [i,[cx,cy]] of roots.entries())for(let j=0;j<7;j++){
    const a=j*2.39996+i*.78,d=5+j*7,x=cx+Math.cos(a)*d,y=cy+Math.sin(a)*d,name=(i+j)%3?'grass':'rock',w=15+(i*7+j*3)%15,h=w*(name==='rock'?141/206:177/206),box=rect(x-w/2,y-h,w,h);
    if(reserve('ambient',box))l.ambient.push({x,y,name,w,h,box,windStrength:name==='grass'?.025:0});
  }
  // Protect the dense mossy border but leave a clear entrance and several
  // routes around the perimeter; actual collision comes from the props.
  return l;
}
// The ruined keep is the heart of a larger, once-inhabited realm. This
// is a local world-dressing pass, not a second procedural map.
function extendMosswatchRealm(l){
  const z=l.regions.find(p=>p.id==='ruins'),core={x:z.x,y:z.y,rx:z.rx,ry:z.ry};
  Object.assign(z,{x:605,y:3095,rx:755,ry:690,shape:'squircle',core});
  const rect=(x,y,w,h)=>({x,y,w,h}),cbox=c=>rect(c.x-10,c.y-27,c.w+20,c.h+37);
  const oldKeep=rect(390,2505,800,735);
  const spec=l.mosswatch.realm={paths:[
    {width:39,points:[[800,3192],[722,3246],[610,3291],[495,3308],[386,3279],[285,3229],[227,3130],[250,3025],[272,2910],[277,2800],[302,2705],[340,2645],[425,2598],[510,2600],[610,2615]],fadeStart:22,fadeEnd:36},
    {width:30,points:[[495,3308],[455,3380],[406,3458],[321,3500],[250,3530]],fadeEnd:55},
    {width:34,points:[[1080,3240],[1120,3320],[1114,3393],[1078,3464],[1010,3507],[890,3520],[790,3500],[690,3470]],fadeStart:28,fadeEnd:38},
    {width:25,points:[[277,2800],[240,2867],[208,2894],[195,2887]],fadeEnd:15},
    {width:24,points:[[250,3025],[276,3044],[273,3029]],fadeEnd:12},
    {width:24,points:[[227,3130],[201,3195],[165,3208]],fadeEnd:14},
    {width:25,points:[[406,3458],[359,3470],[334,3460]],fadeEnd:15},
    {width:24,points:[[1114,3393],[1145,3433],[1145,3422]],fadeEnd:14},
    {width:23,points:[[340,2645],[270,2680],[198,2668]],fadeEnd:16}
  ],yards:[],plants:[],props:[],decals:[]};
  const pad=(b,n)=>rect(b.x-n,b.y-n,b.w+2*n,b.h+2*n);
  function eraseWild(box){
    const remove=r=>['tree','cover','ambient'].includes(r.kind)&&l.overlap(r.box,box)&&!l.overlap(r.box,oldKeep);
    l.reserved=l.reserved.filter(r=>!remove(r));
    l.trees=l.trees.filter(t=>!(l.overlap(t.box,box)&&!l.overlap(t.box,oldKeep)));
    l.covers=l.covers.filter(c=>!(l.overlap(cbox(c),box)&&!l.overlap(cbox(c),oldKeep)));
    l.ambient=l.ambient.filter(a=>!(l.overlap(a.box,box)&&!l.overlap(a.box,oldKeep)));
  }
  const inMap=b=>b.x>=12&&b.y>=2475&&b.x+b.w<=l.size-12&&b.y+b.h<=l.size-12;
  const reserve=(kind,b,clear=false)=>{
    if(!inMap(b)||l.roadBlocked(b,15)||riverOverlaps(l.riverPlan,b,10))return false;
    // Reject authored geometry and protected castle scenery before pruning
    // any wild plants; a skipped optional prop must not leave a bare hole.
    if(clear){
      if(l.reserved.some(r=>l.overlap(r.box,b)&&(!['tree','cover','ambient'].includes(r.kind)||l.overlap(r.box,oldKeep))))return false;
      eraseWild(pad(b,7));
    }
    if(l.reserved.some(r=>l.overlap(r.box,b)))return false;l.reserved.push({kind,box:b});return true;
  };
  // Clear a narrow planned corridor along the outward trails, not the
  // existing castle garden or the approved village.
  for(const p of spec.paths)for(let i=1;i<p.points.length;i++){
    const [a,b]=p.points.slice(i-1,i+1),n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/24));
    for(let j=0;j<=n;j++){const f=j/n,x=a[0]+(b[0]-a[0])*f,y=a[1]+(b[1]-a[1])*f,r=p.width*.5+14;eraseWild(rect(x-r,y-r,r*2,r*2));}
  }
  const prop=(name,x,y,w,h,footW,footH,group,required=false)=>{
    const box=rect(x-w/2-3,y-h-3,w+6,h+6);
    if(!reserve('landmark',box,true)){if(required)throw Error('Mosswatch realm overlap '+name+' '+x+','+y);return false;}
    const bodies=footW?[[x-footW/2,y-footH,footW,footH]]:[];
    const p={name,x,y,w,h,box,bodies,region:'ruins',castle:true,outskirts:group};
    l.landmarks.push(p);spec.props.push(p);
    if(name==='ruinCottage'||name==='ruinGuardhouse'||name==='ruinShrine')spec.yards.push({x,y:y-3,rx:w*.68,ry:Math.max(28,h*.30)});
    return true;
  };
  // One old road through the deserted outer village, with distinct ruins
  // facing its stone tracks and one decayed guardhouse on the approach.
  const buildings=[
    ['ruinGuardhouse',235,2660,153,131,117,43,'north-road',true],
    ['ruinCottage',181,2879,158,121,118,39,'west-hamlet',true],
    ['ruinGuardhouse',305,3021,132,113,98,36,'west-hamlet',true],
    ['ruinCottage',153,3200,137,104,101,32,'west-hamlet',true],
    ['ruinCottage',321,3452,157,120,115,37,'south-ward',true],
    ['ruinGuardhouse',1182,3414,151,129,111,39,'east-watch',true],
    ['ruinShrine',695,3465,74,96,39,23,'south-ward',true],
    ['ruinShrine',414,2610,61,79,31,20,'north-road',false]
  ];
  for(const p of buildings)prop(...p);
  // The six homesteads remain at the exact approved foundations. Give each
  // a distinct silhouette; artVariant is only a rendering override and never
  // changes collision, AI navigation, cover or the old door connections.
  const variations={
    '305,3021':{artVariant:'ruinChapel',artW:101,artH:147},
    '153,3200':{artVariant:'ruinRoofless',artW:137,artH:76},
    '321,3452':{artVariant:'ruinForge',artW:157,artH:118},
    '1182,3414':{artVariant:'ruinMill',artW:151,artH:104}
  };
  for(const p of spec.props)if(variations[p.x+','+p.y])Object.assign(p,variations[p.x+','+p.y]);

  // Scattered ruins belong to a recognizable collapsed outer wall and
  // the former homestead yards. Scale and orientation vary by location.
  for(const p of [
    ['castleWall',86,2684,90,51,76,19,'north-road'],
    ['castleCorner',345,2790,72,55,56,19,'north-road'],
    ['castleRubble',105,2945,72,47,49,17,'west-hamlet'],
    ['castleRubble',330,3090,70,46,48,17,'west-hamlet'],
    ['castleSideWest',60,3090,47,106,23,63,'west-hamlet'],
    ['castleWall',63,3310,88,50,73,18,'west-hamlet'],
    ['castleRubble',260,3278,65,43,43,15,'west-hamlet'],
    ['castleCorner',144,3430,157,121,120,23,'south-ward'],
    ['castleWall',514,3506,144,82,124,22,'south-ward'],
    ['castleRubble',420,3576,70,46,50,17,'south-ward'],
    ['castleWall',848,3575,128,72,109,20,'south-ward'],
    ['castleCorner',1040,3560,130,100,98,22,'east-watch'],
    ['castleRubble',1188,3495,58,38,38,16,'east-watch'],
    ['castleWall',1200,2590,120,68,100,20,'north-road'],
    ['crystals',95,2718,35,26,0,0,'west-hamlet'],
    ['crystals',590,3553,40,30,0,0,'south-ward'],
    ['crystals',1112,3450,40,30,0,0,'east-watch'],
    ['ruinDeadOak',70,2595,94,83,25,20,'north-road'],
    ['ruinDeadOak',179,3055,93,76,25,20,'west-hamlet'],
    ['ruinDeadOak',65,3540,84,78,23,20,'south-ward'],
    ['ruinDeadOak',650,3580,100,82,27,21,'south-ward'],
    ['ruinDeadOak',970,3445,133,108,33,25,'east-watch'],
    ['ruinDeadOak',1250,2810,120,98,28,24,'east-edge'],
    ['castleRubble',328,3340,73,48,48,17,'south-ward'],['ruinShrine',494,3378,55,72,27,19,'south-ward'],['castleRubble',935,3546,67,44,45,17,'south-ward']
  ])prop(...p);
  // Dark foliage closes the map edges and frames the ruins. Existing
  // living trees are retained and only graded into the regional palette.
  const tree=(x,y,name,w)=>{const h=w*(name==='pine'?206/142:207/200),box=rect(x-w/2,y+23-h,w,h);if(reserve('tree',box))l.trees.push({x,y,name,w,h,box});};
  for(const q of [[65,2745,'pine',90],[66,2970,'pine',92],[60,3310,'pine',99],[90,3545,'pine',96],[200,3580,'oak',104],[355,3580,'pine',87],[730,3590,'pine',98],[1150,3580,'oak',90],[1250,3325,'pine',94],[1260,2710,'pine',84],[1030,2545,'pine',91],[510,2558,'pine',94]])tree(...q);
  const hides=[[105,2730],[326,2730],[96,2848],[217,2940],[348,2950],[88,3144],[356,3165],[220,3300],[124,3500],[350,3510],[533,3438],[669,3540],[791,3460],[972,3520],[1220,3538],[1248,3340],[1200,2700],[1128,2580]];
  for(const [i,[x,y]] of hides.entries()){
    const w=52+i%3*8,h=36+i%3*5,c={x:x-w/2,y:y-h/2,w,h,kind:'fern',shape:'ellipse'};
    if(reserve('cover',cbox(c)))l.covers.push(c);
  }
  // Trailing ferns/ivy root against the actual broken house or masonry
  // bases rather than landing in the middle of a walkable path.
  for(const [i,p] of spec.props.entries())if(p.name!=='crystals'){
    for(const [dx,dy,k] of [[-.35,1,.46],[.40,4,.37]]){
      const x=p.x+p.w*dx,y=p.y+dy,w=Math.max(30,p.w*k);
      if(inMap(rect(x-w/2,y-w*.62,w,w*.66))&&!l.roadBlocked(rect(x-w/2,y-w*.62,w,w*.66),5))spec.plants.push({x,y,w,h:w*.65,phase:i*1.67+dx});
    }
  }
  // A few weathered chips and small ground moss at the feet of ruins;
  // never distributed uniformly through the forest or across the road.
  const roots=spec.props.filter(p=>p.name!=='crystals').flatMap(p=>[[p.x-p.w*.53,p.y+8],[p.x+p.w*.53,p.y+17]]);
  for(const [i,[x0,y0]] of roots.entries())for(let j=0;j<3;j++){
    const a=i*1.87+j*2.39996,x=x0+Math.cos(a)*(9+j*10),y=y0+Math.sin(a)*(9+j*10),name=(i+j)%3?'grass':'rock',w=14+(i*5+j*7)%13,h=w*(name==='rock'?141/206:177/206),box=rect(x-w/2,y-h,w,h);
    if(reserve('ambient',box))l.ambient.push({x,y,name,w,h,box,windStrength:name==='grass'?.025:0});
  }
  // A ground-only decoration layer, baked into the terrain rather than
  // adding hundreds of live scene objects or changing foot collision.
  // Place detail in natural clusters around structures, under old trees
  // and at the edges of eroded tracks. Keep the main road and other biomes clean.
  let seed=456071;
  const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  const mix=a=>a[Math.floor(rand()*a.length)],vary=(a,b)=>a+(b-a)*rand();
  const floor=(name,x,y,w,alpha=1,angle=0)=>{
    if(x<8||x>1380||y<2560||y>3595||valleyRegionAt({x,y},l.regions)?.id!=='ruins')return;
    if(l.roadBlocked(rect(x-w*.29,y-w*.18,w*.58,w*.36),29))return;
    spec.decals.push({name,x,y,w,alpha,angle});
  };
  // Individual courtyards tell the story of each former occupation.
  for(const p of spec.props){
    if(p.name==='crystals')continue;
    const house=['ruinCottage','ruinGuardhouse'].includes(p.name),wood=['ruinForge','ruinMill'].includes(p.artVariant);
    const rubble=p.name.startsWith('castle')||p.artVariant==='ruinRoofless';
    const palette=house?(wood?['boards','slate','roots','leaves']:['paving','cobbles','masonry','slate','moss']):rubble?['slate','masonry','moss','paving']:['roots','leaves','moss','mushrooms'];
    for(let i=0;i<(house?8:4);i++){
      const sign=i%2?-1:1,dx=sign*vary(.22,.62)*p.w,dy=vary(-9,46),name=mix(palette);
      floor(name,p.x+dx,p.y+dy,vary(34,house?83:65),vary(.70,.96),vary(-.5,.5));
    }
  }
  for(const p of spec.paths){
    let n=0;
    for(let i=1;i<p.points.length;i++){
      const [x0,y0]=p.points[i-1],[x1,y1]=p.points[i],d=Math.hypot(x1-x0,y1-y0),dx=(x1-x0)/d,dy=(y1-y0)/d;
      const count=Math.max(1,Math.floor(d/45));
      for(let j=0;j<count;j++){
        const f=(j+.4)/count,sign=n++%2?-1:1,a=p.width*.5+vary(8,21),x=x0+(x1-x0)*f,y=y0+(y1-y0)*f;
        floor(mix(['slate','moss','leaves','paving','cobbles']),x-dy*a*sign,y+dx*a*sign,vary(30,65),vary(.68,.92),vary(-.8,.8));
        if(rand()<.38)floor(mix(['paving','moss','slate']),x,y,vary(20,40),vary(.50,.75),vary(-.6,.6));
      }
    }
  }
  // Old forest-floor carpets with small satellite flecks: variable spacing,
  // no straight grid and no cover-like objects in the centre of paths.
  const patches=[[62,2780],[135,3020],[76,3220],[104,3470],[298,2770],[375,2698],[356,2880],[369,3165],[416,3355],[273,3560],[532,3372],[634,3508],[744,3565],[916,3420],[1064,3500],[1240,3440],[1222,3180],[1212,2875],[1160,2660],[996,2570],[540,2560],[588,3300],[385,3475],[884,3292]];
  for(const [x,y] of patches){
    floor(mix(['moss','roots','leaves']),x,y,vary(78,124),vary(.68,.87),vary(-.55,.55));
    for(let j=0;j<5;j++){const a=j*2.39996+rand(),d=vary(20,56);floor(mix(['leaves','moss','roots','mushrooms','slate']),x+Math.cos(a)*d,y+Math.sin(a)*d,vary(22,52),vary(.72,.93),vary(-.8,.8));}
  }
  for(const p of l.landmarks.filter(p=>p.castle&&!p.outskirts)){
    for(let i=0;i<2;i++)floor(mix(['slate','moss','paving']),p.x+vary(-.43,.43)*p.w,p.y+vary(1,17),vary(23,51),vary(.55,.78),vary(-.5,.5));
  }
  // Final west-hamlet polish: the old road should read as one continuous
  // route. Thin only this stretch, especially where branch tracks meet
  // the main path, and leave the approved southern/eastern scenery alone.
  const westDetails=[],clamp01=v=>Math.max(0,Math.min(1,v));
  const edgeDistance=d=>{
    let nearest=Infinity;
    for(const path of spec.paths)for(let i=1;i<path.points.length;i++){
      const a=path.points[i-1],b=path.points[i],dx=b[0]-a[0],dy=b[1]-a[1];
      const f=clamp01(((d.x-a[0])*dx+(d.y-a[1])*dy)/(dx*dx+dy*dy));
      nearest=Math.min(nearest,Math.hypot(d.x-a[0]-dx*f,d.y-a[1]-dy*f)-path.width*.34);
    }
    return nearest;
  };
  spec.decals=spec.decals.filter(d=>{
    const strength=clamp01((485-d.x)/125)*clamp01((3370-d.y)/125);
    if(strength<=0)return true;
    const clearance=edgeDistance(d),nearWidth=2*Math.max(0,clearance);
    if(strength>.55&&nearWidth<19)return false;
    d.w=Math.min(d.w*(1-.18*strength),d.w+(Math.min(d.w,nearWidth)-d.w)*strength);
    if(d.w<15)return false;
    d.alpha*=1-.15*strength;
    // Keep individual details visible, not multiple overlapping carpets.
    if(strength>.55&&westDetails.some(q=>Math.hypot(q.x-d.x,(q.y-d.y)*1.25)<(q.w+d.w)*.29))return false;
    westDetails.push(d);
    return true;
  });
  return l;
}
function installWhisperwoodGrove(l){
  const z=l.regions.find(p=>p.id==='grove');Object.assign(z,{x:1360,y:565,rx:910,ry:570,shape:'squircle'});
  const rect=(x,y,w,h)=>({x,y,w,h}),box=(x,y,w,h)=>rect(x-w/2-3,y-h-3,w+6,h+6),cbox=c=>rect(c.x-10,c.y-27,c.w+20,c.h+37);
  const local=b=>valleyRegionAt({x:b.x+b.w/2,y:b.y+b.h/2},[z])?.id==='grove';
  const grove=l.whisperwood={paths:[
    {width:35,points:[[1800,736],[1710,742],[1640,728],[1538,720],[1438,751],[1320,769],[1230,778],[1188,779]]},
    {width:25,points:[[1320,769],[1274,785],[1230,805],[1250,873],[1326,924],[1436,950],[1580,910],[1710,742]]},
    {width:21,points:[[1023,784],[1010,828],[1008,874],[1030,906],[1068,925],[1141,925],[1210,925],[1263,900],[1250,873]]},
    {width:19,points:[[1030,906],[1037,958],[1056,1007],[1118,1038],[1195,1029],[1250,985],[1280,938],[1263,900]]},
    {width:27,points:[[1436,950],[1540,1032],[1652,1070],[1740,1032],[1800,990]]},
    {width:24,points:[[1800,736],[1890,735],[1950,684],[1985,612],[1960,536],[1878,480],[1800,466]]},
    {width:24,points:[[1950,684],[2073,739],[2130,815],[2070,925],[1960,1000],[1800,990]]},
    {width:19,points:[[1800,466],[1745,416],[1735,265],[1703,185],[1620,120],[1480,100],[1300,95],[1110,140],[1000,235],[925,333],[910,455]]},
    {width:28,points:[[1023,784],[970,735],[892,681],[820,634],[765,567],[731,501],[700,458],[691,430]]},
    {width:20,points:[[820,634],[854,618],[870,605],[878,586]]},
    {width:19,points:[[892,681],[960,656],[1008,621],[1014,612]]},
    {width:22,points:[[910,455],[860,451],[790,471],[739,477],[700,458]]},
    {width:25,points:[[1023,784],[950,800],[900,815],[840,840]]},
    {width:20,points:[[840,840],[738,897],[657,900],[569,861],[552,770],[605,689],[645,648],[680,680]]},
    {width:21,points:[[765,567],[730,568],[670,588],[620,596]]},
    {width:19,points:[[1960,536],[2010,452],[2080,362],[2115,267],[2060,185],[1950,151],[1800,155]]}
  ],glades:[[1350,700,151,90],[1130,899,170,130],[1436,950,151,94],[1475,780,105,95],[1930,815,100,80],[1970,680,130,155],[1620,145,128,73],[775,545,195,160],[600,805,160,130],[2050,300,150,155],[1570,1050,143,78]],dressing:[],lanterns:[],props:[],rabbits:[]};
  const removed=new Set([...l.landmarks.filter(p=>p.region==='grove').map(p=>JSON.stringify(p.box)),...l.outerChests.filter(c=>c.region==='grove').map(c=>JSON.stringify(rect(c.x-19,c.y-26,38,43)))]);
  l.landmarks=l.landmarks.filter(p=>p.region!=='grove');l.outerChests=l.outerChests.filter(c=>c.region!=='grove');
  l.trails=l.trails.filter(t=>!(t.points[0][0]===1800&&t.points[0][1]===625));
  const erase=b=>local(b)||l.overlap(b,rect(905,215,880,553))||l.overlap(b,rect(1000,735,270,240));
  const removedSet=new Set();
  for(const [items,getbox] of [[l.trees,t=>t.box],[l.covers,cbox],[l.ambient,a=>a.box]])for(const p of items)if(erase(getbox(p)))removedSet.add(JSON.stringify(getbox(p)));
  l.trees=l.trees.filter(t=>!erase(t.box));l.covers=l.covers.filter(c=>!erase(cbox(c)));l.ambient=l.ambient.filter(a=>!erase(a.box));
  l.reserved=l.reserved.filter(r=>!removed.has(JSON.stringify(r.box))&&!removedSet.has(JSON.stringify(r.box)));
  const B=rect(930,215,830,553.33),P=pts=>pts.map(([x,y])=>[B.x+x*B.w/1536,B.y+y*B.h/1024]);
  const top=P([[270,130],[440,73],[600,50],[760,62],[920,85],[1080,110],[1240,160],[1370,215],[1400,270],[1300,340],[1200,425],[1140,465],[1010,470],[890,500],[810,530],[710,520],[590,475],[460,421],[340,330],[300,230]]);
  const cliff=P([[1450,270],[1530,300],[1510,425],[1470,530],[1490,650],[1485,735],[1390,818],[1270,905],[1155,900],[1100,951],[1000,994],[880,1000],[840,965],[900,880],[1015,800],[1100,730],[1200,670],[1350,560],[1410,430],[1450,350]]);
  const ramp=P([[1175,215],[1280,235],[1390,285],[1330,360],[1260,420],[1310,475],[1260,515],[1150,590],[1030,660],[825,700],[660,730]]);
  function corridor(route,r){
    const sides=[[],[]];for(let i=0;i<route.length;i++){const a=route[Math.max(0,i-1)],b=route[Math.min(route.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy);for(let j=0;j<2;j++){const s=j?1:-1;sides[j].push([route[i][0]+s*dy/d*r,route[i][1]-s*dx/d*r]);}}return sides[0].concat(sides[1].reverse());
  }
  const stair=[[1345,490],[1322,518],[1303,545],[1290,574],[1285,605]],approach=[[1285,605],[1272,635],[1260,675],[1250,715],[1212,750],[1181,790]];
  const hill={id:'whisperwood-sanctuary',artPlate:true,grovePlate:true,height:72,bounds:rect(B.x-105,B.y-105,B.w+210,B.h+210),artBounds:B,softShoulders:105,topPoly:top,cliffPoly:cliff,passages:[{kind:'slope',route:approach,poly:corridor(approach,49)},{kind:'stair',route:stair,poly:corridor(stair,45)},{kind:'ramp',route:ramp,poly:corridor(ramp,32)}]};
  l.terraces.push(hill);grove.hill=hill;
  const pathBlocked=(b,margin=0)=>grove.paths.some(p=>p.points.some((v,i)=>i>0&&crossesBox(...p.points[i-1],...v,{x:b.x-p.width/2-margin,y:b.y-p.width/2-margin,width:b.w+p.width+2*margin,height:b.h+p.width+2*margin})));
  const valid=(b,road=12)=>b.x>=15&&b.y>=12&&b.x+b.w<l.size-15&&b.y+b.h<l.size-15&&!l.roadBlocked(b,road)&&!riverOverlaps(l.riverPlan,b,10)&&!l.reserved.some(r=>l.overlap(r.box,b));
  const reserve=(kind,b,road=12)=>{if(!valid(b,road))return false;l.reserved.push({kind,box:b});return true;};
  const add=(name,x,y,w,h,footW=0,footH=0,opts={})=>{
    const b=box(x,y,w,h);if(!opts.unreserved&&!reserve('landmark',b))return false;
    const p={name,x,y,w,h,box:b,bodies:footW?[[x-footW/2,y-footH,footW,footH]]:[],region:'grove',...opts};l.landmarks.push(p);grove.props.push(p);return p;
  };
  const hero=add('groveSacredTree',1304,435,642,428,0,0,{unreserved:true}); 
  // The wide, painted roots are walkable. Only solid wood at the back and
  // on either side of the luminous hollow collides with the character.
  // Three adjoining bodies leave a generous, open approach to the hollow.
  hero.bodies.push([hero.x-92,hero.y-192,184,49],
    [hero.x-99,hero.y-151,55,47],[hero.x+49,hero.y-151,55,47]);
  hero.frontContactY=hero.y-132;grove.hero=hero;
  // Keep the decorative exclusion around the roots so no random object
  // fills the walkable forecourt. It is not a physics collider.
  l.reserved.push({kind:'landmark',box:rect(hero.x-145,hero.y-70,292,73)});
  for(const [dx,dy] of [[-.32,.55],[-.16,.59],[.21,.61],[.34,.50]])grove.lanterns.push({x:hero.x+dx*hero.w,y:hero.y-dy*hero.h,w:18,h:46,anchor:hero.y});
  // The spring is a continuous painted watercourse: bedrock fissure ->
  // cascades -> deep pool -> narrow outlet -> underground runoff. Coordinates
  // are traced from the original art, including the narrower stream below it.
  const sb=rect(1040,690,220,330),S=(x,y)=>[sb.x+x*sb.w/550,sb.y+y*sb.h/825];
  const trace=[
    [58,380,388],[95,360,382],[130,333,357],[155,310,341],[180,267,309],
    [208,238,285],[235,216,278],[262,203,267],[286,212,267],[317,221,291],
    [341,204,315],[360,152,352],[381,109,365],[401,91,395],[424,115,447],
    [449,140,427],[474,145,388],[493,162,315],[516,175,241],[536,196,271],
    [558,224,291],[581,230,285],[600,212,267],[623,202,252],[647,215,282],
    [671,230,286],[690,220,266],[715,192,246],[740,176,213],[766,158,190],
    [789,151,170]
  ];
  const edges=trace.map(([y,l,r])=>({y:S(0,y)[1],l:S(l,y)[0],r:S(r,y)[0]}));
  const sp={type:'water',spring:true,x:1147,y:854,rx:89,ry:143,
    artBounds:sb,box:sb,poly:edges.map(e=>[e.l,e.y]).concat(edges.slice().reverse().map(e=>[e.r,e.y])),
    flow:edges.map(e=>[(e.l+e.r)/2,e.y]),bodies:[]};
  const bridgeY=925,bridgeHalf=28;
  sp.approaches=[[[1030,906],[1053,917],[1076,925],[1088,925]],[[1194,925],[1213,925],[1235,916],[1263,900]]];
  // Split water bodies only where the deck is actually walkable. All the
  // water above and below it remains physically impassable.
  for(let i=0;i<edges.length-1;i++){
    const a=edges[i],b=edges[i+1],x=Math.min(a.l,b.l),r=Math.max(a.r,b.r);
    for(const [lo,hi] of [[a.y,Math.min(b.y,bridgeY-bridgeHalf)],[Math.max(a.y,bridgeY+bridgeHalf),b.y]])if(hi>lo)sp.bodies.push([x,lo,r-x,hi-lo]);
  }
  l.pools.push(sp);l.reserved.push({kind:'pool',box:sp.box});grove.spring=sp;
  const deck=add('groveFootbridge',1141,bridgeY+33,142,66,0,0,{unreserved:true,waterDeck:true});
  // Solid rock around the source, not a blocking rectangle across the slope.
  sp.bodies.push([1174,699,26,26]);
  // The approved first dwelling stays exactly as it was. House two and
  // the herbalist's shed share a real, continuous raised moss/root bank,
  // with separate collision footprints and accessible door landings.
  const hamlet=grove.hamlet={x:780,y:560,homes:[]};
  const home=(name,x,y,w,h,fw,fh,opts={})=>{
    const p=add(name,x,y,w,h,fw,fh,opts);
    if(!p)throw Error('Whisperwood hamlet overlap '+name+' '+x+','+y);
    hamlet.homes.push(p);return p;
  };
  home('groveBurrowA',680,430,185,123,128,60);
  const rootbank=add('groveRootbank',934,641,360,180,0,0,{frontContactY:583});
  if(!rootbank)throw Error('Whisperwood rootbank overlap');
  hamlet.rootbank=rootbank;hamlet.rootLanding={x:934,y:610,rx:205,ry:68,variant:2,strength:.70};
  home('groveBurrowB',875,585,168,122,126,69,{unreserved:true,compoundPart:true});
  home('groveRootShed',1020,605,116,94,83,47,{unreserved:true,compoundPart:true});
  // The first home's approved terrain apron is unchanged; the other two
  // already contain their connected painted soil, moss and stone steps.
  hamlet.landings=hamlet.homes.slice(0,1).map((p,i)=>({x:p.x,y:p.y+2,rx:p.w*1.09,ry:p.h*.66,variant:i}));

  const arch=add('groveRootArch',620,596,105,87,0,0);
  if(arch)arch.bodies.push([arch.x-48,arch.y-27,24,28],[arch.x+24,arch.y-27,24,28]);
  const shrines=[[1345,739],[1565,835],[1989,606],[1610,174],[940,486],[608,840],[2078,360]];

  for(const [x,y] of shrines)add('groveStone',x,y,34,48,20,13);
  for(const [name,x,y,w,h,fw,fh] of [
    ['groveLog',1347,933,95,55,64,16],['groveLog',2030,560,94,55,64,16],['groveLog',572,724,88,50,62,15],['groveLog',2045,332,100,56,66,15],['groveStump',682,511,49,42,30,17],
    ['groveBoulder',1659,654,63,64,43,23],['groveBoulder',973,708,67,65,41,25],['groveBoulder',586,896,76,71,49,22],['groveBoulder',2016,905,79,77,51,25],
    ['groveStump',1414,795,63,48,34,19],['groveStump',1921,555,53,43,30,17],['groveStump',1567,1030,71,55,40,22],
    ['groveBoulder',1710,201,57,58,40,20]
  ])if(!pathBlocked(box(x,y,w,h)))add(name,x,y,w,h,fw,fh);
  // Individual placements around distinct clearings, then seeded clustered
  // forestry. A continuous halo of foliage protects each separate landmark.
  let seed=45921;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)/4294967296;};
  const variants=[['groveOak','oak',.87],['groveFir','pine',1.34],['groveBirch','goldoak',1.48],['groveBlossom','oak',.74]];
  const plant=(x,y,k,w)=>{const [artVariant,name,ratio]=variants[k],h=w*ratio,full=rect(x-w/2,y+23-h,w,h),b=rect(x-w*.32,y+23-h*.68,w*.64,h*.68);const sur=terrainSurface(l,{x,y:y+11});if(['cliff','stair','ramp'].includes(sur.kind)||hill.passages.some(p=>p.route.some((v,i)=>i>0&&crossesBox(...p.route[i-1],...v,{x:x-39,y:y-30,width:78,height:82})))||l.overlap(full,sp.box)||l.overlap(full,hero.box)||pathBlocked(b,6)||!reserve('tree',b,18))return false;l.trees.push({x,y,name,w,h,box:b,artVariant});return true;};
  for(const [x,y,k,w] of [[518,470,0,134],[558,310,1,90],[773,307,2,80],[830,384,3,104],[889,720,3,104],[604,960,0,102],[1460,653,1,83],[1045,360,0,110],[985,270,1,84],[1715,543,2,83],[1440,825,3,118],[1513,762,2,70],[1915,805,3,102],[1116,643,0,96],[1120,355,0,103],[1112,535,1,79],[1058,760,2,68],[1120,908,3,111],[1329,871,3,94],[1556,917,2,71],[1673,794,0,90],[1732,584,1,79],[1889,620,3,114],[2000,525,2,73],[2030,761,3,105],[1920,970,0,106],[1540,208,2,71]])plant(x,y,k,w);
  const clusters=[[565,230,130,170,0],[535,525,110,180,1],[761,180,158,130,0],[895,370,104,155,1],[556,810,124,170,0],[735,985,155,115,1],[932,1070,190,120,1],[2010,200,140,130,0],[2160,460,100,145,1],[2100,980,110,120,0],[1090,240,120,190,0],[1050,455,110,190,0],[1190,1000,190,115,1],[1475,1050,195,120,1],[1715,233,85,155,0],[1630,94,210,90,1],[1925,280,145,175,0],[2033,510,112,150,0],[2045,860,100,150,1],[1810,1040,165,83,1],[1050,875,95,115,1]];
  for(const [cx,cy,rx,ry,type] of clusters)for(let i=0,placed=0;i<330&&placed<10;i++){const a=rand()*6.283,d=Math.sqrt(rand()),x=cx+Math.cos(a)*rx*d,y=cy+Math.sin(a)*ry*d,k=type?(rand()<.66?1:0):(rand()<.52?0:rand()<.65?2:1),w=k===1?58+rand()*30:k===2?54+rand()*26:86+rand()*31;if(local(rect(x,y,1,1))&&plant(x,y,k,w))placed++;}
  for(const [x,y,w,h] of [[1090,582,57,38],[1080,941,59,42],[1410,1017,69,46],[1717,874,62,43],[1909,818,63,45],[2010,604,60,43],[1660,112,60,40],[1718,515,50,37],[1285,206,55,43],[1912,403,62,40],[1540,990,56,41],[1102,310,59,42],[2050,685,65,41],[1730,321,58,40]]){
    const c={x:x-w/2,y:y-h/2,w,h,kind:'groveFern',shape:'ellipse'},b=cbox(c);
    if(!pathBlocked(b)&&!l.overlap(b,B)&&!l.overlap(b,sp.box)&&reserve('cover',b,8))l.covers.push(c);
  }
  // Lantern posts are living branches, not disconnected props in the grass.
  const lanternTrees=l.trees.filter(t=>['groveOak','groveBlossom'].includes(t.artVariant)),used=new Set();
  for(const [x,y] of [[1120,684],[1500,790],[1920,680],[1940,830],[1670,160],[730,488],[915,632],[590,780],[2050,320]]){
    const t=lanternTrees.filter(t=>!used.has(t)).sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y))[0];
    if(t&&Math.hypot(t.x-x,t.y-y)<190){t.groveLantern=true;used.add(t);}
  }
  // Six previous regional chests plus two deliberate new discoveries.
  const positions=[[1515,420],[1001,945],[1487,908],[1954,663],[1610,150],[1341,1002],[728,487],[606,851]];
  for(const [x,y] of positions){let placed=false;for(let i=0;i<100&&!placed;i++){const a=i*2.39996,r=i?Math.sqrt(i)*9:0,xx=Math.round(x+Math.cos(a)*r),yy=Math.round(y+Math.sin(a)*r),s=terrainSurface(l,{x:xx,y:yy}),b=rect(xx-19,yy-26,38,43);
    if((i===0||r<95)&&!['cliff','ramp','stair'].includes(s.kind)&&(!l.overlap(b,B)||s.kind==='top'||s.kind==='slope')&&reserve('chest',b,8)){l.outerChests.push({x:xx,y:yy,region:'grove'});placed=true;}}
    if(!placed)throw Error('Whisperwood chest could not be placed '+x+','+y);}
  // Small nonblocking undergrowth works like separate miniature scenery:
  // repeated specimens are varied in scale, type and position, not stamped in rows.
  const flora=[['groveFern',.77],['groveFlowers',.82],['groveMushrooms',.88],['groveGrass',.71]];
  const spots=[[675,462,94,58],[845,595,104,66],[993,665,80,54],[603,809,121,104],[2090,326,128,100],[1430,795,100,65],[1510,765,75,60],[1915,805,75,70],[1437,674,105,47],[1200,875,140,38],[1080,625,78,90],[1420,960,90,110],[1660,810,75,105],[1935,655,130,120],[1610,148,127,55],...clusters.map(([x,y,rx,ry])=>[x,y,rx*.83,ry*.82])];
  for(const [cx,cy,rx,ry] of spots)for(let i=0;i<47;i++){const a=rand()*6.283,r=Math.sqrt(rand()),x=cx+Math.cos(a)*rx*r,y=cy+Math.sin(a)*ry*r,k=rand()<.38?0:rand()<.46?1:rand()<.53?2:3,[name,ratio]=flora[k],w=14+rand()*(name==='groveFern'?22:17),h=w*ratio,b=box(x,y,w,h);
    if(!local(b)||['cliff','stair','ramp'].includes(terrainSurface(l,{x,y}).kind)||l.overlap(b,sp.box)||pathBlocked(b,1)||l.roadBlocked(b,7)||riverOverlaps(l.riverPlan,b,6)||l.reserved.some(r=>r.kind!=='tree'&&l.overlap(r.box,b))||l.trees.some(t=>Math.hypot(t.x-x,t.y+10-y)<13)||grove.dressing.some(p=>Math.hypot(p.x-x,p.y-y)<14))continue;
    grove.dressing.push({name,x,y,w,h,phase:rand()*6.28,wind:k!==2});}
  for(const [x,y,w] of [[1160,415,36],[1520,423,34],[1100,350,33],[1576,340,31],[1225,470,28],[1460,463,30]])if(terrainSurface(l,{x,y}).kind==='top')grove.dressing.push({name:w>26?'groveFern':'groveFlowers',x,y,w,h:w*.75,phase:rand()*6.28,wind:true});
  // Edge planting overlaps the cutout bases (nonblocking and off the
  // front steps), so the moss and roots continue into the forest floor.
  for(const [i,p] of hamlet.homes.entries()){
    for(const [dx,dy,k,w] of [[-.51,-.08,0,24],[.49,-.10,3,22],[-.61,.09,3,20],[.59,.04,0,26],[-.36,.10,1,18],[.40,.14,3,17],[-.45,.23,2,15],[.47,.24,1,18]]){
      const x=p.x+p.w*dx,y=p.y+p.h*dy,[name,ratio]=flora[k],b=box(x,y,w,w*ratio);
      if(pathBlocked(b,0)||l.roadBlocked(b,3)||riverOverlaps(l.riverPlan,b,4))continue;
      grove.dressing.push({name,x,y,w,h:w*ratio,phase:i*2.39+k*1.7,wind:k!==2,landingEdge:true});
    }
  }
  // Rabbits move along short closed waypoint loops checked against physical
  // bodies, elevation and water. They are atmosphere, not attackable rivals.
  const animalBoxes=[...l.landmarks.flatMap(p=>p.bodies),...l.pools.flatMap(p=>p.bodies),...l.houses.map(h=>[h.x,h.y,h.w,h.h]),...l.trees.map(t=>[t.x-9,t.y+3,18,20]),...l.outerChests.map(c=>chestFootprint(c.x,c.y)),...l.riverPlan.bodies];
  const animalClear=(a,b)=>terrainSegment(l,a,b,true)&&!animalBoxes.some(([x,y,w,h])=>crossesBox(a.x,a.y,b.x,b.y,{x:x-10,y:y-10,width:w+20,height:h+20}));
  const rabbitSites=[[725,510],[860,618],[980,700],[580,785],[665,880],[1150,945],[1410,852],[1500,999],[1960,765],[2070,895],[2030,375],[1550,465],[1060,380]];
  for(let i=0;i<rabbitSites.length;i++){
    const [cx,cy]=rabbitSites[i];
    for(let n=0;n<40;n++){
      const a=n*2.39996,r=n?Math.sqrt(n)*9:0,x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r;
      const pts=Array.from({length:5},(_,k)=>{const a=k*2*Math.PI/5+i*.91;return {x:x+Math.cos(a)*(23+i%3*9),y:y+Math.sin(a)*(16+i%4*3)};});
      if(!pts.every((p,k)=>valleyRegionAt(p,[z])&&animalClear(p,pts[(k+1)%pts.length])))continue;
      grove.rabbits.push({points:pts,phase:i*.813,cycle:1370+i%4*130,w:16+i%3*2});break;
    }
  }
  return l;
}

const CINDER_SPRITES={"cinderBoulder":0.83203125,"cinderFracture":0.81640625,"cinderObsidian":0.88671875,"cinderAsh":0.7890625,"cinderEmberCrystal":0.86328125,"cinderFissure":0.72265625,"cinderDeadTree":0.96484375,"cinderDryShrub":0.7692307692307693,"cinderVent":0.9765625,"cinderLavaRock":0.7265625,"cinderBasalt":0.8515625,"cinderRustGrass":0.7890625,"cinderCharredLog":0.78515625,"cinderRubble":0.75390625,"cinderSulphur":0.8203125,"cinderScorchedEarth":0.7734375,"cinderMine":0.9090909090909091,"cinderHut":0.9125874125874126,"cinderCart":0.9370629370629371,"cinderRail":0.486013986013986,"cinderBridge":0.45454545454545453,"cinderWall":0.5804195804195804,"cinderPillar":1.4666666666666666,"cinderBrazier":1.6627906976744187,"cinderArch":0.7727272727272727,"cinderSupplies":0.8811188811188811,"cinderAnvil":0.7342657342657343,"cinderBanner":1.5376344086021505,"cinderForge":0.8940397350993378};
/* Cinderfall uses a traced height surface driven by the painted ridgeline.
   The route nodes carry physical heights rather than arbitrary rectangular
   blockers; neighbouring trail shoulders interpolate to the same level. */
function cinderHillSurface(t,p,continuous=false){
  let best=null,score=Infinity,nearby=continuous?[]:null;
  for(const path of t.passages){
    const pts=path.nodes;
    for(let i=1;i<pts.length;i++){
      const a=pts[i-1],b=pts[i],dx=b[0]-a[0],dy=b[1]-a[1],den=dx*dx+dy*dy;
      if(!den)continue;
      const f=Math.max(0,Math.min(1,((p.x-a[0])*dx+(p.y-a[1])*dy)/den));
      const d=Math.hypot(p.x-a[0]-dx*f,p.y-a[1]-dy*f),r=(a[3]??path.radius)+((b[3]??path.radius)-(a[3]??path.radius))*f;
      if(d<=r){
        const z=a[2]+(b[2]-a[2])*f;
        if(nearby)nearby.push({z,d,r,path});
        if(d<score){score=d;best={z,kind:path.kind,terrace:t,pass:path};}
      }
    }
  }
  // Weighted local projections fade continuously to zero at the exact same
  // authored corridor edges. No new walkable rock or shortcut is created.
  // On a bend, adjacent legs contribute together rather than switching abruptly.
  if(best&&nearby){
    let sum=0,weights=0;
    for(const n of nearby){
      // Overlapping distant flights don't acquire a common height. Only nearby
      // heights of adjoining ramps/steps may blend; the rock mask stays intact.
      const separation=Math.abs(n.z-best.z);
      if(separation>=48)continue;
      const edge=Math.max(0,1-n.d/n.r),sameHeight=separation<=28?1:1-(separation-28)/20;
      const w=edge*edge*sameHeight/(64+n.d*n.d);
      sum+=n.z*w;weights+=w;
    }
    if(weights>1e-10)best.z=sum/weights;
  }
  const level=t.levels.find(a=>terrainPolygonContains(a.poly,p));
  if(continuous&&best){
    // Extend the height blend a short way beyond the landing outline, but
    // ONLY within the already walkable path mask. The solid polygons do not
    // change. This removes a discontinuity at the edge of a flat landing.
    let landing=level,dist=level?0:Infinity;
    if(!landing)for(const candidate of t.levels){
      if(Math.abs(candidate.z-best.z)>=42)continue;
      for(let i=0;i<candidate.poly.length;i++){
        const [x,y]=candidate.poly[i],[u,v]=candidate.poly[(i+1)%candidate.poly.length],dx=u-x,dy=v-y,len=dx*dx+dy*dy;
        if(!len)continue;
        const f=Math.max(0,Math.min(1,((p.x-x)*dx+(p.y-y)*dy)/len)),d=Math.hypot(p.x-x-dx*f,p.y-y-dy*f);
        if(d<dist){dist=d;landing=candidate;}
      }
    }
    if(landing&&dist<22&&Math.abs(best.z-landing.z)<42){
      const blend=Math.max(0,1-dist/22),ease=blend*blend*(3-2*blend),f=Math.min(1,score/20);
      return {z:best.z+(landing.z-best.z)*f*ease,kind:level&&Math.abs(best.z-level.z)>=16?(level.z?'top':'ground'):best.kind,terrace:t,pass:best.pass};
    }
  }
  if(level){
    if(best&&Math.abs(best.z-level.z)<16)return {z:best.z+(level.z-best.z)*Math.min(1,score/20),kind:best.kind,terrace:t,pass:best.pass};
    return {z:level.z,kind:level.z?'top':'ground',terrace:t};
  }
  if(best)return best;
  return (terrainPolygonContains(t.rockPoly,p)||t.wallPolys?.some(poly=>terrainPolygonContains(poly,p)))?{z:60,kind:'cliff',terrace:t}:FLAT_SURFACE;
}
function installCinderfall(l){
  const z=l.regions.find(p=>p.id==='cinder');
  Object.assign(z,{x:3100,y:585,rx:560,ry:620,shape:'squircle'});
  const rect=(x,y,w,h)=>({x,y,w,h}),box=(x,y,w,h)=>rect(x-w/2-3,y-h-3,w+6,h+6),
    cbox=c=>rect(c.x-10,c.y-27,c.w+20,c.h+37);
  const oldPools=l.pools.filter(p=>p.type==='lava'),oldLandmarks=l.landmarks.filter(p=>p.region==='cinder'),oldChests=l.outerChests.filter(c=>c.region==='cinder');
  const removed=new Set([...oldPools.map(p=>JSON.stringify(p.box)),...oldLandmarks.map(p=>JSON.stringify(p.box)),...oldChests.map(c=>JSON.stringify(rect(c.x-19,c.y-26,38,43)))]);
  l.pools=l.pools.filter(p=>p.type!=='lava');l.landmarks=l.landmarks.filter(p=>p.region!=='cinder');l.outerChests=l.outerChests.filter(c=>c.region!=='cinder');
  l.trails=l.trails.filter(t=>!(t.points[0][0]===2910&&t.points[0][1]===970)&&!(t.points[0][0]===3460&&t.points[0][1]===855));
  const RB=rect(2700,115,850,850*2/3),F=(x,y)=>[RB.x+x*RB.w/1536,RB.y+y*RB.h/1024],P=pts=>pts.map(([x,y])=>F(x,y));
  const local=b=>valleyRegionAt({x:b.x+b.w/2,y:b.y+b.h/2},[z])?.id==='cinder'&&!riverOverlaps(l.riverPlan,b,15);
  const erase=b=>local(b)||l.overlap(b,RB);
  for(const [items,getbox] of [[l.trees,t=>t.box],[l.covers,cbox],[l.ambient,a=>a.box]])for(const p of items)if(erase(getbox(p)))removed.add(JSON.stringify(getbox(p)));
  l.trees=l.trees.filter(t=>!erase(t.box));l.covers=l.covers.filter(c=>!erase(cbox(c)));l.ambient=l.ambient.filter(a=>!erase(a.box));
  l.reserved=l.reserved.filter(r=>!removed.has(JSON.stringify(r.box)));
  const routes=[
    // Ground to intermediate ledge, then the natural winding track to the summit.
    {kind:'ramp',radius:29,points:[[115,920,0],[130,886,0],[211,842,5],[303,794,13],[294,753,20],[217,724,26],[161,688,31],[159,659,35],[223,628,40],[340,618,43],[470,629,45],[595,620,49],[675,599,54],[690,581,58],[659,549,62],[615,519,66],[626,501,68],[706,493,68],[794,485,68],[862,467,68]]},
    {kind:'ramp',radius:29,points:[[814,465,68],[900,459,69],[976,447,76],[1023,425,82],[991,402,90],[963,388,96],[984,377,102],[1060,369,106],[1131,356,112],[1190,337,119],[1234,320,124],[1270,306,124]]},
    {kind:'stair',radius:26,points:[[808,975,0],[846,924,0],[866,891,8],[884,855,16],[900,815,24],[917,785,33],[949,758,39],[995,731,46],[1023,695,54],[1042,660,63],[1075,626,70],[1124,594,78],[1160,564,85],[1195,531,91],[1191,502,96],[1168,469,102],[1205,444,107],[1243,408,114],[1272,376,118],[1285,342,124],[1280,317,124],[1280,301,124]]}
  ].map(p=>({...p,nodes:p.points.map(([x,y,zz])=>[...F(x,y),zz,p.radius]),route:p.points.map(([x,y])=>F(x,y))}));
  const levels=[
    // Walkable scree apron at the lower lava bridge; connects to the
    // winding ascent along the outer toe of the ridge.
    {z:0,poly:[[2700,542],[2748,542],[2758,555],[2758,579],[2768,600],[2792,622],[2778,643],[2740,625],[2720,612],[2704,588]]},
    {z:124,poly:P([[964,231],[1085,202],[1215,194],[1340,202],[1410,224],[1460,250],[1480,282],[1440,307],[1370,315],[1290,325],[1185,317],[1093,297],[1002,280]])},
    {z:68,poly:P([[442,414],[538,402],[645,411],[760,400],[880,398],[947,405],[970,430],[936,448],[900,464],[820,477],[763,484],[678,480],[613,473],[548,460],[469,451]])},
    {z:0,poly:P([[45,869],[150,853],[261,878],[360,900],[520,916],[681,921],[799,910],[851,930],[942,925],[1010,940],[1143,946],[1280,940],[1370,905],[1455,881],[1520,912],[1452,979],[1280,1008],[1020,1020],[690,1011],[400,1001],[194,984],[20,946]])}
  ];
  // All other visibly sheer rock faces are blocked. The uneven outer edge
  // is traced separately from the softly feathered painted soil apron.
  const rockPoly=P([[43,580],[110,455],[178,415],[230,322],[300,247],[380,162],[431,117],[526,92],[607,85],[665,19],[720,18],[790,67],[875,101],[920,179],[1027,102],[1079,174],[1164,178],[1206,210],[1341,178],[1405,171],[1460,223],[1500,284],[1490,412],[1484,513],[1500,659],[1511,756],[1498,846],[1440,907],[1340,946],[1170,963],[1050,965],[914,964],[818,951],[674,945],[500,950],[371,939],[230,910],[122,899],[46,875],[27,798],[47,742],[26,686]]);
  const hill={id:'cinderfall-ridge',cinderPlate:true,artPlate:true,height:124,bounds:RB,artBounds:RB,levels,rockPoly,passages:routes};
  l.terraces.push(hill);
  const cinder=l.cinderfall={hill,paths:[],yards:[],props:[],decals:[],dressing:[],rails:[],vents:[],flow:[],forge:null};
  // Every visible track connects somewhere: both routes, the forge's paved
  // approach, the ore yard, the settlement and the road in the south.
  const path=(width,points,material='ash')=>cinder.paths.push({width,points,material});
  path(38,[[2910,970],[2915,914],[2942,867],[2978,824],[3010,800],[3090,783],[3149,738],[3169,685],F(846,924)]);
  path(31,[[2942,867],[2878,844],[2838,815],[2802,764],[2790,711],[2770,671],F(130,916)]);
  path(24,[[2790,711],[2740,726],[2709,710],[2746,660],[2770,631],[2764,613],[2752,582],[2745,564]]);
  path(21,[[2745,564],[2720,566],[2694,566],[2630,566],[2607,565],[2560,544],[2492,521]]);
  path(22,[[2607,565],[2573,614],[2567,679],[2600,739],[2650,797],[2710,850]]);
  path(28,[[3090,783],[3188,801],[3290,775],[3370,755],[3444,710],[3460,664]]);
  path(35,[[3290,775],[3360,827],[3400,873]]);
  path(24,[[3010,800],[2993,753],[2982,709]]);
  path(22,[[2878,844],[2857,801],[2857,787]]);
  path(24,[[3188,801],[3220,829],[3220,854]]);
  path(24,[[3370,755],[3428,788],[3425,798]]);
  path(26,[[3260,926],[3240,884],[3220,854]]);
  path(22,[[3500,900],[3480,850],[3443,801]]);
  path(24,[[2890,981],[2810,1020],[2788,1101],[2847,1150],[2940,1140],[3010,1090],[3033,977]]);
  path(22,[[3260,945],[3300,1022],[3396,1085],[3460,1045],[3515,910]]);
  // One continuous river of molten stone. The upper channel is traced from
  // the painted cascade, while the lower lava basin has a real bridge.
  const upperRows=[
    [78,650,680],[105,551,663],[127,460,598],[149,408,528],[172,463,509],[200,468,503],[230,427,481],[260,397,462],[290,348,430],[320,312,391],[349,276,361],[378,292,339],[410,278,324],[440,263,315],[480,228,288],[509,187,269],[540,145,236],[566,116,194],[594,88,157],[620,70,128],[646,78,115],[664,71,91]
  ].map(([y,a,b])=>({y:F(0,y)[1],l:F(a,y)[0],r:F(b,y)[0]}));
  const lowerRows=[
    [478,2735,2750],[490,2715,2742],[510,2698,2730],[534,2678,2719],[550,2670,2708],[566,2661,2702],[582,2650,2695],[598,2643,2699],[615,2616,2704],[634,2592,2706],[651,2588,2716],[666,2590,2723],[683,2600,2724],[700,2622,2718],[718,2649,2700],[735,2665,2697],[749,2681,2699],[759,2689,2700]
  ].map(([y,l,r])=>({y,l,r}));
  function lava(rows,bb,center,radius,painted=false,deck=null){
    const p={type:'lava',cinder:true,cinderRidgeLava:painted,x:center[0],y:center[1],rx:radius[0],ry:radius[1],box:bb,
      flow:rows.map(e=>[(e.l+e.r)/2,e.y]),poly:rows.map(e=>[e.l,e.y]).concat(rows.slice().reverse().map(e=>[e.r,e.y])),bodies:[]};
    for(let i=0;i<rows.length-1;i++){
      const a=rows[i],b=rows[i+1],x=Math.min(a.l,b.l),r=Math.max(a.r,b.r);
      const ranges=deck?[[a.y,Math.min(b.y,deck-29)],[Math.max(a.y,deck+29),b.y]]:[[a.y,b.y]];
      for(const [lo,hi] of ranges)if(hi>lo)p.bodies.push([x,lo,r-x,hi-lo]);
    }
    l.pools.push(p);l.reserved.push({kind:'pool',box:bb});return p;
  }
  const upper=lava(upperRows,rect(2731,155,350,323),F(309,378),[220,195],true);
  const lower=lava(lowerRows,rect(2581,478,173,283),[2655,654],[108,190],false,566);
  cinder.flow=[upper,lower];
  const sizes=CINDER_SPRITES;
  const clear=(b,margin=7)=>b.x>=12&&b.x+b.w<=l.size-12&&b.y>=8&&b.y+b.h<=l.size-12&&!l.roadBlocked(b,margin)&&!riverOverlaps(l.riverPlan,b,5)&&!l.reserved.some(r=>l.overlap(r.box,b));
  const add=(name,x,y,w,opts={})=>{
    const h=opts.h??w*sizes[name],b=box(x,y,w,h),bb=opts.reserveBox||b;
    if(!opts.unreserved&&!clear(bb,opts.roadMargin??12))return false;
    const fw=opts.footW??w*.55,fh=opts.footH??Math.min(29,h*.31),bodies=opts.bodies??(opts.solid===false?[]:[[x-fw/2,y-fh,fw,fh]]);
    const p={name,x,y,w,h,box:b,bodies,region:'cinder',...opts};l.landmarks.push(p);cinder.props.push(p);
    if(!opts.unreserved)l.reserved.push({kind:'landmark',box:bb});
    return p;
  };
  // Mount the forge into the summit. The apron and stairs remain open.
  // Three masonry bodies stop a character at the doorway, not at the
  // front of the painted courtyard.
  const forge=add('cinderForge',3410,320,302,{h:270,unreserved:true,frontContactY:224,
    bodies:[[3274,136,90,103],[3456,135,90,103],[3363,163,94,52]]});
  cinder.forge=forge;
  cinder.forgeApproach={x:3415,y:229};
  const bridge=add('cinderBridge',2680,598,145,{h:64,unreserved:true,solid:false,waterDeck:true});
  cinder.bridge=bridge;
  cinder.bridgeApproaches=[[2606,566],[2753,566]];
  // Burnt rock at the very end of the run-off is an actual sink in the
  // terrain, not another disconnected circular lava puddle.
  cinder.decals.push({name:'cinderFissure',x:2696,y:754,w:64,alpha:.91});
  function must(name,x,y,w,opts={}){
    const p=add(name,x,y,w,opts);if(!p)throw Error('Cinderfall placement '+name+' '+x+','+y);return p;
  }
  // Mine cut into the toe of the same ridge, with steps, rail apron and a
  // shared ore yard. Its tunnel is visually deep, but not a new interior map.
  must('cinderMine',2980,705,147,{reserveBox:rect(2904,628,152,80),
    bodies:[[2918,651,43,43],[2999,651,43,43],[2961,642,38,20]]});
  must('cinderHut',2840,784,119,{footW:82,footH:48});
  must('cinderCart',3100,761,69,{footW:51,footH:23});
  must('cinderSupplies',3021,790,56,{footW:44,footH:22});
  must('cinderAnvil',3240,770,78,{footW:58,footH:29});
  must('cinderWall',3280,693,112,{footW:98,footH:18});
  must('cinderArch',3460,679,124,{bodies:[[3407,638,33,40],[3480,638,33,40]]});
  must('cinderHut',3440,798,100,{footW:68,footH:37,flip:true});
  must('cinderPillar',3357,719,38,{footW:29,footH:17,reserveBox:rect(3341,700,32,22)});
  must('cinderSupplies',3152,844,54,{footW:39,footH:19});
  must('cinderBrazier',3120,680,37,{footW:22,footH:16,reserveBox:rect(3106,661,28,21)});
  must('cinderBrazier',3334,290,43,{unreserved:true,footW:25,footH:16});
  must('cinderBrazier',3488,291,43,{unreserved:true,footW:25,footH:16});
  must('cinderBanner',3314,271,48,{unreserved:true,footW:12,footH:12});
  must('cinderBanner',3500,271,48,{unreserved:true,footW:12,footH:12});
  must('cinderBrazier',2809,843,32,{footW:20,footH:14,reserveBox:rect(2796,825,26,21)});
  cinder.yards.push([2987,737,112,50],[2867,785,87,46],[3255,745,95,52],[3470,798,84,47],[3140,823,100,50]);
  // One rail route bends out from the mine, then joins the loaded cart:
  // each straight module is actually aligned with the next.
  const track=[[2980,697],[2980,719],[2995,740],[3021,749],[3050,749],[3078,749],[3100,749],[3125,749]];
  for(let i=1;i<track.length;i++){
    const a=track[i-1],b=track[i],length=Math.hypot(b[0]-a[0],b[1]-a[1]),angle=Math.atan2(b[1]-a[1],b[0]-a[0]);
    cinder.rails.push({name:'cinderRail',x:(a[0]+b[0])/2,y:(a[1]+b[1])/2,w:length+5,h:16,angle});
  }
  const nearPath=(x,y,margin=0)=>cinder.paths.some(p=>p.points.some((v,i)=>i>0&&crossesBox(...p.points[i-1],...v,{x:x-p.width/2-margin,y:y-p.width/2-margin,width:p.width+margin*2,height:p.width+margin*2})));
  const poolAt=(x,y)=>cinder.flow.some(p=>terrainPolygonContains(p.poly,{x,y}));
  // Purposeful rock edges and small natural groups rather than random
  // buildings scattered in a coloured circle. Lower rock cover creates
  // usable pockets along the west rim and old southern miner's lane.
  const fixed=[
    ['cinderBasalt',2586,454,71],['cinderFracture',2635,364,79],['cinderObsidian',2687,365,45],['cinderBoulder',2562,523,53],
    ['cinderFracture',2610,751,62],['cinderEmberCrystal',2740,651,38],['cinderCharredLog',2762,789,67],
    ['cinderBasalt',2789,890,69],['cinderBoulder',2870,1036,73],['cinderDeadTree',2775,1050,80],
    ['cinderFracture',2980,1049,74],['cinderRubble',2927,1105,43],['cinderDeadTree',3165,1070,87],
    ['cinderObsidian',3280,1064,53],['cinderBasalt',3370,1139,66],['cinderDeadTree',3510,1042,77],
    ['cinderEmberCrystal',3541,756,45],['cinderBoulder',3554,682,74],['cinderBasalt',3560,552,65],['cinderRubble',3540,447,47],
    ['cinderFracture',3552,355,65],['cinderBoulder',2740,271,68],['cinderDeadTree',2670,225,75],
    ['cinderVent',2589,390,56],['cinderVent',2740,756,43],['cinderVent',3382,1015,47],
    ['cinderDryShrub',2901,1054,32],['cinderRustGrass',3419,890,29],['cinderCharredLog',3270,908,63]
  ];
  for(const [name,x,y,w] of fixed){
    if(!nearPath(x,y,15)&&terrainSurface(l,{x,y}).kind!=='cliff'&&!poolAt(x,y)){
      const p=add(name,x,y,w,{solid:!['cinderVent','cinderDryShrub','cinderRustGrass'].includes(name)});
      if(p&&name==='cinderVent')cinder.vents.push(p);
    }
  }
  let seed=86463;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)/4294967296;};
  const clusters=[[2600,433,81,106],[2690,300,67,155],[2760,874,97,100],[2900,1070,155,110],[3160,1090,160,91],[3425,1064,150,100],[3505,776,86,125],[3522,540,65,123],[3550,180,69,105],[2880,113,113,90],[2640,714,85,90],[3240,846,145,89]];
  const big=['cinderBoulder','cinderFracture','cinderObsidian','cinderRubble','cinderBasalt','cinderCharredLog','cinderDeadTree'];
  for(const [cx,cy,rx,ry] of clusters)for(let i=0,placed=0;i<95&&placed<4;i++){
    const a=rand()*6.283,d=Math.sqrt(rand()),x=cx+Math.cos(a)*rx*d,y=cy+Math.sin(a)*ry*d,k=big[Math.floor(rand()*big.length)],w=31+rand()*(k==='cinderDeadTree'?48:38),b=box(x,y,w,w*sizes[k]);
    if(!local(b)||l.overlap(b,RB)||nearPath(x,y,w*.55)||!clear(b)||poolAt(x,y))continue;
    if(add(k,x,y,w))placed++;
  }
  // The surviving tough grass forms genuine hiding patches at the
  // scorched fringe, not bright green bushes in the lava fields.
  for(const [cx,cy,rx,ry] of clusters)for(let i=0,placed=0;i<80&&placed<1;i++){
    const a=rand()*6.283,d=Math.sqrt(rand()),x=cx+Math.cos(a)*rx*d,y=cy+Math.sin(a)*ry*d,w=53+rand()*12,h=34+rand()*8;
    const c={x:x-w/2,y:y-h/2,w,h,kind:'cinderRustGrass',shape:'ellipse'},b=cbox(c);
    if(!local(b)||l.overlap(b,RB)||nearPath(x,y,35)||poolAt(x,y)||!clear(b,13))continue;
    l.covers.push(c);l.reserved.push({kind:'cover',box:b});placed++;
  }
  // Textured materials and varied little ash/sulfur/plant patches soften
  // the edges; no collision for ground stains, flowers or loose pebbles.
  const decalNames=['cinderAsh','cinderScorchedEarth','cinderSulphur'],dressNames=['cinderDryShrub','cinderRustGrass','cinderRubble','cinderEmberCrystal'];
  for(const [cx,cy,rx,ry] of clusters)for(let i=0;i<27;i++){
    const a=rand()*6.283,d=Math.sqrt(rand()),x=cx+Math.cos(a)*rx*d,y=cy+Math.sin(a)*ry*d,w=20+rand()*42;
    if(!local(rect(x,y,1,1))||l.overlap(rect(x-12,y-12,24,24),RB)||l.roadBlocked(rect(x-6,y-6,12,12),11)||poolAt(x,y)||riverOverlaps(l.riverPlan,rect(x-w*.5,y-w*.5,w,w),8))continue;
    if(!nearPath(x,y,0)&&rand()<.61)cinder.decals.push({name:decalNames[Math.floor(rand()*decalNames.length)],x,y,w:w*1.35,alpha:.45+rand()*.39,angle:(rand()-.5)*Math.PI});
    if(!nearPath(x,y,9)&&!l.reserved.some(r=>l.overlap(r.box,rect(x-9,y-9,18,18)))&&rand()<.72){
      const name=dressNames[Math.floor(rand()*dressNames.length)],ww=12+rand()*20;
      cinder.dressing.push({name,x,y,w:ww,h:ww*sizes[name],phase:rand()*6.28,wind:name==='cinderRustGrass'||name==='cinderDryShrub'});
    }
  }
  // Upper shelves have a few purposeful crystals, but never block paths or
  // the main gate. They sit within the authored rock, not atop a cliff face.
  for(const [px,py,name,w] of [[552,429,'cinderEmberCrystal',33],[721,424,'cinderRubble',29],[860,418,'cinderObsidian',36],[1430,270,'cinderEmberCrystal',25],[1013,274,'cinderRubble',27]]){
    const [x,y]=F(px,py);if(terrainSurface(l,{x,y}).kind==='top')cinder.dressing.push({name,x,y,w,h:w*sizes[name],phase:rand()*6.28});
  }
  // Preserve the six regional loot locations and deliberately put two at
  // different levels; avoid solid bodies and the exact passage centrelines.
  const sites=[[2835,860],[3040,824],[3520,744],F(655,438),F(1368,285),[2610,736]];
  const allBodies=()=>[...l.landmarks.flatMap(p=>p.bodies),...l.pools.flatMap(p=>p.bodies),...l.trees.map(t=>[t.x-9,t.y+3,18,20])];
  for(const [x,y] of sites){
    let placed=false;
    for(let i=0;i<150&&!placed;i++){
      const a=i*2.39996,r=i?Math.sqrt(i)*6:0,xx=Math.round(x+Math.cos(a)*r),yy=Math.round(y+Math.sin(a)*r),s=terrainSurface(l,{x:xx,y:yy}),b=rect(xx-19,yy-26,38,43);
      if(!local(b)||!clear(b,8)||['cliff','ramp','stair'].includes(s.kind)||nearPath(xx,yy,7)||allBodies().some(([bx,by,bw,bh])=>l.overlap(b,rect(bx-5,by-5,bw+10,bh+10))))continue;
      l.outerChests.push({x:xx,y:yy,region:'cinder'});l.reserved.push({kind:'chest',box:b});placed=true;
    }
    if(!placed)throw Error('Cinderfall chest placement '+x+','+y);
  }
  return l;
}

/* Lilyglass is the southern reach of the actual river, not another pool.
   One shared set of sampled shores, island bands and deck cuts drives the
   ground renderer, physics, map and AI. Keep the three original crossings. */
function installLilyglass(l){
  const z=l.regions.find(p=>p.id==='lake'), plan=l.riverPlan;
  Object.assign(z,{x:2910,y:3070,rx:755,ry:620,shape:'squircle'});
  const rect=(x,y,w,h)=>({x,y,w,h}),box=(x,y,w,h)=>rect(x-w/2-3,y-h-3,w+6,h+6),
    cbox=c=>rect(c.x-10,c.y-27,c.w+20,c.h+37),chbox=c=>rect(c.x-19,c.y-26,38,43);
  const oldLakes=l.pools.filter(p=>p.type==='water'&&!p.spring),oldLandmarks=l.landmarks.filter(p=>p.region==='lake'),oldChests=l.outerChests.filter(c=>c.region==='lake');
  const removed=new Set([...oldLakes.map(p=>JSON.stringify(p.box)),...oldLandmarks.map(p=>JSON.stringify(p.box)),...oldChests.map(c=>JSON.stringify(chbox(c)))]);
  l.pools=l.pools.filter(p=>!oldLakes.includes(p));l.landmarks=l.landmarks.filter(p=>p.region!=='lake');l.outerChests=l.outerChests.filter(c=>c.region!=='lake');
  l.trails=l.trails.filter(t=>!(t.points[0][0]===2910&&t.points[0][1]===2630)&&!(t.points[0][0]===3210&&t.points[0][1]===2660));
  const start=2830,base=riverBankAt(plan,start),oldFloor=riverBankAt({rows:plan.waterRows},start);
  const anchors=[[start,base.left,base.right],[2860,2438,2600],[2900,2400,2735],[2940,2365,2910],
    [2980,2310,3155],[3020,2282,3290],[3060,2260,3345],[3100,2280,3318],[3145,2370,3305],
    [3180,2470,3318],[3220,2620,3330],[3250,2635,3360],[3280,2622,3400],[3300,2595,3385],[3330,2470,3350],
    [3380,2290,3265],[3425,2300,3110],[3460,2350,2895],[3500,2400,2700],[3540,2430,2580],[3600,2410,2550]];
  const ia=[[3070,2882,2882],[3095,2814,2967],[3125,2780,3035],[3155,2774,3072],[3190,2784,3081],
    [3225,2780,3064],[3260,2768,3040],[3290,2780,3005],[3312,2825,2983],[3330,2930,2930]];
  const smooth=t=>t*t*(3-2*t);
  function shape(list,y,noise=0){
    if(y<list[0][0]||y>list.at(-1)[0])return null;
    let i=1;while(i<list.length-1&&y>list[i][0])i++;
    const [ay,al,ar]=list[i-1],[by,bl,br]=list[i],t=smooth((y-ay)/(by-ay)),n=noise*Math.sin(y*.068)*Math.sin(Math.PI*t);
    return {y,left:al+(bl-al)*t+n,right:ar+(br-ar)*t+n*.7};
  }
  const islandAt=y=>shape(ia,y,3);
  const decks=[{name:'lilyStoneBridge',y:3225,x0:2570,x1:2835,half:25},{name:'lilyRopeBridge',y:3155,x0:3040,x1:3350,half:25},{name:'lilyRopeBridge',y:3549,x0:2385,x1:2620,half:24,south:true}];
  // Public quay: a narrow wooden platform from the north shore to the
  // stilt houses. Its west-facing stairs remain accessible from the bank.
  const quay={x0:2810,x1:2980,y0:2943,y1:2988};
  const FB=rect(3010,2640,580,470);
  const mountain=(x,y,pad=0)=>x>FB.x-pad&&x<FB.x+FB.w+pad&&y>FB.y-pad&&y<FB.y+FB.h+pad;
  const lake={island:ia.map(a=>[a[0],a[1],a[2]]),decks,paths:[],yards:[],props:[],decals:[],aquatic:[],shore:[],critters:[],quay};
  l.lilyglass=lake;plan.lily=lake;
  const ys=new Set([...plan.rows.filter(p=>p.y<start).map(p=>p.y),start,3600,...anchors.map(a=>a[0]),...ia.map(a=>a[0]),...decks.flatMap(d=>[d.y-d.half,d.y,d.y+d.half]),quay.y0,quay.y1]);
  for(let y=start;y<3600;y+=6)ys.add(y);
  const orig=plan.rows,of=plan.waterRows;
  plan.rows=[...ys].sort((a,b)=>a-b).map(y=>y<=start?riverBankAt({rows:orig},y):shape(anchors,y,4));
  plan.waterRows=plan.rows.map(r=>{
    if(r.y<=start)return riverBankAt({rows:of},r.y);
    const t=smooth(Math.min(1,(r.y-start)/130)),wide=smooth(Math.min(1,(r.right-r.left-100)/230));
    const b=base.right-oldFloor.right;
    const lf=(oldFloor.left-base.left)*(1-t)+(12+5*Math.sin(r.y*.037)+4*Math.cos(r.y*.079))*t;
    const rf=b*(1-t)+(12+6*Math.cos(r.y*.038)+3*Math.sin(r.y*.07))*t;
    return {y:r.y,left:r.left+lf*(1-wide*.22),right:r.right-rf*(1-wide*.22)};
  });
  plan.poly=plan.rows.map(r=>[r.left,r.y]).concat(plan.rows.slice().reverse().map(r=>[r.right,r.y]));
  lake.islandRows=plan.rows.filter(p=>islandAt(p.y)).map(p=>islandAt(p.y));
  plan.bodies=plan.bodies.filter(b=>b[1]+b[3]<=start+.001);
  // Fill the water with conservative horizontal collision bands, carving
  // the island and actual planked walking surfaces out of those bands.
  for(let i=1;i<plan.rows.length;i++){
    const a=plan.rows[i-1],b=plan.rows[i],y=(a.y+b.y)/2;if(y<=start)continue;
    const lo=Math.min(a.left,b.left),hi=Math.max(a.right,b.right),cuts=[];
    const i0=islandAt(a.y),i1=islandAt(b.y);
    if(i0&&i1&&Math.min(i0.right,i1.right)>Math.max(i0.left,i1.left)+1)cuts.push([Math.max(i0.left,i1.left),Math.min(i0.right,i1.right)]);
    for(const d of decks)if(a.y>=d.y-d.half-.01&&b.y<=d.y+d.half+.01)cuts.push([d.x0,d.x1]);
    if(a.y>=quay.y0-.01&&b.y<=quay.y1+.01)cuts.push([quay.x0,quay.x1]);
    let intervals=[[lo,hi]];
    for(const [x0,x1] of cuts)intervals=intervals.flatMap(([p,q])=>q<=x0||p>=x1?[[p,q]]:[[p,Math.min(q,x0)],[Math.max(p,x1),q]].filter(([u,v])=>v-u>1));
    for(const [px,qx] of intervals)plan.bodies.push([px,a.y,qx-px,b.y-a.y]);
  }
  // Old decorations that were keyed to the previous straight river are no
  // longer valid below the lake entrance; create shore habitats afresh.
  for(const a of ['rocks','bankDecor','bankScenes'])plan[a]=plan[a].filter(p=>p.y<2820);
  const scope=b=>valleyRegionAt({x:b.x+b.w/2,y:b.y+b.h/2},[z])?.id==='lake';
  const erase=b=>scope(b)||((b.y+b.h>start)&&riverOverlaps(plan,b,10));
  for(const [items,getbox] of [[l.trees,t=>t.box],[l.covers,cbox],[l.ambient,a=>a.box]])for(const p of items)if(erase(getbox(p)))removed.add(JSON.stringify(getbox(p)));
  l.trees=l.trees.filter(t=>!erase(t.box));l.covers=l.covers.filter(c=>!erase(cbox(c)));l.ambient=l.ambient.filter(a=>!erase(a.box));
  l.reserved=l.reserved.filter(r=>!removed.has(JSON.stringify(r.box)));
  const path=(width,points,kind='road')=>lake.paths.push({width,points,kind}),yard=(x,y,rx,ry)=>lake.yards.push([x,y,rx,ry]);
  // Public lanes are planned before any lots. Every plot has its own short
  // approach; the through-roads stay in the gaps and follow the shore.
  path(29,[[2735,2750],[2770,2785],[2830,2795],[2925,2795],[3000,2845],[3000,2900]]);
  path(25,[[2910,2630],[2898,2700],[2900,2770],[2925,2795]]);
  path(28,[[2350,2700],[2265,2770],[2220,2840],[2168,2892],[2115,2935],[2120,2980],[2120,3055],[2170,3110],[2250,3160],[2390,3185],[2420,3200],[2490,3225],[2570,3225]]);
  path(27,[[2250,3160],[2290,3235],[2340,3290],[2300,3325],[2200,3398],[2245,3465],[2325,3515],[2385,3549]]);
  path(26,[[2835,3225],[2880,3220],[2920,3205],[2980,3180],[3035,3155],[3040,3155]]);
  path(20,[[2920,3205],[2920,3179]],'door');
  path(29,[[3350,3155],[3410,3155],[3440,3155],[3460,3130]]);
  path(27,[[3440,3155],[3430,3240],[3450,3320],[3430,3390],[3360,3440],[3240,3520],[3120,3549],[2940,3552],[2770,3550],[2620,3549]]);
  lake.abutments=[{x:2590,y:3225,w:82,h:69},{x:2805,y:3225,w:72,h:68},{x:3051,y:3155,w:58,h:55},{x:3339,y:3155,w:65,h:55},
    {x:2411,y:3549,w:59,h:49},{x:2590,y:3549,w:59,h:49}];
  const distance=(x,y,pts)=>Math.min(...pts.slice(1).map(([bx,by],i)=>{const [ax,ay]=pts[i],dx=bx-ax,dy=by-ay,t=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy||1)));return Math.hypot(x-ax-t*dx,y-ay-t*dy)}));
  const nearWalk=(x,y,margin=0)=>lake.paths.some(p=>distance(x,y,p.points)<p.width*.55+margin)||decks.some(d=>Math.abs(y-d.y)<d.half+20&&x>=d.x0-25&&x<=d.x1+25);
  const clear=(b,margin=7)=>!(b.x<FB.x+FB.w&&b.x+b.w>FB.x&&b.y<FB.y+FB.h&&b.y+b.h>FB.y)&&b.x>=12&&b.x+b.w<=l.size-12&&b.y>=8&&b.y+b.h<=l.size-12&&!l.roadBlocked(b,margin)&&!riverOverlaps(plan,b,4)&&!l.reserved.some(r=>l.overlap(r.box,b));
  const add=(name,x,y,w,h,opts={})=>{
    const b=box(x,y,w,h),bb=opts.reserveBox||b;
    if(!opts.unreserved&&!clear(bb,opts.roadMargin??10))return null;
    const fw=opts.footW??w*.48,fh=opts.footH??Math.min(25,h*.25),bodies=opts.bodies??(opts.solid===false?[]:[[x-fw/2,y-fh,fw,fh]]);
    const p={name,x,y,w,h,box:b,bodies,region:'lake',...opts};l.landmarks.push(p);lake.props.push(p);
    if(!opts.unreserved)l.reserved.push({kind:'landmark',box:bb});return p;
  };
  // Art contact points, not sprite extents, determine collision.
  const must=(...args)=>{const p=add(...args);if(!p)throw Error('Lilyglass placement '+args.slice(0,5).join(' '));return p};
  const home=(name,x,y,w,h,approach,footW=w*.58,footH=33)=>{
    const dx={lilyCottage:.20,lilyRoseCottage:.17,lilyFlowerCottage:-.19,lilyManor:0}[name]||0,door=[x+dx*w,y+7];
    const p=must(name,x,y,w,h,{unreserved:true,home:true,footW,footH,door});
    path(15,[...approach,door],'door');yard(door[0],door[1]+3,24,17);return p;
  };
  home('lilyCottage',2780,2705,147,130,[[2770,2785],[2810,2740]]);
  home('lilyManor',2990,2560,177,150,[[2910,2630],[2965,2605]],106,38);
  // West-facing meadows have separate cottages, gardens and public lane.
  home('lilyCottage',2075,2875,145,124,[[2168,2892],[2150,2907]]);
  home('lilyRoseCottage',2010,3025,132,119,[[2120,3055],[2065,3061]]);
  home('lilyFlowerCottage',2040,3160,154,125,[[2170,3110],[2150,3160],[2090,3179]]);
  home('lilyCottage',2110,3345,139,120,[[2290,3235],[2250,3305],[2200,3357]]);
  home('lilyRoseCottage',1935,3455,143,128,[[2200,3398],[2160,3468],[2080,3480]]);
  home('lilyFlowerCottage',2105,3535,153,132,[[2325,3515],[2270,3554],[2115,3556]]);
  home('lilyCottage',3190,3475,148,128,[[3240,3520],[3220,3495]]);
  home('lilyRoseCottage',3530,3302,119,111,[[3450,3320],[3510,3325]]);
  // The waterfront businesses retain a water-facing side and a separate
  // land entrance. No winding public trail underneath the buildings.
  must('lilyStiltB',2640,2875,148,140,{unreserved:true,waterHouse:true,contactY:2827,bodies:[[2594,2798,90,35]]});
  path(16,[[2735,2750],[2740,2780],[2708,2828]],'door');
  must('lilyStiltA',2880,2971,150,144,{unreserved:true,waterHouse:true,contactY:2926,bodies:[[2830,2896,100,38]]});
  path(16,[[3000,2900],[2965,2924],[2899,2937]],'door');
  must('lilyMill',2248,3048,170,158,{unreserved:true,waterHouse:true,contactY:3004,bodies:[[2190,2960,108,43]]});
  path(16,[[2120,3055],[2165,3040],[2190,3010]],'door');
  must('lilyShrine',2930,3176,185,158,{unreserved:true,contactY:3108,bodies:[[2858,3090,143,43]]});
  for(const d of decks){
    const w=d.x1-d.x0+(d.name==='lilyStoneBridge'?26:18),h=d.south?84:103;
    must(d.name,(d.x0+d.x1)/2,d.y+(d.name==='lilyStoneBridge'?80:h*.515),w,h,{unreserved:true,deck:true,contactY:d.y,solid:false,south:!!d.south});
  }
  must('lilyPier',2895,2988,170,55,{unreserved:true,deck:true,contactY:2965,solid:false});
  must('lilyBoat',2925,3015,62,38,{unreserved:true,waterOnly:true,solid:false});
  must('lilyBoat',2310,3080,53,35,{unreserved:true,waterOnly:true,solid:false,flip:true});
  must('lilyBoat',2450,3150,63,38,{unreserved:true,waterOnly:true,solid:false});
  // A tiny unattached decorative rowboat in the southern open water.
  must('lilyBoat',2820,3380,52,32,{unreserved:true,waterOnly:true,solid:false,bob:true});
  const decoration=[
    ['lilyNetRack',2600,2793,55,50],['lilyFishingTable',3060,2895,54,43],['lilyBarrels',2810,2884,45,36],
    ['lilyLantern',2860,2745,27,62],['lilyLantern',2915,2942,25,57],['lilyLantern',2235,2895,27,64],
    ['lilyLantern',3393,3188,29,65],['lilyLantern',2549,3193,29,65],['lilyColumn',2859,3189,39,62],['lilyColumn',3010,3178,37,57],
    ['lilyWall',2880,3115,70,42],['lilyWall',3048,3210,68,42],
    ['lilyGazebo',3528,3500,105,109],['lilyFountain',3302,3418,65,66],
    ['lilyGarden',1945,2885,70,52],['lilyFlowerCart',2020,2935,45,34],['lilyGarden',1925,3150,72,48],
    ['lilyFishShed',2303,3127,80,74],['lilyGarden',1990,3290,82,52],['lilyFlowerCart',2008,3375,50,37],
    ['lilyGarden',1970,3530,65,46],['lilyWall',2350,3478,60,30],['lilyFishingTable',2218,3075,48,38],
    ['lilyFlowerCart',3350,3542,50,37],['lilyGarden',3075,3510,70,50],['lilyFlowerCart',3570,3351,44,32],
    ['lilyGarden',3550,3385,65,47],['lilyNetRack',2290,2979,48,41]
  ];
  // Place decoration on a lot and never across the public walking lane.
  const decorFree=(x,y,w,h)=>!lake.paths.some(p=>p.kind==='road'&&distance(x,y-h*.20,p.points)<p.width*.5+w*.33+12)&&!lake.props.some(p=>p.home&&l.overlap(p.box,box(x,y,w,h)));
  for(const [name,x,y,w,h] of decoration)if(decorFree(x,y,w,h))add(name,x,y,w,h,{unreserved:true,solid:!['lilyWall','lilyColumn','lilyGarden'].includes(name),footW:w*.45});
  if(lake.props.some(p=>p.name==='lilyFishShed'))path(14,[[2303,3170],[2303,3136]],'door');
  // Waterfall terrace position and geometry are installed after the actual
  // artwork is packed. Keep the painted outflow descending into the lake.
  const F=(x,y)=>[FB.x+x*FB.w,FB.y+y*FB.h],P=pts=>pts.map(([x,y])=>F(x,y));
  lake.falls={x:FB.x+FB.w/2,y:FB.y+FB.h,w:FB.w,h:FB.h,bounds:FB};
  // The actual new art has an elevated spring, two towering falls, and a
  // zig-zag cut stone stair on its right flank. Coordinates follow painted
  // treads; the high spring and cliff faces are not walkable.
  const fp=[[.70,.985,0],[.71,.93,0],[.683,.865,10],[.65,.824,22],[.615,.782,34],[.596,.737,47],
    [.623,.696,60],[.696,.642,74],[.773,.598,85],[.813,.555,98],[.824,.535,102],[.781,.505,111],
    [.75,.477,122],[.707,.439,134],[.687,.395,146],[.718,.372,151],[.786,.343,160],
    [.857,.31,169],[.904,.289,173],[.898,.263,177],[.861,.228,185],[.833,.20,190],[.801,.181,194],[.79,.154,196],[.835,.12,196]];
  // The actual painted steps stay the sole climbing route. The turns
  // have wider landings, but the straight flights no longer spill over rock.
  const passage={kind:'stair',radius:23,nodes:fp.map(([x,y,zz],i)=>[...F(x,y),zz,i<2?27:i>21?29:([5,10,14,18].includes(i)?28:23)]),route:fp.map(([x,y])=>F(x,y))};
  const source=P([[.37,.07],[.44,.05],[.62,.05],[.72,.07],[.77,.12],[.72,.16],[.60,.182],[.40,.17],[.36,.13]]);
  // The original waterfall stays in exactly the approved position. Two
  // new irregular rocky extensions form a larger continuous massif behind
  // it. Their polygons were traced from the opaque sprite silhouettes.
  const wall=(key,x,y,w,h,top,bottom)=>{
    const map=([u,v])=>[x+u*w,y+v*h];
    return {key,x,y,w,h,poly:[...top.map(map),...bottom.slice().reverse().map(map)]};
  };
  lake.mountainWalls=[
    wall('north',3010,2490,670,239,
      [[.015,.71],[.05,.567],[.10,.527],[.15,.313],[.20,.187],[.25,.242],[.30,.082],[.35,.022],[.40,.138],[.45,.187],[.50,.193],[.55,.302],[.60,.360],[.65,.291],[.70,.180],[.75,.193],[.80,.289],[.85,.362],[.90,.440],[.95,.493],[.99,.70]],
      [[.015,.74],[.05,.918],[.10,.891],[.15,.911],[.20,.951],[.25,.916],[.30,.873],[.35,.933],[.40,.947],[.45,.993],[.50,.962],[.55,.922],[.60,.880],[.65,.933],[.70,.887],[.75,.871],[.80,.882],[.85,.904],[.90,.873],[.95,.820],[.99,.71]]),
    wall('east',3418,2610,358,478,
      [[.025,.84],[.05,.77],[.10,.743],[.15,.641],[.20,.509],[.25,.415],[.30,.392],[.35,.214],[.40,.20],[.45,.111],[.50,.033],[.55,.014],[.60,.019],[.65,.002],[.70,.010],[.75,.052],[.80,.066],[.85,.150],[.90,.487],[.95,.487],[.985,.80]],
      [[.025,.925],[.05,.936],[.10,.959],[.15,.965],[.20,.990],[.25,.990],[.30,.990],[.35,.993],[.40,.984],[.45,.974],[.50,.984],[.55,.993],[.60,.997],[.65,.978],[.70,.972],[.75,.957],[.80,.953],[.85,.946],[.90,.940],[.95,.927],[.985,.86]])
  ];
  const fh={id:'lilyglass-falls',cinderPlate:true,artPlate:true,height:196,bounds:rect(3010,2490,l.size-3010,620),artBounds:FB,passages:[passage],levels:[
    {z:196,poly:P([[.78,.075],[.85,.075],[.91,.10],[.92,.17],[.85,.177],[.81,.174],[.76,.18],[.77,.13]])},
    {z:0,poly:P([[.64,.91],[.69,.89],[.75,.91],[.80,.92],[.75,.97],[.69,.989],[.625,.975]])}],
    rockPoly:P([[.003,.86],[.028,.78],[.047,.74],[.062,.70],[.093,.66],[.066,.62],[.075,.58],[.102,.54],[.126,.50],[.135,.46],[.157,.42],[.173,.38],[.156,.34],[.186,.30],[.225,.26],[.239,.22],[.207,.18],[.239,.14],[.269,.10],[.315,.06],[.408,.02],[.64,0],[.76,.055],[.89,.08],[.935,.145],[.95,.24],[.985,.32],[.97,.50],[.99,.64],[.98,.77],[.96,.82],[.86,.855],[.80,.92],[.74,.96],[.65,.99],[.48,.99],[.36,.99],[.23,1],[.12,.99],[.025,.94]]),
    wallPolys:lake.mountainWalls.map(p=>p.poly)};
  l.terraces.push(fh);lake.fallHill=fh;path(25,[[3460,3130],[3445,3110],F(.70,.985)]);
  lake.waterfallEntry=F(.70,.985);lake.waterfallTop=F(.835,.12);lake.waterfallPond=source;
  lake.fallMist=[[.36,.48,108,32],[.23,.86,140,38],[.13,.91,114,34]];
  // These western plots extend beyond the old biome ellipse, so cull
  // only legacy clutter that overlaps a new house footprint or a new lane.
  const relocated=new Set();
  const lotCollision=(x,y,w=0)=>lake.props.some(p=>p.home&&Math.abs(x-p.x)<p.w*.51+w&&y>p.y-p.h*.62&&y<p.y+17)||nearWalk(x,y,w+9);
  l.trees=l.trees.filter(t=>{if(t.x<1880||t.y<2600||!lotCollision(t.x,t.y,18))return true;relocated.add(JSON.stringify(t.box));return false;});
  l.covers=l.covers.filter(c=>{const x=c.x+c.w/2,y=c.y+c.h/2;if(x<1880||y<2600||!lotCollision(x,y,Math.min(c.w,c.h)*.32))return true;relocated.add(JSON.stringify(cbox(c)));return false;});
  l.ambient=l.ambient.filter(a=>{if(a.x<1880||a.y<2600||!lotCollision(a.x,a.y,8))return true;relocated.add(JSON.stringify(a.box));return false;});
  l.reserved=l.reserved.filter(r=>!relocated.has(JSON.stringify(r.box)));
  // Deliberately varied skyline: blossom trees and willow groves on land,
  // with only a few roots on the island, not a random repeating grid.
  const treeSpots=[
    [2645,2820,108,'lilyCherry'],[2760,2705,110,'lilyCherryPale'],[2850,2765,83,'lilyBirch'],
    [2980,2738,115,'lilyCherry'],[3150,2815,115,'lilyCherryPale'],[3300,2800,110,'lilyCherry'],[3550,2885,120,'lilyWillow'],
    [2210,2870,116,'lilyWillow'],[2145,2975,122,'lilyCherry'],[2165,3080,108,'lilyCherryPale'],[2260,3158,94,'lilyBirch'],
    [2380,3190,98,'lilyWillow'],[2492,3255,115,'lilyCherry'],[2270,3340,110,'lilyCherryPale'],[2130,3370,110,'lilyWillow'],
    [2250,3520,98,'lilyCherry'],[2390,3525,92,'lilyWillow'],[2720,3545,120,'lilyCherry'],[2890,3475,118,'lilyCherryPale'],
    [3070,3465,112,'lilyWillow'],[3280,3450,112,'lilyCherry'],[3465,3390,120,'lilyCherryPale'],[3555,3295,99,'lilyBirch'],[3520,3190,117,'lilyWillow'],
    [3560,3120,99,'lilyCherry'],[2822,3152,78,'lilyWillow'],[3035,3122,87,'lilyCherryPale'],[2980,3255,83,'lilyCherry']
  ];
  for(const [x,y,w,name] of treeSpots)if(!mountain(x,y,25)&&!nearWalk(x,y,27)&&!lake.props.some(p=>p.home&&l.overlap(p.box,box(x,y,w,w*1.04))))add(name,x,y,w,w*1.04,{unreserved:!!islandAt(y)&&x>2750&&x<3080,footW:17,footH:17,roadMargin:12});
  // Lake-specific biome architecture owns its water and ground scatter; the
  // other regions retain their previous object positions and art.
  // Continuous groves around the settlement and inlet: clumped canopies,
  // open lanes, softer transition into the existing conifer woodland.
  const groves=[
    [2890,2580,115,90,7],[3160,2545,168,105,9],[3440,2640,125,105,8],
    [2140,2785,74,114,6],[2125,3200,85,125,7],[2135,3470,90,103,6],
    [3375,3540,175,63,8],[2870,3570,165,40,5]
  ];
  let gs=46501;
  const gr=()=>{gs=(gs*1664525+1013904223)|0;return (gs>>>0)/4294967296};
  for(const [cx,cy,rx,ry,count] of groves){
    for(let i=0,placed=0;i<180&&placed<count;i++){
      const a=gr()*6.283,r=Math.sqrt(gr()),x=Math.round(cx+Math.cos(a)*rx*r),y=Math.round(cy+Math.sin(a)*ry*r);
      const b=rect(x-14,y-19,28,30),w=80+Math.round(gr()*47);
      if(nearWalk(x,y,23)||!clear(b,10)||mountain(x,y,40)||lake.props.some(p=>p.home?l.overlap(p.box,box(x,y,w,w*.88)):Math.hypot(x-p.x,y-p.y)<(p.w+w)*.29)||l.trees.some(t=>Math.hypot(x-t.x,y-t.y)<52))continue;
      const name=['lilyCherry','lilyCherryPale','lilyCherry','lilyBirch','lilyWillow'][Math.floor(gr()*5)];
      const p=add(name,x,y,w,w*(name==='lilyBirch'?1.2:.88),{reserveBox:b,footW:19,footH:17,roadMargin:10});
      if(p)placed++;
    }
  }
  const waterAt=(x,y,margin=0)=>{
    const r=riverBankAt({rows:plan.waterRows},y),i=islandAt(y);
    return x>r.left+margin&&x<r.right-margin&&!(i&&x>i.left-margin&&x<i.right+margin)&&!decks.some(d=>Math.abs(y-d.y)<d.half+margin&&x>d.x0-margin&&x<d.x1+margin)&&!(x>quay.x0-margin&&x<quay.x1+margin&&y>quay.y0-margin&&y<quay.y1+margin);
  };
  // progressively increasing lily colonies and pink flowering river edges
  // from the central bridge toward the broad basin.
  let rs=16645;
  const rnd=()=>{rs=(rs*1664525+1013904223)|0;return (rs>>>0)/4294967296};
  const aquatic=(name,x,y,w,h)=>{if(mountain(x,y,-14)||!waterAt(x,y,w*.27)||lake.props.some(p=>p.waterOnly&&Math.hypot(x-p.x,y-(p.y-p.h*.25))<(p.w+w)*.55)||lake.aquatic.some(p=>Math.hypot(x-p.x,y-p.y)<(w+p.w)*.34))return false;lake.aquatic.push({name,x,y,w,h,phase:rnd()*6.28});return true};
  for(let y=1950;y<3600;y+=24+Math.round(rnd()*17)){
    const density=smooth(Math.max(0,Math.min(1,(y-1900)/1100))),r=riverBankAt(plan,y),f=riverBankAt({rows:plan.waterRows},y);
    if(plan.decks.some(d=>Math.abs(d.y-y)<d.half+48))continue;
    for(const side of [-1,1]){
      const x=side<0?r.left:r.right,wet=side<0?f.left:f.right;
      if(rnd()<.18+.82*density){
        const w=19+rnd()*23+density*16;
        aquatic(rnd()<.74?'lilyPadsPink':'lilyPadsWhite',wet-side*(w*.64+5),y,w,w*.64);
        if(density>.62)aquatic('lilyPadsSmall',wet-side*(w*1.8+9),y+9,w*.65,w*.43);
      }
      if(rnd()<.28+.7*density){
        const w=25+rnd()*34;
        if(!mountain(x+side*13,y,20)&&!nearWalk(x+side*13,y,8))lake.shore.push({name:rnd()<.32?'lilyReeds':rnd()<.63?'lilyPinkFlowers':'lilyRockFern',x:x+side*12,y,w,h:w*.68});
      }
      if(density>.5&&rnd()<.67&&!mountain(x,y,15)&&!nearWalk(x,y,8))lake.shore.push({name:rnd()<.5?'lilyShoreSlab':'lilyPebbles',x:x+side*2,y,w:35+rnd()*43,h:27+rnd()*18,edge:true});
    }
  }
  for(let i=0;i<320;i++){
    const y=2930+rnd()*600,r=riverBankAt({rows:plan.waterRows},y),side=rnd()<.5?-1:1,dist=25+rnd()*118,x=(side<0?r.left:r.right)-side*dist;
    const w=21+rnd()*32;
    aquatic(i%5===0?'lilyPadsWhite':i%4===0?'lilyWaterWeed':i%3===0?'lilyPadsSmall':'lilyPadsPink',x,y,w,w*.68);
  }
  // Flowers and petals in clusters rather than uniformly over paths.
  for(let i=0;i<1000&&lake.decals.length<190;i++){
    const x=2070+rnd()*1510,y=2650+rnd()*925,r=riverBankAt(plan,y),is=islandAt(y);
    const land=x<r.left-10||x>r.right+10||(is&&x>is.left+12&&x<is.right-12);
    if(!land||mountain(x,y,12)||nearWalk(x,y,5)||l.roadBlocked(rect(x-12,y-8,24,16),16)||lake.props.some(p=>Math.hypot(x-p.x,y-p.y)<p.w*.35))continue;
    const names=['lilyPinkFlowers','lilyWildFlowers','lilyPetals','lilyGroundcover','lilyPinkShrub','lilyRockFern','lilyPebbles','lilyMossStones'];
    const w=22+rnd()*39;lake.decals.push({name:names[i%names.length],x,y,w,h:w*.66,angle:(rnd()-.5)*.8,alpha:.70+rnd()*.29});
  }
  // Blend the mountain outline into its meadow with intentionally placed
  // moss, rock and small golden/pink plant clusters, beyond the stair lanes.
  for(const [x,y,w,name] of [[3190,2675,60,'lilyRockFern'],[3150,2695,48,'lilyMossStones'],
    [3116,2770,56,'lilyShoreRocks'],[3070,2810,53,'lilyRockFern'],[3050,2895,62,'lilyGroundcover'],
    [3544,3100,58,'lilyMossStones'],[3509,3116,48,'lilyPinkFlowers'],[3570,3060,46,'lilyRockFern'],
    [3570,2735,42,'lilyPinkShrub'],[3465,2643,45,'lilyMossStones'],[3300,2643,55,'lilyGroundcover']]){
    lake.decals.push({name,x,y,w,h:w*.68,angle:0,alpha:.92});
  }
  // Reintroduce usable hiding patches without making walkways impassable.
  for(let i=0,placed=0;i<3500&&placed<24;i++){
    const x=2050+rnd()*1500,y=2510+rnd()*1040,w=53+rnd()*15,h=40+rnd()*12;
    const p={x:x-w/2,y:y-h/2,w,h,kind:'lilyFlowers',shape:'ellipse'};
    if(mountain(x,y,12)||nearWalk(x,y,24)||!clear(cbox(p),9)||lake.props.some(q=>Math.hypot(x-q.x,y-q.y)<q.w*.39+20))continue;
    l.covers.push(p);l.reserved.push({kind:'cover',box:cbox(p)});placed++;
  }
  for(const [x,y] of [[2708,2718],[2914,2855],F(.875,.085),[2934,3232],[2130,3255],[3090,3580]]){
    const c={x,y,region:'lake'};l.outerChests.push(c); // authored safe shore/ island foot positions; validated below
  }
  lake.critters=[{name:'lilyHeron',x:2235,y:3095,w:29,h:44},{name:'lilyHeron',x:3360,y:3340,w:27,h:42},{name:'lilyFrog',x:2695,y:2893,w:17,h:14},{name:'lilyFrog',x:3044,y:3271,w:18,h:14}];
  // Stop the old road at its real destination (the manor). Beyond it
  // there is now a solid mountain, not a road painted behind the summit.
  const oldRoad=l.roads.find(r=>r.some(([x,y])=>x===2910&&y===2630));
  if(oldRoad){const i=oldRoad.findIndex(([x,y])=>x===2910&&y===2630);oldRoad.splice(i+1,oldRoad.length-i-1);}
  // Only remove old clutter actually seated inside the new rocky plates.
  // Leave the approved waterfall, village, shore and all other biomes alone.
  const inWalls=(x,y)=>lake.mountainWalls.some(w=>terrainPolygonContains(w.poly,{x,y}));
  const mountainClutter=new Set();
  const discard=p=>{mountainClutter.add(JSON.stringify(p.reserveBox||p.box));return false;};
  lake.props=lake.props.filter(p=>(p.home||p.deck||p.waterOnly||p.waterHouse||!inWalls(p.x,p.y))||discard(p));
  const liveLily=new Set(lake.props);
  l.landmarks=l.landmarks.filter(p=>p.region!=='lake'||liveLily.has(p));
  l.trees=l.trees.filter(t=>!inWalls(t.x,t.y)||discard(t));
  l.covers=l.covers.filter(c=>{if(!inWalls(c.x+c.w/2,c.y+c.h/2))return true;mountainClutter.add(JSON.stringify(cbox(c)));return false;});
  l.ambient=l.ambient.filter(a=>!inWalls(a.x,a.y)||discard(a));
  l.reserved=l.reserved.filter(r=>!mountainClutter.has(JSON.stringify(r.box)));
  lake.decals=lake.decals.filter(p=>!inWalls(p.x,p.y));
  // Retain every chest. The old loose meadow chest moves just north
  // of the new ridge; the chest beside the spring remains on the summit.
  for(const c of l.outerChests)if(c.region!=='lake'&&inWalls(c.x,c.y)){
    const old=JSON.stringify(chbox(c));
    l.reserved=l.reserved.filter(r=>JSON.stringify(r.box)!==old);
    const candidates=[];
    for(let y=2300;y<=2510;y+=12)for(let x=3040;x<=3555;x+=12)candidates.push([x,y]);
    candidates.sort((a,b)=>Math.hypot(a[0]-c.x,a[1]-c.y)-Math.hypot(b[0]-c.x,b[1]-c.y));
    const spot=candidates.find(([x,y])=>!inWalls(x,y)&&!inWalls(x-25,y+25)&&!inWalls(x+25,y+25)&&!l.reserved.some(r=>l.overlap(r.box,chbox({x,y})))&&!riverOverlaps(plan,chbox({x,y}),8));
    if(!spot)throw Error('No safe place for displaced northern chest');
    [c.x,c.y]=spot;l.reserved.push({kind:'chest',box:chbox(c)});
  }
  return l;
}
// Final world assembly: purposeful links, quiet waystations and contact-aware
// dressing. The approved art plates, terrain collision and loot count stay intact.
function polishValley(l){
  const rect=(x,y,w,h)=>({x,y,w,h}),pad=(b,n)=>rect(b.x-n,b.y-n,b.w+2*n,b.h+2*n),
    cbox=c=>rect(c.x-10,c.y-27,c.w+20,c.h+37),chbox=c=>rect(c.x-19,c.y-26,38,43);
  const wp=l.worldPolish={paths:[],foundations:[],waystations:[],edges:[],motes:[],stats:{removed:0,moved:0}};
  const path=(id,width,points,material='earth')=>{const p={id,width,points,material};wp.paths.push(p);return p;};
  const dist=(x,y,pts)=>Math.min(...pts.slice(1).map(([bx,by],i)=>{const [ax,ay]=pts[i],dx=bx-ax,dy=by-ay,t=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy||1)));return Math.hypot(x-ax-t*dx,y-ay-t*dy)}));
  // The eight monument entrances remain, including exactly the original
  // three river crossing approaches. Unlike the old radial highways, the
  // routes now have ends and junctions in the inhabited valley.
  l.roads[0]=[l.roads[0][0],[2950,1800],[3050,1800],[3120,1770]];
  l.roads[2]=[l.roads[2][0],[1800,2320],[1785,2540],[1750,2800],[1750,2985],[1800,3160]];
  l.roads[1]=l.roads[1].slice(0,8).concat([[2735,2750]]);
  l.roads[3]=l.roads[3].slice(0,5);
  l.roads[5]=[l.roads[5][0],[1480,1480],[1240,1240]];
  l.roads[6]=[l.roads[6][0],[1800,1340],[1800,1130],[1800,990]];
  l.roads[7]=l.roads[7].slice(0,-1);
  // Narrow, naturally curved regional walking paths. The old paved spokes
  // dissolve into local material rather than cutting through entire biomes.
  path('forest-approach',29,[[1240,1240],[1165,1160],[1100,1085],[1056,1007]],'grove');
  path('old-north-trail',27,[[1800,990],[1815,900],[1815,815],[1800,736],[1820,645],[1820,560],[1800,466],[1810,375],[1830,270],[1800,155]],'grove');
  path('foresters-link',26,[[700,458],[650,476],[600,500],[550,545],[480,600],[455,695],[490,795],[545,906],[620,990],[725,1120],[820,1200],[985,1245],[1120,1280],[1240,1240]],'grove');
  path('village-north',29,[[1240,1240],[1270,1330],[1260,1440],[1268,1545],[1330,1645],[1380,1730],[1380,1800]]);
  path('farm-to-ruins',31,[[520,2418],[546,2485],[585,2538],[610,2615]],'ruins');
  path('ruins-south',28,[[1360,3000],[1375,3130],[1348,3250],[1400,3330],[1530,3360],[1650,3340],[1740,3290],[1800,3160]],'ruins');
  path('south-meadows',28,[[1800,3160],[1830,3245],[1828,3330],[1828,3435],[1850,3500],[1900,3500],[1980,3515],[2015,3560],[2115,3556]],'earth');
  path('river-valley-link',29,[[1800,2350],[1890,2440],[2010,2480],[2130,2530],[2270,2540]],'earth');
  path('merchant-north',32,[[3120,1770],[3140,1650],[3100,1530],[3150,1405],[3090,1290],[3020,1180],[3010,1090]],'earth');
  path('merchant-south',30,[[3120,1770],[3130,1900],[3050,2020],[2990,2130],[3030,2240],[3020,2340],[2930,2450],[2890,2530],[2910,2630]],'earth');
  path('east-overlook',25,[[3120,1770],[3240,1805],[3345,1770],[3410,1720]],'earth');
  // Regional lane linking the southern shore to the meadow without forcing
  // travellers back to the central monument.
  path('lake-west-lane',24,[[1800,3160],[1860,3175],[1945,3194],[2010,3193],[2090,3179]],'lake');
  // Crossings / bends with meaningful destinations. Use the existing
  // original sprite vocabulary, not a row of unrelated landmarks.
  const stations=[
    {id:'foresters',x:516,y:610,material:'grove',rx:82,ry:58,props:[['mossLog',-55,1,85,54],['groveStone',29,-28,28,44],['lamp',44,21,24,55]],mood:'pollen'},
    {id:'north-shrine',x:1800,y:155,material:'grove',rx:58,ry:43,props:[['groveStone',0,-38,42,66],['groveLog',-52,-10,56,35]],mood:'magic'},
    {id:'east-trade',x:3120,y:1770,material:'earth',rx:104,ry:73,props:[['stall',-77,-31,107,88],['lamp',-41,25,29,69],['barrel',-96,14,24,29],['crate',-69,12,32,28],['blueStall',77,-34,98,83],['banner',90,16,42,72]],mood:'warm'},
    {id:'river-watch',x:3410,y:1720,material:'earth',rx:83,ry:52,props:[['watchtower',0,-36,93,135],['lamp',-48,9,25,58],['barrel',49,0,27,29]],mood:'warm'},
    {id:'south-crossing',x:1800,y:3160,material:'earth',rx:71,ry:51,props:[['well',-65,-34,80,93],['lamp',-44,14,28,65],['crate',-92,21,30,27],['mossLog',66,-32,69,42]],mood:'pollen'},
    {id:'old-border',x:546,y:2485,material:'ruins',rx:74,ry:46,props:[['ruinShrine',-55,-5,57,79],['lamp',53,-12,25,61]],mood:'magic'}
  ];
  const allPaths=()=>[...l.roads.map(points=>({points,width:44})),...l.villagePaths,...l.mosswatch.paths,...l.mosswatch.realm.paths,...l.whisperwood.paths,...l.cinderfall.paths,...l.lilyglass.paths,...wp.paths];
  const near=(x,y,margin=0,paths=allPaths())=>paths.some(p=>dist(x,y,p.points)<p.width*.51+margin);
  const water=(x,y)=>{
    const island=l.lilyglass.islandRows;
    if(y>=island[0].y&&y<=island.at(-1).y){const b=riverBankAt({rows:island},y);if(x>b.left+9&&x<b.right-9)return false;}
    return riverOverlaps(l.riverPlan,rect(x-3,y-3,6,6),4);
  };
  const cliff=(x,y)=>terrainSurface(l,{x,y}).kind==='cliff';
  const foundations=(x,y,w,h,material,door=null,extra={})=>wp.foundations.push({x,y,w,h,material,door,...extra});
  // Lake paths are attached to the actual porch, with a broadly worn
  // apron rather than a tiny line ending in grass. All ten plots have one.
  const lake=l.lilyglass;
  // Repair a handful of older local lanes whose centre lines touched a
  // footprint. Preserve the same plot, existing destination and collision.
  const townPath=l.villagePaths.find(p=>p.house===2);
  townPath.points.splice(2,4,[405,2108],[372,2113],[331,2091],[294,2054]);
  const farmExit=l.villagePaths.find(p=>p.points.some(([x,y])=>x===520&&y===2355));
  if(farmExit)farmExit.points.splice(1,2,[555,2187],[548,2220]);
  const farmLane=l.villagePaths.find(p=>p.points.some(([x,y])=>x===1050&&y===2418));
  if(farmLane){const i=farmLane.points.findIndex(([x,y])=>x===1050&&y===2418);farmLane.points.splice(i+1,0,[1090,2440],[1130,2420]);}
  const realm=l.mosswatch.realm.paths;
  realm[0].points=realm[0].points.map(([x,y])=>x===250&&y===3025?[225,3025]:x===425&&y===2598?[425,2645]:[x,y]);
  realm[3].points=[[277,2800],[256,2850],[251,2898],[232,2910],[199,2907]];
  realm[5].points=[[227,3130],[218,3205],[168,3220]];
  realm[7].points=[[1114,3393],[1117,3435],[1148,3435]];
  l.mosswatch.realm.decals=l.mosswatch.realm.decals.filter(d=>!(d.x<360&&d.y<3245&&realm.some(p=>dist(d.x,d.y,p.points)<p.width*.34+d.w*.5)));
  const cp=l.cinderfall.paths;
  cp[0].points.splice(5,2,[3050,823],[3090,811],[3135,790],[3170,738]);
  cp[5].points[0]=[3090,811];
  cp[1].points.splice(3,1,[2785,805],[2762,757]);
  cp[7].points=[[3010,800],[2963,792],[2960,766],[2975,733],[2982,709]];
  cp[10].points=[[3370,755],[3378,801],[3389,821],[3425,825],[3440,813]];
  const stiltLane=lake.paths.find(p=>p.kind==='door'&&p.points.at(-1)[0]===2899);
  if(stiltLane)stiltLane.points=[[3000,2900],[2986,2930],[2980,2959]];
  for(const p of lake.props.filter(p=>p.home)){
    const old=p.door.slice(),dx={lilyCottage:.20,lilyRoseCottage:.17,lilyFlowerCottage:-.19,lilyManor:.16}[p.name]||0;
    p.door=[p.x+dx*p.w,p.y+1];p.groundSeated=true;
    const approach=lake.paths.find(r=>r.kind==='door'&&Math.hypot(r.points.at(-1)[0]-old[0],r.points.at(-1)[1]-old[1])<.1);
    if(approach){approach.points[approach.points.length-1]=[p.door[0],p.door[1]+13];approach.points.push([p.door[0],p.door[1]-3]);approach.width=21;}
    foundations(p.x,p.y-4,p.w*.70,Math.max(31,p.h*.30),'lake',p.door,{name:p.name,front:true});
  }
  for(const p of lake.props.filter(p=>p.waterHouse)){
    // Only the land-facing bank is a doorstep; wet supports are visually
    // submerged in the renderer. The original deck/body geometry remains.
    const door=p.name==='lilyStiltB'?[2708,2828]:p.name==='lilyStiltA'?[2980,2959]:[2190,3010];
    p.shoreDoor=door;
    foundations(door[0]+(p.name==='lilyMill'?-9:9),door[1]-3,37,24,'lake',door,{shore:true});
  }
  for(const h of l.houses){foundations(h.x+h.w/2,h.y+h.h-5,(h.w+13)*.64,33,'village',[h.door.x,h.door.y+3],{name:h.style||'villageHouse',front:true});}
  for(const p of l.landmarks){
    if(p.home||p.waterHouse||p.deck||p.waterOnly||p.compoundPart)continue;
    if(p.outskirts&&/^ruin(Cottage|Guardhouse|Shrine)$/.test(p.name))foundations(p.x,p.y-5,(p.artW||p.w)*.67,Math.max(28,(p.artH||p.h)*.29),'ruins',null,{name:p.name});
    else if(['cinderMine','cinderHut','groveBurrowA','groveRootbank','lilyGazebo','lilyFishShed','lilyFountain','watchtower','well','stall','blueStall'].includes(p.name)&&!p.castle){
      const mat=p.region==='cinder'?'cinder':p.region==='grove'?'grove':p.region==='lake'?'lake':'village';
      foundations(p.x,p.y-6,p.w*.66,Math.max(22,p.h*.27),mat,null,{name:p.name,front:true});
    }
  }
  const erased=new Set(),mark=b=>{erased.add(JSON.stringify(b));wp.stats.removed++;return false;};
  // Remove only scenery physically occupying new corridors or plot
  // approaches. Distinct roofs/large architecture are never redistributed.
  const newPaths=[...wp.paths,...lake.paths.filter(p=>p.kind==='door')];
  const inLot=(x,y,margin=0)=>wp.foundations.some(f=>f.material==='lake'&&f.front&&Math.abs(x-f.x)<f.w*.80+margin&&y>f.y-f.h*.5&&y<f.y+f.h*.75+margin);
  l.trees=l.trees.filter(t=>!(near(t.x,t.y+12,14,newPaths)||inLot(t.x,t.y+12,14))||mark(t.box));
  l.covers=l.covers.filter(c=>{const x=c.x+c.w/2,y=c.y+c.h/2;return !(near(x,y,Math.min(c.w,c.h)*.32,newPaths)||inLot(x,y,8))||mark(cbox(c));});
  l.ambient=l.ambient.filter(a=>!(near(a.x,a.y,6,newPaths)||inLot(a.x,a.y,5))||mark(a.box));
  // Remove or relocate small overlapping lake props (including former
  // random cherry trees, fishing supplies, and flowers on front steps).
  const architecture=lake.props.filter(p=>p.home||p.waterHouse||p.deck||p.name==='lilyShrine');
  const occupied=architecture.map(p=>p.box);
  const movable=p=>!architecture.includes(p)&&!p.waterOnly;
  const localBlock=(p,x,y)=>{
    const b=rect(x-p.w/2-3,y-p.h-3,p.w+6,p.h+6),foot=rect(x-p.w*.23,y-17,p.w*.46,20);
    const isTree=/lily(Cherry|Willow|Birch)/.test(p.name);
    if(x<1840||x>l.size-15||y<2440||y>l.size-12||water(x,y)||cliff(x,y)||near(x,y,isTree?18:9,[...lake.paths,...wp.paths,...l.roads.map(points=>({points,width:44}))])||inLot(x,y,10))return true;
    if(occupied.some(q=>l.overlap(pad(b,isTree?3:6),q)))return true;
    if(l.reserved.some(r=>r.box!==p.box&&JSON.stringify(r.box)!==JSON.stringify(p.reserveBox||p.box)&&!erased.has(JSON.stringify(r.box))&&['house','landmark','chest','tree'].includes(r.kind)&&l.overlap(foot,r.box)))return true;
    return l.outerChests.some(c=>Math.hypot(c.x-x,c.y-y)<27);
  };
  const lost=new Set();
  for(const p of lake.props.filter(movable)){
    if(!localBlock(p,p.x,p.y)){occupied.push(p.box);continue;}
    const origX=p.x,origY=p.y,oldBox=p.reserveBox||p.box;let spot=null;
    for(let d=20;d<=100&&!spot;d+=20)for(let i=0;i<16&&!spot;i++){const a=i*Math.PI/8,x=Math.round(origX+d*Math.cos(a)),y=Math.round(origY+d*Math.sin(a));if(!localBlock(p,x,y))spot=[x,y];}
    erased.add(JSON.stringify(oldBox));
    if(!spot){lost.add(p);wp.stats.removed++;continue;}
    const [x,y]=spot,dx=x-p.x,dy=y-p.y;p.x=x;p.y=y;p.box={...p.box,x:p.box.x+dx,y:p.box.y+dy};p.bodies=p.bodies.map(([a,b,w,h])=>[a+dx,b+dy,w,h]);if(p.contactY!=null)p.contactY+=dy;
    if(p.reserveBox)p.reserveBox={...p.reserveBox,x:p.reserveBox.x+dx,y:p.reserveBox.y+dy};
    occupied.push(p.box);wp.stats.moved++;
  }
  lake.props=lake.props.filter(p=>!lost.has(p));l.landmarks=l.landmarks.filter(p=>!lost.has(p));
  lake.decals=lake.decals.filter(p=>!(inLot(p.x,p.y,5)||near(p.x,p.y,5,newPaths)));
  lake.yards=lake.yards.filter(([x,y])=>!inLot(x,y,0));
  l.reserved=l.reserved.filter(r=>!erased.has(JSON.stringify(r.box)));
  // Set a scene at each meaningful junction and dress the shoulders.
  // Props choose nearby clear spots, never sit in the lane or on roofs.
  const propBox=(x,y,w,h)=>rect(x-w/2-3,y-h-3,w+6,h+6);
  const existing=()=>[...l.landmarks.map(p=>p.box),...l.houses.map(h=>rect(h.x-7,h.y-38,h.w+14,h.h+45)),...l.outerChests.map(chbox),...l.trees.map(t=>t.box)];
  let occupiedWorld=existing();
  const addStationProp=(s,name,px,py,w,h)=>{
    const target=[s.x+px,s.y+py];let spot;
    for(let d=0;d<=120&&!spot;d+=15)for(let i=0;i<(d?16:1)&&!spot;i++){
      const a=i*Math.PI/8,x=Math.round(target[0]+Math.cos(a)*d),y=Math.round(target[1]+Math.sin(a)*d),b=propBox(x,y,w,h);
      if(b.x<13||b.y<10||b.x+b.w>l.size-13||b.y+b.h>l.size-13||water(x,y)||cliff(x,y)||riverOverlaps(l.riverPlan,b,6)||near(x,y,w*.18+11)||occupiedWorld.some(q=>l.overlap(pad(b,5),q))||l.reserved.some(q=>l.overlap(q.box,b)))continue;
      spot={name,x,y,w,h,box:b,bodies:[[x-w*.25,y-Math.min(24,h*.23),w*.5,Math.min(24,h*.23)]],region:valleyRegionAt({x,y},l.regions)?.id||'wild',waystation:s.id};
    }
    if(!spot)return false;
    l.landmarks.push(spot);l.reserved.push({kind:'landmark',box:spot.box});occupiedWorld.push(spot.box);
    if(['well','watchtower','stall','blueStall','ruinShrine','groveStone'].includes(name)){
      const door=[spot.x,spot.y+15];
      foundations(spot.x,spot.y-3,spot.w*.72,Math.max(20,spot.h*.27),s.material,door,{front:true,name});
      let closest=null;
      for(const path of allPaths())for(let j=1;j<path.points.length;j++){
        const [ax,ay]=path.points[j-1],[bx,by]=path.points[j],dx=bx-ax,dy=by-ay,t=Math.max(0,Math.min(1,((door[0]-ax)*dx+(door[1]-ay)*dy)/(dx*dx+dy*dy||1))),x=ax+t*dx,y=ay+t*dy,dd=Math.hypot(x-door[0],y-door[1]);
        if(!closest||dd<closest.dd)closest={x,y,dd};
      }
      if(closest&&closest.dd<160){
        const a=[closest.x,closest.y],end=door;
        const variants=[[a,end],...[1,-1].map(side=>[a,[spot.x+side*(spot.w*.54+15),spot.y+19],end])];
        const pts=variants.find(pts=>pts.slice(1).every((b,i)=>{
          const a=pts[i];return !spot.bodies.some(([x,y,w,h])=>crossesBox(...a,...b,{x:x-7,y:y-7,width:w+14,height:h+14}))&&!occupiedWorld.some(z=>z!==spot.box&&crossesBox(...a,...b,{x:z.x,y:z.y+z.h*.68,width:z.w,height:z.h*.32}));
        }));
        if(pts)path('approach-'+s.id+'-'+name,16,pts,s.material);
      }
    }
    return true;
  };
  for(const s of stations){
    const pre=l.landmarks.length;
    for(const args of s.props)addStationProp(s,...args);
    wp.waystations.push({id:s.id,x:s.x,y:s.y,material:s.material,props:l.landmarks.length-pre});
    foundations(s.x,s.y,s.rx,s.ry,s.material,null,{station:true});
    for(let i=0;i<8;i++){const a=i*2.39996,r=18+i*5;wp.motes.push({x:s.x+Math.cos(a)*r,y:s.y+Math.sin(a)*r,phase:i*1.41,kind:s.mood});}
  }
  // A final local sweep of small hard props accidentally in old public
  // lanes. Move the entire art, body and reservation as a single unit.
  const movableNames=new Set(['hayBale','lamp','groveStone','cinderSupplies']);
  const regionalPublic=[...l.villagePaths.filter(p=>p.house==null),...l.whisperwood.paths,...l.cinderfall.paths,...wp.paths.filter(p=>!p.id.startsWith('approach-'))];
  for(const p of l.landmarks.filter(p=>movableNames.has(p.name)&&!p.waystation&&!p.castle)){
    if(!p.bodies.some(([x,y,w,h])=>regionalPublic.some(r=>dist(x+w/2,y+h/2,r.points)<Math.min(11,w*.4+3))))continue;
    const orig=p.reserveBox||p.box,oldKey=JSON.stringify(orig);let spot=null;
    for(let d=20;d<=100&&!spot;d+=10)for(let i=0;i<16&&!spot;i++){
      const a=i*Math.PI/8,x=Math.round(p.x+Math.cos(a)*d),y=Math.round(p.y+Math.sin(a)*d),b=propBox(x,y,p.w,p.h);
      if(b.x<14||b.y<14||b.x+b.w>l.size-14||b.y+b.h>l.size-14||water(x,y)||cliff(x,y)||near(x,y,12)||riverOverlaps(l.riverPlan,b,6)||occupiedWorld.some(q=>q!==p.box&&l.overlap(pad(b,4),q))||l.reserved.some(r=>JSON.stringify(r.box)!==oldKey&&l.overlap(r.box,b)))continue;
      if(p.region&&valleyRegionAt({x,y},l.regions)?.id!==p.region)continue;spot=[x,y,b];
    }
    if(spot){const [x,y,b]=spot,dx=x-p.x,dy=y-p.y;l.reserved=l.reserved.filter(r=>JSON.stringify(r.box)!==oldKey);p.x=x;p.y=y;p.box=b;p.bodies=p.bodies.map(([a,b,w,h])=>[a+dx,b+dy,w,h]);if(p.reserveBox)p.reserveBox={...p.reserveBox,x:p.reserveBox.x+dx,y:p.reserveBox.y+dy};l.reserved.push({kind:'landmark',box:p.reserveBox||p.box});wp.stats.moved++;occupiedWorld=existing();}
  }
  // Existing chests remain all reachable, but no chest should block
  // a public highway. Keep its identity while finding a nearby shoulder.
  for(const c of l.outerChests.filter(c=>!c.region||['village','grove','cinder'].includes(c.region))){
    const publicPaths=[...l.roads.map(points=>({points,width:44})),...wp.paths.filter(p=>!p.id.startsWith('approach-')),...(c.region==='grove'?l.whisperwood.paths:c.region==='village'?l.villagePaths.filter(p=>p.house==null):c.region==='cinder'?l.cinderfall.paths:[])];
    if(!near(c.x,c.y,c.region?0:13,publicPaths))continue;
    const surface=terrainSurface(l,c);
    if(surface.kind==='top'||surface.z>2)continue;
    const orig=chbox(c);let p=null;
    for(let d=38;d<=242&&!p;d+=12)for(let i=0;i<16&&!p;i++){
      const a=i*Math.PI/8,x=Math.round(c.x+Math.cos(a)*d),y=Math.round(c.y+Math.sin(a)*d),b=chbox({x,y});
      if(x<20||y<20||x>l.size-20||y>l.size-20||cliff(x,y)||terrainSurface(l,{x,y}).z>5||riverOverlaps(l.riverPlan,b,10)||near(x,y,12)||occupiedWorld.some(q=>l.overlap(pad(b,7),q))||l.reserved.some(r=>l.overlap(r.box,b))||(c.region&&valleyRegionAt({x,y},l.regions)?.id!==c.region))continue;p=[x,y];
    }
    if(p){l.reserved=l.reserved.filter(r=>JSON.stringify(r.box)!==JSON.stringify(orig));[c.x,c.y]=p;l.reserved.push({kind:'chest',box:chbox(c)});wp.stats.moved++;occupiedWorld=existing();}
  }
  // Edge dressing is painted into the ground in small natural clusters,
  // with biome-specific foliage and stones. No extra physics or draw calls.
  let seed=47031;const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)/4294967296;};
  for(const p of wp.paths){
    for(let i=1;i<p.points.length;i++){
      const a=p.points[i-1],b=p.points[i],dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy);
      for(let d=20;d<len;d+=21+rng()*24){
        const side=rng()<.5?-1:1,offset=p.width*.5+13+rng()*20,x=a[0]+dx*d/len+side*dy/len*offset,y=a[1]+dy*d/len-side*dx/len*offset;
        if(x<12||y<12||x>l.size-12||y>l.size-12||water(x,y)||cliff(x,y)||near(x,y,3)||occupiedWorld.some(q=>x>q.x&&x<q.x+q.w&&y>q.y&&y<q.y+q.h))continue;
        wp.edges.push({x,y,w:17+rng()*24,material:p.material,variant:Math.floor(rng()*4),angle:(rng()-.5)*.8});
      }
    }
  }
  for(const s of stations)for(let i=0;i<22;i++){
    const a=i*2.39996,r=50+Math.sqrt(i)*17,x=s.x+Math.cos(a)*r,y=s.y+Math.sin(a)*r*.72;
    if(x<12||y<12||x>l.size-12||y>l.size-12||water(x,y)||cliff(x,y)||near(x,y,9)||occupiedWorld.some(q=>x>q.x-4&&x<q.x+q.w+4&&y>q.y-3&&y<q.y+q.h+3))continue;
    wp.edges.push({x,y,w:20+rng()*30,material:s.material,variant:i%4,angle:(rng()-.5)*.8});
  }
  return l;
}
// Final art-directed grounding pass. Door and apron geometry is authored in
// normalized sprite coordinates AFTER the settlement's decorations move.
const LILY_PORCHES=Object.freeze({
  lilyCottage:[.775,.915,.20],lilyManor:[.66,.974,.17],
  lilyRoseCottage:[.84,.951,.19],lilyFlowerCottage:[.46,.958,.22],
  lilyFishShed:[.57,.96,.29],lilyGazebo:[.28,.97,.20],lilyShrine:[.59,.979,.24]
});
function naturalFoundations(l){
  const lake=l.lilyglass,wp=l.worldPolish,land=lake.props;
  const n=l.natural={porches:[],collars:[],pathJunctions:[]};
  const rect=(x,y,w,h)=>({x,y,w,h});
  const gap=(x,y,points)=>Math.min(...points.slice(1).map(([bx,by],i)=>{
    const [ax,ay]=points[i],dx=bx-ax,dy=by-ay,t=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy||1)));
    return Math.hypot(x-ax-t*dx,y-ay-t*dy);
  }));
  const byId=id=>wp.paths.find(p=>p.id===id);
  // One continuous lane instead of two competing, almost parallel tracks.
  byId('lake-west-lane').points=[[1800,3160],[1860,3175],[1945,3194],[2010,3193],[2090,3193],[2162,3178],[2250,3160]];
  byId('south-meadows').points=[[1800,3160],[1830,3245],[1828,3330],[1828,3435],[1850,3500],[1900,3500],[1980,3515],[2015,3560],[2115,3571],[2220,3555],[2325,3515]];
  // Align the intermediate cross-valley trail with the ACTUAL first paved
  // road's centre; the renderer will cut a clean meeting at its shoulder.
  byId('river-valley-link').points[0]=[1797.95,2350];
  const roads=lake.paths.filter(p=>p.kind==='road');
  const shore=lake.paths.filter(p=>p.kind==='door'&&[[2708,2828],[2980,2959],[2190,3010]].some(([x,y])=>p.points.at(-1)[0]===x&&p.points.at(-1)[1]===y));
  lake.paths=roads.concat(shore);
  // Plot access is a short spur, not a second through-street. Last straight
  // segment leads out from the painted step and underneath its edge.
  const access=[
    [[2770,2785],[2822,2760]],                 // northern cottage
    [[2910,2630],[2973,2622]],                 // manor
    [[2168,2892],[2144,2908]],                 // west cottage
    [[2120,3055],[2090,3062]],                 // rose cottage
    [[2036,3193]],                            // greenhouse on west lane
    [[2200,3398],[2174,3383]],                 // cottage on southern bend
    [[1980,3515]],                            // rose cottage on meadow lane
    [[2115,3571]],                            // greenhouse on meadow lane
    [[3240,3520]],                            // east shore cottage
    [[3450,3320],[3504,3330]]                  // east rose cottage
  ];
  const addPorch=(p,points)=>{
    const [u,v,w]=LILY_PORCHES[p.name],door=[p.x+(u-.5)*p.w,p.y+(v-1)*p.h],width=Math.max(17,p.w*w),front=[door[0],p.y+19];
    p.door=door;p.groundSeated=true;
    const route={width:Math.max(19,width*.88),kind:'door',points:[...points,front,door],plot:[p.x,p.y],name:p.name,porch:{door,front,width}};
    // Deduplicate repeated adjacent coordinates, which otherwise create
    // extra round blobs at the doorstep in the material mask.
    route.points=route.points.filter((a,i,r)=>!i||Math.hypot(a[0]-r[i-1][0],a[1]-r[i-1][1])>1);
    lake.paths.push(route);n.porches.push({name:p.name,x:p.x,y:p.y,door,front,width,path:route});
    n.collars.push({name:p.name,x:p.x,y:p.y,w:p.w,h:p.h,door,front,width,material:'lake'});
    return route;
  };
  land.filter(p=>p.home).forEach((p,i)=>addPorch(p,access[i]));
  const fish=land.find(p=>p.name==='lilyFishShed');
  if(fish)addPorch(fish,[[2390,3185]]);
  const gazebo=land.find(p=>p.name==='lilyGazebo');
  if(gazebo)addPorch(gazebo,[[3360,3440],[3435,3458],[3482,3510],[3500,3550]]);
  const shrine=land.find(p=>p.name==='lilyShrine');
  if(shrine)addPorch(shrine,[[2920,3205]]);
  // Grass/stone collars belong to their CURRENT sprite. Remove stale
  // foundation positions from 0.4.70 (the fishing shed and the gazebo
  // were among the objects relocated by the clearance pass).
  wp.foundations=wp.foundations.filter(f=>f.material!=='lake'||f.shore);
  // Remove only loose clutter on the new porch lines. Structures and
  // their collision footprints remain intact; props are adjusted as a unit.
  const paths=[...lake.paths,...wp.paths];
  const near=(x,y,r=0)=>paths.some(p=>gap(x,y,p.points)<p.width*.48+r);
  const cbox=c=>rect(c.x-10,c.y-27,c.w+20,c.h+37);
  const chestbox=c=>rect(c.x-19,c.y-26,38,43);
  const removed=new Set(),mark=b=>{removed.add(JSON.stringify(b));return false;};
  const porchNear=(x,y,r)=>n.porches.some(p=>Math.hypot(x-p.front[0],y-p.front[1])<p.width*.65+r);
  l.trees=l.trees.filter(t=>!(t.x>1800&&t.y>2380&&(near(t.x,t.y+12,12)||porchNear(t.x,t.y+12,14)))||mark(t.box));
  l.covers=l.covers.filter(c=>{const x=c.x+c.w/2,y=c.y+c.h/2;return !(x>1800&&y>2380&&(near(x,y,Math.min(c.w,c.h)*.30)||porchNear(x,y,8)))||mark(cbox(c));});
  l.ambient=l.ambient.filter(a=>!(a.x>1800&&a.y>2380&&(near(a.x,a.y,6)||porchNear(a.x,a.y,7)))||mark(a.box));
  const solidProps=()=>l.landmarks.filter(p=>!p.deck&&!p.waterOnly);
  const walkable=(x,y,b)=>{
    if(x<1840||x>l.size-12||y<2380||y>l.size-10||terrainSurface(l,{x,y}).kind==='cliff'||riverOverlaps(l.riverPlan,b,4)||near(x,y,11))return false;
    return !l.roadBlocked(b,8);
  };
  for(const p of land.filter(p=>!p.home&&!p.waterHouse&&!p.deck&&!p.waterOnly&&!['lilyShrine','lilyFishShed','lilyGazebo'].includes(p.name))){
    if(!near(p.x,p.y,Math.min(13,p.w*.23))&&!porchNear(p.x,p.y,12))continue;
    const orig=p.reserveBox||p.box;let dest;
    for(let d=18;d<=96&&!dest;d+=12)for(let i=0;i<16&&!dest;i++){
      const a=i*Math.PI/8,x=Math.round(p.x+d*Math.cos(a)),y=Math.round(p.y+d*Math.sin(a)),dx=x-p.x,dy=y-p.y,b={...p.box,x:p.box.x+dx,y:p.box.y+dy},foot=rect(x-9,y-14,18,19);
      if(!walkable(x,y,foot)||porchNear(x,y,16)||b.x<0||b.x+b.w>l.size||solidProps().some(q=>q!==p&&l.overlap(q.box,b))||l.outerChests.some(c=>l.overlap(chestbox(c),b))||l.reserved.some(q=>!removed.has(JSON.stringify(q.box))&&JSON.stringify(q.box)!==JSON.stringify(orig)&&l.overlap(q.box,foot)))continue;
      dest=[x,y,b];
    }
    if(!dest){mark(orig);l.landmarks=l.landmarks.filter(q=>q!==p);lake.props=lake.props.filter(q=>q!==p);continue;}
    const [x,y,b]=dest,dx=x-p.x,dy=y-p.y;removed.add(JSON.stringify(orig));p.x=x;p.y=y;p.box=b;p.bodies=p.bodies.map(([a,b,w,h])=>[a+dx,b+dy,w,h]);if(p.contactY!=null)p.contactY+=dy;
    if(p.reserveBox){p.reserveBox={...p.reserveBox,x:p.reserveBox.x+dx,y:p.reserveBox.y+dy};l.reserved.push({kind:'landmark',box:p.reserveBox});}
  }
  l.reserved=l.reserved.filter(r=>!removed.has(JSON.stringify(r.box)));
  lake.decals=lake.decals.filter(p=>!lake.paths.some(r=>gap(p.x,p.y,r.points)<r.width*.62+5)&&!porchNear(p.x,p.y,4));
  lake.yards=[]; // no disconnected circular patches from old door positions
  wp.edges=wp.edges.filter(p=>!paths.some(r=>gap(p.x,p.y,r.points)<r.width*.48+4)&&!porchNear(p.x,p.y,4));
  // Chest locations must also respect the NEW path, including those in
  // front of the two stone-road junctions. Keep every chest and its region.
  for(const path of wp.paths)for(const end of [path.points[0],path.points.at(-1)])if(l.roads.some(r=>gap(...end,r)<4)&&!n.pathJunctions.some(([x,y])=>Math.hypot(x-end[0],y-end[1])<10))n.pathJunctions.push(end);
  const closeJunction=(x,y,r)=>n.pathJunctions.some(([a,b])=>Math.hypot(x-a,y-b)<r);
  const allWalk=[...paths,...l.roads.map(points=>({points,width:40}))];
  for(const c of l.outerChests){
    if(c.region&&c.region!=='lake')continue;
    if(terrainSurface(l,c).z>6||(!allWalk.some(p=>gap(c.x,c.y,p.points)<p.width*.45+8)&&!closeJunction(c.x,c.y,68)))continue;
    const old=chestbox(c);let pos;
    for(let d=20;d<=116&&!pos;d+=12)for(let i=0;i<16&&!pos;i++){
      const a=i*Math.PI/8,x=Math.round(c.x+Math.cos(a)*d),y=Math.round(c.y+Math.sin(a)*d),b=chestbox({x,y});
      if(x<25||x>l.size-25||y<25||y>l.size-20||terrainSurface(l,{x,y}).kind==='cliff'||riverOverlaps(l.riverPlan,b,7)||allWalk.some(p=>gap(x,y,p.points)<p.width*.5+14)||closeJunction(x,y,84)||porchNear(x,y,14)||solidProps().some(p=>l.overlap(p.box,b))||l.reserved.some(r=>JSON.stringify(r.box)!==JSON.stringify(old)&&l.overlap(r.box,b))||(c.region&&valleyRegionAt({x,y},l.regions)?.id!==c.region))continue;
      pos=[x,y,b];
    }
    if(pos){l.reserved=l.reserved.filter(r=>JSON.stringify(r.box)!==JSON.stringify(old));[c.x,c.y]=pos;l.reserved.push({kind:'chest',box:pos[2]});}
  }
  return l;
}
// Targeted ground continuity pass; keep the approved landmark and physics geometry.
function joinValleyTerrain(l){
  const n=l.natural,wp=l.worldPolish,by=id=>wp.paths.find(p=>p.id===id);
  const dist=(x,y,pts)=>Math.min(...pts.slice(1).map(([bx,by],i)=>{
    const [ax,ay]=pts[i],dx=bx-ax,dy=by-ay,t=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy||1)));
    return Math.hypot(x-ax-t*dx,y-ay-t*dy);
  }));
  // The receiving lane starts IN the old road, and ends at a real
  // junction. The renderer erodes the gold paving only along this overlap.
  n.roadSeams=[];
  const seam=(i,material,receiver,length=95)=>{
    const pts=l.roads[i],[x,y]=pts.at(-1),[a,b]=pts.at(-2),d=Math.hypot(x-a,y-b),ux=(x-a)/d,uy=(y-b)/d;
    const start=[x-ux*length,y-uy*length];
    n.roadSeams.push({i,x,y,ux,uy,length,material});
    receiver.points.unshift(start);
    return start;
  };
  seam(0,'earth',by('merchant-north'),95);
  seam(1,'lake',l.lilyglass.paths.find(p=>p.kind==='road'&&p.points[0][0]===2735),80);
  seam(2,'earth',by('south-meadows'),104);
  const ruinJoin={id:'ruin-gate-transition',material:'ruins',width:40,points:[[1360,3000],[1289,3040],[1235,3100]]};
  seam(3,'ruins',ruinJoin,104);wp.paths.push(ruinJoin);
  seam(5,'grove',by('forest-approach'),105);
  seam(6,'grove',by('old-north-trail'),104);
  // Continue the forest surface underneath the village trail; the
  // receiving dirt material fades in over the overlap, not at a round cap.
  const approach=by('village-north');
  wp.paths.push({id:'forest-to-village-overlap',material:'grove',width:29,points:approach.points.slice(0,4)});
  approach.groveBlend=true;
  approach.points=approach.points.slice(1);
  const ash={id:'ash-hut-approach',material:'cinder',width:32,points:[[3460,855],[3480,839],[3465,822],[3440,813]]};
  seam(7,'cinder',ash,112);wp.paths.push(ash);
  // 0.4.73: one approach serves the hut, rather than a doubled lane.
  // All endpoints and collision bodies stay in their approved locations.
  const mineLanes=l.cinderfall.paths;
  mineLanes[12].points=[[3500,900],[3480,839]];
  mineLanes[12].width=18;mineLanes[9].width=19;mineLanes[11].width=20;
  // This long, dark paved loop carried no landmark across the meadow.
  // Replace it with a much more direct worn earth route from the ruins
  // to the well crossroads; keep stone only within Mosswatch.
  const link=by('ruins-south');link.material='earth';link.width=25;
  link.points=[[1360,3000],[1390,3048],[1450,3090],[1510,3110],[1595,3115],[1680,3130],[1748,3145],[1800,3160]];
  // A well has its own accessible apron and an approach (not an isolated
  // dirt dab). The adjacent lantern and crate belong to the same rest stop.
  const well=l.landmarks.find(p=>p.waystation==='south-crossing'&&p.name==='well');
  if(well){
    const p=by('approach-south-crossing-well');p.width=21;
    p.points=[[1784,3104],[1814,3095],[1830,3079],[1830,3050]];
    n.wellApron={x:well.x,y:well.y+3,width:64,height:45};
    wp.foundations=wp.foundations.filter(f=>!(f.name==='well'&&Math.abs(f.x-well.x)<10&&Math.abs(f.y-well.y)<25));
  }
  // Existing meadow wayside group: gather the supplies at the lamp on a
  // connected small rest patch, without relocating any structural body.
  const lamp=l.landmarks.find(p=>p.waystation==='south-crossing'&&p.name==='lamp');
  const crate=l.landmarks.find(p=>p.waystation==='south-crossing'&&p.name==='crate');
  if(lamp&&crate)wp.paths.push({id:'south-rest-bay',material:'earth',width:19,points:[[1700,3134],[1692,3161],[1699,3172],[1719,3184]]});
  // Root house paths touch the painted door and shop's actual front.
  const grove=l.whisperwood,root=grove.hamlet.rootbank;
  grove.hamlet.rootLanding=null;
  wp.foundations=wp.foundations.filter(f=>f.name!=='groveRootbank');
  const rootA=grove.paths.find(p=>p.points[0][0]===820&&p.points[0][1]===634);
  const rootB=grove.paths.find(p=>p.points[0][0]===892&&p.points[0][1]===681);
  if(rootA){rootA.width=23;rootA.points=[[945,655],[910,641],[882,620],[878,583]];rootA.rootApproach=true;}
  if(rootB){rootB.width=26;rootB.points=[[892,681],[945,655],[997,637],[1014,615]];rootB.rootApproach=true;}
  n.rootSeat={x:root.x,y:root.y,w:root.w,h:root.h,doors:[[878,583],[1014,615]]};
  // Every fenced field gets a soil skirt and a proper gate trail to the
  // nearest adjacent street. Keep its actual fence opening unobstructed.
  n.farmSeats=[];
  for(const f of l.farms){
    const cell=f.w/f.cols,gate=[f.x+(f.open.reduce((a,b)=>a+b,0)/f.open.length+.5)*cell,f.y+f.h+4],front=[gate[0],gate[1]+24];
    let best=null,dd=Infinity;
    for(const p of l.villagePaths.filter(p=>p.house==null))for(let i=1;i<p.points.length;i++){
      const [a,b]=p.points[i-1],[c,d]=p.points[i],dx=c-a,dy=d-b,t=Math.max(0,Math.min(1,((front[0]-a)*dx+(front[1]-b)*dy)/(dx*dx+dy*dy||1))),v=[a+dx*t,b+dy*t],di=Math.hypot(v[0]-front[0],v[1]-front[1]);
      if(di<dd){best=v;dd=di;}
    }
    const route=[gate,front,best];n.farmSeats.push({id:f.id,x:f.x,y:f.y,w:f.w,h:f.h,gate,route});
    wp.paths.push({id:'gate-'+f.id,material:'earth',width:15,points:route});
  }
  // The cottage herb plot belongs on the cottage's side of the lane.
  // Keep the entire modular bed as one mini plot, not four stray sprites.
  const herbs=l.ambient.filter(p=>p.decorGroup==='cottage-herbs');
  if(herbs.length){
    const bed=herbs.find(p=>p.name==='soilBed');
    if(bed){
      const route=[[bed.x+bed.w*.5,bed.y-8],[694,2165],[694,2148]];
      n.farmSeats.push({id:'cottage-herbs',x:bed.x-bed.w/2,y:bed.y-bed.h,w:bed.w,h:bed.h,gate:route[0],route});
      wp.paths.push({id:'herbs-to-cottage',material:'earth',width:12,points:route});
    }
  }
  // Stone bridge access must meet the real paved deck, not stop at the
  // nominal collision width. Water and collision remain untouched.
  n.bridgeMouths=[{x:2570,y:3225,side:1},{x:2835,y:3225,side:-1}];
  // Clear only loose grass/clutter directly in the marked paved overlaps.
  // No changes to chest count, trees, mountains or major structures.
  const newPaths=[...wp.paths.filter(p=>['south-rest-bay','ruins-south','ash-hut-approach','approach-south-crossing-well'].includes(p.id)||p.id.startsWith('gate-')),...grove.paths.filter(p=>p===rootA||p===rootB)];
  const removed=new Set();
  l.ambient=l.ambient.filter(p=>{
    if(p.decorGroup||!['grass','flowers','rock','pebbles','flower'].includes(p.name))return true;
    const onMain=l.roads.some(r=>dist(p.x,p.y,r)<23),onNew=newPaths.some(r=>dist(p.x,p.y,r.points)<r.width*.42+3);
    if(!(onMain||onNew))return true;if(p.box)removed.add(JSON.stringify(p.box));return false;
  });
  l.reserved=l.reserved.filter(p=>!removed.has(JSON.stringify(p.box)));
  return buildDiscoveries(buildLandscape(refineRoadRoutes(l)));
}
// 0.4.74: roads tell a story, rather than forming loops around arbitrary
// empty patches. This pass only changes walking-surface art, not bodies.
function refineRoadRoutes(l){
  const g=l.whisperwood.paths,oldEastLoop=g[6],oldArchStub=g[14];
  // One eastern woodland route climbs toward the shrine. The two
  // decorative loops back to the north road are no longer roads.
  g[5].points=[[1800,736],[1890,735],[1950,684],[1985,612],[1960,536]];
  g[5].width=21;g[15].width=16;
  // A single shared branch enters the rootbank, then forks to its two
  // real doors. The former closely spaced strips made a grass wedge.
  const trunk={id:'rootbank-entry',width:24,points:[[925,704],[940,677],[945,655]]};
  g[9].points=[[945,655],[914,630],[894,608],[878,583]];g[9].width=17;
  g[10].points=[[945,655],[982,640],[1014,615]];g[10].width=20;
  // West hamlet: one direct route past the waystation/chest instead
  // of a hook which ended in empty grass south of the rootbank.
  g[12].width=21;
  g[13].points=[[840,840],[738,897],[657,900],[593,892],[545,906]];g[13].width=17;
  l.whisperwood.paths=g.filter(p=>p!==oldEastLoop&&p!==oldArchStub).concat(trunk);
  // The mining town needs a through route to the merchant road, but
  // neither of the old lower rings served a structure or a chest.
  const c=l.cinderfall.paths,oldAshLoop=c[14];
  c[13].points=[[3033,958],[3030,1015],[3010,1090]];c[13].width=23;
  l.cinderfall.paths=c.filter(p=>p!==oldAshLoop);
  // Short, worn front approaches at the ruined buildings. Their
  // threshold positions match the original props, not a random endcap.
  const r=l.mosswatch.realm.paths;
  r[3].points=[[272,2910],[232,2905],[194,2893],[181,2879]];r[3].width=19;
  r[4].points=[[225,3025],[270,3041],[305,3038],[305,3021]];r[4].width=19;
  r[5].points=[[273,3209],[221,3213],[187,3213],[153,3200]];r[5].width=19;
  r[6].width=18;r[7].width=19;
  r[8].points=[[340,2645],[308,2682],[255,2684],[235,2660]];r[8].width=20;
  l.roadRefinement={removedLoops:3,removedStub:1,rootJunction:[945,655],ruinDoors:[[181,2879],[305,3021],[153,3200],[235,2660]]};
  return l;
}
// 0.4.76 – Small transition landscapes, not extra named gameplay biomes.
// The five regional settlements and all collision/loot/road records remain
// identical. These are authored terrain pockets with low, non-solid ground
// planting, clustered instead of scattering a lawn full of random sprites.
function buildLandscape(l){
  const pockets=[
    {id:'west-wildflower-meadow',x:235,y:845,rx:240,ry:370,kind:'wild',count:34},
    {id:'woodland-fringe',x:630,y:1110,rx:395,ry:210,kind:'wood',count:34},
    {id:'north-valley-folds',x:1535,y:1280,rx:365,ry:245,kind:'meadow',count:34},
    {id:'north-riverbank',x:2130,y:1120,rx:215,ry:320,kind:'wet',count:27},
    {id:'cinder-verge',x:3065,y:1370,rx:465,ry:260,kind:'dry',count:34},
    {id:'east-market-meadow',x:3205,y:1920,rx:340,ry:260,kind:'wild',count:26},
    {id:'lilyglass-river-meadow',x:2970,y:2225,rx:390,ry:245,kind:'wet',count:34},
    {id:'old-border-woodland',x:1325,y:2405,rx:240,ry:210,kind:'wood',count:24},
    {id:'south-valley-folds',x:1620,y:2770,rx:280,ry:365,kind:'meadow',count:34},
    {id:'south-wildflower-meadow',x:1515,y:3410,rx:320,ry:205,kind:'wild',count:30}
  ];
  const landscape=l.landscape={pockets,clusters:[],decor:[],version:1};
  const paths=[...l.roads.map(points=>({points,width:42})),...l.villagePaths,...l.mosswatch.paths,...l.mosswatch.realm.paths,
    ...l.whisperwood.paths,...l.cinderfall.paths,...l.lilyglass.paths,...l.worldPolish.paths.filter(p=>p.id!=='forest-to-village-overlap')];
  const segments=paths.flatMap(p=>p.points.slice(1).map(([bx,by],i)=>{
    const [ax,ay]=p.points[i],dx=bx-ax,dy=by-ay;return {ax,ay,dx,dy,len:dx*dx+dy*dy||1,r:p.width*.5};
  }));
  const pathsNear=(x,y,n)=>segments.some(s=>{
    const r=s.r+n;if(x<Math.min(s.ax,s.ax+s.dx)-r||x>Math.max(s.ax,s.ax+s.dx)+r||y<Math.min(s.ay,s.ay+s.dy)-r||y>Math.max(s.ay,s.ay+s.dy)+r)return false;
    const t=Math.max(0,Math.min(1,((x-s.ax)*s.dx+(y-s.ay)*s.dy)/s.len));return (x-s.ax-t*s.dx)**2+(y-s.ay-t*s.dy)**2<r*r;
  });
  let seed=476731;
  const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)/4294967296;};
  const choose=a=>a[Math.floor(rand()*a.length)],rect=(x,y,w,h)=>({x,y,w,h});
  const clear=(x,y,r)=>{
    if(x<r+5||y<r+5||x>l.size-r-5||y>l.size-r-5||Math.hypot(x-l.center,y-l.center)<330||x>2470&&y<1300)return false;
    const b=rect(x-r,y-r,r*2,r*2);
    if(pathsNear(x,y,r+15)||riverOverlaps(l.riverPlan,b,10)||l.reserved.some(p=>l.overlap(p.box,b)))return false;
    const spot=terrainSurface(l,{x,y});if(spot.kind==='cliff'||spot.z>5)return false;
    return !landscape.decor.some(p=>Math.hypot(p.x-x,p.y-y)<(p.w+r*2)*.36);
  };
  const palettes={
    wood:['fern','grass','grass','leaves','moss','roots','wild'],
    meadow:['grass','grass','grass','grass','wild','fern','pebbles'],
    wild:['grass','grass','grass','flowers','wild','grass','fern'],
    wet:['grass','grass','fern','wild','reeds','moss','pebbles'],
    dry:['grass','dry','dry','grass','pebbles','moss','leaves']
  };
  // Several plants per patch, separated by open turf; avoid roofs, doors,
  // chests, water, native height art and the full organic road margin.
  for(const p of pockets){
    let placed=0;
    for(let i=0;i<p.count*14&&placed<p.count;i++){
      const a=rand()*Math.PI*2,k=Math.sqrt(rand())*.93,
        x=Math.round(p.x+Math.cos(a)*p.rx*k),y=Math.round(p.y+Math.sin(a)*p.ry*k),
        rx=27+rand()*39,ry=rx*(.39+rand()*.32);
      if(!clear(x,y,13)||landscape.clusters.some(c=>Math.hypot(c.x-x,c.y-y)<Math.min(46,(c.rx+rx)*.54)))continue;
      const cluster={id:p.id,x,y,rx,ry,kind:p.kind,seed:Math.floor(rand()*100000)};
      landscape.clusters.push(cluster);placed++;
      const count=3+Math.floor(rand()*4);
      for(let j=0;j<count*4&&cluster.plants!==count;j++){
        const aa=rand()*Math.PI*2,rr=Math.sqrt(rand()),xx=Math.round(x+Math.cos(aa)*rx*rr),yy=Math.round(y+Math.sin(aa)*ry*rr),
          w=17+rand()*19,name=choose(palettes[p.kind]);
        if(!clear(xx,yy,w*.43))continue;
        landscape.decor.push({x:xx,y:yy,w,name,kind:p.kind,angle:(rand()-.5)*.50,alpha:.77+rand()*.18,pocket:p.id});
        cluster.plants=(cluster.plants||0)+1;
      }
    }
  }
  // A wider, much quieter scatter across the open grass bordering each
  // region, so the five biomes do not feel detached from the new pockets.
  for(let i=0;i<2300&&landscape.decor.length<950;i++){
    const x=Math.round(50+rand()*(l.size-100)),y=Math.round(60+rand()*(l.size-120));
    const z=valleyRegionAt({x,y},l.regions),kind=z?.id==='grove'||z?.id==='ruins'?'wood':z?.id==='lake'?'wet':'meadow';
    const w=17+rand()*12;if(z?.id==='cinder'||!clear(x,y,w*.48))continue;
    landscape.decor.push({x,y,w,name:choose(palettes[kind]),kind,angle:(rand()-.5)*.4,alpha:.69+rand()*.22,pocket:null});
  }
  return l;
}
// 0.4.77: little stories between the five established regions. Physical
// props participate in existing navigation/collision; wildlife is ambient.
function buildDiscoveries(l){
  const sceneDefs=[
    {id:'forgotten-west-boundary',x:235,y:600,kind:'abandoned',mat:'grove',pieces:[['discoveryFence',-42,-8,76,45],['discoveryFence',48,-12,69,41],['discoveryCart',-20,58,66,54],['discoverySupplies',57,52,36,32]]},
    {id:'woodland-hunters-rest',x:585,y:1040,kind:'camp',mat:'grove',pieces:[['discoveryTent',-42,-2,89,80],['discoveryFire',35,48,42,26],['discoverySupplies',60,-12,41,33],['groveLog',-55,65,56,36]]},
    {id:'north-valley-camp',x:1580,y:1240,kind:'warm-camp',mat:'earth',pieces:[['discoveryTent',-54,-8,92,77],['discoveryTent',59,-2,74,63],['discoveryFire',6,52,48,30],['discoverySupplies',-65,52,35,31]]},
    {id:'river-ward',x:2190,y:1160,kind:'mystery',mat:'grove',pieces:[['discoveryRune',0,-2,70,100],['groveBoulder',-63,36,51,48],['groveStone',49,44,37,48],['groveLog',57,-25,53,35]]},
    {id:'lost-cinder-caravan',x:3240,y:1425,kind:'abandoned',mat:'earth',pieces:[['discoveryCart',-43,3,95,71],['discoverySupplies',50,12,48,47],['discoveryFence',45,-34,73,43],['groveBoulder',-62,63,38,33]]},
    {id:'east-travellers-rest',x:3205,y:1980,kind:'warm-camp',mat:'earth',pieces:[['discoveryTent',-43,-3,94,76],['discoveryFire',36,49,45,29],['discoverySupplies',48,-14,42,35],['groveLog',-60,61,57,38]]},
    {id:'old-south-border',x:1430,y:2425,kind:'mystery',mat:'ruins',pieces:[['discoveryRune',-2,-4,69,100],['discoveryFence',-72,34,72,41],['groveBoulder',54,45,47,44],['groveStone',57,-24,36,47]]},
    {id:'south-valley-ruined-croft',x:1600,y:2900,kind:'abandoned',mat:'ruins',pieces:[['ruinCottage',-28,0,103,81],['discoveryFence',74,20,69,41],['discoveryCart',-48,76,62,47],['discoverySupplies',54,79,33,30]]},
    {id:'southern-drovers-camp',x:1495,y:3400,kind:'camp',mat:'earth',pieces:[['discoveryTent',-53,-4,77,69],['discoveryFence',55,-10,79,47],['discoveryFire',-3,56,44,29],['discoverySupplies',64,51,37,32]]},
    {id:'east-river-abandoned-shelter',x:2875,y:2260,kind:'abandoned',mat:'grove',pieces:[['discoveryCart',-34,-4,83,62],['discoveryFence',54,2,70,42],['discoverySupplies',-46,52,44,35],['groveLog',53,58,62,40]]}
  ];
  const d=l.discoveries={sites:[],animals:[],version:1};
  const rect=(x,y,w,h)=>({x,y,w,h}),pad=(b,n)=>rect(b.x-n,b.y-n,b.w+2*n,b.h+2*n);
  const routes=[...l.roads.map(points=>({points,width:44})),...l.villagePaths,...l.mosswatch.paths,...l.mosswatch.realm.paths,
    ...l.whisperwood.paths,...l.cinderfall.paths,...l.lilyglass.paths,...l.worldPolish.paths.filter(p=>p.id!=='forest-to-village-overlap')];
  const segments=routes.flatMap(p=>p.points.slice(1).map((b,i)=>({a:p.points[i],b,r:p.width/2})));
  // Local index keeps this placement pass cheap on mobile. World geometry
  // is still exact; grid cells only narrow the candidate list.
  function index(){
    const cells=new Map,visit=(b,fn)=>{
      for(let y=Math.floor(b.y/128);y<=Math.floor((b.y+b.h)/128);y++)
        for(let x=Math.floor(b.x/128);x<=Math.floor((b.x+b.w)/128);x++)if(fn(x+':'+y))return true;
      return false;
    };
    return {add(b,v){visit(b,k=>{if(!cells.has(k))cells.set(k,[]);cells.get(k).push(v);});},
      any(b,fn){return visit(b,k=>(cells.get(k)||[]).some(fn));}};
  }
  const occupancy=index(),roadsIndex=index();
  for(const p of l.reserved)if(p.kind!=='ambient')occupancy.add(p.box,p);
  for(const s of segments){const [x,y]=s.a,[u,v]=s.b;roadsIndex.add(pad(rect(Math.min(x,u),Math.min(y,v),Math.abs(u-x),Math.abs(v-y)),s.r+24),s);}
  const occupied=b=>occupancy.any(b,p=>l.overlap(p.box,b));
  const roadBlocked=(b,margin=0)=>roadsIndex.any(b,s=>{
    const a=pad(b,s.r+margin),[x,y]=s.a,[u,v]=s.b;
    return Math.max(x,u)>=a.x&&Math.min(x,u)<=a.x+a.w&&Math.max(y,v)>=a.y&&Math.min(y,v)<=a.y+a.h&&crossesBox(x,y,u,v,{x:a.x,y:a.y,width:a.w,height:a.h});
  });
  const eligible=(x,y)=>x>35&&x<l.size-35&&y>40&&y<l.size-35&&Math.hypot(x-l.center,y-l.center)>355&&!(x>2470&&y<1320);
  const safeGround=b=>{
    if(!eligible(b.x+b.w/2,b.y+b.h/2)||b.x<15||b.y<15||b.x+b.w>l.size-15||b.y+b.h>l.size-15||riverOverlaps(l.riverPlan,b,10))return false;
    for(const p of [{x:b.x+b.w/2,y:b.y+b.h/2},{x:b.x+2,y:b.y+2},{x:b.x+b.w-2,y:b.y+b.h-2}]){
      const s=terrainSurface(l,p);if(s.kind==='cliff'||s.z>5)return false;
    }
    return true;
  };
  const makeProp=(s,p,x,y,flip)=>{
    const [name,dx,dy,w,h]=p,px=Math.round(x+dx*flip),py=Math.round(y+dy),box=rect(px-w/2-3,py-h-3,w+6,h+6),
      solid=name==='discoveryFence'?[[px-w*.43,py-10,w*.86,10]]:
        name==='discoveryFire'?[[px-w*.36,py-h*.47,w*.72,h*.45]]:
          [[px-w*.30,py-Math.min(h*.32,26),w*.60,Math.min(h*.32,26)]];
    return {name,x:px,y:py,w,h,bodies:solid,box,site:s.id,region:valleyRegionAt({x:px,y:py},l.regions)?.id||'wild',flip:flip<0,discovery:true};
  };
  for(const s of sceneDefs){
    let chosen=null;
    for(let r=0;r<=285&&!chosen;r+=18)for(let a=0;a<(r?16:1)&&!chosen;a++)for(const mirror of [1,-1]){
      const angle=a*Math.PI/8,x=Math.round(s.x+r*Math.cos(angle)),y=Math.round(s.y+r*Math.sin(angle));
      if(!eligible(x,y)||d.sites.some(v=>Math.hypot(v.x-x,v.y-y)<195))continue;
      const props=[];
      for(const [pieceIndex,piece] of s.pieces.entries()){
        let prop=null;
        for(let off=0;off<=80&&!prop;off+=20)for(let k=0;k<(off?12:1)&&!prop;k++){
          const theta=k*Math.PI/6,px=x+off*Math.cos(theta),py=y+off*Math.sin(theta),p=makeProp(s,piece,px,py,mirror);
          if(occupied(pad(p.box,2))||roadBlocked(p.box,9)||!safeGround(p.box)||
            props.some(v=>l.overlap(pad(v.box,2),p.box)))continue;
          prop=p;
        }
        if(prop)props.push(prop);else if(pieceIndex===0)break;
      }
      if(props.length<(s.id==='south-valley-ruined-croft'?2:3)||((s.kind==='camp'||s.kind==='warm-camp')&&!props.some(p=>p.name==='discoveryFire')))continue;
      const foot=rect(x-25,y-22,50,45);if(!safeGround(foot))continue;
      chosen={id:s.id,x,y,kind:s.kind,mat:s.mat,props:props.map(p=>p.name),mirror};d.sites.push(chosen);
      for(const p of props){l.landmarks.push(p);l.reserved.push({kind:'discovery',box:p.box});occupancy.add(p.box,{kind:'discovery',box:p.box});}
      break;
    }
  }
  // Remove only soft plants under the newly seated props and footprints;
  // the existing environment, chests and path art remain untouched.
  const newboxes=l.landmarks.filter(p=>p.discovery).map(p=>p.box);
  const oldAmbient=l.ambient.filter(p=>newboxes.some(b=>l.overlap(b,p.box)));
  l.ambient=l.ambient.filter(p=>!oldAmbient.includes(p));
  l.reserved=l.reserved.filter(p=>p.kind!=='ambient'||!newboxes.some(b=>l.overlap(b,p.box)));
  l.landscape.decor=l.landscape.decor.filter(p=>!newboxes.some(b=>l.overlap(b,rect(p.x-p.w*.48,p.y-p.w*.65,p.w*.96,p.w*1.14)))&&
    !d.sites.some(s=>Math.hypot((p.x-s.x)/48,(p.y-s.y-39)/34)<1));
  l.landscape.clusters=l.landscape.clusters.filter(p=>!newboxes.some(b=>l.overlap(rect(b.x,b.y+b.h*.72,b.w,b.h*.28),rect(p.x-8,p.y-8,16,16))));
  // Real travel paths for small animals, checked as swept ground strips:
  // no wandering through a roof, fence, tree, cliff, pool or river.
  let seed=477931;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)/4294967296;};
  const animalSites=[
    ['fox',260,1050],['deer',420,1180],['deer',1160,1080],['fox',1620,1120],['deer',2100,1400],['deer',3100,1670],
    ['boar',3390,1870],['fox',2900,2060],['deer',1470,2300],['boar',1535,2620],['fox',1670,2960],['deer',1500,3370],
    ['boar',180,2310],['fox',3200,2370],['deer',3250,2220],['rabbit',380,780],['rabbit',1600,1520],['rabbit',3380,2180],['rabbit',1620,3150]
  ];
  const canTravel=(a,b,w)=>{
    const step=Math.max(1,Math.ceil(Math.hypot(a.x-b.x,a.y-b.y)/12)),r=w*.28+7;
    for(let k=0;k<=step;k++){
      const x=a.x+(b.x-a.x)*k/step,y=a.y+(b.y-a.y)*k/step,box=rect(x-r,y-r,2*r,2*r);
      if(occupied(box)||!safeGround(box))return false;
    }return true;
  };
  for(const [name,cx,cy] of animalSites){
    const w=({fox:39,deer:50,boar:43,rabbit:18})[name];let found=false;
    for(let attempt=0;attempt<130&&!found;attempt++){
      const x=Math.round(cx+(rand()-.5)*270),y=Math.round(cy+(rand()-.5)*270),r=24+rand()*35,phi=rand()*Math.PI*2;
      if(!eligible(x,y)||d.animals.some(p=>Math.hypot(p.points[0].x-x,p.points[0].y-y)<75))continue;
      const points=Array.from({length:4},(_,i)=>({x:Math.round(x+Math.cos(phi+i*Math.PI/2)*r),y:Math.round(y+Math.sin(phi+i*Math.PI/2)*r*.72)}));
      if(!points.every((p,i)=>canTravel(p,points[(i+1)%points.length],w)))continue;
      d.animals.push({name,w,points,phase:rand()*8,cycle:Math.round(3800+rand()*2400),id:'animal-'+d.animals.length});found=true;
    }
  }
  return l;
}
function makeValleyLayout(){
  const C=VALLEY_CENTER,W=VALLEY_SIZE,R=VALLEY_RIVER,bridges=VALLEY_BRIDGES.slice(),riverPlan=makeRiverPlan(W,bridges),placementRiver=makeRiverPlan(W,bridges,false);
  const northEast=[[C+Math.SQRT1_2*198,C-Math.SQRT1_2*198],[2050,1540],[2160,1330],[2270,1060],[2350,900],[2415,850],[2595,850],[2710,850],[2910,970],[3210,940],[3460,855],[3640,780]];
  const roads=Array.from({length:8},(_,i)=>{
    if(i===7)return northEast.map(p=>p.slice());
    if(i===3)return [[C-Math.SQRT1_2*198,C+Math.SQRT1_2*198],[1450,2200],[1280,2450],[1280,2700],[1360,3000],[1320,3330],[1190,3650]];
    if(i===1)return northEast.slice(0,8).map(([x,y])=>[x,W-y]).concat([[2910,2630],[3170,2590],[3440,2600],[3640,2660]]);
    const a=i*Math.PI/4;return [[C+Math.cos(a)*198,C+Math.sin(a)*198],[C+Math.cos(a)*2680,C+Math.sin(a)*2680]];
  });
  const regions=[
    {id:'village',name:'EMBERBROOK VILLAGE',x:730,y:1800,rx:510,ry:505},
    {id:'grove',name:'WHISPERWOOD GROVE',x:1580,y:620,rx:570,ry:485},
    {id:'ruins',name:'MOSSWATCH RUINS',x:800,y:2950,rx:545,ry:490},
    {id:'cinder',name:'CINDERFALL',x:3070,y:540,rx:455,ry:450},
    {id:'lake',name:'LILYGLASS BASIN',x:3060,y:3040,rx:465,ry:445}
  ];
  const trails=[
    {width:23,points:[[1800,625],[1705,625],[1620,650],[1530,655],[1450,680]]},
    {width:22,points:[[735,1800],[735,1690],[705,1600]]},
    {width:22,points:[[770,1800],[770,1915],[825,2010]]},
    {width:20,points:[[1280,2700],[1160,2735],[1060,2800],[940,2840],[885,2880],[885,2960],[830,3000],[735,3060],[635,3130]]},
    {width:17,points:[[830,3000],[740,2940],[625,2875],[520,2845]]},
    {width:23,points:[[2910,970],[2880,850],[2850,745],[2860,640],[2890,570]]},
    {width:20,points:[[3460,855],[3450,770],[3460,690],[3440,600]]},
    {width:24,points:[[2910,2630],[2890,2740],[2840,2855],[2830,2970],[2890,3040]]},
    {width:20,points:[[3210,2660],[3270,2780],[3330,2910],[3360,3030]]}
  ];
  const houses=[
    [340,1475,156,120],[560,1395,158,120],[845,1435,170,126],[1050,1580,155,118],
    [350,1910,168,126],[555,2090,166,125],[860,2060,170,125],[1090,1905,155,118]
  ].map(([x,y,w,h],i)=>({x,y,w,h,i,door:{x:x+w/2,y:y+h,approach:{x:x+w/2-26,y:y+h,w:52,h:47}}}));
  const overlap=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
  const pad=(b,n)=>({x:b.x-n,y:b.y-n,w:b.w+2*n,h:b.h+2*n});
  const rect=(x,y,w,h)=>({x,y,w,h});
  const lineBlocked=(box,lines,margin)=>{
    const b=pad(box,margin),q={x:b.x,y:b.y,width:b.w,height:b.h};
    for(const road of lines)for(let i=1;i<road.length;i++)if(crossesBox(...road[i-1],...road[i],q))return true;
    return false;
  };
  const roadBlocked=(box,margin=30)=>lineBlocked(box,roads,margin);
  const trailBlocked=(box,margin=15)=>lineBlocked(box,trails.map(t=>t.points),margin);
  const reserved=[],outerChests=[];
  function pool(type,x,y,rx,ry,phase){
    const rows=12,step=ry*2/rows,edges=[];
    for(let i=0;i<=rows;i++){
      const v=-1+2*i/rows,half=rx*Math.sqrt(Math.max(0,1-v*v)),drift=Math.sin(i*.72+phase)*rx*.075;
      edges.push({y:y-ry+i*step,l:x+drift-half*(.94+.08*Math.sin(i*1.1+phase)),r:x+drift+half*(.94+.06*Math.cos(i*.9+phase))});
    }
    const poly=edges.map(e=>[e.l,e.y]).concat(edges.slice().reverse().map(e=>[e.r,e.y]));
    const bodies=[];
    for(let i=0;i<rows;i++){
      const a=edges[i],b=edges[i+1],l=Math.min(a.l,b.l),r=Math.max(a.r,b.r);
      if(r-l>9)bodies.push([l,a.y,r-l,step]);
    }
    return {type,x,y,rx,ry,poly,bodies,box:rect(x-rx-26,y-ry-19,rx*2+52,ry*2+38)};
  }
  const pools=[pool('lava',3070,400,165,124,.7),pool('lava',3260,645,103,71,2.4),pool('water',3110,3135,213,157,1.3),pool('water',3000,2860,81,66,2.8)];
  for(const p of pools)reserved.push({kind:'pool',box:p.box});
  for(const h of houses){reserved.push({kind:'house',box:rect(h.x-11,h.y-39,h.w+22,h.h+47)},{kind:'door',box:h.door.approach});}
  const outside=b=>{
    if(b.x<14||b.y<14||b.x+b.w>W-14||b.y+b.h>W-14)return false;
    if(riverOverlaps(placementRiver,b,18))return false;
    const px=Math.max(b.x,Math.min(C,b.x+b.w)),py=Math.max(b.y,Math.min(C,b.y+b.h));
    return Math.hypot(px-C,py-C)>229;
  };
  const free=(b,margin=7)=>outside(b)&&!roadBlocked(b,28)&&!trailBlocked(b)&&!reserved.some(r=>overlap(pad(b,margin),r.box));
  const landmarks=[];
  function landmark(name,x,y,w,h,region,solid=true,allowTrail=false){
    const box=rect(x-w/2-3,y-h-3,w+6,h+6);
    if(!outside(box)||roadBlocked(box,25)||(!allowTrail&&trailBlocked(box,13))||reserved.some(r=>overlap(pad(box,7),r.box)))return false;
    const bodies=[];
    if(solid&&name==='arch'){for(const side of [-1,1])bodies.push([x+side*w*.34-w*.11,y-22,w*.22,22]);}
    else if(solid){const fw=name==='wall'?w*.86:name==='stall'?w*.75:name==='lamp'||name==='torch'?w*.34:name==='deadTree'?w*.25:name==='mossLog'?w*.8:w*.56,fh=name==='wall'?20:name==='stall'?35:name==='lamp'||name==='torch'?16:name==='mossLog'?22:29;bodies.push([x-fw/2,y-fh,fw,fh]);}
    landmarks.push({name,x,y,w,h,box,bodies,region});reserved.push({kind:'landmark',box});return true;
  }
  function nearby(x,y,fn,radius=180){
    if(fn(x,y))return true;
    for(let d=20;d<=radius;d+=20)for(let i=0;i<16;i++){const a=i*Math.PI/8;if(fn(Math.round(x+d*Math.cos(a)),Math.round(y+d*Math.sin(a))))return true;}
    return false;
  }
  function add(name,x,y,w,h,id,solid=true,allowTrail=false){
    const z=regions.find(q=>q.id===id);
    return nearby(x,y,(xx,yy)=>valleyRegionAt({x:xx,y:yy},regions)?.id===z.id&&landmark(name,xx,yy,w,h,id,solid,allowTrail));
  }
  // Distinct, widely spaced destinations, with no buildings in the haunted woodland.
  add('well',735,1740,96,116,'village',true,true);
  add('stall',510,1730,118,105,'village');add('stall',955,1735,108,97,'village');
  add('stall',700,1960,110,99,'village');add('well',960,1990,82,100,'village');
  add('shrine',1520,655,98,126,'grove',true,true);
  add('shrine',1290,430,72,93,'grove');add('crystals',1400,780,65,50,'grove',false);
  add('crystals',1685,380,67,52,'grove',false);add('crystals',1135,650,57,44,'grove',false);
  add('crystals',1820,910,60,46,'grove',false);add('crystals',1620,935,54,42,'grove',false);
  // A larger broken temple complex with two actual traversable stone archways.
  add('arch',885,2915,154,124,'ruins',true,true);add('arch',570,3115,140,111,'ruins',true);
  add('wall',440,2770,132,71,'ruins');add('wall',845,2855,117,63,'ruins');
  add('wall',480,2960,108,59,'ruins');add('wall',980,3070,130,69,'ruins');
  add('wall',725,3210,125,67,'ruins');add('wall',1000,2710,115,62,'ruins');
  add('shrine',835,3050,84,108,'ruins');add('shrine',1000,3150,72,93,'ruins');
  add('crystals',555,2905,61,47,'ruins',false);add('crystals',865,3120,60,46,'ruins',false);
  add('crystals',440,3160,61,46,'ruins',false);add('crystals',1020,2900,54,42,'ruins',false);
  // Lamps and fires line human paths, old forest logs and burned relics add strong silhouettes.
  for(const [x,y] of [[455,1760],[675,1855],[850,1750],[1110,1845],[715,1575],[800,2080]])add('lamp',x,y,42,88,'village',true);
  for(const [x,y] of [[1195,760],[1470,880],[1700,495],[1680,1000]])add('mossLog',x,y,105,73,'grove',true);
  for(const [x,y] of [[570,2810],[1100,2930],[750,3250]])add('mossLog',x,y,91,65,'ruins',true);
  add('torch',940,2840,36,93,'ruins',true,true);add('torch',1035,2810,34,88,'ruins',true);
  for(const [x,y,w] of [[2860,380,112],[2900,575,98],[3400,420,118],[3120,625,94],[3345,770,90],[3130,200,101],[2830,710,87],[3430,590,96]])add('basalt',x,y,w,w*.84,'cinder',true);
  for(const [x,y,w] of [[2800,470,107],[3350,315,119],[2990,735,96],[3440,530,112],[2895,250,104],[3170,825,112]])add('deadTree',x,y,w,w*1.03,'cinder',true);
  for(const [x,y] of [[2860,620],[3180,755],[3330,550]])add('torch',x,y,37,96,'cinder',true);
  for(const [x,y] of [[2810,2860],[2880,3180],[3325,3010],[3190,3340],[3000,3410]])add('mossLog',x,y,106,82,'lake',true);
  for(const [x,y] of [[2825,2930],[3330,2925],[2880,3100]])add('lamp',x,y,42,87,'lake',true);
  add('shrine',2890,2990,84,108,'lake',true);
  add('crystals',3275,2900,58,43,'lake',false);
  function putChest(x,y,region=null){
    return nearby(x,y,(xx,yy)=>{
      const box=rect(xx-19,yy-26,38,43);
      if(!outside(box)||reserved.some(r=>overlap(pad(box,12),r.box))||(region&&valleyRegionAt({x:xx,y:yy},regions)?.id!==region))return false;
      outerChests.push({x:xx,y:yy,region});reserved.push({kind:'chest',box});return true;
    },150);
  }
  for(const h of houses)putChest(h.door.x+52,h.door.y+36,'village');
  for(const [x,y,id] of [[530,1740,'village'],[920,1940,'village'],[1450,530,'grove'],[1280,510,'grove'],[1710,790,'grove'],[1380,870,'grove'],[1920,670,'grove'],[1590,325,'grove'],[625,2910,'ruins'],[490,2825,'ruins'],[825,2900,'ruins'],[930,3175,'ruins'],[560,3200,'ruins'],[730,3090,'ruins'],[1050,2750,'ruins'],[2845,545,'cinder'],[3000,615,'cinder'],[3390,395,'cinder'],[3355,725,'cinder'],[3060,210,'cinder'],[2900,780,'cinder'],[2820,2900,'lake'],[2890,3150,'lake'],[3350,2990,'lake'],[3290,3290,'lake'],[3010,3390,'lake'],[3180,2850,'lake']])putChest(x,y,id);
  for(const [x,y] of [[1800,1260],[1800,2350],[1200,1180],[1200,2400],[500,550],[430,1080],[3100,1220],[3030,1880],[3200,2550],[2010,3200]])putChest(x,y);
  let seed=43281;
  const rand=()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;};
  const covers=[],trees=[],ambient=[];
  function cover(cx,cy,kind,w,h){
    const c={x:cx-w/2,y:cy-h/2,w,h,kind,shape:'ellipse'},box=rect(c.x-10,c.y-27,w+20,h+37);
    if(!free(box,9))return false;covers.push(c);reserved.push({kind:'cover',box});return true;
  }
  function treeAt(x,y,name,w){
    const h=w*(name==='pine'?206/142:name==='oak'?207/200:206/185),box=rect(x-w/2,y+23-h,w,h);
    if(!free(box,9))return false;trees.push({x,y,name,w,h,box});reserved.push({kind:'tree',box});return true;
  }
  // Plant distinct dense forest edges and pockets before filling the larger valley.
  for(const z of regions){
    const count=z.id==='grove'?47:z.id==='ruins'?35:z.id==='lake'?34:z.id==='cinder'?0:15;
    for(let i=0,placed=0;i<5000&&placed<count;i++){
      const a=rand()*Math.PI*2,d=Math.sqrt(rand())*.97,x=z.x+Math.cos(a)*d*z.rx,y=z.y+Math.sin(a)*d*z.ry;
      if(z.id!=='village'&&d<.26)continue;
      const name=z.id==='ruins'?(i%4?'pine':'oak'):z.id==='grove'?(i%3?'pine':'oak'):i%3?'oak':'goldoak';
      if(treeAt(x,y,name,name==='pine'?75+rand()*19:81+rand()*22))placed++;
    }
    for(let i=0,placed=0;i<3000&&placed<(z.id==='cinder'?0:z.id==='village'?8:21);i++){
      const a=rand()*Math.PI*2,d=Math.sqrt(rand())*.96,x=z.x+Math.cos(a)*d*z.rx,y=z.y+Math.sin(a)*d*z.ry;
      if(cover(x,y,i%3?'bush':'grass',69+rand()*25,50+rand()*18))placed++;
    }
  }
  // Woodland belts between regions create natural journeys instead of disconnected
  // islands on a giant featureless lawn. All trees retain real trunk collision.
  const belts=[[600,1120,340,185],[660,2350,370,205],[1030,900,240,170],[1350,2350,205,240],[2910,1390,380,210],[2990,2250,370,200],[2130,630,175,300],[2100,3110,250,240]];
  for(const [cx,cy,rx,ry] of belts)for(let i=0,placed=0;i<2200&&placed<16;i++){
    const a=rand()*Math.PI*2,d=Math.sqrt(rand()),x=cx+Math.cos(a)*rx*d,y=cy+Math.sin(a)*ry*d;
    if(valleyRegionAt({x,y},regions))continue;
    const name=i%4?'pine':'oak';if(treeAt(x,y,name,name==='pine'?67+rand()*19:81+rand()*18))placed++;
  }
  for(let i=0;i<8;i++){const a=(i+.5)*Math.PI/4;for(const d of [320,354,390,430])if(cover(C+Math.cos(a)*d,C+Math.sin(a)*d,i%2?'bush':'grass',76,56))break;}
  for(let i=0;i<12000&&covers.length<135;i++)cover(85+rand()*(W-170),90+rand()*(W-180),i%3?'bush':'grass',66+rand()*24,48+rand()*15);
  for(let i=0;i<15000&&trees.length<325;i++){
    const name=['oak','goldoak','pine'][trees.length%3],w=name==='pine'?65+rand()*19:77+rand()*21;
    const x=75+rand()*(W-150),y=123+rand()*(W-200);
    if(valleyRegionAt({x,y},regions))continue;
    treeAt(x,y,name,w);
  }
  for(let i=0;i<25000&&ambient.length<740;i++){
    const name=i%10===0?'rock':'grass',w=17+rand()*18,h=w*(name==='rock'?141/206:177/206);
    const x=30+rand()*(W-60),y=35+rand()*(W-80);if(valleyRegionAt({x,y},regions)?.id==='cinder'&&name==='grass')continue;const box=rect(x-w/2,y-h,w,h);
    if(!free(box,3))continue;ambient.push({x,y,name,w,h,box});reserved.push({kind:'ambient',box});
  }
  // A few hand-sized clusters of existing mossy rocks and tuft sprites,
  // away from roads and crossings, bring the banks into the surrounding foliage.
  for(let y=115;y<W-90;y+=57+Math.round(rand()*45)){
    if(bridges.some(b=>Math.abs(b-y)<110))continue;
    const bank=riverBankAt(placementRiver,y);
    for(const side of [-1,1]){
      const x=(side<0?bank.left:bank.right)+side*(34+rand()*19);
      const name=rand()<.36?'rock':'grass',w=24+rand()*20,h=w*(name==='rock'?141/206:177/206);
      const box=rect(x-w/2,y-h,w,h);
      if(!free(box,3))continue;
      ambient.push({x,y,name,w,h,box,riverDecor:true});reserved.push({kind:'ambient',box});
    }
  }
  // Preserve all of the pre-existing procedural dressing away from the
  // enlarged central crossing. Remove only objects now inside the wider
  // ravine or its landmark's approach/overhang clearance.
  const major=riverPlan.decks.find(d=>d.major),clear={x:major.left-128,y:major.y-143,w:major.right-major.left+256,h:286};
  const approach=rect(major.entrance.x0-8,major.y-major.entrance.half-12,major.entrance.x1-major.entrance.x0+16,major.entrance.half*2+24);
  const eastApproach=rect(major.eastLanding.railStart-12,major.y-major.eastLanding.half-20,major.eastLanding.railEnd-major.eastLanding.railStart+88,major.eastLanding.half*2+40);
  // Keep the terminal piers free of tall grass overhanging from the
  // northern bank, including its full rendered canopy rather than trunk only.
  const gateClearing=rect(major.eastLanding.railEnd-28,major.y-82,80,150);
  const blocked=b=>riverOverlaps(riverPlan,b,18)||overlap(b,clear)||overlap(b,approach)||overlap(b,eastApproach)||overlap(b,gateClearing);
  const cbox=c=>rect(c.x-10,c.y-27,c.w+20,c.h+37);
  const prune=(items,boxOf)=>{for(let i=items.length-1;i>=0;i--)if(blocked(boxOf(items[i])))items.splice(i,1);};
  prune(trees,t=>t.box);prune(covers,cbox);prune(ambient,a=>a.box);
  for(let i=reserved.length-1;i>=0;i--)if(['tree','cover','ambient'].includes(reserved[i].kind)&&blocked(reserved[i].box))reserved.splice(i,1);
  return installHealingCamps(joinValleyTerrain(naturalFoundations(polishValley(installLilyglass(installCinderfall(installWhisperwoodGrove(extendMosswatchRealm(installMosswatchCastle(installEmberbrookTerrace({size:W,center:C,river:R,riverPlan,roads,bridges,houses,outerChests,covers,trees,ambient,reserved,roadBlocked,overlap,regions,trails,landmarks,pools,belts}))))))))));
}
const MATCH_WEATHER=Object.freeze({rainChance:.20});
function chooseMatchWeather(random=Math.random){return random()<MATCH_WEATHER.rainChance?'rain':'clear';}
function campsActive(weather){return weather!=='rain';}
function campStatus(weather,hp){return !campsActive(weather)?'CAMPFIRE · EXTINGUISHED':hp<HEALING_CAMP.cap?'CAMPFIRE · +3 HP/S':'CAMPFIRE · 75 HP LIMIT';}
const MATCH_TIPS=['Move inside the dashed circle before the storm closes.','Chests can contain swords, armor and potions. Loot quickly and keep moving.','Campfires heal to 75 HP. In rain they are extinguished.','Save stamina for a sprint when the storm or an opponent closes in.','Keep a spare sword and healing potions in your hotbar.'];
const RAIN_MATCH_TIP='Rain has extinguished the campfires. Look for healing potions instead.';
let matchLoadPercentShown=0,matchTipQueue=[],matchTipIndex=0,matchTipChangedAt=0;
function resetMatchTips(weather,now=Date.now(),random=Math.random){
  const first=Math.floor(random()*MATCH_TIPS.length);
  const ordered=[...MATCH_TIPS.slice(first),...MATCH_TIPS.slice(0,first)];
  matchTipQueue=weather==='rain'?[RAIN_MATCH_TIP,...ordered.filter(t=>!t.startsWith('Campfires'))]:ordered;
  matchTipIndex=0;matchTipChangedAt=now;
  $('matchLoadTip').textContent=matchTipQueue[0];
}
function advanceMatchTip(now=Date.now()){
  // Rotate during genuine loading checkpoints; no timer survives teardown.
  if(matchTipQueue.length<2||now-matchTipChangedAt<5200)return;
  matchTipChangedAt=now;matchTipIndex=(matchTipIndex+1)%matchTipQueue.length;
  const tip=$('matchLoadTip');tip.textContent=matchTipQueue[matchTipIndex];
  if(typeof window!=='undefined'&&!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
    tip.animate?.([{opacity:0,transform:'translateY(3px)'},{opacity:1,transform:'translateY(0)'}],{duration:280,easing:'ease-out'});
}
function matchLoadingProgress(progress,status){
  if(!Number.isFinite(progress))return;
  const n=matchLoadPercentShown=Math.max(matchLoadPercentShown,Math.min(100,Math.max(0,Math.round(progress*100))));
  $('matchLoadPercent').textContent=n+'%';$('matchLoadFill').style.width=n+'%';
  $('matchLoadTrack').setAttribute('aria-valuenow',String(n));
  if(status)$('matchLoadStatus').textContent=status;
  if(n>0&&n<100)advanceMatchTip();
}
function prepareMatchLoading(online,weather){
  $('matchLoadMode').textContent=online?'ONLINE DUEL · UNRANKED':'SOLO RANKED';
  $('matchLoadPlayers').textContent=online?'2':'12';$('matchLoadWeather').textContent=weather==='rain'?'RAIN':'CLEAR';
  resetMatchTips(weather);
  matchLoadPercentShown=0;matchLoadingProgress(0,'LOADING ARENA…');
}
// Let the browser paint the real completed work before beginning the next
// batch. A timeout also allows loading to continue in a background tab.
function matchLoadPaint(){
  return new Promise(resolve=>{
    let frame=0,done=false;
    const finish=()=>{if(done)return;done=true;cancelAnimationFrame(frame);clearTimeout(timer);resolve();};
    const timer=setTimeout(finish,90);
    frame=requestAnimationFrame(()=>{frame=requestAnimationFrame(finish);});
  });
}
let matchRainTile=null;
function makeMatchRainTile(){
  if(matchRainTile)return matchRainTile;
  const c=document.createElement('canvas');c.width=192;c.height=512;
  const g=c.getContext('2d',{alpha:true});g.clearRect(0,0,c.width,c.height);
  // A sparse wraparound texture with no matte, white wash or additive blend.
  for(let i=0;i<9;i++){
    const x=(i*67+23)%192,y=(i*173+31)%512,len=13+(i%4)*4;
    g.strokeStyle=i%3===0?'rgba(130,167,183,.36)':'rgba(187,213,225,.30)';
    g.lineWidth=i%3===0?1.1:.8;
    for(const dx of [-192,0,192])for(const dy of [-512,0,512]){
      g.beginPath();g.moveTo(x+dx,y+dy);g.lineTo(x+dx-len*.375,y+dy+len);g.stroke();
    }
  }
  return matchRainTile=c.toDataURL('image/png');
}
function setupMatchWeather(scene){
  const rain=scene.weather==='rain',overlay=$('rainOverlay');$('weatherStatus').hidden=!rain;overlay.hidden=!rain;
  if(rain)overlay.style.setProperty('--rain-tile','url("'+makeMatchRainTile()+'")');
  $('campMapSymbol').classList.toggle('extinguished',rain);$('campMapTitle').textContent=rain?'CAMPFIRE · OFF':'HEALING CAMP';$('campMapInfo').textContent=rain?'Extinguished by rain':'+3 HP/s, up to 75 HP';
}
// Visual quality only: keep simulation, input, impacts and combat at full rate.
function updateAmbientFrameBudget(scene,delta){
  if(!Number.isFinite(delta)||delta<=0||delta>200)return;
  scene.visualFrameMs=(scene.visualFrameMs??16.67)*.94+delta*.06;
  scene.ambientFrameMs=scene.visualFrameMs>33?66:scene.visualFrameMs>23?50:33;
}
const HEALING_CAMP=Object.freeze({radius:80,rate:3,cap:75,seekBelow:45,seekRange:780});
const NEW_HEALING_CAMPS=Object.freeze([{x:1252,y:1908,id:'west-wayside-fire'},{x:2060,y:2240,id:'south-crossroads-fire'}]);
function installHealingCamps(layout){
  const camps=[];
  for(const p of layout.landmarks.filter(p=>p.name==='discoveryFire')){
    p.healingCamp=true;camps.push({id:p.site||'fire-'+p.x+'-'+p.y,x:p.x,y:p.y});
  }
  for(const c of NEW_HEALING_CAMPS){
    const w=46,h=31,p={name:'discoveryFire',x:c.x,y:c.y,w,h,site:c.id,healingCamp:true,region:valleyRegionAt(c,layout.regions)?.id||'wild',box:{x:c.x-w/2-3,y:c.y-h-3,w:w+6,h:h+6},bodies:[[c.x-w*.36,c.y-h*.47,w*.72,h*.45]]};
    layout.landmarks.push(p);camps.push({...c});
  }
  layout.healingCamps=camps;return layout;
}
function campContains(c,p,margin=0){
  return !!c&&!!p&&Math.hypot(c.x-p.x,c.y-p.y)<=HEALING_CAMP.radius-margin;
}
function healingAt(camps,p){return (camps||[]).find(c=>campContains(c,p))||null;}
function campHealActor(actor,p,camps,seconds){
  const health=actor?.survival?.health;
  if(!Number.isFinite(health)||health<=0||health>=HEALING_CAMP.cap||seconds<=0||!healingAt(camps,p))return 0;
  actor.survival.health=Math.min(HEALING_CAMP.cap,health+HEALING_CAMP.rate*seconds);
  return actor.survival.health-health;
}
function setupHealingCamps(scene){
  scene.healingCamps=scene.valleyLayout.healingCamps||[];
  const g=scene.add.graphics().setDepth(2.35);
  for(const c of campsActive(scene.weather)?scene.healingCamps:[]){
    g.fillStyle(0x64e49a,.065);g.fillCircle(c.x,c.y,HEALING_CAMP.radius);
    g.lineStyle(5,0x6eedaa,.10);g.strokeCircle(c.x,c.y,HEALING_CAMP.radius);
    g.lineStyle(1.7,0x8bf6b9,.65);g.strokeCircle(c.x,c.y,HEALING_CAMP.radius);
    g.lineStyle(1,0xc0ffcf,.26);g.strokeCircle(c.x,c.y,HEALING_CAMP.radius-5);
  }
  scene.campParticleFx=scene.add.graphics().setDepth(7.05);
  $('campHealStatus').hidden=true;
}
function updateHealingCamps(scene,now,delta){
  if(scene.matchEnded||scene.playerDead||now<scene.roundStartAt)return;
  const camps=scene.healingCamps||[],seconds=Math.max(0,Math.min(100,Number.isFinite(delta)?delta:16.67))/1000;
  const localCamp=healingAt(camps,scene.player),active=[],enabled=campsActive(scene.weather);
  if(enabled&&campHealActor(scene,scene.player,camps,seconds)>0){active.push(scene.player);scene.refreshSurvivalHUD();}
  for(const b of scene.rivals||[])if(enabled&&b.alive&&campHealActor(b,b.bodySprite,camps,seconds)>0){
    b.hp=b.survival.health;if(rivalOnScreen(scene,b.bodySprite))active.push(b.bodySprite);
  }
  const status=$('campHealStatus');
  if(status){
    const message=localCamp?campStatus(scene.weather,scene.survival.health):'';
    if(status.textContent!==message)status.textContent=message;
    status.hidden=!message;
  }
  const g=scene.campParticleFx;
  if(g&&now>=(scene.campFxAt||0)){
    scene.campFxAt=now+100;g.clear();
    for(const p of active)for(let i=0;i<4;i++){
      const phase=((now/900+i*.25)%1),a=i*2.399+now/850,x=p.x+Math.cos(a)*(14+phase*6),y=p.y-8-phase*38;
      g.fillStyle(0x80ffc0,(1-phase)*.75);g.fillCircle(x,y,2.4-phase*.7);
      if(i===0){g.lineStyle(1.8,0xc3ffda,1-phase);g.lineBetween(x-3,y,x+3,y);g.lineBetween(x,y-3,x,y+3);}
    }
  }
}
function rivalHealingGoal(scene,b,now,visible,retreat){
  if(!campsActive(scene.weather)){b.healingCamp=null;return null;}
  const hp=b.survival.health,p=b.bodySprite,camps=scene.healingCamps||[];
  if(hp>=HEALING_CAMP.cap-.01){b.healingCamp=null;return null;}
  if(visible&&!retreat)return null;
  if(hp>HEALING_CAMP.seekBelow&&!b.healingCamp)return null;
  const planning=zonePlanningCircle(scene.zone?.state),current=scene.zone?.state?.current;
  const valid=c=>c&&Math.hypot(c.x-p.x,c.y-p.y)<=HEALING_CAMP.seekRange&&(!planning||zoneContains(planning,c,20))&&(!current||zoneContains(current,c,20))&&!(b.campBlocked===c.id&&now<(b.campBlockedUntil||0));
  if(!valid(b.healingCamp))b.healingCamp=camps.filter(valid).sort((a,z)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(z.x-p.x,z.y-p.y))[0]||null;
  return b.healingCamp;
}
function drawHealingCampMap(g,W,s,camps,big,state,weather){
  const r=big?10:2.7*W/100;
  for(const c of camps||[]){
    const x=c.x*s,y=c.y*s,safe=campsActive(weather)&&(!state||zoneContains(state.current,c));
    g.fillStyle=safe?'#174b36':'#3e4240';g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill();
    g.strokeStyle=safe?'#93ffb5':'#b1b8ae';g.lineWidth=big?2:1.0*W/100;g.stroke();
    g.strokeStyle=safe?'#d5ffe2':'#cbd4c8';g.lineWidth=big?2.5:1.2*W/100;
    g.beginPath();if(campsActive(weather)){g.moveTo(x-r*.48,y);g.lineTo(x+r*.48,y);g.moveTo(x,y-r*.48);g.lineTo(x,y+r*.48);}else{g.moveTo(x-r*.4,y-r*.4);g.lineTo(x+r*.4,y+r*.4);g.moveTo(x+r*.4,y-r*.4);g.lineTo(x-r*.4,y+r*.4);}g.stroke();
  }
}
// A closer field view on every viewport; the world and interaction distances stay unchanged.
function valleyCameraZoom(w,h){return Math.max(.86,(w||0)/1050,(h||0)/1050)*1.22;}
// Prefer physical keyboard input per axis when pressed; opposite keys cancel.
// A touch/mouse joystick still works when no keyboard direction is held.
function matchMoveAxes(stick,keys){
  const left=!!(keys?.left?.isDown||keys?.a?.isDown),right=!!(keys?.right?.isDown||keys?.d?.isDown),up=!!(keys?.up?.isDown||keys?.w?.isDown),down=!!(keys?.down?.isDown||keys?.s?.isDown);
  return {x:left||right?Number(right)-Number(left):stick?.x||0,y:up||down?Number(down)-Number(up):stick?.y||0};
}
function valleyRegionAt(p,regions,previous=null){
  // Slight exit hysteresis prevents repeated notices on the same border.
  const contains=(z,margin=0)=>{const power=z.shape==='squircle'?4:2;return Math.abs((p.x-z.x)/(z.rx+margin))**power+Math.abs((p.y-z.y)/(z.ry+margin))**power<=1;};
  if(previous){const z=regions.find(q=>q.id===previous);if(z&&contains(z,15))return z;}
  return regions.find(z=>contains(z))||null;
}
function updateRegionNotice(scene,now){
  const notice=$('regionNotice');if(!notice||!scene.valleyLayout?.regions)return;
  if(scene.matchEnded||scene.playerDead||now<scene.roundStartAt){if(!notice.hidden)notice.hidden=true;return;}
  const place=valleyRegionAt(scene.player,scene.valleyLayout.regions,scene.currentRegion),id=place?.id||null;
  if(id!==scene.currentRegion){
    scene.currentRegion=id;
    if(place){notice.textContent=place.name;scene.regionNoticeUntil=now+2400;notice.hidden=false;}
    else notice.hidden=true;
  }
  if(!notice.hidden&&(scene.worldMapOpen||now>scene.regionNoticeUntil||!$('bagPanel').hidden||!$('lootPanel').hidden))notice.hidden=true;
}
// Story moments are discovered once per match. The atlas shows unexplored
// places, while their names and lore stay hidden until the player approaches.
function updateDiscoveryNotice(scene,now){
  if(typeof ValleyLife==='undefined')return;
  const notice=$('discoveryNotice');if(!notice)return;
  if(scene.matchEnded||scene.playerDead||now<scene.roundStartAt||scene.worldMapOpen||!$('bagPanel').hidden||!$('lootPanel').hidden){
    notice.hidden=true;return;
  }
  if(!scene.lifeSites){scene.lifeSites=ValleyLife.discoveries(scene.valleyLayout);scene.lifeSeen=new Set();}
  if(!notice.hidden&&now<scene.lifeNoticeUntil){$('regionNotice').hidden=true;return;}
  if(!notice.hidden)notice.hidden=true;
  if(now<(scene.lifeNextCheck||0))return;scene.lifeNextCheck=now+180;
  const site=ValleyLife.discover(scene.lifeSites,scene.lifeSeen,scene.player,(a,b)=>terrainReach(scene.valleyLayout,a,b)&&!(scene.rivalNavObjects||[]).some(o=>o.body?.enable!==false&&o.body&&crossesBox(a.x,a.y,b.x,b.y,o.body)));
  if(!site)return;
  $('discoveryTitle').textContent=site.title;$('discoveryStory').textContent=site.story;
  $('regionNotice').hidden=true;scene.lifeNoticeUntil=now+6000;notice.hidden=false;
}
function inCover(p,z){
  if(z.shape==='ellipse'){
    const dx=(p.x-z.x-z.w/2)/(z.w/2),dy=(p.y-z.y-z.h/2)/(z.h/2);
    return dx*dx+dy*dy<=1;
  }
  return p.x>=z.x&&p.x<=z.x+z.w&&p.y>=z.y&&p.y<=z.y+z.h;
}

const monumentLayout=Object.freeze({chestRadius:72,pillarRadius:144,stationRadius:188});
function chestFootprint(x,y){return [x-9,y-4,18,12];}
function pillarFootprint(x,y){return [x-12,y-5,24,18];}
function monumentStations(C=VALLEY_CENTER){
  return Array.from({length:8},(_,i)=>{const a=(i+.5)*Math.PI/4,r=monumentLayout.stationRadius;return {x:C+Math.cos(a)*r,y:C+Math.sin(a)*r,kind:i%2?'banner':'fire',phase:i*1.7};});
}
function monumentFireFootprint(x,y){return [x-17,y-8,34,21];}
function monumentBannerFootprint(x,y){return [x-14,y-7,28,21];}
function navMonumentEdge(a,b,stairWidth=23){
  const dx=b.x-a.x,dy=b.y-a.y;
  // Fast reject when the sweep is outside the monument bounding square.
  if(Math.max(a.x,b.x)<VALLEY_CENTER-234||Math.min(a.x,b.x)>VALLEY_CENTER+234||Math.max(a.y,b.y)<VALLEY_CENTER-234||Math.min(a.y,b.y)>VALLEY_CENTER+234)return true;
  const n=Math.max(1,Math.ceil(Math.hypot(dx,dy)/2.5));
  for(let i=0;i<=n;i++){
    const x=a.x+dx*i/n-VALLEY_CENTER,y=a.y+dy*i/n-VALLEY_CENTER,d=Math.hypot(x,y);
    if(d>=199&&d<233&&(dx*x+dy*y)<-.001&&Math.abs(Math.sin(Math.atan2(y,x)*4))*d/4>=stairWidth)return false;
  }
  return true;
}

function buildRivalNavigation(objects,layout){
  const boxes=objects.filter(o=>o.body?.enable!==false&&o.body).map(o=>{
    const z=o.body;
    const trunk=z.width<=20&&z.height>=18&&z.height<=22;
    const padX=trunk?16:12,padT=trunk?23:18,padB=trunk?9:7;
    return {x:z.x-padX,y:z.y-padT,width:z.width+2*padX,height:z.height+padT+padB};
  });
  const binSize=120,bins=new Map();
  const binKey=(x,y)=>x+','+y;
  for(const b of boxes)for(let y=Math.floor(b.y/binSize);y<=Math.floor((b.y+b.height)/binSize);y++)for(let x=Math.floor(b.x/binSize);x<=Math.floor((b.x+b.width)/binSize);x++){
    const key=binKey(x,y);if(!bins.has(key))bins.set(key,[]);bins.get(key).push(b);
  }
  const pointBoxes=p=>bins.get(binKey(Math.floor(p.x/binSize),Math.floor(p.y/binSize)))||[];
  const segmentBoxes=(a,b)=>{
    const found=new Set();
    for(let y=Math.floor(Math.min(a.y,b.y)/binSize);y<=Math.floor(Math.max(a.y,b.y)/binSize);y++)for(let x=Math.floor(Math.min(a.x,b.x)/binSize);x<=Math.floor(Math.max(a.x,b.x)/binSize);x++)for(const q of bins.get(binKey(x,y))||[])found.add(q);
    return [...found];
  };
  const point=id=>({x:(id%rivalNavWidth+.5)*rivalNavStep,y:(Math.floor(id/rivalNavWidth)+.5)*rivalNavStep});
  const free=new Uint8Array(rivalNavWidth*rivalNavWidth),edgeCache=new Map();
  const inside=(p,b)=>p.x>b.x&&p.x<b.x+b.width&&p.y>b.y&&p.y<b.y+b.height;
  const inset=(p,b)=>Math.min(p.x-b.x,b.x+b.width-p.x,p.y-b.y,b.y+b.height-p.y);
  for(let id=0;id<free.length;id++){
    const p=point(id);free[id]=p.x>=18&&p.y>=18&&p.x<=VALLEY_SIZE-18&&p.y<=VALLEY_SIZE-18&&terrainSurface(layout,p).kind!=='cliff'&&!pointBoxes(p).some(b=>inside(p,b))?1:0;
  }
  const segment=(a,b,escape=false)=>{
    if(b.x<18||b.y<18||b.x>VALLEY_SIZE-18||b.y>VALLEY_SIZE-18||!navMonumentEdge(a,b)||!terrainSegment(layout,a,b))return false;
    return !segmentBoxes(a,b).some(z=>{
      if(escape&&inside(a,z)){
        const d=Math.hypot(b.x-a.x,b.y-a.y);
        if(d>0){
          const probe={x:a.x+(b.x-a.x)*Math.min(1,2/d),y:a.y+(b.y-a.y)*Math.min(1,2/d)};
          // If physics squeezed a bot into the clearance padding, permit a
          // step toward the closest edge, even if the whole step is still inside.
          if(inset(probe,z)<inset(a,z)-.0001)return false;
        }
      }
      return crossesBox(a.x,a.y,b.x,b.y,z);
    });
  };
  const cell=p=>Math.max(0,Math.min(rivalNavWidth-1,Math.floor(p.x/rivalNavStep)))+Math.max(0,Math.min(rivalNavWidth-1,Math.floor(p.y/rivalNavStep)))*rivalNavWidth;
  function neighbors(id){
    if(edgeCache.has(id))return edgeCache.get(id);
    const x=id%rivalNavWidth,y=Math.floor(id/rivalNavWidth),a=point(id),out=[];
    for(const [dx,dy] of [[0,1],[1,0],[0,-1],[-1,0],[1,1],[1,-1],[-1,1],[-1,-1]]){
      const nx=x+dx,ny=y+dy,k=ny*rivalNavWidth+nx;
      if(nx<0||nx>=rivalNavWidth||ny<0||ny>=rivalNavWidth||!free[k])continue;
      if(dx&&dy&&(!free[y*rivalNavWidth+nx]||!free[ny*rivalNavWidth+x]))continue;
      if(navMonumentEdge(a,point(k),20)&&segment(a,point(k)))out.push([k,dx&&dy?Math.SQRT2:1]);
    }
    edgeCache.set(id,out);return out;
  }
  return {point,free,cell,segment,neighbors};
}
function rivalChestReach(p,c,walls,layout,index=null){
  if(Math.hypot(c.x-p.x,c.y-p.y)>55||!terrainReach(layout,p,c))return false;
  return !(index?index(p,c):walls).some(o=>{
    const z=o.body;if(!z||z.enable===false||o===c.zone)return false;
    // Ignore only the chest's own collider. Other chests and walls block access.
    return crossesBox(p.x,p.y,c.x,c.y,{x:z.x,y:z.y,width:z.width,height:z.height});
  });
}
function findRivalPath(nav,from,goal,arrive=30,accept=()=>true){
  if(!nav)return null;
  if(Math.hypot(from.x-goal.x,from.y-goal.y)<=arrive&&accept(from))return [];
  const startId=nav.cell(from),sx=startId%rivalNavWidth,sy=Math.floor(startId/rivalNavWidth);
  // A narrow cliff landing can contain a free grid point without grid
  // neighbors, even though several other cells are directly walkable from
  // the actor. Seed every locally reachable start, not only the nearest.
  const starts=[];
  for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){
    if(sx+dx<0||sx+dx>=rivalNavWidth||sy+dy<0||sy+dy>=rivalNavWidth)continue;
    const id=(sy+dy)*rivalNavWidth+sx+dx;if(!nav.free[id])continue;
    const p=nav.point(id),d=Math.hypot(p.x-from.x,p.y-from.y);
    if(nav.segment(from,p,true)&&nav.neighbors(id).length)starts.push({id,d});
  }
  if(!starts.length)return null;
  const n=nav.free.length,cost=new Float32Array(n).fill(Infinity),prev=new Int32Array(n).fill(-1),closed=new Uint8Array(n),heap=[];
  const heuristic=id=>{const p=nav.point(id);return Math.max(0,(Math.hypot(p.x-goal.x,p.y-goal.y)-arrive)/rivalNavStep);};
  const push=(id,f)=>{const entry={id,f};let i=heap.length;heap.push(entry);while(i>0){const parent=(i-1)>>1;if(heap[parent].f<=f)break;heap[i]=heap[parent];i=parent;}heap[i]=entry;};
  const pop=()=>{const result=heap[0],last=heap.pop();if(heap.length){let i=0;while(i*2+1<heap.length){let j=i*2+1;if(j+1<heap.length&&heap[j+1].f<heap[j].f)j++;if(heap[j].f>=last.f)break;heap[i]=heap[j];i=j;}heap[i]=last;}return result;};
  for(const {id,d} of starts){cost[id]=d/rivalNavStep;push(id,cost[id]+heuristic(id));}
  while(heap.length){
    const id=pop().id;if(closed[id])continue;closed[id]=1;
    const p=nav.point(id);
    if(Math.hypot(p.x-goal.x,p.y-goal.y)<=arrive&&accept(p)){
      const path=[];for(let k=id;k>=0;k=prev[k])path.push(nav.point(k));path.reverse();
      while(path.length>1&&Math.hypot(path[0].x-from.x,path[0].y-from.y)<7)path.shift();
      return path;
    }
    for(const [k,d] of nav.neighbors(id)){
      if(closed[k])continue;const g=cost[id]+d;if(g>=cost[k])continue;cost[k]=g;prev[k]=id;push(k,g+heuristic(k));
    }
  }
  return null;
}
// One loot table for the Solo scene and the authoritative duel server.
// Chest order matches the map: eight Monument chests, then outerChests.
function makeMatchLoot(layout,random=Math.random,weather='clear'){
  const gear=['Sword','Helmet','Chestplate'],potions=['Healing Potion','Stamina Potion'];
  const shuffle=arr=>{for(let i=arr.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]];}return arr;};
  const item=(kind,tier=0)=>initCondition({kind,name:kind.includes('Potion')?kind:([kind==='Sword'?'Wood':'Leather','Iron','Gold'][tier]+' '+kind)});
  let gold=0;
  const makeGear=(kind,central)=>{
    const roll=random(),tier=central?(roll<.86?0:1):(roll<.69?0:roll<.95||gold>=5?1:2);
    if(tier===2)gold++;
    return item(kind,tier);
  };
  const potion=()=>potions[random()<(weather==='rain'?.60:.50)?0:1];
  const plan=shuffle(['Sword','Sword','Sword','Sword','Sword','Sword','Helmet','Chestplate']).map(kind=>{
    const second=gear.filter(q=>q!==kind&&q!=='Sword');
    return [makeGear(kind,true),random()<.65?item(potion()):makeGear(second[Math.floor(random()*second.length)],true)];
  });
  const groups=new Map(),outer=layout.outerChests;
  outer.forEach((c,i)=>{const region=c.region||'wild';if(!groups.has(region))groups.set(region,[]);groups.get(region).push(i);});
  const first=new Array(outer.length);
  for(const ids of groups.values())shuffle(ids).forEach((i,j)=>{first[i]=gear[j%gear.length];});
  // Shuffle generation order too: the global gold cap must not favor one region.
  const scattered=new Array(outer.length);
  for(const i of shuffle(outer.map((_,i)=>i))){
    const kind=first[i],items=[makeGear(kind,false)],r=random(),count=r<.15?1:r<.85?2:3;
    if(count>1)items.push(random()<.75?item(potion()):makeGear(gear.filter(q=>q!==kind)[Math.floor(random()*2)],false));
    if(count>2){
      const available=[...gear,...potions].filter(q=>!items.some(it=>it.kind===q));
      const extra=available[Math.floor(random()*available.length)];
      items.push(extra.includes('Potion')?item(extra):makeGear(extra,false));
    }
    scattered[i]=items;
  }
  if(!gold&&scattered.length){const i=Math.floor(random()*scattered.length);scattered[i][0]=item(scattered[i][0].kind,2);}
  return plan.concat(scattered);
}
function rivalLootPriority(b,item){
  if(item.kind.includes('Potion')){
    const stack=b.bag.find(q=>q.kind===item.kind),qty=stack?.qty??(stack?1:0);
    if(qty>=3||!lootMethods.canStore.call(b,item))return 0;
    const value=item.kind==='Healing Potion'?b.survival?.health:b.survival?.stamina;
    return 32+(100-(value??100))*.45-qty*8;
  }
  const equipped=b.equipment[item.kind],rank=lootMethods.rank(item),oldRank=lootMethods.rank(equipped);
  if(rank>oldRank&&(!equipped||lootMethods.canStore.call(b,equipped)))return (!equipped&&item.kind==='Sword'?120:65)+(rank-oldRank)*12;
  // A fresh spare is valuable only when it can actually replace worn armor.
  if(isArmor(item)&&equipped&&rank>=oldRank&&equipped.durability<equipped.maxDurability*.6&&
     (item.durability??item.maxDurability??100)>equipped.durability+15&&!b.bag.some(q=>q.kind===item.kind&&lootMethods.rank(q)>=rank)&&lootMethods.canStore.call(b,item))return 24+rank*5;
  return 0;
}
function rivalWantsItem(b,item){return rivalLootPriority(b,item)>0;}
function rivalOptimizeGear(b){
  for(const kind of ['Helmet','Chestplate']){
    const old=b.equipment[kind];
    const spare=b.bag.filter(q=>q.kind===kind&&(!old||lootMethods.rank(q)>=lootMethods.rank(old)&&old.durability<old.maxDurability*.4&&q.durability>old.durability+15))
      .sort((a,z)=>lootMethods.rank(z)-lootMethods.rank(a)||(z.durability||0)-(a.durability||0))[0];
    if(spare)lootMethods.equip.call(b,spare,b.bag);
  }
}
function rivalShouldSprint(b,dist,urgent,wasSprinting){
  const reserve=urgent?(wasSprinting?15:35):(wasSprinting?28:55);
  return dist>rivalRules.sprintDistance&&!b.survival.exhausted&&b.survival.stamina>reserve;
}

// The player retains the previously approved southern start; the other
// eleven places are equally spaced on the existing monument ring.
const SURVIVAL_PARTICIPANTS=12;
function survivalSpawns(){
  return Array.from({length:SURVIVAL_PARTICIPANTS},(_,i)=>{
    const a=Math.PI/2+i*Math.PI*2/SURVIVAL_PARTICIPANTS,x=VALLEY_CENTER+Math.cos(a)*153,y=VALLEY_CENTER+Math.sin(a)*153;
    return {x,y,facing:cardinalFacing(VALLEY_CENTER-x,VALLEY_CENTER-y)};
  });
}
function matchResultStats(scene,won){
  const remaining=scene.rivals.filter(b=>b.alive).length;
  const seconds=Math.max(0,Math.floor((scene.time.now-(Number.isFinite(scene.roundStartAt)?scene.roundStartAt:scene.time.now))/1000));
  return {won,place:won?1:remaining+1,kills:scene.kills,seconds};
}
function rivalOnScreen(scene,p){
  // The maximum camera viewport is 1050x1050 world units. Keep a margin
  // for tall sprites and effects; remote simulation continues unchanged.
  return Math.abs(p.x-scene.player.x)<650&&Math.abs(p.y-scene.player.y)<650;
}
/* The Closing Circle. Time is simulation time, not wall-clock time, so
   suspending the app cannot instantly advance the storm or drain health. */
const ZONE_START_RADIUS=2600;
const ZONE_FINAL_SITES=Object.freeze([
  {x:1788,y:2148},{x:684,y:1908},{x:1692,y:732},{x:2940,y:1764},
  {x:804,y:2940},{x:2844,y:2796},{x:3060,y:924}
]);
// Target radii reached at 0:35, 1:00, 1:25, 1:50, 2:15, 2:45.
const ZONE_PHASES=Object.freeze([
  {wait:23000,close:12000,radius:1950,dps:2},
  {wait:10000,close:15000,radius:1300,dps:3},
  {wait:7000,close:18000,radius:780,dps:5},
  {wait:7000,close:18000,radius:390,dps:7},
  {wait:7000,close:18000,radius:130,dps:10},
  {wait:8000,close:22000,radius:0,dps:16}
]);
// Precomputed unit vectors: no trigonometry per sector during the match.
const ZONE_SEGMENTS=160;
const ZONE_RING=Array.from({length:ZONE_SEGMENTS+1},(_,i)=>({x:Math.cos(i*Math.PI*2/ZONE_SEGMENTS),y:Math.sin(i*Math.PI*2/ZONE_SEGMENTS)}));
function zoneCircleAtRadius(final,r){
  const u=1-r/ZONE_START_RADIUS;
  return {x:VALLEY_CENTER+(final.x-VALLEY_CENTER)*u,y:VALLEY_CENTER+(final.y-VALLEY_CENTER)*u,r};
}
function zoneStateAt(final,elapsed){
  let t=Math.max(0,elapsed),from=ZONE_START_RADIUS;
  for(const [i,p] of ZONE_PHASES.entries()){
    if(t<p.wait+p.close){
      const closing=t>=p.wait,f=closing?(t-p.wait)/p.close:0;
      return {phase:i+1,mode:closing?'closing':'waiting',remaining:closing?p.wait+p.close-t:p.wait-t,dps:p.dps,
        current:zoneCircleAtRadius(final,from+(p.radius-from)*f),next:zoneCircleAtRadius(final,p.radius)};
    }
    t-=p.wait+p.close;from=p.radius;
  }
  const current=zoneCircleAtRadius(final,0);
  return {phase:ZONE_PHASES.length,mode:'final',remaining:0,dps:ZONE_PHASES.at(-1).dps,current,next:current};
}
function zoneContains(c,p,margin=0){
  return !!c&&c.r>0&&Math.hypot(p.x-c.x,p.y-c.y)<=Math.max(0,c.r-margin);
}
function zonePlanningCircle(state){
  if(!state)return null;
  if(state.next.r>0&&(state.mode==='closing'||state.remaining<=20000))return state.next;
  return state.current;
}
function zoneCanLoot(state,p){
  const c=zonePlanningCircle(state);
  return !c||zoneContains(c,p);
}
function zoneRivalGoal(state,p){
  if(!state||state.mode==='final')return null;
  // When the final ring closes completely, still let actors converge on its
  // open center and fight; there is no fictitious safe zero-radius circle.
  let target=state.next.r>0?state.next:{...state.current,r:Math.max(6,Math.min(14,state.current.r))};
  if(state.next.r===0&&state.mode==='waiting')target=state.current;
  const margin=Math.min(60,target.r*.18),reach=Math.max(4,target.r-margin);
  const deficit=Math.max(0,Math.hypot(p.x-target.x,p.y-target.y)-reach);
  const lead=Math.min(45000,Math.max(15000,13000+deficit/(survivalRules.walkSpeed*.65)*1000));
  const urgent=!zoneContains(state.current,p)||
    (deficit>0&&(state.mode==='closing'||state.remaining<=lead));
  return urgent?{circle:target,reach,dist:deficit,key:'zone:'+state.phase+':'+(state.next.r===0?state.mode:'next')}:null;
}
function setupClosingZone(scene){
  // Seven pre-verified, clear, connected final areas, selected per match.
  const final=ZONE_FINAL_SITES[Math.floor(Math.random()*ZONE_FINAL_SITES.length)];
  scene.zone={final,elapsed:0,damageClock:0,state:null,tieSeed:Math.floor(Math.random()*SURVIVAL_PARTICIPANTS)};
  scene.zoneFx=scene.add.graphics().setDepth(7.2);
  scene.zoneBorderFx=scene.add.graphics().setDepth(7.21);
  $('zoneHud').hidden=true;$('zoneWarning').hidden=true;
  $('game').classList.remove('zoneDanger');
}
function applyZoneDamage(scene,state,seconds){
  if(!state||scene.matchEnded||seconds<=0)return;
  const amount=state.dps*seconds;
  // HP is environmental damage, never armor wear, recoil or a credited kill.
  const actors=[];
  if(!scene.playerDead)actors.push({actor:scene,position:scene.player,player:true,id:0});
  for(const b of scene.rivals||[])if(b.alive)actors.push({actor:b,position:b.bodySprite,player:false,id:b.id});
  const threatened=actors.filter(e=>!zoneContains(state.current,e.position)).map(e=>({...e,before:e.actor.survival.health}));
  const apply=e=>{
    e.actor.survival.health=Math.max(0,e.before-amount);
    if(e.player){
      // Four damage ticks per second; a distinct storm pulse at most once per 0.9s.
      if(e.actor.survival.health<e.before&&scene.time.now>=(scene.nextZoneHurtAt||0)){
        scene.nextZoneHurtAt=scene.time.now+900;scene.sound?.('stormHurt');
      }
      scene.refreshSurvivalHUD();
    }else{e.actor.hp=e.actor.survival.health;e.actor.flashUntil=scene.time.now+120;}
  };
  // Resolve lethal ticks in order of time-to-zero, rather than always giving
  // player or AI priority. Exact equal-health ties rotate once per match.
  for(const e of threatened)if(e.before>amount)apply(e);
  const seed=scene.zone?.tieSeed||0;
  const lethal=threatened.filter(e=>e.before<=amount).sort((a,b)=>a.before-b.before||((a.id+seed)%SURVIVAL_PARTICIPANTS)-((b.id+seed)%SURVIVAL_PARTICIPANTS));
  for(const e of lethal){
    if(scene.matchEnded)break;
    apply(e);
    if(e.player)scene.finishPlayerDeath();else scene.defeatRival(e.actor,null);
  }
}
function drawClosingZone(scene,state){
  const g=scene.zoneFx,border=scene.zoneBorderFx;if(!g||!border)return;
  const c=state.current,key=[Math.round(c.x/2),Math.round(c.y/2),Math.round(c.r/2),c.r===0].join(':');
  if(key===scene.zone.drawKey)return;
  scene.zone.drawKey=key;g.clear();border.clear();
  if(c.r>=Math.max(...[[0,0],[0,VALLEY_SIZE],[VALLEY_SIZE,0],[VALLEY_SIZE,VALLEY_SIZE]].map(([x,y])=>Math.hypot(x-c.x,y-c.y)))+8)return;
  // Unsafe terrain is visibly red, while the actual safe area stays untouched.
  g.fillStyle(0xa41f3d,.36);
  if(c.r<=0){g.fillRect(0,0,VALLEY_SIZE,VALLEY_SIZE);return;}
  const outer=5200;
  for(let i=0;i<ZONE_SEGMENTS;i++){
    const a=ZONE_RING[i],b=ZONE_RING[i+1];
    g.fillPoints([{x:c.x+c.r*a.x,y:c.y+c.r*a.y},{x:c.x+outer*a.x,y:c.y+outer*a.y},{x:c.x+outer*b.x,y:c.y+outer*b.y},{x:c.x+c.r*b.x,y:c.y+c.r*b.y}],true);
  }
  // Cheap layered strokes, no postprocessing or per-frame geometry rebuilds.
  border.lineStyle(34,0xea174b,.13);border.strokeCircle(c.x,c.y,c.r+12);
  border.lineStyle(16,0xff315f,.35);border.strokeCircle(c.x,c.y,c.r+4);
  border.lineStyle(7,0xff4664,.8);border.strokeCircle(c.x,c.y,c.r);
  border.lineStyle(2.5,0xffe1c9,1);border.strokeCircle(c.x,c.y,c.r);
}
function drawZoneOnMap(g,W,s,state,big){
  if(!state)return;
  const c=state.current,n=state.next;
  g.save();g.fillStyle='rgba(169,22,52,.52)';g.beginPath();g.rect(0,0,W,W);
  if(c.r>0){g.moveTo((c.x+c.r)*s,c.y*s);g.arc(c.x*s,c.y*s,c.r*s,0,Math.PI*2);}
  g.fill('evenodd');
  if(c.r>0){g.beginPath();g.arc(c.x*s,c.y*s,c.r*s,0,Math.PI*2);g.strokeStyle='#ff777d';g.lineWidth=big?4:1.6*W/100;g.stroke();}
  if(n.r>0&&state.mode!=='final'){
    g.setLineDash(big?[11,7]:[3*W/100,2*W/100]);g.beginPath();g.arc(n.x*s,n.y*s,n.r*s,0,Math.PI*2);
    g.strokeStyle='#fff4c4';g.lineWidth=big?3:1.2*W/100;g.stroke();
  }
  g.restore();
}
function updateClosingZone(scene,now,delta){
  if(!scene.zone||scene.matchEnded||now<scene.roundStartAt)return;
  const step=Math.max(0,Math.min(100,Number.isFinite(delta)?delta:16.67));
  const z=scene.zone;z.elapsed+=step;z.damageClock+=step;z.state=zoneStateAt(z.final,z.elapsed);
  const state=z.state,danger=!zoneContains(state.current,scene.player);
  const hud=$('zoneHud'),warn=$('zoneWarning'),label=state.mode==='final'?'FINAL STORM':state.mode==='closing'?'ZONE '+state.phase+' · CLOSING':'ZONE '+state.phase+' · CLOSES IN';
  const seconds=Math.ceil(state.remaining/1000),time=state.mode==='final'?'':Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
  // Avoid rewriting the DOM or regenerating the world graphic every frame.
  const sig=[label,time,danger,state.dps].join('|');
  if(z.hudKey!==sig){
    z.hudKey=sig;hud.hidden=false;$('zoneLabel').textContent=label;$('zoneTimer').textContent=time;
    warn.hidden=!danger;warn.textContent=danger?'OUTSIDE THE SAFE ZONE! · −'+state.dps+' HP/s':'';
    $('game').classList.toggle('zoneDanger',danger);
  }
  if(now>=(z.nextDrawAt||0)){z.nextDrawAt=now+100;drawClosingZone(scene,state);}
  // Pulse the existing border object without rebuilding its geometry.
  scene.zoneBorderFx?.setAlpha(.82+.18*Math.sin(z.elapsed/280));
  // Fixed small simulation ticks avoid damage depending on frame rate
  // or charging a whole second for briefly touching the boundary.
  while(z.damageClock>=250&&!scene.matchEnded){z.damageClock-=250;applyZoneDamage(scene,state,.25);}
}

const rivalRules=Object.freeze({detectRange:195,closeReveal:47,memoryMs:1350,reactionMs:220,sprintDistance:115,impact:310,duration:520,cooldown:1100,exhaustedCooldown:1500});
const RIVAL_NAMES=Object.freeze(['NUUSKA','The_Flam','Entr1','kejsaren','cloudflow','citron','Eskil','Holmen','Minemarrk','V4rti','snusmumriken','Oli']);
function rivalNamesForMatch(){
  const pool=RIVAL_NAMES.slice();
  for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]];}
  return pool.slice(0,SURVIVAL_PARTICIPANTS-1);
}
const rivalMethods={
  setupRival(walls){
    this.playerDead=false;this.matchEnded=false;this.kills=0;this.rivalUpdateOffset=0;this.finalElimination=null;this.clearKillNotice();
    $('defeatPanel').hidden=true;$('matchCounts').hidden=false;
    this.rivals=[];
    this.rivalNavObjects=[...walls.getChildren()];
    this.combatWallIndex=makeStaticBodyIndex(this.rivalNavObjects);
    if(this.trainingTarget?.zone)this.rivalNavObjects.push(this.trainingTarget.zone);
    this.rivalWallIndex=makeStaticBodyIndex(this.rivalNavObjects);
    this.rivalNav=buildRivalNavigation(this.rivalNavObjects,this.valleyLayout);
    // One human and eleven independent rivals. No new map props or blockers.
    if(this.online)return;
    const spawns=survivalSpawns().slice(1),names=rivalNamesForMatch();
    for(const [i,spawn] of spawns.entries()){
      const bot={...spawn,id:i+1,name:names[i],openingPlan:i%2===0?'outer':'center',reactionMs:200+(i%4)*40,retreatHealth:22+(i%3)*5,radius:12,hp:100,maxHp:100,alive:true,survival:{health:100,stamina:100,still:0,exhausted:false},
        equipment:{},bag:[],frame:0,walkDistance:0,sprinting:false,
        attackState:null,nextAttackAt:0,seenAt:-Infinity,lastTarget:null,focus:null,flashUntil:0,reactAt:0,lootGoal:null,visited:new Map(),route:null,routeKey:null,routeAt:0,lootAt:0,resting:false,patrolIndex:i,hitAt:-Infinity};
      bot.bodySprite=this.physics.add.sprite(bot.x,bot.y,'hero-body').setDepth(3).setVisible(false).setScale(1.25);
      bot.bodySprite.setCollideWorldBounds(true);bot.bodySprite.body.setSize(16,14).setOffset(4,12);
      bot.bodySprite.terrainPosition={x:bot.x,y:bot.y};bot.bodySprite.terrainSafePosition={x:bot.x,y:bot.y};
      this.physics.add.collider(bot.bodySprite,walls);this.physics.add.collider(bot.bodySprite,this.player,null,(a,b)=>terrainReach(this.valleyLayout,a,b));
      for(const other of this.rivals)this.physics.add.collider(bot.bodySprite,other.bodySprite,null,(a,b)=>terrainReach(this.valleyLayout,a,b));
      if(this.trainingTarget?.zone)this.physics.add.collider(bot.bodySprite,this.trainingTarget.zone);
      bot.gear=this.add.image(bot.x,bot.y-7,'hero-body').setDepth(3.1);
      bot.shadow=this.add.graphics().setDepth(2.9);bot.hud=this.add.graphics().setDepth(6);
      bot.label=actorNameplate(this,bot.x,bot.y,bot.name,'rival');
      bot.takeDamage=(raw,attacker)=>this.hitRival(raw,bot,attacker);
      // The exact player inventory implementation, with silent internal callbacks.
      for(const key of ['rank','store','canStore','canLoot','loot'])bot[key]=lootMethods[key];
      bot.notice=()=>{};bot.sound=()=>{};
      this.rivals.push(bot);this.combatTargets.push(bot);this.drawRival(bot,this.time.now);
    }
    this.rival=this.rivals[0]; // compatibility for the earlier one-rival dev tests
    this.refreshMatchCounts();
    $('defeatMenu').onclick=()=>{if(activeScene===this)leaveMatch(false);};
    $('defeatRetry').onclick=()=>{if(activeScene===this)leaveMatch(true);};
  },
  refreshMatchCounts(){
    $('playersLeft').textContent=(this.playerDead?0:1)+(this.rivals||[this.rival]).filter(b=>b?.alive).length+' LEFT';
    $('killCount').textContent=this.kills+' '+(this.kills===1?'KILL':'KILLS');
  },
  clearKillNotice(){
    this.killNoticeEvent?.remove();this.killNoticeEvent=null;
    $('killNotice').hidden=true;$('killNotice').classList.remove('killEnter');$('game').classList.remove('killConfirmed');
  },
  celebrateKill(bot){
    this.clearKillNotice();
    const notice=$('killNotice');
    $('killNoticeName').textContent=bot.name||('RIVAL '+bot.id);
    $('killNoticeCount').textContent=this.kills+' '+(this.kills===1?'KILL':'KILLS');
    // Restart entrance and counter animation for rapid successive eliminations.
    void notice.offsetWidth;
    notice.hidden=false;notice.classList.add('killEnter');$('game').classList.add('killConfirmed');
    this.killNoticeEvent=this.time?.delayedCall?.(2500,()=>this.clearKillNotice());
  },
  hitRival(raw,b=this.rival,attacker=this.player){
    if(!b?.alive||this.matchEnded)return 0;
    const before=b.survival.health,result=armorDamage(b.equipment,b.bag,raw);
    b.survival.health=Math.max(0,before-result.damage);b.hp=b.survival.health;
    b.flashUntil=this.time.now+135;
    // Being attacked reveals the nearby attacker, then normal vision rules take over.
    const origin=attacker?.bodySprite||attacker||this.player;
    b.focus=attacker;b.blockedFocus=null;b.blockedFocusUntil=0;b.seenAt=this.time.now;b.hitAt=this.time.now;b.lastTarget={x:origin.x,y:origin.y};
    if(b.hp<=0)this.defeatRival(b,attacker);
    return before-b.hp;
  },
  defeatRival(b,attacker=this.player){
    if(!b.alive||this.matchEnded)return;b.alive=false;b.attackState=null;b.sprinting=false;b.bodySprite.setVelocity(0,0);b.bodySprite.body.enable=false;
    b.label.setVisible(false);b.hud.clear();b.shadow.clear();
    this.tweens.add({targets:b.gear,angle:80,alpha:0,duration:420,ease:'Quad.easeOut',onComplete:()=>b.gear.setVisible(false)});
    const items=[...Object.values(b.equipment),...b.bag];
    items.forEach((item,i)=>this.spawnDrop(item,b.bodySprite.x,b.bodySprite.y,i*2.4));
    b.equipment={};b.bag=[];
    const credited=attacker===this.player;
    if(credited){this.kills++;this.celebrateKill(b);}
    this.refreshMatchCounts();
    if(!(this.rivals||[this.rival]).some(q=>q?.alive)&&!this.playerDead){
      // A last kill goes directly to victory; preserve its name on that screen.
      if(credited)this.finalElimination=b.name||('RIVAL '+b.id);
      this.finishMatch(true);
    }
  },
  finishPlayerDeath(){this.finishMatch(false);},
  finishMatch(won){
    if(this.matchEnded)return;
    this.matchEnded=true;this.playerDead=!won;this.result=this.onlineResult||matchResultStats(this,won);this.clearKillNotice();this.campParticleFx?.clear();this.impactFx?.clear();this.hitEffects=[];const lootFeed=$('lootFeed');if(lootFeed){lootFeed.replaceChildren?.();lootFeed.hidden=true;}
    const revealDelay=won?1200:1450;this.resultRevealAt=this.time.now+revealDelay;this.resultFreeMove=won;
    if(!won)this.resetMatchInput?.();this.attackBufferUntil=0;this.player.setVelocity(0,0);this.releaseSprint?.();this.sprinting=false;this.attackState=null;this.combatFx?.clear();this.warningFx?.clear();
    for(const b of this.rivals||[this.rival])if(b?.alive){b.bodySprite.setVelocity(0,0);b.attackState=null;b.sprinting=false;}
    this.activeChest=null;$('bagPanel').hidden=true;$('lootPanel').hidden=true;$('quickPotions').hidden=true;this.worldMapOpen=false;$('worldMapPanel').hidden=true;$('mapToggle').hidden=true;$('mapToggle').setAttribute('aria-expanded','false');
    for(const id of ['campHealStatus','sprintButton','attackButton','bagToggle','roundStart','regionNotice','discoveryNotice','lootNotice','zoneHud','zoneWarning'])$(id).hidden=true;
    $('game').classList.remove('zoneDanger');
    const r=this.result, panel=$('defeatPanel');
    panel.dataset.result=won?'win':'loss';$('resultTitle').textContent=won?'VICTORY':'ELIMINATED';
    $('resultMessage').textContent=won?(this.finalElimination?'You are the last survivor. Final elimination: '+this.finalElimination+'.':'You are the last survivor.'):'Your run in the valley ends here.';
    $('resultPlace').textContent='#'+r.place+' / '+(this.online?2:SURVIVAL_PARTICIPANTS);
    $('resultKills').textContent=String(r.kills);
    $('resultTime').textContent=Math.floor(r.seconds/60)+':'+String(r.seconds%60).padStart(2,'0');
    panel.setAttribute('aria-label',won?'Victory':'Eliminated');this.refreshMatchCounts();
    // Settle immediately. Only the presentation is delayed, never Elo or the
    // authoritative duel outcome. Winner may move locally, with no actions.
    if(this.online){$('resultContinue').hidden=true;$('onlineResultExit').hidden=false;}else if(typeof SurvivalRank!=='undefined')SurvivalRank.finish(this.rankMatchId,r,revealDelay);
    this.time.delayedCall(revealDelay,()=>{
      if(activeScene!==this||!this.matchEnded)return;
      this.resultFreeMove=false;this.resetMatchInput?.();this.player.setVelocity(0,0);
      panel.hidden=false;panel.focus?.({preventScroll:true});
    });
  },
  rivalFindPath(from,goal,reach,accept){
    // Use direct, physically clear paths without spending an A* search.
    if(this.rivalNav?.segment(from,goal,true)&&accept(goal))return [goal];
    if(this.rivalPathBudget!==undefined){
      if(this.rivalPathBudget<=0)return undefined;
      this.rivalPathBudget--;
    }
    return findRivalPath(this.rivalNav,from,goal,reach,accept);
  },
  rivalRouteDirection(b,goal,now,reach=24,accept=()=>true,key=goal){
    const p=b.bodySprite,nav=this.rivalNav;
    if(!nav)return this.rivalSteer(b,goal);
    if(Math.hypot(goal.x-p.x,goal.y-p.y)<=reach&&accept(p))return {x:0,y:0};
    const changed=b.routeKey!==key||!b.routeTarget||Math.hypot(b.routeTarget.x-goal.x,b.routeTarget.y-goal.y)>42;
    if(changed||!b.route||now>=b.routeAt){
      if(now<(b.routeRetry||0)&&!changed)return {x:0,y:0};
      const nextRoute=this.rivalFindPath(p,goal,reach,accept);
      // A budget defer is not an unreachable target. Retry the next frame.
      if(nextRoute===undefined){if(changed||!b.route)return {x:0,y:0};}
      else{
        b.routeKey=key;b.routeTarget={x:goal.x,y:goal.y};b.route=nextRoute;b.routeAt=now+1150+(b.id||0)*37;b.routeRetry=now+260;
        if(b.route===null)return {x:0,y:0};
      }
    }
    while(b.route.length>1&&Math.hypot(b.route[0].x-p.x,b.route[0].y-p.y)<7)b.route.shift();
    // Shortcut across quiet open ground, never through an obstacle/monument edge.
    while(b.route.length>1&&navMonumentEdge(p,b.route[1],20)&&nav.segment(p,b.route[1],true))b.route.shift();
    const next=b.route[0];
    if(!next){b.routeAt=now+180;return nav.segment(p,goal,true)?this.rivalSteer(b,goal):{x:0,y:0};}
    const dx=next.x-p.x,dy=next.y-p.y,d=Math.hypot(dx,dy);
    if(d<.1&&b.route.length===1){b.routeAt=now+180;return {x:0,y:0};}
    if(d<.1)return {x:0,y:0};
    if(!nav.segment(p,next,true)){b.routeAt=Math.min(b.routeAt,now+180);return this.rivalSteer(b,next);}
    const magnitude=Math.min(1,d/16);return {x:dx/d*magnitude,y:dy/d*magnitude};
  },
  rivalLootPlan(b,now){
    const p=b.bodySprite,nav=this.rivalNav,walls=this.rivalNavObjects||[];
    if(!b.visited)b.visited=new Map();
    if(now>=(b.nextGroundLootAt||0)){
      const d=(this.drops||[]).filter(q=>zoneCanLoot(this.zone?.state,q)&&now-q.born>=160&&Math.hypot(p.x-q.x,p.y-q.y)<48&&this.attackLineClear(p,q)&&rivalWantsItem(b,q.item)).sort((a,z)=>rivalLootPriority(b,z.item)-rivalLootPriority(b,a.item))[0];
      if(d&&b.loot(d.item)){
        this.drops.splice(this.drops.indexOf(d),1);d.g.destroy();
        b.nextGroundLootAt=now+320;
        if(Math.hypot(p.x-this.player.x,p.y-this.player.y)<360)this.pickupFx(d.item,d.x,d.y,p);
        return {x:0,y:0,dist:0};
      }
    }
    const valid=c=>c&&c!==this.activeChest&&zoneCanLoot(this.zone?.state,c)&&(!c.opened||c.items.some(item=>rivalWantsItem(b,item)))&&(b.visited.get(c)||0)<=now;
    let c=b.lootGoal;
    if(!valid(c))c=b.lootGoal=null;
    if(!c){
      // Never inspect the contents of an unopened chest to select it.
      const outerOpening=b.openingPlan==='outer'&&now<(this.roundStartAt||0)+12000;
      const available=(this.chests||[]).filter(valid);
      const favored=outerOpening?available.filter(q=>Math.hypot(q.x-VALLEY_CENTER,q.y-VALLEY_CENTER)>250):available;
      const claims=new Map();
      for(const q of this.rivals||[])if(q!==b&&q.alive&&q.lootGoal)claims.set(q.lootGoal,(claims.get(q.lootGoal)||0)+1);
      const score=q=>Math.hypot(q.x-p.x,q.y-p.y)+(claims.get(q)||0)*145-(q.opened?Math.min(50,Math.max(0,...q.items.map(item=>rivalLootPriority(b,item)))*.35):0);
      const options=(favored.length?favored:available).sort((a,z)=>score(a)-score(z));
      for(const q of options.slice(0,3)){
        const accept=pos=>rivalChestReach(pos,q,walls,this.valleyLayout,this.rivalWallIndex);
        const route=nav?this.rivalFindPath(p,q,53,accept):[];
        if(route===undefined)return {x:0,y:0,dist:0};
        if(route===null){b.visited.set(q,now+6000);continue;}
        b.lootGoal=c=q;b.lootAt=0;b.route=route;b.routeKey=q;b.routeTarget={x:q.x,y:q.y};b.routeAt=now+1150+(b.id||0)*37;break;
      }
    }
    if(!c){
      // Explore the map when the nearby chests are exhausted; no infinite stationary AI.
      const circle=zonePlanningCircle(this.zone?.state);
      const patrol=[{x:VALLEY_CENTER,y:VALLEY_CENTER-110},{x:1580,y:620},{x:730,y:1800},{x:800,y:2950},{x:3070,y:880},{x:2950,y:1800},{x:2890,y:3020}].filter(q=>!circle||zoneContains(circle,q,25));
      // Late patrols remain in the announced safe area. Distributed angles
      // avoid sending every remaining actor to one identical waypoint.
      if(circle&&(!patrol.length||circle.r<450)){
        const rad=Math.min(circle.r*.48,135);
        for(let i=0;i<8;i++){const a=i*Math.PI/4+(b.id||0)*.37;patrol.push({x:circle.x+Math.cos(a)*rad,y:circle.y+Math.sin(a)*rad});}
      }
      if(!patrol.length||!nav)return {x:0,y:0,dist:0};
      let goal=patrol[b.patrolIndex%patrol.length||0];
      if(Math.hypot(goal.x-p.x,goal.y-p.y)<Math.min(65,circle?Math.max(12,circle.r*.20):65)){b.patrolIndex=(b.patrolIndex||0)+1;goal=patrol[b.patrolIndex%patrol.length];}
      const accept=q=>!circle||circle.r===0||zoneContains(circle,q,Math.min(20,circle.r*.1));
      const dir=this.rivalRouteDirection(b,goal,now,Math.min(45,circle?Math.max(8,circle.r*.20):45),accept,Math.round(goal.x/8)+','+Math.round(goal.y/8));
      if(b.route===null)b.patrolIndex=(b.patrolIndex||0)+1;
      return {...dir,dist:Math.hypot(goal.x-p.x,goal.y-p.y)};
    }
    const distance=Math.hypot(c.x-p.x,c.y-p.y);
    if(!rivalChestReach(p,c,walls,this.valleyLayout,this.rivalWallIndex)){
      b.lootAt=0;
      const dir=this.rivalRouteDirection(b,c,now,53,pos=>rivalChestReach(pos,c,walls,this.valleyLayout,this.rivalWallIndex),c);
      if(b.route===null){b.visited.set(c,now+6000);b.lootGoal=null;}
      return {...dir,dist:distance};
    }
    // Do not steal from a chest while the Solo player is actively looting.
    if(c===this.activeChest){b.lootGoal=null;b.lootAt=0;return {x:0,y:0,dist:0};}
    // Real shared loot: wait for opening, take useful items one by one.
    if(!c.opened){c.opened=true;c.openTime=now;this.drawChest(c,c===this.nearChest);}
    if(!b.lootAt)b.lootAt=now+360;
    if(now>=b.lootAt){
      const wanted=c.items.filter(item=>rivalWantsItem(b,item)).sort((a,z)=>
        rivalLootPriority(b,z)-rivalLootPriority(b,a));
      const item=wanted[0];
      if(item&&b.loot(item)){
        const index=c.items.indexOf(item);if(index>=0)c.items.splice(index,1);
        b.lootAt=now+260;
        if(Math.hypot(p.x-this.player.x,p.y-this.player.y)<360)this.pickupFx(item,c.x,c.y,p);
        if(this.activeChest===c)this.renderLoot();else this.drawChest(c,c===this.nearChest);
      }else{
        b.visited.set(c,now+26000);b.lootGoal=null;b.lootAt=0;b.route=null;b.openingPlan=null;
      }
    }
    return {x:0,y:0,dist:0};
  },
  rivalSteer(b,goal){
    const p=b.bodySprite,dx=goal.x-p.x,dy=goal.y-p.y,dis=Math.hypot(dx,dy);
    if(dis<4)return {x:0,y:0};
    const desired=Math.atan2(dy,dx),nav=this.rivalNav,sign=b.steerSign||1;
    const blocks=this.rivalNavObjects||[...(this.combatWalls?.getChildren()||[])];
    const safe=(angle,look)=>{
      const end={x:p.x+Math.cos(angle)*look,y:p.y+Math.sin(angle)*look};
      if(end.x<18||end.y<18||end.x>VALLEY_SIZE-18||end.y>VALLEY_SIZE-18||!navMonumentEdge(p,end))return false;
      if(nav)return nav.segment(p,end,true);
      return !blocks.some(o=>{const z=o.body;return z?.enable&&crossesBox(p.x,p.y,end.x,end.y,{x:z.x-6,y:z.y-5,width:z.width+12,height:z.height+10});});
    };
    // Stable turn preference at an edge: don't flip it when driving straight.
    const options=[0,.48*sign,.95*sign,1.45*sign,-.48*sign,-.95*sign,-1.45*sign,2.1*sign,-2.1*sign,Math.PI];
    let offset=options.find(a=>safe(desired+a,Math.min(24,Math.max(8,dis))));
    if(offset===undefined)offset=options.find(a=>safe(desired+a,8));
    if(offset===undefined)return {x:0,y:0};
    if(Math.abs(offset)>.05&&Math.abs(offset)<3&&!b.avoidGoal)b.steerSign=Math.sign(offset);
    return {x:Math.cos(desired+offset),y:Math.sin(desired+offset)};
  },
  rivalEscape(b,now){
    const p=b.bodySprite,nav=this.rivalNav,dx=p.x-VALLEY_CENTER,dy=p.y-VALLEY_CENTER,d=Math.hypot(dx,dy);
    let goal=null;
    // At a monument edge, step onto open ground before choosing a proper stair.
    if(d>183&&d<252){
      const a=Math.atan2(dy,dx),radius=265;
      for(const offset of [0,.16,-.16,.32,-.32]){
        const q={x:VALLEY_CENTER+Math.cos(a+offset)*radius,y:VALLEY_CENTER+Math.sin(a+offset)*radius};
        if(!nav||nav.segment(p,q,true)){goal=q;break;}
      }
    }
    if(!goal&&nav){
      const base=b.steerSign===-1?-Math.PI/2:Math.PI/2;
      let score=-Infinity;
      const others=[this.player,...(this.rivals||[]).filter(q=>q.alive&&q!==b).map(q=>q.bodySprite)].filter(q=>q&&Math.hypot(q.x-p.x,q.y-p.y)<120);
      for(const r of [48,28])for(let i=0;i<16;i++){
        const a=base+i*Math.PI/8,q={x:p.x+Math.cos(a)*r,y:p.y+Math.sin(a)*r};
        if(!nav.segment(p,q,true))continue;
        const space=Math.min(75,...others.map(o=>Math.hypot(o.x-q.x,o.y-q.y)));
        const value=space+r*.22-i*.03;
        if(value>score){score=value;goal=q;}
      }
    }
    b.escapeGoal=goal;b.escapeUntil=goal?now+900:now;b.avoidGoal=null;b.route=null;b.routeAt=0;b.routeRetry=0;
  },
  rivalSafeVelocity(b,vx,vy){
    const p=b.bodySprite,nav=this.rivalNav,d=Math.hypot(vx,vy);
    if(!nav||d<1){if(d<1)b.avoidGoal=null;return {x:vx,y:vy};}
    const look=Math.min(14,Math.max(4,d*.075)),goal={x:p.x+vx/d*look,y:p.y+vy/d*look};
    const now=this.time.now;
    if(b.avoidGoal&&(now>=b.avoidUntil||Math.hypot(p.x-b.avoidGoal.x,p.y-b.avoidGoal.y)<7))b.avoidGoal=null;
    if(b.avoidGoal&&nav.segment(p,b.avoidGoal,true)){
      const dx=b.avoidGoal.x-p.x,dy=b.avoidGoal.y-p.y,len=Math.hypot(dx,dy);
      return {x:dx/Math.max(1,len)*d*.76,y:dy/Math.max(1,len)*d*.76};
    }
    b.avoidGoal=null;
    if(nav.segment(p,goal,true))return {x:vx,y:vy};
    const desired=Math.atan2(vy,vx),sign=b.steerSign||1;
    // Choose a safe fixed point around the obstruction and commit to the bypass.
    for(const off of [.70*sign,1.15*sign,1.57*sign,-.70*sign,-1.15*sign,-1.57*sign,2.35*sign,-2.35*sign,Math.PI]){
      const a=desired+off,q={x:p.x+Math.cos(a)*38,y:p.y+Math.sin(a)*38};
      if(nav.segment(p,q,true)){
        b.avoidGoal=q;b.avoidUntil=now+650;b.steerSign=Math.sign(off)||sign;
        b.routeAt=Math.min(b.routeAt||now+650,now+650);
        return {x:Math.cos(a)*d*.76,y:Math.sin(a)*d*.76};
      }
    }
    const dir=this.rivalSteer(b,goal);
    return {x:dir.x*d*.65,y:dir.y*d*.65};
  },
  startRivalAttack(b,now,face,angle=facingAngle[face]){
    if(this.matchEnded||this.explorationMode||terrainSurface(this.valleyLayout,b.bodySprite||b).kind==='drop')return false;
    const spec=attackSpec(b.equipment.Sword);
    const normal=survivalMethods.spendStamina.call(b,spec.cost);
    b.nextAttackAt=now+(normal?rivalRules.cooldown:rivalRules.exhaustedCooldown);
    b.attackState={start:now,duration:rivalRules.duration,impact:rivalRules.impact,facing:face,angle,equipment:{...b.equipment},spec,hit:false};
    b.facing=face;b.sprinting=false;
    // Remote windups keep their visual warning, not a local audio cue.
  },
  drawRival(b,now){
    if(!b.alive)return;
    const p=b.bodySprite;
    if(!rivalOnScreen(this,p)){
      if(b.visualActive!==false){b.gear.setVisible(false);b.label.setVisible(false);b.hud.clear();b.shadow.clear();}
      b.visualActive=false;return;
    }
    if(b.visualActive===false)b.gear.setVisible(true);
    b.visualActive=true;
    const a=b.attackState,face=a?a.facing:b.facing,view=face==='west'?'east':face;
    const pose=a?attackPoseIndex(a,now):0,frame=a?0:actorVisualFrame(b.frame,now,(b.id||0)*137);
    setHeroTexture(this,b.gear,a?a.equipment:b.equipment,frame,view,!!(b.sprinting&&b.frame),pose,'rival');
    const hidden=this.hideZones?.some(q=>inCover(p,q));
    b.gear.setPosition(p.x,p.y-7-terrainLift(this.valleyLayout,p)).setDepth(3.1+p.y*.00015).setRotation(actorFlinch(now,b.flashUntil)*(face==='west'?-1:1)).setFlipX(face==='west').setAlpha(hidden?.58:1);
    if(now<b.flashUntil)b.gear.setTintFill(0xffe4c6);else b.gear.clearTint();
    b.shadow.clear();b.shadow.fillStyle(0x10251f,.42);b.shadow.fillEllipse(p.x+1,p.y+15,31,9);
    b.shadow.lineStyle(4,0x391b22,hidden?.12:.90);b.shadow.strokeEllipse(p.x,p.y+14,33,12);
    b.shadow.lineStyle(2.3,0xff655a,hidden?.2:1);b.shadow.strokeEllipse(p.x,p.y+14,33,12);
    const near=Math.hypot(this.player.x-p.x,this.player.y-p.y)<192&&!hidden;
    const lift=terrainLift(this.valleyLayout,p);
    drawActorNameplate(b.hud,b.label,p.x,p.y-lift,b.hp,b.survival.stamina,'rival',near);
  },
  rivalOpponents(b){
    const player={actor:this.player,x:this.player.x,y:this.player.y,hp:this.survival.health,radius:12,hidden:this.player.alpha<=.8,armed:!!this.equipment.Sword};
    const rivals=(this.rivals||[this.rival]).filter(q=>q?.alive&&q!==b).map(q=>{
      const p=q.bodySprite,cache=this.rivalHiddenCache;
      if(cache&&!cache.has(q))cache.set(q,this.hideZones?.some(z=>inCover(p,z)));
      const hidden=cache?cache.get(q):this.hideZones?.some(z=>inCover(p,z));
      return {actor:q,x:p.x,y:p.y,hp:q.hp,radius:q.radius||12,hidden,armed:!!q.equipment.Sword};
    });
    return [...(this.playerDead?[]:[player]),...rivals];
  },
  updateRivals(now,delta){
    if(this.matchEnded||now<(this.roundStartAt||0))return;
    const actors=this.rivals||[this.rival];
    this.rivalHiddenCache=new Map();
    this.rivalPathBudget=2;
    // Rotate priority so the same rival is never starved of a path search.
    const start=this.rivalUpdateOffset%actors.length;
    this.rivalUpdateOffset=(start+1)%actors.length;
    for(let i=0;i<actors.length&&!this.matchEnded;i++){
      const b=actors[(start+i)%actors.length];if(b?.alive)this.updateRival(now,delta,b);
    }
  },
  updateRival(now,delta,b=this.rival){
    if(!b?.alive||this.matchEnded||this.playerDead)return;
    const peaceful=!!this.explorationMode;
    if(peaceful){b.attackState=null;b.lastTarget=null;b.focus=null;b.reactAt=0;b.seenAt=-Infinity;}
    const p=b.bodySprite,dx=p.x-b.x,dy=p.y-b.y,moved=Math.hypot(dx,dy);
    b.x=p.x;b.y=p.y;
    // A collision with a moving actor can invalidate a previously safe route.
    // Also detect back-and-forth jitter: measure net progress over a window.
    const frameMs=Math.min(100,delta||16);
    if(b.travelIntent&&!b.attackState&&!b.resting){
      if(!b.progress){b.progress={x:p.x,y:p.y,ms:0};}
      b.progress.ms+=frameMs;
      if(b.progress.ms>=650){
        if(Math.hypot(p.x-b.progress.x,p.y-b.progress.y)<15){
          b.stuckAttempts=(b.stuckAttempts||0)+1;
          if(b.stuckAttempts>=3){
            if(b.lootGoal){(b.visited||(b.visited=new Map())).set(b.lootGoal,now+30000);b.lootGoal=null;b.lootAt=0;}
            if(b.focus){b.blockedFocus=b.focus;b.blockedFocusUntil=now+2500;}
            b.focus=null;b.lastTarget=null;b.sightActor=null;b.reactAt=0;
            b.patrolIndex=(b.patrolIndex||0)+1;b.stuckAttempts=0;
          }
          this.rivalEscape(b,now);
        }else b.stuckAttempts=0;
        b.progress={x:p.x,y:p.y,ms:0};
      }
    }else b.progress=null;
    tickActorStamina(b,moved,delta,b.sprinting,!!b.attackState,b.intentSpeed>8);
    const gait=actorGait(b.walkDistance||0,moved,b.sprinting);b.walkDistance=gait.distance;b.frame=gait.frame;if(gait.frame)b.facing=cardinalFacing(dx,dy,b.facing);
    const opponents=peaceful?[]:this.rivalOpponents(b);
    // Stagger expensive line-of-sight decisions; actual sword impact still
    // uses fresh positions/terrain every frame, and hidden rivals are not tracked.
    if(now>=(b.nextSightAt||0)){
      const candidates=opponents.map(q=>({...q,dist:Math.hypot(q.x-p.x,q.y-p.y)}))
        .filter(q=>q.dist<=rivalRules.detectRange&&(!q.hidden||q.dist<=rivalRules.closeReveal)&&!(q.actor===b.blockedFocus&&now<b.blockedFocusUntil)&&this.attackLineClear(p,q))
        .sort((a,z)=>(a.dist-(a.actor===b.focus?28:0))-(z.dist-(z.actor===b.focus?28:0)));
      b.sightActor=candidates[0]?.actor||null;b.nextSightAt=now+96+(b.id||0)*5;
    }
    const seen=opponents.find(q=>q.actor===b.sightActor);
    const dist=seen?Math.hypot(seen.x-p.x,seen.y-p.y):Infinity;
    const target=seen&&dist<=rivalRules.detectRange&&(!seen.hidden||dist<=rivalRules.closeReveal)?{...seen,dist}:null;
    const visible=!!target,distance=target?.dist??Infinity;
    if(visible){
      if(b.focus!==target.actor)b.reactAt=0;
      b.focus=target.actor;b.seenAt=now;b.lastTarget={x:target.x,y:target.y};
    }else if(now-b.seenAt>rivalRules.memoryMs||b.focus&&b.focus!==this.player&&!b.focus.alive){b.lastTarget=null;b.focus=null;}
    const a=b.attackState;
    if(a){
      const elapsed=now-a.start;
      if(!a.hit&&elapsed>=a.impact){
        a.hit=true;
        const hit=opponents.filter(q=>isAttackTarget(p,q,a.angle,a.spec.range)&&this.attackLineClear(p,q))
          .sort((a,z)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(z.x-p.x,z.y-p.y))[0];
        if(hit){
          if(hit.actor===this.player){
            const damage=this.takeDamage(a.spec.damage);this.impactFeedback(this.player,p,damage,true,a.spec.sword);
          }else{
            const damage=this.hitRival(a.spec.damage,hit.actor,b);
            if(hit.actor.alive)this.applyRecoil(hit.actor,p,hit,82);
            this.impactFeedback(hit,p,damage,false,a.spec.sword,true);
          }
        }
      }
      if(elapsed>=a.duration)b.attackState=null;
      else if(rivalOnScreen(this,p)){this.drawAttackSlash(a,p,now,.9);if(!a.hit)this.drawRivalWarning(a,p,now);}
    }
    if(this.matchEnded||this.playerDead)return;
    if(!b.attackState&&b.survival.health<=survivalRules.quickHealth&&b.bag.some(q=>q.kind==='Healing Potion')){
      if(actorPotion(b,'Healing Potion')>0){b.hp=b.survival.health;b.flashUntil=now+120;b.nextAttackAt=Math.max(b.nextAttackAt,now+300);}
    }
    if(!b.attackState&&b.survival.stamina<=survivalRules.quickStamina&&actorPotion(b,'Stamina Potion')>0){
      b.resting=false;
    }
    if(!visible&&!b.attackState&&now>=(b.nextGearCheck||0)){rivalOptimizeGear(b);b.nextGearCheck=now+1200;}
    const spec=attackSpec(b.equipment.Sword),face=target?cardinalFacing(target.x-p.x,target.y-p.y,b.facing):b.facing;
    const aim=target?Math.atan2(target.y-p.y,target.x-p.x):facingAngle[face];
    const zoneGoal=zoneRivalGoal(this.zone?.state,p);
    if(zoneGoal)b.resting=false;
    const retreat=visible&&this.chests&&((!b.equipment.Sword&&target.armed)||(b.hp<=(b.retreatHealth||25)&&!b.bag.some(q=>q.kind==='Healing Potion')));
    const healGoal=!zoneGoal?rivalHealingGoal(this,b,now,visible,retreat):null;
    const wantsFight=!zoneGoal&&!peaceful&&!retreat&&(!healGoal||campContains(healGoal,p))&&(!this.chests||!!b.equipment.Sword||distance<35||now-(b.hitAt??-Infinity)<1400);
    const inReach=wantsFight&&visible&&isAttackTarget(p,target,aim,spec.range)&&this.attackLineClear(p,target);
    if(inReach&&!b.attackState){
      if(!b.reactAt)b.reactAt=now+(b.reactionMs||rivalRules.reactionMs);
      if(now>=b.nextAttackAt&&now>=b.reactAt)this.startRivalAttack(b,now,face,aim);
      b.facing=face;
    }else if(!inReach)b.reactAt=0;
    const wasSprinting=b.sprinting;let vx=0,vy=0;b.sprinting=false;
    let travelIntent=false;
    if(!b.attackState&&!inReach){
      let dir={x:0,y:0,dist:0};
      if(b.escapeGoal&&now<b.escapeUntil&&!b.resting&&Math.hypot(p.x-b.escapeGoal.x,p.y-b.escapeGoal.y)>8){
        dir={...this.rivalSteer(b,b.escapeGoal),dist:Math.hypot(p.x-b.escapeGoal.x,p.y-b.escapeGoal.y)};
      }else if(zoneGoal){
        const c=zoneGoal.circle,reach=zoneGoal.reach;
        // A* reaches the nearest legal part of the future circle, following
        // real stairs, bridges and paths rather than crossing rock/water.
        const dirToSafe=this.rivalRouteDirection(b,c,now,reach,q=>zoneContains(c,q,c.r-reach),zoneGoal.key);
        dir={...dirToSafe,dist:Math.max(28,zoneGoal.dist)};
        b.lootAt=0;b.resting=false;
      }else if(healGoal&&(!retreat||!visible||!campContains(healGoal,p))){
        const reach=HEALING_CAMP.radius-14,key='heal:'+healGoal.id,dist=Math.hypot(p.x-healGoal.x,p.y-healGoal.y);
        b.resting=false;b.lootAt=0;
        if(campContains(healGoal,p,10))dir={x:0,y:0,dist:0};
        else {
          dir={...this.rivalRouteDirection(b,healGoal,now,reach,q=>campContains(healGoal,q,13),key),dist:Math.max(0,dist-reach)};
          if(b.routeKey===key&&b.route===null){b.campBlocked=healGoal.id;b.campBlockedUntil=now+8000;b.healingCamp=null;}
        }
      }else if(retreat){
        const away={x:Math.max(20,Math.min(VALLEY_SIZE-20,p.x+(p.x-target.x)/Math.max(1,distance)*150)),y:Math.max(20,Math.min(VALLEY_SIZE-20,p.y+(p.y-target.y)/Math.max(1,distance)*150))};
        dir={...this.rivalSteer(b,away),dist:150};b.lootAt=0;b.resting=false;
      }else if(b.lastTarget&&wantsFight){
        dir={...this.rivalRouteDirection(b,b.lastTarget,now,24,pos=>this.attackLineClear(pos,b.lastTarget),'chase'),dist:Math.hypot(b.lastTarget.x-p.x,b.lastTarget.y-p.y)};
        b.lootAt=0;b.resting=false;
      }else if(this.chests){
        if(!visible&&b.survival.exhausted&&!b.bag.some(q=>q.kind==='Stamina Potion'))b.resting=true;
        if(visible||!b.survival.exhausted)b.resting=false;
        if(!b.resting)dir=this.rivalLootPlan(b,now);
      }
      b.sprinting=rivalShouldSprint(b,dir.dist,!!zoneGoal||retreat,wasSprinting)&&Math.hypot(dir.x,dir.y)>.1;
      const speed=.90*(b.sprinting?survivalRules.sprintSpeed:survivalRules.walkSpeed);
      vx=dir.x*speed;vy=dir.y*speed;travelIntent=dir.dist>18;
    }
    // A brief lateral reposition between swings makes close fights less static.
    // No dodge immunity or attack timing changes; terrain still limits movement.
    if(!zoneGoal&&!b.attackState&&inReach&&distance>=29&&b.nextAttackAt-now>220){
      if(now>=(b.footworkAt||0)){
        b.footworkUntil=now+180;b.footworkAt=now+950+(b.id||0)*31;
        b.footworkSide=(b.footworkSide||((b.id||0)%2?1:-1))*-1;
      }
      if(now<b.footworkUntil){vx=-(target.y-p.y)/distance*58*b.footworkSide;vy=(target.x-p.x)/distance*58*b.footworkSide;}
    }
    // Never hug the player's sprite. Preserve a little readable melee spacing.
    if(!zoneGoal&&!b.attackState&&visible&&distance<29&&distance>.01){
      vx=(p.x-target.x)/distance*75;vy=(p.y-target.y)/distance*75;travelIntent=false;
    }
    const kick=recoilVector(b,now);
    b.travelIntent=travelIntent;
    const v=this.rivalSafeVelocity(b,vx+kick.x,vy+kick.y),safe=terrainVelocity(this.valleyLayout,p,v.x,v.y,Math.max(1/120,Math.min(.045,(delta||16.667)/1000)));
    b.intentSpeed=Math.hypot(safe.x,safe.y);
    p.setVelocity(safe.x,safe.y);
    this.drawRival(b,now);
  }
};

// A single page-scoped Web Audio context. Mobile browsers require activation
// during a real user gesture, not a delayed callback from the combat loop.
// Keep that activation across scene restarts and retry on later gestures after
// interruptions (backgrounding, phone calls, etc.).
const gameAudio=(()=>{
  let context=null,primed=false,pending=null,playing=false,previousType=null,ownedType=null;
  const preferenceKey='survival.audioMode';
  // Ambient mixes with Spotify and other apps. Preserve the earlier iOS
  // silent-switch behavior as an explicit opt-in, not as the default.
  let mode='mix';
  try{if(window.localStorage?.getItem(preferenceKey)==='priority')mode='priority';}catch(e){}
  function getMode(){return mode;}
  function setMode(value){
    mode=value==='priority'?'priority':'mix';
    try{window.localStorage?.setItem(preferenceKey,mode);}catch(e){}
    if(playing&&!document.hidden)requestPlayback();return mode;
  }
  function requestPlayback(){
    try{
      const session=window.navigator?.audioSession;if(!session)return;
      const desired=mode==='priority'?'playback':'ambient';
      if(previousType===null)previousType=session.type;
      if(session.type!==desired)session.type=desired;
      if(session.type===desired)ownedType=desired;
    }catch(e){} // Browsers without ambient support retain their normal audio behavior.
  }
  function releasePlayback(){
    try{
      const session=window.navigator?.audioSession;
      if(session&&previousType!==null&&ownedType!==null&&session.type===ownedType)session.type=previousType;
    }catch(e){}
    previousType=null;ownedType=null;
  }
  function suspendContext(){try{if(context?.state==='running')Promise.resolve(context.suspend()).catch(()=>{});}catch(e){}}
  function begin(event){playing=true;unlock(event);}
  function end(){playing=false;reset();suspendContext();releasePlayback();}
  function background(){reset();suspendContext();releasePlayback();}
  function visibility(){if(document.hidden)background();else if(playing)requestPlayback();}
  function playNow(kind,ac){
    const t=ac.currentTime;
    function tone(type,frequency,end,volume,duration){
      const o=ac.createOscillator(),g=ac.createGain();
      o.type=type;o.frequency.setValueAtTime(frequency,t);
      o.frequency.exponentialRampToValueAtTime(end,t+Math.min(duration-.01,.085));
      g.gain.setValueAtTime(volume,t);g.gain.exponentialRampToValueAtTime(.001,t+duration-.01);
      o.connect(g);g.connect(ac.destination);o.onended=()=>{try{o.disconnect();g.disconnect();}catch(e){}};
      o.start(t);o.stop(t+duration);
    }
    // Short, punchy layers with audible midrange for small mobile speakers.
    // These are self-contained effects in the existing audio engine, not music.
    if(kind==='hurt'){
      tone('triangle',530,145,.25,.19);
      tone('sine',260,70,.18,.21);
      tone('square',970,365,.065,.09);
      texture(.14,.20,650);
      return;
    }
    if(kind==='stormHurt'){
      tone('triangle',390,230,.065,.13);
      tone('sine',210,145,.04,.16);
      return;
    }
    // Small filtered noise burst for original physical impacts and chest latches.
    function texture(duration,volume,hz){
      if(!ac.createBuffer||!ac.createBufferSource||!ac.createBiquadFilter)return;
      const buffer=ac.createBuffer(1,Math.max(1,Math.floor(ac.sampleRate*duration)),ac.sampleRate),data=buffer.getChannelData(0);
      for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*(1-i/data.length)**2;
      const source=ac.createBufferSource(),filter=ac.createBiquadFilter(),gain=ac.createGain();
      source.buffer=buffer;filter.type='bandpass';filter.frequency.value=hz;filter.Q.value=.7;gain.gain.value=volume;
      source.connect(filter);filter.connect(gain);gain.connect(ac.destination);source.onended=()=>{try{source.disconnect();filter.disconnect();gain.disconnect();}catch(e){}};source.start(t);
    }
    if(kind==='rarePickup'){tone('triangle',660,990,.055,.17);tone('sine',990,1320,.028,.21);return;}
    if(kind==='pickup'){tone('triangle',460,650,.045,.12);return;}
    if(kind==='chest'){texture(.09,.085,650);tone('triangle',330,170,.07,.13);tone('sine',610,410,.025,.12);return;}
    if(kind==='attack'){texture(.15,.24,1850);tone('triangle',520,145,.12,.15);tone('sine',230,85,.065,.13);return;}
    if(['hit','bladeHit','heavyHit'].includes(kind)){
      const steel=kind!=='hit',heavy=kind==='heavyHit';
      texture(heavy?.20:.155,heavy?.30:.23,steel?1750:520);
      tone('triangle',heavy?315:245,heavy?83:120,heavy?.23:.19,.19);
      tone('sine',150,62,.13,.18);
      tone('triangle',steel?1420:620,steel?490:225,steel?.10:.075,.12);
      return;
    }
    const f=kind==='warn'?330:kind==='drop'?180:kind==='equip'?520:kind==='potion'?720:440;
    tone(kind==='equip'?'triangle':'sine',f,kind==='drop'?90:f*1.35,.03,.15);
  }
  function flush(ac){
    if(!playing||ac!==context||ac.state!=='running'||document.hidden)return;
    const queued=pending;pending=null;
    // At most the most recent effect (e.g. first attack touch), never a
    // backlog of combat sounds after returning from the background.
    if(queued&&Date.now()-queued.at<650){try{playNow(queued.kind,ac);}catch(e){}}
  }
  function unlock(event){
    if(!playing||event?.isTrusted===false||document.hidden)return;
    requestPlayback();
    try{
      const A=window.AudioContext||window.webkitAudioContext;if(!A)return;
      if(!context||context.state==='closed'){
        context=new A();primed=false;
        const ac=context;ac.addEventListener?.('statechange',()=>flush(ac));
      }
      const ac=context;
      if(!primed){
        // A silent, one-sample source starts synchronously inside the gesture.
        // Old WebKit may require source playback as well as resume().
        try{
          const source=ac.createBufferSource();
          source.buffer=ac.createBuffer(1,1,ac.sampleRate||44100);
          source.connect(ac.destination);
          source.onended=()=>{try{source.disconnect();}catch(e){}};
          source.start(0);primed=true;
        }catch(e){}
      }
      if(ac.state==='running'){flush(ac);return;}
      // Do not wait on a previous resume promise: WebKit can leave it pending
      // until the next eligible touchend/click, so retry on every real gesture.
      Promise.resolve(ac.resume()).then(()=>flush(ac)).catch(()=>{});
    }catch(e){}
  }
  function play(kind){
    if(!playing||document.hidden)return;
    requestPlayback();
    if(context?.state==='running'){
      try{playNow(kind,context);}catch(e){}
    }else{
      pending={kind,at:Date.now()};
    }
  }
  function reset(){pending=null;}
  return {begin,end,unlock,play,reset,visibility,background,getMode,setMode};
})();
function installGameAudioUnlock(target){
  // Capture before the joystick/attack handlers stop propagation. Touch
  // pointerdown isn't always an activation event; touchend and pointerup are.
  for(const name of ['pointerup','touchend','click','keydown'])target.addEventListener(name,gameAudio.unlock,{capture:true,passive:true});
  target.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')gameAudio.unlock(e);},{capture:true,passive:true});
  target.addEventListener('pagehide',gameAudio.background);
  target.addEventListener('pageshow',gameAudio.visibility);
  document.addEventListener('visibilitychange',gameAudio.visibility);
}
// Shared, bounded transfer: move the actual inventory object, preserving its
// identity, durability and quantity. Never accept equipped items or client data.
const CHEST_CAPACITY=6;
// The order belongs to the backpack, not to the render view. Both clients
// and the authoritative server apply the same stable permutations.
const INVENTORY_SORTS=['type','rarity','condition'];
const INVENTORY_TYPES=['Sword','Helmet','Chestplate','Healing Potion','Stamina Potion'];
function sortBackpack(bag,mode){
  if(!INVENTORY_SORTS.includes(mode))return false;
  const type=i=>{const n=INVENTORY_TYPES.indexOf(i.kind);return n<0?INVENTORY_TYPES.length:n;};
  const tier=i=>i.name.startsWith('Gold')?3:i.name.startsWith('Iron')?2:i.kind.includes('Potion')?0:1;
  const condition=i=>isArmor(i)?initCondition(i).durability/i.maxDurability:-1;
  const byType=(a,b)=>type(a)-type(b)||tier(b)-tier(a);
  bag.sort((a,b)=>mode==='type'?byType(a,b):mode==='rarity'?tier(b)-tier(a)||byType(a,b):condition(b)-condition(a)||byType(a,b));
  return true;
}
function moveBackpackItem(bag,item,direction){
  const from=bag.indexOf(item),to=from+direction;
  if((direction!==-1&&direction!==1)||from<0||to<0||to>=bag.length)return false;
  [bag[from],bag[to]]=[bag[to],bag[from]];return true;
}

function depositChestItem(bag,chest,item){
  if(!chest?.opened)return 'OPEN CHEST FIRST';
  const index=bag.indexOf(item);
  if(index<0||!item)return 'ITEM UNAVAILABLE';
  if(chest.items.length>=CHEST_CAPACITY)return 'CHEST FULL';
  chest.items.push(bag.splice(index,1)[0]);
  return null;
}
// Drag requests are explicit placements, never auto-equip. Validate before mutating.
function placeInventoryItem(actor,chest,item,from,to,index,kind){
  const zones=['bag','chest','gear'],kinds=['Sword','Helmet','Chestplate'];
  if(!item||!zones.includes(from)||!zones.includes(to))return 'ITEM UNAVAILABLE';
  if((from==='chest'||to==='chest')&&!chest?.opened)return 'OPEN CHEST FIRST';
  const bag=actor.bag,gear=actor.equipment,items=chest?.items;
  const source=from==='bag'?bag:from==='chest'?items:null;
  const target=to==='bag'?bag:to==='chest'?items:null;
  const at=source?source.indexOf(item):-1;
  if(source?at<0:gear[item.kind]!==item)return 'ITEM UNAVAILABLE';
  if(to==='gear'){
    if(!kinds.includes(kind)||kind!==item.kind)return 'WRONG EQUIPMENT SLOT';
    if(from==='gear')return null;
    const old=gear[kind];
    if(old&&from==='chest'&&bag.length>=6)return 'BACKPACK FULL';
    if(old&&from==='bag')bag[at]=old;
    else {source.splice(at,1);if(old)bag.push(old);}
    gear[kind]=item;return null;
  }
  const cap=to==='bag'?6:CHEST_CAPACITY;
  if(!Number.isInteger(index)||index<0||index>=cap)return 'INVALID SLOT';
  if(source===target){
    const dest=Math.min(index,target.length-1);
    if(dest!==at)[target[at],target[dest]]=[target[dest],target[at]];
    return null;
  }
  // Potion stacking uses kind as well as name. Never merge stamina with healing.
  const stack=to==='bag'&&item.kind.includes('Potion')?target.find(q=>q.kind===item.kind&&q.name===item.name):null;
  if(!stack&&target.length>=cap)return to==='bag'?'BACKPACK FULL':'CHEST FULL';
  if(source)source.splice(at,1);else delete gear[item.kind];
  if(stack)stack.qty=(stack.qty||1)+(item.qty||1);
  else target.splice(Math.min(index,target.length),0,item);
  return null;
}
const lootMethods={colorOf(item){return item.kind.includes('Potion')?(item.kind.startsWith('Healing')?0xf24b57:0x38a9ff):item.name.startsWith('Gold')?0xffd35b:item.name.startsWith('Iron')?0xc5d5e5:0xbc8654;},sound(kind){gameAudio.play(kind);},notice(message='BACKPACK FULL'){const el=$('lootNotice');el.textContent=message;el.hidden=false;this.noticeEvent?.remove();this.noticeEvent=this.time.delayedCall(1000,()=>el.hidden=true);},chestRevealFx(chest){
  if(!chest||this.matchEnded)return;
  const g=this.add.graphics().setDepth(7),rare=chest.items?.some(i=>lootRarity(i).id==='rare'),color=rare?0xffd77e:0xd9c7a1;
  g.fillStyle(color,.13);g.fillEllipse(0,-6,39,23);g.lineStyle(1.4,color,.86);g.strokeEllipse(0,-5,35,20);
  for(let i=0;i<6;i++){const angle=i*Math.PI/3;g.fillStyle(color,.9);g.fillCircle(Math.cos(angle)*17,Math.sin(angle)*10-7,1.4);}
  g.setPosition(chest.x,chest.y);this.tweens.add({targets:g,y:chest.y-13,alpha:0,scaleX:1.55,scaleY:1.55,duration:380,ease:'Quad.easeOut',onComplete:()=>g.destroy()});
},notifyPickup(item){
  const host=$('lootFeed');if(!host||this.matchEnded)return;
  const rarity=lootRarity(item),row=document.createElement('div');row.className='lootFeedRow';row.dataset.rarity=rarity.id;row.style.setProperty('--rarityColor',rarity.color);
  const title=document.createElement('strong');title.textContent=item.name;const detail=document.createElement('small');detail.textContent=rarity.label+' · PICKED UP';
  const copy=document.createElement('span');copy.append(title,detail);
  const art=makeItemArt(item),icon=art.cloneNode();icon.getContext('2d').drawImage(art,0,0);icon.setAttribute('aria-hidden','true');
  row.append(icon,copy);host.prepend(row);while(host.children.length>3)host.lastElementChild.remove();host.hidden=false;
  this.time.delayedCall(2100,()=>{row.remove();if(!host.children.length)host.hidden=true;});
},pickupFx(item,x,y,recipient=this.player,quiet=false){
  const rarity=lootRarity(item),rare=rarity.id==='rare',g=this.add.graphics().setDepth(7),color=parseInt(rarity.color.slice(1),16);
  g.fillStyle(color,.3);g.fillCircle(0,0,rare?10:7);g.fillStyle(color,.95);g.fillCircle(0,0,rare?4:3);g.lineStyle(1,0xffffff,.85);g.strokeCircle(0,0,rare?7:5);g.setPosition(x,y);
  this.tweens.add({targets:g,x:recipient.x,y:recipient.y-9,scaleX:.25,scaleY:.25,alpha:0,duration:rare?330:230,ease:'Cubic.easeIn',onComplete:()=>g.destroy()});
  if(recipient===this.player){this.notifyPickup(item);if(!quiet)this.sound(rare?'rarePickup':'pickup');}
},drawGear(delta){
  const p=this.player,g=this.gear;
  if(this.playerDead){this.fallStartedAt??=this.time.now;const t=Math.min(1,(this.time.now-this.fallStartedAt)/360),ease=1-(1-t)**3;g.setPosition(p.x,p.y-7+11*ease).setRotation(Math.PI*.5*ease).setAlpha(1-.42*ease);return;}
  // Animate from actual displacement, not stick input. Retain the last heading
  // on stop, with a little diagonal hysteresis so facing never flickers.
  const prev=this.walkPosition||{x:p.x,y:p.y};
  const dx=p.x-prev.x,dy=p.y-prev.y,moved=Math.hypot(dx,dy);
  this.walkPosition={x:p.x,y:p.y};
  if(this.survival&&!this.matchEnded&&!this.online)this.updateSurvival(moved,delta);
  let facing=this.walkFacing||'south';
  if(moved>.06&&moved<40){
    const gait=actorGait(this.walkDistance||0,moved,this.sprinting);this.walkDistance=gait.distance;this.walkFrame=gait.frame;
    const ax=Math.abs(dx),ay=Math.abs(dy),wasVertical=facing==='north'||facing==='south';
    const vertical=ay>ax*1.12||(ay>=ax/1.12&&wasVertical);
    facing=vertical?(dy<0?'north':'south'):(dx<0?'west':'east');
  }else{this.walkFrame=0;this.walkDistance=0;}
  this.walkFacing=facing;
  const a=this.attackState;
  const attackPose=a?attackPoseIndex(a,this.time.now):0;
  if(a)facing=a.facing;
  const frame=a?0:actorVisualFrame(this.walkFrame,this.time.now),view=facing==='west'?'east':facing,running=!!(this.sprinting&&this.walkFrame);
  const equipped=a?a.equipment:this.equipment;
  setHeroTexture(this,g,equipped,frame,view,running,attackPose);
  g.setVisible(true).setPosition(p.x,p.y-7-terrainLift(this.valleyLayout,p)).setDepth(p.alpha<.8?4.5:3.1+p.y*.00015).setRotation(actorFlinch(this.time.now,this.playerHitUntil)*(facing==='west'?-1:1)).setFlipX(facing==='west').setAlpha(Math.max(.68,p.alpha));
  if(this.time.now<this.playerHitUntil)g.setTintFill(0xff9a86);else g.clearTint();
},drawChest(c,near){if(c.art&&this.valleyArt){this.valleyArt.drawChest(c,near);return;}const g=c.g,x=c.x,y=c.y;g.clear();g.fillStyle(0x263326,.35);g.fillEllipse(x+4,y+9,34,17);if(near){g.lineStyle(2,0xffd66a,.85);g.strokeRoundedRect(x-17,y-18,34,34,4);}g.fillStyle(0x54351e);g.fillRoundedRect(x-14,y-7,28,21,3);g.fillStyle(0xa66c35);g.fillRect(x-11,y+2,22,9);g.fillStyle(0x6e4726);g.fillRect(x-11,y+6,22,2);g.fillStyle(0xd0a259);g.fillRect(x-10,y-4,3,16);g.fillRect(x+7,y-4,3,16);if(c.opened){g.fillStyle(c.items.length?0x30271e:0x151b1b);g.fillRect(x-11,y-7,22,10);if(c.items.length){g.fillStyle(0xd9b96c);g.fillRect(x-7,y-5,5,3);g.fillRect(x+2,y-4,5,3);}g.fillStyle(0x8c5429);const lift=Math.min(1,Math.max(0,(this.time.now-(c.openTime||0))/120));g.fillRoundedRect(x-14,y-13-6*lift,28,15-3*lift,2);g.fillStyle(0xd9a45a);g.fillRect(x-11,y-11-6*lift,22,3);}else{g.fillStyle(0xd39a50);g.fillRoundedRect(x-14,y-13,28,15,3);g.fillStyle(0xf0c27b);g.fillRect(x-11,y-11,22,3);g.fillStyle(0xffd76b);g.fillRect(x-3,y-3,6,8);}},/* Raw incoming damage wears each currently equipped armor piece. Protection
   is calculated before any breaks; a replacement only protects the next hit. */
wearArmor(rawDamage){
  const result=armorDamage(this.equipment,this.bag,rawDamage);
  if(result.broken.length)this.notice(result.broken.map(q=>q.name).join(' & ')+' BROKE');
  if(!$('bagPanel').hidden)this.renderBag();
  if(this.activeChest)this.renderLoot();
  return result.damage;
},
canStore(item){return this.bag.length<6||item.kind.includes('Potion')&&this.bag.some(q=>q.kind===item.kind&&q.name===item.name);},rank(item){return !item?-1:item.name.startsWith('Gold')?2:item.name.startsWith('Iron')?1:0;},canLoot(item){return this.canStore(item)||(!item.kind.includes('Potion')&&!this.equipment[item.kind]);},loot(item){initCondition(item);if(!item.kind.includes('Potion')&&this.rank(item)>this.rank(this.equipment[item.kind])){const old=this.equipment[item.kind];if(old&&!this.store(old))return false;this.equipment[item.kind]=item;this.sound('equip');return true;}return this.store(item);},store(item){initCondition(item);if(!this.canStore(item)){this.notice();return false;}const stack=item.kind.includes('Potion')&&this.bag.find(q=>q.kind===item.kind&&q.name===item.name);if(stack)stack.qty=(stack.qty||1)+(item.qty||1);else this.bag.push(item);return true;},equip(item,source){initCondition(item);const old=this.equipment[item.kind];if(source===this.bag){source.splice(source.indexOf(item),1);if(old)this.bag.push(old);}else{if(old&&!this.store(old))return false;source.splice(source.indexOf(item),1);}this.equipment[item.kind]=item;this.sound('equip');return true;},spawnDrop(item,originX,originY,angle=this.drops.length*2.4){
  let x=Phaser.Math.Clamp(originX+Math.cos(angle)*31,20,VALLEY_SIZE-20),y=Phaser.Math.Clamp(originY+Math.sin(angle)*31,20,VALLEY_SIZE-20);
  if(!terrainReach(this.valleyLayout,{x:originX,y:originY},{x,y})){x=originX;y=originY;}
  const key='loot-art:'+item.name;
  if(!this.textures.exists(key))this.textures.addCanvas(key,makeItemArt(item));
  const g=this.add.image(originX,originY,key).setDepth(2.2).setDisplaySize(39,39);
  this.drops.push({x,y,g,item,born:this.time.now,fromX:originX,fromY:originY});return item;
},
drop(item,source){
  if(terrainSurface(this.valleyLayout,this.player).kind==='drop'){this.notice('LAND FIRST');return false;}
  if(source===this.bag)source.splice(source.indexOf(item),1);else delete this.equipment[item.kind];
  this.spawnDrop(item,this.player.x,this.player.y);this.sound('drop');return true;
},info(item){const tier=item.name.startsWith('Gold')?2:item.name.startsWith('Iron')?1:0;return item.kind==='Sword'?[15,20,25][tier]+' DMG · '+[1,1.5,2][tier]+' m':item.kind==='Helmet'?[5,10,15][tier]+'% protection':item.kind==='Chestplate'?[10,20,30][tier]+'% protection':'+25 '+(item.kind.startsWith('Healing')?'HP':'stamina');},tile(item){const b=document.createElement('button');itemTile(b,item);const n=b.querySelector('.itemName');const detail=document.createElement('small');detail.className='itemStats';detail.textContent=this.info(item)+(item.qty>1?' · ×'+item.qty:'');n.append(detail);if(isArmor(item))this.appendDurability(n,item);
if(item.kind.includes('Potion')){const qty=document.createElement('span');qty.className='stackQty';qty.textContent='×'+(item.qty||1);b.append(qty);}return b;},appendDurability(target,item){
  initCondition(item);
  const ratio=item.durability/item.maxDurability,readout=Math.ceil(item.durability)+'/'+item.maxDurability;
  const durability=document.createElement('span');durability.className='durability';
  durability.style.setProperty('--condition',ratio>.5?'#b4d286':ratio>.2?'#f0bd54':'#f27063');
  durability.setAttribute('aria-label','Durability '+readout);
  const number=document.createElement('small');number.textContent='DUR '+readout;number.setAttribute('data-short',readout);
  const track=document.createElement('span');track.className='durabilityTrack';const fill=document.createElement('i');fill.style.width=(ratio*100)+'%';track.append(fill);
  durability.append(number,track);target.append(durability);
},action(label,fn,disabled=false){const b=document.createElement('button');b.className='miniAction';b.textContent=label;b.disabled=disabled;b.onclick=fn;return b;},slotTile(item,emptyLabel=''){
  const button=item?this.tile(item):document.createElement('button');
  button.classList.add('inventorySlot');
  if(item){
    initCondition(item);
    const detail=item.name+' · '+this.info(item)+(isArmor(item)?' · DUR '+Math.ceil(item.durability)+'/'+item.maxDurability:'')+(item.qty>1?' · ×'+item.qty:'');
    button.setAttribute('title',detail);
  }else{
    button.classList.add('inventoryEmptySlot');button.disabled=true;
    if(emptyLabel){const label=document.createElement('span');label.className='emptySlotLabel';label.textContent=emptyLabel;button.append(label);}
    button.setAttribute('aria-label',emptyLabel||'Empty slot');
  }
  return button;
},
// The main slot transfers on one tap; the independent corner button
// selects without moving, for equipment, sorting or item inspection.
inventorySlotDrag(button,item,zone,index,kind=''){
  button.setAttribute('data-inventory-zone',zone);
  button.setAttribute('data-inventory-index',String(index));
  button.setAttribute('data-inventory-kind',kind);
  if(!item)return;
  button.oncontextmenu=e=>e.preventDefault();button.ondragstart=e=>e.preventDefault();
  button.onpointerdown=e=>{
    if(e.button!==0||this.inventoryGesture||!this.canControl())return;
    const pointer=e.pointerId,x=e.clientX,y=e.clientY,scene=this;
    const originChest=this.activeChest;
    let dragging=false,ghost=null,highlight=null,timer;
    const position=(px,py)=>{if(ghost){ghost.style.left=px+'px';ghost.style.top=py+'px';}};
    const targetAt=(px,py)=>document.elementFromPoint(px,py)?.closest('[data-inventory-zone]');
    const start=()=>{
      if(dragging)return;dragging=true;
      ghost=button.cloneNode(true);const originals=button.querySelectorAll('canvas'),copies=ghost.querySelectorAll('canvas');copies.forEach((canvas,i)=>canvas.getContext('2d')?.drawImage(originals[i],0,0));ghost.removeAttribute('id');ghost.classList.add('inventoryDragGhost');ghost.setAttribute('aria-hidden','true');
      ghost.style.width=button.getBoundingClientRect().width+'px';ghost.style.height=button.getBoundingClientRect().height+'px';
      document.body.append(ghost);position(x,y);
    };
    const cleanup=()=>{
      clearTimeout(timer);document.removeEventListener('pointermove',move,true);
      document.removeEventListener('pointerup',finish,true);document.removeEventListener('pointercancel',cancel,true);
      ghost?.remove();highlight?.classList.remove('inventoryDragTarget');scene.inventoryGesture=null;
    };
    const move=v=>{
      if(v.pointerId!==pointer)return;
      if(!dragging&&v.pointerType==='mouse'&&Math.hypot(v.clientX-x,v.clientY-y)>5)start();
      if(!dragging)return;
      v.preventDefault();position(v.clientX,v.clientY);
      const next=targetAt(v.clientX,v.clientY);
      if(next!==highlight){highlight?.classList.remove('inventoryDragTarget');highlight=next;highlight?.classList.add('inventoryDragTarget');}
    };
    const finish=v=>{
      if(v.pointerId!==pointer)return;
      if(!dragging){cleanup();return;}
      v.preventDefault();scene.inventoryDragSuppressUntil=performance.now()+220;
      const dest=targetAt(v.clientX,v.clientY);cleanup();
      if(dest&&originChest===scene.activeChest)scene.dragInventoryItem(item,zone,dest.getAttribute('data-inventory-zone'),Number(dest.getAttribute('data-inventory-index')),dest.getAttribute('data-inventory-kind'));
    };
    const cancel=v=>{if(v.pointerId===pointer){if(dragging)scene.inventoryDragSuppressUntil=performance.now()+220;cleanup();}};
    this.inventoryGesture={cancel:cleanup};timer=setTimeout(start,260);
    document.addEventListener('pointermove',move,{capture:true,passive:false});
    document.addEventListener('pointerup',finish,{capture:true,passive:false});
    document.addEventListener('pointercancel',cancel,true);
  };
},
dragInventoryItem(item,from,to,index,kind){
  if(!this.canControl()||this.matchEnded||this.playerDead||this.attackState)return false;
  const c=this.activeChest,atChest=from==='chest'||to==='chest';
  if(atChest&&(!c?.opened||!this.player||Math.hypot(c.x-this.player.x,c.y-this.player.y)>65||!terrainReach(this.valleyLayout,this.player,c))){this.notice('MOVE CLOSER');return false;}
  // Online references can change during a drag; resolve by authoritative ID.
  const source=from==='chest'?c?.items:from==='bag'?this.bag:Object.values(this.equipment);
  item=source?.find(i=>this.online?i.id===item.id:i===item);
  if(!item){this.notice('ITEM UNAVAILABLE');return false;}
  this.inventorySelection=item;
  if(this.online)return this.online.action('inventoryDrag',{item:item.id,from,to,index,kind,...(atChest?{chest:c.onlineId}:{})});
  const error=placeInventoryItem(this,c,item,from,to,index,kind);
  if(error){this.notice(error);return false;}
  if(to==='bag'&&item.kind.includes('Potion'))this.inventorySelection=this.bag.find(q=>q.kind===item.kind&&q.name===item.name)||item;
  this.sound(to==='gear'?'equip':'pickup');this.refreshInventoryPanels();return true;
},
quickLootSlot(button,item,transfer,label,index){
  this.inventorySlotDrag(button,item,label==='Take'?'chest':'bag',index);
  const cell=document.createElement('div');cell.className='quickLootCell';
  cell.append(button);
  if(!item)return cell;
  const select=()=>{
    this.inventorySelection=item;this.refreshInventoryPanels();
  };
  button.classList.toggle('inventorySelected',this.selectedInventoryItem()===item);
  button.setAttribute('aria-label',label+' '+item.name+'; hold and drag to place');
  button.onclick=()=>{
    if(this.inventoryDragSuppressUntil&&this.inventoryDragSuppressUntil>performance.now())return;
    this.inventorySelection=item;
    if(!transfer())this.refreshInventoryPanels();
    else if(this.online)this.refreshInventoryPanels();
  };
  button.oncontextmenu=e=>{e.preventDefault();};
  const inspect=this.action('⋯',select);
  inspect.classList.add('lootInspectButton');
  inspect.setAttribute('aria-label','Select '+item.name+' without moving');
  inspect.setAttribute('title','Select / manage '+item.name);
  cell.append(inspect);return cell;
},
takeChestItem(c,item){
  if(this.activeChest!==c||!c.opened||this.matchEnded||this.playerDead||!this.canControl()||!c.items.includes(item))return false;
  this.inventorySelection=item;
  if(!this.canLoot(item)){this.notice('BACKPACK FULL');return false;}
  if(this.online)return this.online.action('take',{chest:c.onlineId,item:item.id});
  if(!this.loot(item))return false;
  c.items.splice(c.items.indexOf(item),1);
  // A potion may merge into an existing stack rather than keeping its identity.
  if(item.kind.includes('Potion')&&!this.bag.includes(item))this.inventorySelection=this.bag.find(q=>q.kind===item.kind&&q.name===item.name)||null;
  this.pickupFx(item,c.x,c.y);this.renderLoot();this.refreshSurvivalHUD();return true;
},
renderLoot(){
  const c=this.activeChest;if(!c)return;
  const list=$('lootItems'),bag=$('lootBagItems'),gear=$('lootEquipped');
  list.replaceChildren();bag.replaceChildren();gear.replaceChildren();
  $('lootChestCount').textContent=c.opened?c.items.length+'/'+CHEST_CAPACITY:'OPENING…';
  $('lootBagCount').textContent=this.bag.length+'/6';
  const available=c.opened&&!this.matchEnded&&!this.playerDead;
  this.bindInventorySort($('lootSort'));
  for(let i=0;i<Math.max(CHEST_CAPACITY,c.items.length);i++){
    const item=c.items[i],button=this.slotTile(item);
    if(item)button.disabled=!available;
    list.append(this.quickLootSlot(button,item,()=>this.takeChestItem(c,item),'Take',i));
  }
  for(let i=0;i<6;i++){
    const item=this.bag[i],button=this.slotTile(item);
    bag.append(this.quickLootSlot(button,item,()=>this.storeInChest(c,item),'Store',i));
  }
  for(const kind of ['Sword','Helmet','Chestplate']){
    const item=this.equipment[kind],slot=this.slotTile(item,kind==='Chestplate'?'ARMOR':kind.toUpperCase());
    if(item)this.bindInventoryItem(slot,item);
    this.inventorySlotDrag(slot,item,'gear',['Sword','Helmet','Chestplate'].indexOf(kind),kind);
    gear.append(slot);
  }
  $('takeAll').disabled=!available||!c.items.some(item=>this.canLoot(item));
  this.renderInventoryActions($('lootManageActions'),true);
  this.drawChest(c,true);
},
storeInChest(c,item){
  if(!item||!this.bag.includes(item)||this.activeChest!==c||this.matchEnded||this.playerDead||!c.opened||!this.canControl())return false;
  this.inventorySelection=item;
  if(c.items.length>=CHEST_CAPACITY){this.notice('CHEST FULL');return false;}
  if(this.online)return this.online.action('deposit',{chest:c.onlineId,item:item.id});
  if(!this.player||Math.hypot(c.x-this.player.x,c.y-this.player.y)>65||!terrainReach(this.valleyLayout,this.player,c)||terrainSurface(this.valleyLayout,this.player).kind==='drop'){this.notice('MOVE CLOSER');return false;}
  if(this.attackState){this.notice('FINISH ATTACK FIRST');return false;}
  const error=depositChestItem(this.bag,c,item);if(error){this.notice(error);return false;}
  this.sound('drop');this.notice('STORED '+item.name.toUpperCase());this.renderLoot();this.refreshSurvivalHUD();this.updateCombatHUD?.(this.time.now);return true;
},
refreshInventoryPanels(){
  if(this.activeChest&&!$('lootPanel').hidden)this.renderLoot();
  else if(!$('bagPanel').hidden)this.renderBag();
  this.refreshSurvivalHUD();this.updateCombatHUD?.(this.time.now);
},
selectedInventoryItem(){
  const selected=this.inventorySelection;
  if(!selected)return null;
  const item=[...this.bag,...Object.values(this.equipment),...(this.activeChest?.items||[])].find(i=>this.online?i.id===selected.id:i===selected);
  if(!item)this.inventorySelection=null;
  return item||null;
},
bindInventoryItem(button,item){
  const selected=this.selectedInventoryItem()===item;
  button.classList.toggle('inventorySelected',selected);button.setAttribute('aria-pressed',String(selected));
  button.setAttribute('aria-label','Select '+item.name);
  button.onclick=()=>{if(this.inventoryDragSuppressUntil&&this.inventoryDragSuppressUntil>performance.now())return;this.inventorySelection=this.selectedInventoryItem()===item?null:item;this.refreshInventoryPanels();};
},
bindInventorySort(select){
  select.disabled=this.bag.length<2;
  select.onchange=()=>{const mode=select.value;select.value='';if(INVENTORY_SORTS.includes(mode))this.inventoryManageAction('sort',null,mode);};
},
inventoryManageAction(type,item,value){
  if(!this.canControl()||this.matchEnded||this.playerDead)return false;
  if(type!=='sort'&&type!=='move'&&type!=='potion'&&this.attackState){this.notice('FINISH ATTACK FIRST');return false;}
  const inBag=this.bag.includes(item),equipped=item&&this.equipment[item.kind]===item;
  if(type!=='sort'&&!inBag&&!equipped)return false;
  if(this.online){
    const fields=type==='sort'?{mode:value}:type==='move'?{item:item.id,direction:value}:{item:item.id,kind:item.kind};
    return this.online.action(type,fields);
  }
  let changed=false;
  if(type==='sort')changed=sortBackpack(this.bag,value);
  else if(type==='move'&&inBag)changed=moveBackpackItem(this.bag,item,value);
  else if(type==='equip'&&inBag&&!item.kind.includes('Potion'))changed=this.equip(item,this.bag);
  else if(type==='unequip'&&equipped){if(this.store(item)){delete this.equipment[item.kind];this.sound('equip');changed=true;}}
  else if(type==='potion'&&inBag&&item.kind.includes('Potion'))changed=this.usePotion(item.kind);
  else if(type==='drop'&&(inBag||equipped))changed=this.drop(item,inBag?this.bag:this.equipment);
  if(changed)this.refreshInventoryPanels();
  return !!changed;
},
renderInventoryActions(container,atChest=false){
  container.replaceChildren();
  const item=this.selectedInventoryItem(),index=this.bag.indexOf(item),inBag=index>=0,consumable=!!item&&item.kind.includes('Potion');
  const c=atChest?this.activeChest:null,fromChest=!!item&&!!c?.items.includes(item),equipped=!!item&&!fromChest&&!inBag&&this.equipment[item.kind]===item;
  const details=$(atChest?'lootSelectedDetail':'bagSelectedDetail');details.replaceChildren();
  const name=document.createElement('strong');name.className='selectedItemName';name.textContent=item?item.name:'Select an item';
  details.append(name);
  if(item){
    name.style.color=lootRarity(item).color;
    const stats=document.createElement('small');stats.className='selectedItemStats';
    stats.textContent=this.info(item)+(item.qty>1?' · ×'+item.qty:'');
    details.append(stats);
    if(isArmor(item))this.appendDurability(details,item);
  }
  const main=this.action(!item||fromChest?'EQUIP':inBag?(consumable?'USE':'EQUIP'):'UNEQUIP',()=>this.inventoryManageAction(inBag?(consumable?'potion':'equip'):'unequip',item),!item||fromChest||equipped&&!this.canStore(item));
  main.classList.add('inventoryPrimary');container.append(main);
  const up=this.action('←',()=>this.inventoryManageAction('move',item,-1),!inBag||index===0),down=this.action('→',()=>this.inventoryManageAction('move',item,1),!inBag||index===this.bag.length-1);
  up.setAttribute('aria-label','Move item earlier');down.setAttribute('aria-label','Move item later');container.append(up,down);
  if(atChest){
    const transfer=this.action(fromChest?'TAKE':'STORE',()=>fromChest?this.takeChestItem(c,item):this.storeInChest(c,item),fromChest?!c.opened||!this.canLoot(item):!inBag||!c?.opened||c.items.length>=CHEST_CAPACITY);
    transfer.classList.add('inventoryTransferAction');container.append(transfer);
  }
  const drop=this.action('DROP',()=>this.inventoryManageAction('drop',item),!item||fromChest);drop.classList.add('inventoryDanger');container.append(drop);
},
renderBag(){
  const list=$('bagItems'),eq=$('equipmentItems'),actions=$('itemActions');
  $('bagCount').textContent=this.bag.length+'/6';list.replaceChildren();eq.replaceChildren();
  this.bindInventorySort($('bagSort'));
  for(const kind of ['Sword','Helmet','Chestplate']){
    const item=this.equipment[kind],button=this.slotTile(item,kind==='Chestplate'?'ARMOR':kind.toUpperCase());
    if(item)this.bindInventoryItem(button,item);this.inventorySlotDrag(button,item,'gear',['Sword','Helmet','Chestplate'].indexOf(kind),kind);eq.append(button);
  }
  for(let i=0;i<6;i++){
    const item=this.bag[i],button=this.slotTile(item);
    if(item)this.bindInventoryItem(button,item);this.inventorySlotDrag(button,item,'bag',i);list.append(button);
  }
  this.renderInventoryActions(actions);
}};/* A true top-down atlas based on the same deterministic world plan as physics.
   No enemy, item or chest positions are exposed on either map. */
function makeWorldMapBase(scene){
  const layout=scene.valleyLayout,W=layout.size||VALLEY_SIZE,c=document.createElement('canvas');c.width=c.height=720;
  const g=c.getContext('2d');if(!g)return null;
  const s=c.width/W;g.scale(s,s);
  g.fillStyle='#426344';g.fillRect(0,0,W,W);
  for(const z of layout.regions){const colors={village:'#9b8855',grove:'#265e42',ruins:'#233d49',cinder:'#683629',lake:'#3b886d'};g.fillStyle=colors[z.id]||'#547b49';g.beginPath();g.ellipse(z.x,z.y,z.rx,z.ry,0,0,Math.PI*2);g.fill();}
  // Real baked terrain chunks when available; the schematic fallback has the
  // same roads, bridge openings, pool outline and regional silhouettes.
  let baked=0;
  for(let y=0;y<W;y+=1800)for(let x=0;x<W;x+=1800){
    const key='valley-ground-'+x+'-'+y;
    if(scene.textures?.exists(key)){g.drawImage(scene.textures.get(key).getSourceImage(),x,y);baked++;}
  }
  if(!baked){
    g.fillStyle='#27858d';g.beginPath();layout.riverPlan.poly.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill();
    for(const d of layout.riverPlan.decks){g.fillStyle='#b48d59';g.fillRect(d.left-15,d.y-d.half,d.right-d.left+30,d.half*2);}
    for(const p of layout.pools){g.fillStyle=p.type==='lava'?'#f77f36':'#3aa8b3';g.beginPath();p.poly.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill();}
  }
  // Strong cartographic routes and softly shaded woodland silhouettes.
  g.lineJoin='round';g.lineCap='round';
  if(!baked){for(const road of layout.roads){g.beginPath();road.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle='#c8ad75';g.lineWidth=28;g.stroke();}for(const p of layout.worldPolish?.paths||[]){g.beginPath();p.points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle='#a89a70';g.lineWidth=p.width*.8;g.stroke();}}
  if(scene.textures?.exists('valley-bridge-projected')){
    const bridge=scene.textures.get('valley-bridge-projected').getSourceImage();
    for(const d of layout.riverPlan.decks.filter(d=>d.major)){const w=d.artW,h=w*bridge.height/bridge.width;g.drawImage(bridge,(d.left+d.right-w)/2,d.y-h*.49,w,h);}
  }
  if(scene.textures?.exists('valley-riverbridge-deck')&&scene.textures?.exists('valley-riverbridge-rail')){
    const deck=scene.textures.get('valley-riverbridge-deck').getSourceImage(),rail=scene.textures.get('valley-riverbridge-rail').getSourceImage();
    for(const d of layout.riverPlan.decks.filter(d=>!d.major)){const w=d.artW+12,x=(d.left+d.right-w)/2;g.drawImage(deck,x,d.y-54.5,w,86.5);g.drawImage(rail,x,d.y+32,w,37.5);}
  }
  for(const wall of layout.lilyglass?.mountainWalls||[]){
    const k='valley-lilyglass-ridge-'+wall.key;
    if(scene.textures?.exists(k))g.drawImage(scene.textures.get(k).getSourceImage(),wall.x,wall.y,wall.w,wall.h);
  }
  if(layout.lilyglass?.falls&&scene.textures?.exists('valley-lilyglass-waterfall')){const p=layout.lilyglass.falls,k=scene.textures.exists('valley-lilyglass-waterfall-seated')?'valley-lilyglass-waterfall-seated':'valley-lilyglass-waterfall';g.drawImage(scene.textures.get(k).getSourceImage(),p.x-p.w/2,p.y-p.h,p.w,p.h);}
  const miniature=(key,frames,name,x,y,w,h,flip=false)=>{
    const frame=frames?.[name];if(!frame||!scene.textures?.exists(key))return false;
    if(flip){g.save();g.translate(x,y);g.scale(-1,1);g.drawImage(scene.textures.get(key).getSourceImage(),...frame,-w/2,-h,w,h);g.restore();}else g.drawImage(scene.textures.get(key).getSourceImage(),...frame,x-w/2,y-h,w,h);return true;
  };
  const art=scene.valleyArt;
  for(const t of layout.trees){
    if(t.artVariant&&miniature('valley-whisperwood-trees',art?.groveTreeFrames,t.artVariant,t.x,t.y+23,t.w,t.h))continue;
    const dark=valleyRegionAt(t,layout.regions)?.id==='ruins'&&scene.textures?.exists('valley-atlas-night');
    if(art?.pilotActive&&!t.artVariant&&art.emberbrookPilotArea(t.x,t.y,layout)&&art.emberbrookPilotFrames[t.name]){const n=art.emberbrookPilotSize(t.name,t.w,t.h);if(miniature('valley-emberbrook-pilot',art.emberbrookPilotFrames,t.name,t.x,t.y+23,n.w,n.h))continue;}
    if(miniature(dark?'valley-atlas-night':'valley-atlas',art?.frames,t.name,t.x,t.y+23,t.w,t.h))continue;
    g.fillStyle='#193c2caa';g.beginPath();g.ellipse(t.x+4,t.y-4,t.w*.42,t.w*.34,0,0,Math.PI*2);g.fill();g.fillStyle=t.name==='pine'?'#345e3b':'#66884d';g.beginPath();g.ellipse(t.x-3,t.y-10,t.w*.31,t.w*.28,0,0,Math.PI*2);g.fill();
  }
  for(const h of layout.houses){const pn=h.i%2?'house2':'house',pw=h.w+13,ph=h.h+38,pf=h.y+h.h,pc=h.x+h.w/2;if(art?.pilotHousesActive&&!h.style&&art.emberbrookPilotArea(pc,pf,layout)){const n=art.emberbrookPilotSize(pn,pw,ph),shift=Math.min(.10,((h.i%2?.69:.421)-(h.i%2?.58:.24))*.65)*pw;if(miniature('valley-emberbrook-houses',art.emberbrookHouseFrames,pn,pc+shift,pf+4,n.w,n.h,pn==='house2'))continue;}if(!(h.style&&miniature('valley-buildings',art?.buildingFrames,h.style,h.x+h.w/2,h.y+h.h,h.w+13,h.h+38))&&!miniature('valley-atlas',art?.frames,h.i%2?'house2':'house',h.x+h.w/2,h.y+h.h,h.w+13,h.h+38)){g.fillStyle='#553724';g.fillRect(h.x,h.y,h.w,h.h);g.fillStyle='#b56f3e';g.fillRect(h.x+9,h.y+8,h.w-18,h.h-17);}}
  for(const p of layout.landmarks){
    if(miniature('valley-discoveries-fantasy',art?.fantasyDiscoveryFrames,p.name,p.x,p.y,p.w,p.h)||miniature('valley-discoveries',art?.discoveryFrames,p.name,p.x,p.y,p.w,p.h))continue;
    if(p.name==='cinderForge'&&scene.textures?.exists('valley-cinderfall-forge')){g.drawImage(scene.textures.get('valley-cinderfall-forge').getSourceImage(),p.x-p.w/2,p.y-p.h,p.w,p.h);continue;}
    if(Object.keys(art?.lilyFrames||{}).some(k=>miniature('valley-lilyglass-'+k,art.lilyFrames[k],p.name,p.x,p.y,p.w,p.h)))continue;
    if(miniature('valley-cinderfall-buildings',art?.cinderBuildingFrames,p.name,p.x,p.y,p.w,p.h)||miniature('valley-cinderfall-nature',art?.cinderNatureFrames,p.name,p.x,p.y,p.w,p.h))continue;
    if(p.compoundPart&&scene.textures?.exists('valley-whisperwood-rootbank'))continue;
    if(p.name==='groveRootbank'&&scene.textures?.exists('valley-whisperwood-rootbank')){g.drawImage(scene.textures.get('valley-whisperwood-rootbank').getSourceImage(),p.x-p.w/2,p.y-p.h,p.w,p.h);continue;}
    if(p.waterDeck&&scene.textures?.exists('valley-whisperwood-plankbridge')){g.drawImage(scene.textures.get('valley-whisperwood-plankbridge').getSourceImage(),p.x-p.w/2,p.y-p.h,p.w,p.h);continue;}
    if(p.name==='groveSacredTree'&&scene.textures?.exists('valley-whisperwood-tree')){g.drawImage(scene.textures.get('valley-whisperwood-tree').getSourceImage(),p.x-p.w/2,p.y-p.h,p.w,p.h);continue;}
    if(miniature('valley-whisperwood-homes',art?.groveHomeFrames,p.name,p.x,p.y,p.w,p.h))continue;
    if(miniature('valley-whisperwood-homes',art?.groveHomeFrames,p.name,p.x,p.y,p.w,p.h)||miniature('valley-whisperwood-props',art?.grovePropFrames,p.name,p.x,p.y,p.w,p.h)||miniature('valley-whisperwood-water',art?.groveWaterFrames,p.name,p.x,p.y,p.w,p.h))continue;
    if(p.artVariant&&miniature('valley-mosswatch-variety',art?.mosswatchVarietyFrames,p.artVariant,p.x,p.y,p.artW,p.artH))continue;
    if(art?.mosswatchOutskirtsFrames?.[p.name])miniature('valley-mosswatch-outskirts',art.mosswatchOutskirtsFrames,p.name,p.x,p.y,p.w,p.h);
    else if(art?.mosswatchDetailFrames?.[p.name])miniature('valley-mosswatch-details',art.mosswatchDetailFrames,p.name,p.x,p.y,p.w,p.h);
    else if(art?.mosswatchFrames?.[p.name])miniature('valley-mosswatch',art.mosswatchFrames,p.name,p.x,p.y,p.w,p.h);
    else if(art?.villageFrames?.[p.name])miniature('valley-village-props',art.villageFrames,p.name,p.x,p.y,p.w,p.h);
    else if(art?.farmFrames?.[p.name])miniature('valley-farm',art.farmFrames,p.name,p.x,p.y,p.w,p.h);
    else if(art?.lifeFrames?.[p.name])miniature('valley-life',art.lifeFrames,p.name,p.x,p.y,p.w,p.h);
    else miniature('valley-regions',art?.regionFrames,p.name,p.x,p.y,p.w,p.h);
  }
  for(const f of layout.farms||[])for(const p of f.parts)miniature('valley-farm',art?.farmFrames,p.name,p.x,p.y,p.w,p.h);
  const C=layout.center;g.fillStyle='#594d3d';g.beginPath();g.arc(C,C,210,0,Math.PI*2);g.fill();g.fillStyle='#d7bd85';g.beginPath();g.arc(C,C,186,0,Math.PI*2);g.fill();g.strokeStyle='#7b694a';g.lineWidth=9;g.beginPath();g.arc(C,C,110,0,Math.PI*2);g.stroke();
  return c;
}
function drawWorldMap(scene,now,force=false){
  if(!scene.worldMapBase||!scene.player)return;
  if(!force&&now-(scene.mapDrawAt||0)<120)return;scene.mapDrawAt=now;
  for(const [id,big] of [['miniMapCanvas',false],['worldMapCanvas',true]]){
    const c=$(id);if(!c||big&&!scene.worldMapOpen)continue;const g=c.getContext?.('2d');if(!g)continue;
    const W=c.width,s=W/(scene.valleyLayout.size||VALLEY_SIZE),p=scene.player;
    g.clearRect(0,0,W,W);g.drawImage(scene.worldMapBase,0,0,W,W);drawZoneOnMap(g,W,s,scene.zone?.state,big);
    if(big){
      g.textAlign='center';g.textBaseline='middle';g.font='900 22px system-ui,sans-serif';g.lineJoin='round';g.lineWidth=5;g.strokeStyle='#0c1919';g.fillStyle='#fff0c8';
      for(const z of scene.valleyLayout.regions){
        const words=z.name.split(' '),x=z.x*s,y=z.y*s;
        words.forEach((word,i)=>{const yy=y+19+i*25;g.strokeText(word,x,yy);g.fillText(word,x,yy);});
      }
      g.font='900 19px system-ui,sans-serif';g.strokeText('MONUMENT',scene.valleyLayout.center*s,scene.valleyLayout.center*s-53);g.fillText('MONUMENT',scene.valleyLayout.center*s,scene.valleyLayout.center*s-53);
      g.textAlign='center';g.font='bold 20px system-ui';g.fillStyle='#fff0c8';g.fillText('N',W-24,20);
      g.beginPath();g.moveTo(W-24,31);g.lineTo(W-31,49);g.lineTo(W-24,44);g.lineTo(W-17,49);g.closePath();g.fill();
    }
    drawHealingCampMap(g,W,s,scene.healingCamps,big,scene.zone?.state,scene.weather);
    const miniScale=big?1:W/100,rad=big?10:4*miniScale,pad=big?4:rad+1,x=Math.max(pad,Math.min(W-pad,p.x*s)),y=Math.max(pad,Math.min(W-pad,p.y*s));
    g.fillStyle='#0f263cdd';g.beginPath();g.arc(x,y,rad+3*miniScale,0,Math.PI*2);g.fill();g.fillStyle='#63ddff';g.beginPath();g.arc(x,y,rad,0,Math.PI*2);g.fill();g.strokeStyle='#fff';g.lineWidth=big?2.8:1.6*miniScale;g.stroke();
  }
}
function toggleWorldMap(scene,open=!scene.worldMapOpen){
  if(open&&(!scene.matchInputLive||scene.matchEnded||scene.playerDead||scene.time.now<scene.roundStartAt))return;
  scene.worldMapOpen=!!open;scene.resetMatchInput?.();
  $('worldMapPanel').hidden=!scene.worldMapOpen;$('mapToggle').setAttribute('aria-expanded',String(scene.worldMapOpen));
  if(open){scene.activeChest=null;$('lootPanel').hidden=true;$('bagPanel').hidden=true;drawWorldMap(scene,scene.time.now,true);}
}
function setupWorldMap(scene){
  scene.worldMapOpen=false;
  scene.lifeSites=typeof ValleyLife!=='undefined'?ValleyLife.discoveries(scene.valleyLayout):[];scene.lifeSeen=new Set();scene.lifeNextCheck=0;scene.lifeNoticeUntil=0;
  scene.worldMapBase=makeWorldMapBase(scene);$('mapToggle').hidden=!scene.worldMapBase;
  drawWorldMap(scene,scene.time.now,true);
}

/* Match-scoped input. Each touch owns exactly one control, independently of other fingers. */
const matchInputMethods={
  canMove(){return this.canControl()||!!(this.matchInputLive&&this.resultFreeMove&&this.time.now<this.resultRevealAt);},
  canControl(){return this.matchInputLive&&!this.matchEnded&&!this.playerDead&&!this.worldMapOpen&&this.time.now>=this.roundStartAt;},
  releaseSprint(){
    const id=this.sprintPointer,run=$('sprintButton');
    this.sprintPointer=null;this.sprintHeld=false;this.sprinting=false;
    run.classList.remove('held');run.setAttribute('aria-pressed','false');
    releaseCapture(run,id);
  },
  releaseStick(){
    const id=this.stick?.id;this.stick={x:0,y:0,id:null};
    releaseCapture(this.inputSurface,id);
  },
  resetMatchInput(){
    this.releaseStick();this.releaseSprint();
    const ids=[...(this.attackPointers||[])];this.attackPointers?.clear();
    for(const id of ids)releaseCapture($('attackButton'),id);
    const potions=[...(this.potionPointers||[])];this.potionPointers?.clear();
    for(const [id,button] of potions)releaseCapture(button,id);
    this.attackBufferUntil=0;this.moveIntent=false;
    for(const key of Object.values(this.keys||{}))key.reset?.();
    this.player?.setVelocity?.(0,0);
  },
  setupMatchInput(){
    const scene=this,surface=this.game.canvas,run=$('sprintButton'),attack=$('attackButton');
    const quick=[[$('quickHeal'),'Healing Potion'],[$('quickStamina'),'Stamina Potion'],[$('hotSpare'),'swapSword']];
    this.inputSurface=surface;this.attackPointers=new Set();this.potionPointers=new Map();this.matchInputLive=true;
    const listeners=[];
    const on=(el,type,fn,opts)=>{el.addEventListener(type,fn,opts);listeners.push([el,type,fn,opts]);};
    const stop=e=>{e.preventDefault();e.stopPropagation();};
    const control=e=>this.canControl()&&(e.pointerType!=='mouse'||e.button===0);
    const coords=e=>{const r=surface.getBoundingClientRect();
      return {x:(e.clientX-r.left)*this.scale.width/Math.max(1,r.width),y:(e.clientY-r.top)*this.scale.height/Math.max(1,r.height)};
    };
    const fights=()=>this.canControl()&&$('bagPanel').hidden&&$('lootPanel').hidden;
    const release=e=>{
      if(this.stick.id===e.pointerId)this.releaseStick();
      if(this.sprintPointer===e.pointerId)this.releaseSprint();
      if(this.attackPointers.delete(e.pointerId))releaseCapture(attack,e.pointerId);
      const potion=this.potionPointers.get(e.pointerId);
      if(potion){this.potionPointers.delete(e.pointerId);releaseCapture(potion,e.pointerId);}
    };
    on(surface,'pointerdown',e=>{
      stop(e);if(!this.canMove()||(e.pointerType==='mouse'&&e.button!==0)||this.stick.id===e.pointerId||this.sprintPointer===e.pointerId||this.attackPointers.has(e.pointerId)||this.potionPointers.has(e.pointerId))return;
      const p=coords(e),w=this.cameras.main.getWorldPoint(p.x,p.y);
      if(!this.matchEnded&&this.handleWorldPress({...p,worldX:w.x,worldY:w.y}))return;
      // A second finger can press attack/sprint but cannot steal the joystick.
      if(this.stick.id!==null||p.x>this.scale.width*.6)return;
      this.stick={x:0,y:0,id:e.pointerId,ox:p.x,oy:p.y};capture(surface,e.pointerId);
    });
    on(surface,'pointermove',e=>{
      if(this.stick.id!==e.pointerId)return;
      if(!this.canMove()||(e.pointerType==='mouse'&&e.buttons===0)){this.releaseStick();return;}
      stop(e);const p=coords(e),x=p.x-this.stick.ox,y=p.y-this.stick.oy,d=Math.max(42,Math.hypot(x,y));
      this.stick.x=x/d;this.stick.y=y/d;
    });
    on(run,'pointerdown',e=>{
      stop(e);if(!control(e)||!fights()||this.sprintPointer!==null||this.stick.id===e.pointerId||this.attackPointers.has(e.pointerId)||this.potionPointers.has(e.pointerId))return;
      this.sprintPointer=e.pointerId;this.sprintHeld=true;capture(run,e.pointerId);
      run.classList.add('held');run.setAttribute('aria-pressed','true');
    });
    on(attack,'pointerdown',e=>{
      stop(e);if(!control(e)||!fights()||this.attackPointers.has(e.pointerId)||this.stick.id===e.pointerId||this.sprintPointer===e.pointerId||this.potionPointers.has(e.pointerId))return;
      this.attackPointers.add(e.pointerId);capture(attack,e.pointerId);this.tryAttack();
    });
    // Keyboard/assistive clicks only. Real pointer presses are handled exactly once above.
    on(attack,'click',e=>{if(e.detail===0&&!e.pointerType&&fights())this.tryAttack();});
    for(const [button,kind] of quick){
      const available=()=>this.canControl()&&$('lootPanel').hidden&&!button.hidden&&!button.disabled;
      const invoke=()=>kind==='swapSword'?this.swapHotSword():this.usePotion(kind);
      on(button,'pointerdown',e=>{
        stop(e);
        if(!control(e)||!available()||this.potionPointers.has(e.pointerId)||
          this.stick.id===e.pointerId||this.sprintPointer===e.pointerId||this.attackPointers.has(e.pointerId))return;
        this.potionPointers.set(e.pointerId,button);capture(button,e.pointerId);
        // This only changes survival/inventory. Keep joystick, sprint, and attack ownership.
        invoke();
      });
      on(button,'click',e=>{if(e.detail===0&&!e.pointerType&&available())invoke();});
    }
    // Match-scoped pointerdown works even while a second finger owns the stick.
    for(const [button,open] of [[$('mapToggle'),null],[$('mapClose'),false]]){
      const invoke=()=>toggleWorldMap(this,open===null?!this.worldMapOpen:open);
      on(button,'pointerdown',e=>{stop(e);if(e.pointerType!=='mouse'||e.button===0)invoke();});
      on(button,'click',e=>{if(e.detail===0&&!e.pointerType){stop(e);invoke();}});
      on(button,'contextmenu',stop);
    }
    on($('worldMapPanel'),'click',e=>{if(e.target===$('worldMapPanel'))toggleWorldMap(this,false);});
    on(window,'keydown',e=>{
      if(!e.repeat&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&!e.target?.matches?.('input,textarea,select')){
        if(e.code==='KeyM'){stop(e);toggleWorldMap(this);return;}
        if(e.code==='Escape'&&this.worldMapOpen){stop(e);toggleWorldMap(this,false);return;}
      }
      if(!fights()||e.repeat||e.altKey||e.ctrlKey||e.metaKey||e.target?.matches?.('input,textarea,select'))return;
      const slot={'Digit2':2,'Digit3':0,'Digit4':1}[e.code];if(slot==null)return;
      const [button,kind]=quick[slot];if(button.hidden||button.disabled)return;
      stop(e);if(kind==='swapSword')this.swapHotSword();else this.usePotion(kind);
    });
    for(const el of [surface,run,attack,...quick.map(([button])=>button)]){
      on(el,'lostpointercapture',release);on(el,'contextmenu',stop);
    }
    // Releases outside the canvas/button and interrupted touches must also clear their owner.
    for(const ev of ['pointerup','pointercancel'])on(window,ev,release,true);
    const reset=()=>this.resetMatchInput();
    on(window,'blur',reset);on(window,'pagehide',reset);
    on(document,'visibilitychange',()=>{if(document.hidden)reset();});
    const cleanup=()=>{
      if(!scene.matchInputLive)return;
      scene.matchInputLive=false;reset();
      for(const [el,type,fn,opts] of listeners)el.removeEventListener(type,fn,opts);
      scene.events.off('shutdown',cleanup);scene.events.off('destroy',cleanup);
    };
    this.disposeMatchInput=cleanup;
    this.events.once('shutdown',cleanup);this.events.once('destroy',cleanup);
  },
  handleWorldPress(p){if(this.online)return this.online.worldPress(this,p);const d=this.drops.find(q=>Math.hypot(q.x-p.worldX,q.y-p.worldY)<27&&Math.hypot(q.x-this.player.x,q.y-this.player.y)<65&&terrainReach(this.valleyLayout,this.player,q));if(d){if(!this.loot(d.item))return true;this.pickupFx(d.item,d.x,d.y);d.g.destroy();this.drops.splice(this.drops.indexOf(d),1);if(!$('bagPanel').hidden)this.renderBag();return true;}const c=this.chests.find(c=>Math.hypot(c.x-p.worldX,c.y-p.worldY)<25&&Math.hypot(c.x-this.player.x,c.y-this.player.y)<65&&terrainReach(this.valleyLayout,this.player,c));if(c){this.resetMatchInput();this.inventorySelection=null;this.activeChest=c;if(!c.opened){c.opened=true;c.openTime=this.time.now;this.chestRevealFx(c);}this.drawChest(c,true);$('bagPanel').hidden=true;$('lootPanel').hidden=false;this.renderLoot();this.sound('chest');return true;}return false;},
};
function capture(el,id){try{el?.setPointerCapture(id);}catch(e){}}
function releaseCapture(el,id){if(id==null)return;try{if(el?.hasPointerCapture(id))el.releasePointerCapture(id);}catch(e){}}
let engine;let activeScene=null,transitioning=false,matchToken=0;
let resizeFrame;function fitGame(){cancelAnimationFrame(resizeFrame);resizeFrame=requestAnimationFrame(()=>{if(!engine||transitioning||!engine.isBooted)return;const w=$('world');const a=w.clientWidth,b=w.clientHeight;if(a&&b){const changed=engine.scale.width!==a||engine.scale.height!==b;if(changed)engine.scale.resize(a,b);const s=engine.scene.getScenes(true)[0];if(s?.player&&!s.buildingMatch){const cam=s.cameras.main;if(cam.width!==a||cam.height!==b)cam.setViewport(0,0,a,b);cam.setZoom(valleyCameraZoom(a,b));cam.centerOn(s.player.x,s.player.y-7);if(changed)s.resetMatchInput?.();}}});}window.addEventListener('resize',fitGame);window.visualViewport?.addEventListener('resize',fitGame);window.addEventListener('orientationchange',()=>{fitGame();setTimeout(fitGame,350);setTimeout(fitGame,800);});const $=id=>document.getElementById(id);$('settings').onclick=()=>$('options').showModal();$('close').onclick=()=>$('options').close();// Complete teardown before creating a replacement Phaser.Game, even on a slow frame.
function resetMatchUI(){
  const lootFeed=$('lootFeed');if(lootFeed){lootFeed.replaceChildren?.();lootFeed.hidden=true;}
  $('rainOverlay').hidden=true;$('weatherStatus').hidden=true;
  $('game').classList.remove('onlineMode');if($('onlineResultExit'))$('onlineResultExit').hidden=true;if($('onlineConnection'))$('onlineConnection').hidden=true;
  if(typeof SurvivalRank!=='undefined')SurvivalRank.resetView();
  for(const id of ['campHealStatus','killNotice','zoneHud','zoneWarning','roundStart','regionNotice','discoveryNotice','mapToggle','worldMapPanel','defeatPanel','lootPanel','bagPanel','lootNotice','survivalHud','matchCounts','quickPotions','quickHeal','quickStamina','sprintButton','attackButton','bagToggle'])$(id).hidden=true;
  $('roundStartText').textContent='';$('regionNotice').textContent='';$('mapToggle').setAttribute('aria-expanded','false');$('game').classList.remove('takingHit','lowHealth','zoneDanger','killConfirmed');
  $('bagPanel').classList.remove('dropMode');
  $('sprintButton').classList.remove('held','running','exhausted');$('sprintButton').setAttribute('aria-pressed','false');
  $('attackButton').classList.remove('cooling','tired');delete $('attackButton').dataset.weapon;
  $('hpMeter').classList.remove('critical');$('staminaMeter').classList.remove('recovering');
  for(const id of ['lootItems','lootBagItems','lootEquipped','lootSelectedDetail','lootManageActions','bagSelectedDetail','bagItems','equipmentItems','itemActions','attackArt','hotWeaponArt','hotSpareArt'])$(id).replaceChildren();
  for(const id of ['bagToggle','bagClose','lootClose','takeAll','quickHeal','quickStamina','hotSpare','defeatRetry','defeatMenu','sprintButton','attackButton']){
    const el=$(id);el.onclick=null;el.onpointerdown=null;el.onpointerup=null;el.onpointercancel=null;el.onlostpointercapture=null;el.oncontextmenu=null;
  }
}
function leaveMatch(retry=false){
  if(transitioning)return;
  transitioning=true;++matchToken;cancelAnimationFrame(resizeFrame);
  const old=engine,scene=activeScene;activeScene=null;
  if(scene?.online){scene.online.close();retry=false;}
  if(scene?.rankMatchId&&!scene.matchEnded&&typeof SurvivalRank!=='undefined')SurvivalRank.abandon(scene.rankMatchId);
  scene?.disposeMatchInput?.();
  scene?.noticeEvent?.remove();scene?.clearKillNotice?.();
  if(retry)gameAudio.reset();else gameAudio.end();
  resetMatchUI();$('game').hidden=!retry;$('menu').hidden=retry;$('loading').hidden=!retry;
  $('play').disabled=true;
  const done=()=>{
    if(old&&engine!==old)return;
    engine=null;transitioning=false;$('play').disabled=false;
    if(retry)startMatch();
  };
  if(!old){done();return;}
  // Phaser emits destroy before removing its canvas/renderer. Wait until that
  // synchronous teardown returns, rather than guessing with a fixed timeout.
  old.events.once('destroy',()=>queueMicrotask(done));old.destroy(true);
}
$('back').onclick=()=>{
  if(activeScene?.rankMatchId&&!activeScene.matchEnded&&!window.confirm('Leave ranked match? You will lose up to 25 Elo.'))return;
  leaveMatch(false);
};
installGameAudioUnlock(window);
const audioSettings=$('audioSettings'),settingsButton=$('settings');
function syncAudioSettings(){
  const mode=gameAudio.getMode();
  for(const [id,value] of [['audioMix','mix'],['audioPriority','priority']])$(id).setAttribute('aria-pressed',String(mode===value));
}
function closeAudioSettings(){audioSettings.hidden=true;settingsButton.setAttribute('aria-expanded','false');settingsButton.focus();}
if(audioSettings&&settingsButton){
  settingsButton.onclick=()=>{syncAudioSettings();audioSettings.hidden=false;settingsButton.setAttribute('aria-expanded','true');$('audioSettingsClose').focus();};
  $('audioSettingsClose').onclick=closeAudioSettings;
  $('audioMix').onclick=()=>{gameAudio.setMode('mix');syncAudioSettings();};
  $('audioPriority').onclick=()=>{gameAudio.setMode('priority');syncAudioSettings();};
  audioSettings.onclick=e=>{if(e.target===audioSettings)closeAudioSettings();};
  audioSettings.onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();closeAudioSettings();}};
}
$('play').onclick=e=>{gameAudio.begin(e);startMatch();};
if(typeof SurvivalOnline!=='undefined')SurvivalOnline.init();
function showMatchStartError(message){const notice=$('matchStartError');notice.textContent=message;notice.hidden=false;}
function startMatch(onlineSession=null){
  if(engine||transitioning)return;
  const token=++matchToken;resetMatchUI();$('matchStartError').hidden=true;
  const runtimeTerrain=new URLSearchParams(location.search).get('terrain')==='live';
  const emberbrookPilot=new URLSearchParams(location.search).get('pilot3d')==='1';
  const weather=onlineSession?(onlineSession.state?.weather==='rain'?'rain':'clear'):chooseMatchWeather();prepareMatchLoading(!!onlineSession,weather);
  $('menu').hidden=true;$('game').hidden=false;$('loading').hidden=false;
  if(!window.Phaser){onlineSession?.close();leaveMatch(false);showMatchStartError('Game engine unavailable. Reload the page and try again.');return;}
  $('status').textContent='Survival match • last survivor wins';
  engine=new Phaser.Game({type:Phaser.AUTO,parent:'world',audio:{noAudio:true},pixelArt:false,antialias:true,scale:{mode:Phaser.Scale.RESIZE,width:$('world').clientWidth,height:$('world').clientHeight},physics:{default:'arcade',arcade:{debug:false}},input:{mouse:false,touch:false,keyboard:true},scene:{preload(){this.useRuntimeTerrain=runtimeTerrain;this.emberbrookPilot=emberbrookPilot;if(emberbrookPilot){this.load.image('valley-emberbrook-pilot','valley-emberbrook-pilot.webp?v=0726');this.load.image('valley-emberbrook-houses','valley-emberbrook-houses.webp?v=0726');}this.load.maxParallelDownloads=4;this.load.on('progress',v=>{if(token===matchToken)matchLoadingProgress(v*.46,'LOADING ARENA ASSETS…');});this.load.image('valley-painted-actors','valley-painted-actors.webp?v=0716');this.load.image('valley-painted-items','valley-painted-items.webp?v=0716');this.load.image('valley-painted-swords','valley-painted-swords.webp?v=0716');if(typeof ValleyArt!=='undefined'){if(!runtimeTerrain){for(const y of [0,1800])for(const x of [0,1800]){const key='valley-ground-'+x+'-'+y;this.load.image(key,key+'.webp?v=0714');}this.load.image('valley-bridge-projected','valley-bridge-projected.webp?v=0713');}this.load.image('valley-riverbridge-deck','valley-riverbridge-deck.webp?v=0714');this.load.image('valley-riverbridge-rail','valley-riverbridge-rail.webp?v=0714');this.load.image('valley-atlas','valley-atlas.webp?v=0708');this.load.image('valley-terrain','valley-terrain.webp?v=0708');this.load.image('valley-regions','valley-regions.webp?v=0708');this.load.image('valley-mosswatch','valley-mosswatch.webp?v=0708');this.load.image('valley-mosswatch-details','valley-mosswatch-details.webp?v=0711');this.load.image('valley-mosswatch-outskirts','valley-mosswatch-outskirts.webp?v=0711');this.load.image('valley-mosswatch-variety','valley-mosswatch-variety.webp?v=0711');if(runtimeTerrain)this.load.image('valley-mosswatch-floor','valley-mosswatch-floor.webp?v=0709');this.load.image('valley-whisperwood-tree','valley-whisperwood-tree.webp?v=0711');if(runtimeTerrain)this.load.image('valley-whisperwood-hill','valley-whisperwood-hill.webp?v=0711');this.load.image('valley-whisperwood-trees','valley-whisperwood-trees.webp?v=0708');this.load.image('valley-whisperwood-props','valley-whisperwood-props.webp?v=0709');this.load.image('valley-whisperwood-water','valley-whisperwood-water.webp?v=0710');this.load.image('valley-whisperwood-rootbank','valley-whisperwood-rootbank.webp?v=0711');if(runtimeTerrain)this.load.image('valley-whisperwood-spring','valley-whisperwood-spring.webp?v=0711');this.load.image('valley-whisperwood-plankbridge','valley-whisperwood-plankbridge.webp?v=0711');this.load.image('valley-lilyglass-expansion','valley-lilyglass-expansion.webp?v=0711');this.load.image('valley-lilyglass-houses','valley-lilyglass-houses.webp?v=0708');this.load.image('valley-lilyglass-props','valley-lilyglass-props.webp?v=0711');this.load.image('valley-lilyglass-nature','valley-lilyglass-nature.webp?v=0709');this.load.image('valley-lilyglass-shore','valley-lilyglass-shore.webp?v=0710');this.load.image('valley-lilyglass-waterfall','valley-lilyglass-waterfall.webp?v=0711');this.load.image('valley-lilyglass-ridge','valley-lilyglass-ridge.webp?v=0711');if(runtimeTerrain)this.load.image('valley-lilyglass-ground','valley-lilyglass-ground.webp?v=0711');if(runtimeTerrain)this.load.image('valley-cinderfall-ridge','valley-cinderfall-ridge.webp?v=0711');this.load.image('valley-cinderfall-forge','valley-cinderfall-forge.webp?v=0711');this.load.image('valley-cinderfall-buildings','valley-cinderfall-buildings.webp?v=0708');this.load.image('valley-cinderfall-nature','valley-cinderfall-nature.webp?v=0709');if(runtimeTerrain)this.load.image('valley-cinderfall-ground','valley-cinderfall-ground.webp?v=0711');this.load.image('valley-whisperwood-homes','valley-whisperwood-homes.webp?v=0711');this.load.image('valley-discoveries','valley-discoveries.webp?v=0711');this.load.image('valley-discoveries-fantasy','valley-discoveries-fantasy.webp?v=0711');this.load.image('valley-whisperwood-rabbits','valley-whisperwood-rabbits.webp?v=0711');this.load.image('valley-life','valley-life.webp?v=0708');this.load.image('valley-biomes','valley-biomes.webp?v=0708');this.load.image('valley-cliff','valley-cliff.webp?v=0710');if(runtimeTerrain)this.load.image('valley-grand-bridge','valley-grand-bridge.webp?v=0711');this.load.image('valley-monument','valley-monument.webp?v=0711');this.load.image('valley-royal-props','valley-royal-props.webp?v=0711');this.load.image('valley-royal-flames','valley-royal-flames.webp?v=0711');if(runtimeTerrain)this.load.image('valley-village-ground','valley-village-ground.webp?v=0713');this.load.image('valley-village-props','valley-village-props.webp?v=0711');this.load.image('valley-buildings','valley-buildings.webp?v=0708');this.load.image('valley-farm','valley-farm.webp?v=0709');}},async create(){if(token!==matchToken||transitioning)return;activeScene=this;this.buildingMatch=true;this.online=onlineSession;this.weather=weather;
const cancelled=()=>token!==matchToken||transitioning||activeScene!==this;
const aborted=new Error('Match loading cancelled');
let matchStage='INITIALIZING';
const stage=async(value,label)=>{if(cancelled())throw aborted;matchStage=label;matchLoadingProgress(value,label);await matchLoadPaint();if(cancelled())throw aborted;};
try{
this.cameras.main.visible=false;preparePaintedActors(this);setupMatchWeather(this);await stage(.46,'PREPARING TERRAIN…');this.explorationMode=false;Object.assign(this,lootMethods,survivalMethods,combatMethods,rivalMethods,matchInputMethods);const s=this,W=VALLEY_SIZE,H=VALLEY_SIZE,C=VALLEY_CENTER,R=VALLEY_RIVER;this.physics.world.setBounds(0,0,W,H);const g=this.add.graphics();this.valleyLayout=makeValleyLayout();await stage(.50,'BUILDING THE FALLEN VALLEY…');
this.valleyArt=typeof ValleyArt!=='undefined'?await ValleyArt.create(this,this.valleyLayout,(v,label)=>stage(.50+v*.39,label)):null;
await stage(.89,'PLACING WORLD OBJECTS…');if(this.valleyArt)g.setVisible(false);this.monumentFx=this.add.graphics().setDepth(5);this.fires=[];const rng=new Phaser.Math.RandomDataGenerator(['valley']);const rect=(x,y,w,h,c)=>{if(!this.valleyArt){g.fillStyle(c);g.fillRect(x,y,w,h)}};const circle=(x,y,r,c)=>{if(!this.valleyArt){g.fillStyle(c);g.fillCircle(x,y,r)}};const wall=(x,y,w,h)=>{const o=this.add.zone(x+w/2,y+h/2,w,h);this.physics.add.existing(o,true);return o};const walls=this.physics.add.staticGroup();const block=(x,y,w,h)=>{const zone=wall(x,y,w,h);walls.add(zone);return zone;};rect(0,0,W,H,0x639d40);for(let i=0;i<10000;i++){rect(rng.between(0,W),rng.between(0,H),rng.between(3,10),3,rng.pick([0x578e39,0x77ae49,0x4c8035]));}for(const road of this.valleyLayout.roads){for(const [width,color] of [[48,0x967447],[38,0xc8a46a]]){g.lineStyle(width,color);for(let i=1;i<road.length;i++)g.lineBetween(...road[i-1],...road[i]);}}if(!this.valleyArt){g.fillStyle(0x2389cb);g.fillPoints(this.valleyLayout.riverPlan.poly.map(([x,y])=>({x,y})),true);for(const d of this.valleyLayout.riverPlan.decks)rect(d.left-15,d.y-d.half,d.right-d.left+30,2*d.half,0x947854);}for(const body of this.valleyLayout.riverPlan.bodies)block(...body);circle(C+12,C+18,211,0x395c32);circle(C+4,C+14,205,0x303b35);circle(C+2,C+8,205,0x4c584e);circle(C,C,205,0x81877b);circle(C,C,195,0xa5aa98);circle(C,C,177,0x9b9b89);for(let y=C-170;y<C+170;y+=15){for(let x=C-170;x<C+170;x+=24){let xx=x+(Math.floor(y/15)%2)*12;if(Math.hypot(xx-C,y-C)>160)continue;rect(xx,y,22,13,rng.pick([0xbeb9a5,0xc9c3ae,0xa9aa98,0xb3b19f]));rect(xx,y,22,2,0xd5cfb9);}}g.lineStyle(3,0xb18a42);g.strokeCircle(C,C,100);g.strokeCircle(C,C,126);for(let i=0;i<110;i++){let a=rng.frac()*Math.PI*2,d=rng.between(135,191),x=C+Math.cos(a)*d,y=C+Math.sin(a)*d;rect(x,y,rng.between(3,10),3,rng.pick([0x737c62,0x8a916c,0x646e58]));}for(let i=0;i<24;i++){let a=i*Math.PI/12,x=C+Math.cos(a)*199,y=C+Math.sin(a)*199;g.lineStyle(2,0x414b45);g.lineBetween(x,y,C+Math.cos(a)*179,C+Math.sin(a)*179);}for(let i=0;i<8;i++){let a=i*Math.PI/4;for(let k=0;k<4;k++){let d=207+k*5,xx=C+Math.cos(a)*d,yy=C+Math.sin(a)*d;g.lineStyle(5,k%2?0x777e70:0xb1b5a2);g.lineBetween(xx-Math.sin(a)*22,yy+Math.cos(a)*22,xx+Math.sin(a)*22,yy-Math.cos(a)*22);}}for(const station of monumentStations(C)){const {x,y,kind,phase}=station;if(kind==='banner'){if(this.valleyArt)this.valleyArt.monumentBanner(x,y,phase);else{rect(x-9,y-57,18,66,0x897a60);rect(x-24,y-49,48,38,0x334d80);rect(x-6,y-37,12,12,0xd4aa58);}block(...monumentBannerFootprint(x,y));continue;}g.fillStyle(0x26382b,.32);g.fillEllipse(x+13,y+15,43,23);rect(x-17,y+5,34,13,0x535b55);rect(x-15,y+2,30,7,0xa7ac9a);rect(x-12,y-28,24,36,0x8e958b);rect(x-12,y-28,5,36,0xc0c3b0);rect(x+7,y-28,5,36,0x535e56);for(let k=0;k<3;k++)rect(x-12,y-23+k*10,24,2,0x69736a);rect(x-15,y-22,30,10,0xc1c4b5);rect(x-12,y-19,5,28,0x626d65);rect(x+7,y-19,5,28,0x737b70);rect(x-15,y-22,30,3,0xe0ddc8);rect(x-13,y+8,26,5,0x414c44);circle(x,y-20,9,0x3e3930);circle(x,y-20,6,0x8c4c24);this.fires.push({x,y,phase});this.valleyArt?.torch(x,y,phase);block(...monumentFireFootprint(x,y));}for(let i=0;i<12;i++){let a=i*Math.PI/6,x=C+Math.cos(a)*153,y=C+Math.sin(a)*153;rect(x-15,y-15,30,30,0x696e65);rect(x-12,y-12,24,24,0xd0c6a9);rect(x-10,y-10,20,20,0xa58b54);rect(x-8,y-8,16,16,0xd9bd77);}this.chests=[];this.drops=[];this.dropMode=false;this.bag=[];this.equipment={};this.activeChest=null;this.setupSurvival();const scene=this;const lootPlan=scene.online?null:makeMatchLoot(scene.valleyLayout,Math.random,scene.weather);function chest(x,y){const g=scene.add.graphics().setDepth(2);const items=lootPlan?lootPlan[scene.chests.length]:[];const c={x,y,g,items,opened:false,art:scene.valleyArt?.chestArt(x,y)};scene.chests.push(c);scene.drawChest(c,false);c.zone=block(...chestFootprint(x,y));}for(let i=0;i<8;i++){let a=i*Math.PI/4;chest(C+Math.cos(a)*monumentLayout.chestRadius,C+Math.sin(a)*monumentLayout.chestRadius);}let houseIndex=0;function house(x,y,w,h,c,style){scene.valleyArt?.house(x,y,w,h,houseIndex++,style);rect(x+8,y+10,w,h,0x397633);rect(x,y,w,h,0x9e7547);rect(x-5,y-5,w+10,h-12,c);for(let yy=y+5;yy<y+h-18;yy+=9){rect(x,yy,w,2,0x91452d);for(let xx=x+(yy%2)*8;xx<x+w;xx+=15)rect(xx,yy,2,7,0xa94e32);}rect(x,y,w,5,0xe49a60);rect(x+12,y+h-24,15,12,0x523c2a);rect(x+14,y+h-22,11,8,0xffc66b);rect(x+w-27,y+h-24,15,12,0x523c2a);rect(x+w-25,y+h-22,11,8,0xffc66b);rect(x+w/2-9,y+h-22,18,22,0x503822);block(x,y,w,h);}this.housePlots=this.valleyLayout.houses;for(const h of this.housePlots)house(h.x,h.y,h.w,h.h,0xc45c37,h.style);
if(!this.valleyArt)for(const t of this.valleyLayout.terraces){
  if(t.artPlate){for(const [poly,color] of [[t.cliffPoly,0x665c4a],[t.topPoly,0x82a849],...t.passages.filter(p=>p.kind!=='drop').map(p=>[p.poly,0xb6a583])]){g.fillStyle(color);g.fillPoints(poly.map(([x,y])=>({x,y})),true);}continue;}
  g.fillStyle(0x665c4a);for(const poly of t.sideFaces||[])g.fillPoints(poly.map(([x,y])=>({x,y})),true);g.fillStyle(0x82a849);if(t.topPoly)g.fillPoints(t.topPoly.map(([x,y])=>({x,y})),true);else rect(t.x0,t.y0,t.x1-t.x0,t.y1-t.y0,0x82a849);rect(t.x0,t.y1,t.x1-t.x0,t.face,0x665c4a);
  for(const p of t.passages)if(p.kind!=='drop'){rect(p.x0,t.y1,p.x1-p.x0,t.face,0xb6a583);if(p.kind==='stair')for(let j=0;j<t.face;j+=11)rect(p.x0,t.y1+j,p.x1-p.x0,3,0x625746);}
}
for(const p of this.valleyLayout.pools){
  if(!this.valleyArt){g.fillStyle(p.type==='lava'?0xe4641d:0x238da5);g.fillPoints(p.poly.map(([x,y])=>({x,y})),true);}
  for(const b of p.bodies)block(...b);
}
await stage(.91,'PLACING TREES & LANDMARKS…');
for(const [i,t] of this.valleyLayout.trees.entries()){const {x,y}=t;
circle(x+5,y+7,25,0x3d8038);rect(x-5,y,10,24,0x87512c);circle(x,y-5,24,0x236b37);circle(x-7,y-11,19,0x36a43e);circle(x-12,y-15,10,0x83b94a);
this.valleyArt?.tree(x,y,i,t);block(x-9,y+3,18,20);}
for(const p of this.valleyLayout.landmarks){
  if(this.valleyArt)this.valleyArt.landmark(p);
  else if(p.name!=='groveRootbank'){
    // Visible collision fallback if the image loader is offline.
    if(p.name==='arch'||p.name==='castleGate'){rect(p.x-p.w/2,p.y-p.h,p.w,17,0x9b9474);rect(p.x-p.w*.47,p.y-p.h,p.w*.25,p.h,0x807d61);rect(p.x+p.w*.22,p.y-p.h,p.w*.25,p.h,0x807d61);}
    else if(p.name==='banner'){rect(p.x-3,p.y-p.h,6,p.h,0x80613b);rect(p.x,p.y-p.h+6,p.w,24,0xa13d28);}
    else if(p.name==='crystals'){circle(p.x,p.y-8,p.w*.35,0x45bba2);}
    else if(p.healingCamp){circle(p.x,p.y-5,17,0x543a2b);circle(p.x,p.y-12,9,campsActive(this.weather)?0xff9638:0x5b625f);if(campsActive(this.weather))circle(p.x,p.y-16,5,0xffe6a1);}
    else{rect(p.x-p.w/2,p.y-p.h,p.w,p.h,p.name==='stall'||p.name==='mossLog'?0x98633b:p.name==='basalt'||p.name==='deadTree'?0x55403a:0x9b9474);rect(p.x-p.w/2,p.y-p.h,p.w,8,0xcac09a);}
  }
  for(const body of p.bodies)block(...body);
}
for(const farm of this.valleyLayout.farms||[])for(const p of farm.parts){
  this.valleyArt?.farmPart(p);
  if(!this.valleyArt)rect(p.x-p.w/2,p.y-p.h,p.w,p.h,p.ground?0x765030:p.name.startsWith('fence')?0x9b713a:0x507e29);
  for(const body of p.bodies)block(...body);
}
await stage(.93,'PLACING LOOT & COVER…');
for(const c of this.valleyLayout.outerChests)chest(c.x,c.y);
for(const d of this.valleyLayout.ambient)this.valleyArt?.ambient(d);
this.coverPillars=[];for(let i=0;i<4;i++){let a=Math.PI/4+i*Math.PI/2,x=C+Math.cos(a)*monumentLayout.pillarRadius,y=C+Math.sin(a)*monumentLayout.pillarRadius;g.fillStyle(0x172b22,.24);g.fillEllipse(x+23,y+18,75,38);g.fillStyle(0x172b22,.27);g.fillEllipse(x+14,y+11,52,25);const p=this.valleyArt?this.valleyArt.pillar(x,y):this.add.graphics().setDepth(4);const R=(xx,yy,w,h,c)=>{if(!this.valleyArt){p.fillStyle(c);p.fillRect(xx,yy,w,h)}};R(x-21,y-8,42,27,0x35443d);R(x-21,y-13,42,23,0x9ca48e);R(x-18,y-10,36,16,0x747f70);R(x-14,y-58,28,63,0x526158);R(x-14,y-58,9,63,0xb8beaa);R(x-5,y-58,12,63,0x8e9b89);R(x+7,y-58,7,63,0x45554c);for(let k=0;k<5;k++){R(x-14,y-49+k*11,28,2,0x46574d);R(x-14,y-47+k*11,19,1,0xc3c7b1);}R(x-20,y-65,40,14,0x49584e);R(x-20,y-69,40,10,0xc3c8b3);R(x-17,y-67,34,4,0xe0dfc7);R(x-19,y-59,38,3,0x74836e);R(x-17,y+2,9,4,0x647e45);R(x+8,y+7,10,3,0x536d3d);this.coverPillars.push({x,y,p});block(...pillarFootprint(x,y));}this.hideZones=this.valleyLayout.covers;
const foliage=this.add.graphics().setDepth(4);
for(const z of this.hideZones){const {x,y,w,h,kind}=z;
if(this.valleyArt)this.valleyArt.coverPatch(z);
else if(kind==='bush'){foliage.fillStyle(0x286b39,.95);foliage.fillEllipse(x+w/2,y+h/2,w,h);foliage.fillStyle(0x5c9840,.85);foliage.fillEllipse(x+w*.44,y+h*.32,w*.76,h*.72);}
else for(let yy=y;yy<y+h;yy+=9)for(let xx=x;xx<x+w;xx+=9){if(!inCover({x:xx,y:yy},z))continue;let px=xx+rng.between(-3,3),py=yy+rng.between(-3,3);foliage.fillStyle(rng.pick([0x397d32,0x52983a,0x76b448]),.85);foliage.fillTriangle(px-5,py+5,px-3,py-8,px+1,py+5);}
}
this.hiddenLabel=this.add.text(0,0,'HIDDEN',{fontSize:'12px',fontStyle:'bold',color:'#e4ffb4',stroke:'#183c22',strokeThickness:3}).setOrigin(.5).setDepth(6).setVisible(false);const pg=this.make.graphics({add:false});pg.fillStyle(0xffffff);pg.fillRect(0,0,24,26);pg.generateTexture('hero-body',24,26);pg.destroy();
const playerSpawn=survivalSpawns()[this.online?this.online.id*6:0];this.player=this.physics.add.sprite(playerSpawn.x,playerSpawn.y,'hero-body').setDepth(3).setVisible(false);
this.player.setScale(1.25);
this.player.terrainPosition={x:playerSpawn.x,y:playerSpawn.y};this.player.terrainSafePosition={...this.player.terrainPosition};
this.gear=this.add.image(this.player.x,this.player.y,'hero-body').setDepth(3.1);
this.heroShadow=this.add.graphics().setDepth(2.9);this.playerMeters=this.add.graphics().setDepth(6.6);this.playerNameplate=actorNameplate(this,this.player.x,this.player.y,'YOU','player');this.walkFacing='north';
this.events.on('postupdate',(time,delta)=>{
  if(activeScene!==this||this.buildingMatch)return;
  if(this.online){this.online.frame(this,delta);this.drawImpactEffects(this.time.now);}else{
  keepTerrainPosition(this.valleyLayout,this.player,this.rivalNav);
  for(const b of this.rivals||[])if(b.alive&&keepTerrainPosition(this.valleyLayout,b.bodySprite,this.rivalNav)){
    // A repaired rival must not resume a stale route into the obstacle.
    b.route=null;b.routeAt=0;b.routeRetry=0;b.avoidGoal=null;b.escapeGoal=null;b.progress=null;
  }
  if(!this.matchEnded){updateClosingZone(this,this.time.now,delta);if(!this.matchEnded){updateHealingCamps(this,this.time.now,delta);this.updateCombat(this.time.now);this.updateRivals(this.time.now,delta);}}
  }
  this.drawGear(delta);
  this.cameras.main.centerOn(this.player.x,this.player.y-7);
  this.drawPlayerMeters();
  updateRegionNotice(this,this.time.now);
  updateDiscoveryNotice(this,this.time.now);
  this.valleyArt?.update(this.time.now,this.player);drawWorldMap(this,this.time.now);
  this.heroShadow.clear();
  const p=this.player;
  this.heroShadow.fillStyle(0x10251f,.42*p.alpha);this.heroShadow.fillEllipse(p.x+1,p.y+15,31,9);
  if(!this.playerDead){
    this.heroShadow.lineStyle(4,0x112f48,.9);this.heroShadow.strokeEllipse(p.x,p.y+14,33,12);
    this.heroShadow.lineStyle(2.3,0x91e5ff,1);this.heroShadow.strokeEllipse(p.x,p.y+14,33,12);
  }
});
this.dropGlow=this.add.graphics().setDepth(2.1);$('lootNotice').hidden=true;this.player.setCollideWorldBounds(true);this.player.body.setSize(16,14).setOffset(4,12);this.physics.add.collider(this.player,walls);this.setupCombat(walls);await stage(.95,'PREPARING SURVIVORS…');this.setupRival(walls);await stage(.98,'FINALIZING MATCH…');this.cameras.main.stopFollow();this.cameras.main.setBounds(0,0,W,H);this.cameras.main.setBackgroundColor('#324d32');this.cameras.main.setZoom(valleyCameraZoom(this.cameras.main.width,this.cameras.main.height)).centerOn(this.player.x,this.player.y-7);this.roundStartAt=Infinity;this.roundLabel=null;$('roundStartText').textContent=String(MATCH_COUNTDOWN_MS/1000);$('roundStart').hidden=false;this.keys=Object.assign(this.input.keyboard.createCursorKeys(),this.input.keyboard.addKeys({w:Phaser.Input.Keyboard.KeyCodes.W,a:Phaser.Input.Keyboard.KeyCodes.A,s:Phaser.Input.Keyboard.KeyCodes.S,d:Phaser.Input.Keyboard.KeyCodes.D}));$('lootPanel').hidden=true;$('bagPanel').hidden=true;$('bagToggle').hidden=false;this.nearChest=null;$('bagToggle').onclick=()=>{if(!this.canControl())return;this.resetMatchInput();this.inventorySelection=null;this.activeChest=null;$('lootPanel').hidden=true;$('bagPanel').hidden=!$('bagPanel').hidden;this.renderBag();};$('lootClose').onclick=()=>{this.inventorySelection=null;this.activeChest=null;$('lootPanel').hidden=true;};$('bagClose').onclick=()=>{this.inventorySelection=null;this.dropMode=false;$('bagPanel').hidden=true;};$('takeAll').onclick=()=>{if(!this.activeChest||this.matchEnded||this.playerDead||!this.activeChest.opened)return;if(this.online){this.online.action('all',{chest:this.activeChest.onlineId});return;}const collected=[];for(const item of [...this.activeChest.items])if(this.loot(item)){this.activeChest.items.splice(this.activeChest.items.indexOf(item),1);collected.push(item);this.pickupFx(item,this.activeChest.x,this.activeChest.y,this.player,true);}if(collected.length)this.sound(collected.some(item=>lootRarity(item).id==='rare')?'rarePickup':'pickup');this.renderLoot();this.refreshSurvivalHUD();};this.stick={x:0,y:0,id:null};this.ui=this.add.graphics().setScrollFactor(0).setDepth(20);
setupClosingZone(this);setupHealingCamps(this);this.setupMatchInput();setupWorldMap(this);
// Ready is sent to the multiplayer server only after the actual world is
// complete; solo's countdown starts at the first playable frame as before.
this.cameras.main.visible=true;await stage(1,'READY');
if(this.online)this.online.setup(this);
this.events.once('postupdate',()=>{if(activeScene!==this)return;$('loading').hidden=true;fitGame();});
this.buildingMatch=false;
}catch(error){if(error===aborted||cancelled())return;console.error('Arena loading failed',error);leaveMatch(false);showMatchStartError('Arena could not load. No ranked match was started. '+matchStage+' — '+String(error?.name||'Error')+': '+String(error?.message||error).slice(0,135));}
},update(t,delta){if(activeScene!==this||this.buildingMatch||!this.player)return;updateAmbientFrameBudget(this,delta);if(this.matchEnded){
  if(this.resultFreeMove&&this.time.now<this.resultRevealAt){
    const {x,y}=matchMoveAxes(this.stick,this.keys),d=Math.max(1,Math.hypot(x,y));
    const speed=survivalRules.walkSpeed;
    const v=terrainVelocity(this.valleyLayout,this.player,x/d*speed,y/d*speed,Math.max(1/120,Math.min(.045,(delta||16.667)/1000)));
    this.player.setVelocity(v.x,v.y);if(x)this.player.setFlipX(x<0);
  }else this.player.setVelocity(0,0);
  return;
}if(!this.online)this.updateRoundStart(this.time.now);if(this.playerDead){this.player.setVelocity(0,0);return;}for(const c of this.chests){if(c.opened&&c.openTime!=null&&!c.lidDone){this.drawChest(c,c===this.nearChest);if(this.time.now-c.openTime>=120)c.lidDone=true;}}this.dropGlow.clear();for(const d of this.drops){
  const age=Math.max(0,this.time.now-d.born),travel=Math.min(1,age/160),eased=1-(1-travel)**2;
  const px=d.fromX+(d.x-d.fromX)*eased,py=d.fromY+(d.y-d.fromY)*eased;
  const bob=3*Math.sin(age/420+d.x*.02),color=parseInt(lootRarity(d.item).color.slice(1),16),near=Math.hypot(d.x-this.player.x,d.y-this.player.y)<65,rare=lootRarity(d.item).id==='rare';
  d.g.setPosition(px,py-6+bob);
  this.dropGlow.fillStyle(0x17251e,.46);this.dropGlow.fillEllipse(px,py+8,30,11);
  this.dropGlow.fillStyle(color,rare?.27:.14);this.dropGlow.fillEllipse(px,py+3,rare?41:34,rare?27:23);
  if(rare){this.dropGlow.lineStyle(1,color,.38+.13*Math.sin(age/260));this.dropGlow.strokeEllipse(px,py+5,43,26);}
  this.dropGlow.lineStyle(near?2:1,color,near?.9:.7);this.dropGlow.strokeEllipse(px,py+5,29,17);
  if(near){this.dropGlow.lineStyle(1,0xfff0bf,.6+.22*Math.sin(age/220));this.dropGlow.strokeEllipse(px,py+5,35,22);}
  const spark=age/650;this.dropGlow.fillStyle(0xffefb5,.7+.2*Math.sin(spark));this.dropGlow.fillCircle(px+Math.cos(spark)*15,py-7+Math.sin(spark)*8,1.6);
}const near=this.chests.find(c=>Math.hypot(c.x-this.player.x,c.y-this.player.y)<65&&terrainReach(this.valleyLayout,this.player,c));if(near!==this.nearChest){if(this.nearChest)this.drawChest(this.nearChest,false);if(near)this.drawChest(near,true);this.nearChest=near;}if(this.activeChest&&(Math.hypot(this.activeChest.x-this.player.x,this.activeChest.y-this.player.y)>70||!terrainReach(this.valleyLayout,this.player,this.activeChest))){this.activeChest=null;$('lootPanel').hidden=true;}let {x,y}=matchMoveAxes(this.stick,this.keys);if(this.activeChest&&Math.hypot(x,y)>.12){this.activeChest=null;$('lootPanel').hidden=true;}if(this.worldMapOpen||this.time.now<(this.roundStartAt||0)){x=0;y=0;}const magnitude=Math.hypot(x,y),d=Math.max(1,magnitude);this.moveIntent=magnitude>.12;
const p=this.player;
if(magnitude>.12)this.moveAim=Math.atan2(y,x);
if(Phaser.Input.Keyboard.JustDown(this.keys.space)&&!this.worldMapOpen)this.tryAttack();
const sprintRequested=this.sprintHeld||this.keys.shift?.isDown;
this.sprinting=!!(sprintRequested&&!this.attackState&&magnitude>.12&&this.survival.stamina>0&&!this.survival.exhausted&&$('bagPanel').hidden&&$('lootPanel').hidden);
const speed=this.attackState?survivalRules.walkSpeed*.90:this.sprinting?survivalRules.sprintSpeed:survivalRules.walkSpeed;
const kick=recoilVector(this,this.time.now),vx=x/d*speed+kick.x,vy=y/d*speed+kick.y;const v=terrainVelocity(this.valleyLayout,p,vx,vy,Math.max(1/120,Math.min(.045,(delta||16.667)/1000)));if(this.online)this.online.move(this,x/d,y/d,sprintRequested);else p.setVelocity(v.x,v.y);if(x)this.player.setFlipX(x<0);const fx=this.monumentFx;fx.clear();if(!this.valleyArt)for(const f of this.fires){const {x,y,phase}=f;let w=Math.sin(t/650+phase),q=Math.sin(t/240+phase);fx.fillStyle(0xffad39,.09);fx.fillCircle(x,y-16,35+w*3);fx.fillStyle(0xffb43d,.17);fx.fillCircle(x,y-17,21+w*2);fx.fillStyle(0x301f1b,.25);fx.fillEllipse(x+4,y+12,23,9);fx.fillStyle(0x7d2827);fx.fillPoints([{x:x-10,y:y-9},{x:x+10,y:y-9},{x:x+10+w*2,y:y+15},{x:x+w*2,y:y+11},{x:x-10+w*2,y:y+15}],true);fx.fillStyle(0xc84935);fx.fillPoints([{x:x-7,y:y-8},{x:x+6,y:y-8},{x:x+7+w*2,y:y+10},{x:x+w*2,y:y+7},{x:x-7+w*2,y:y+11}],true);fx.lineStyle(2,0xe8b64e);fx.lineBetween(x-7,y-8,x-7+w*2,y+10);fx.lineBetween(x+7,y-8,x+7+w*2,y+10);fx.fillStyle(0xffce65);fx.fillRect(x-2+w*2,y-3,4,8);fx.fillStyle(0xe65b22);fx.fillEllipse(x,y-24,16,15);fx.fillStyle(0xffa52a);fx.fillTriangle(x-8,y-22,x+q*2,y-45-w*2,x+8,y-22);fx.fillStyle(0xffe695);fx.fillTriangle(x-3,y-23,x+w*2,y-34,x+3,y-23);for(let k=0;k<3;k++){let a=((t/1400+k/3+phase)%1+1)%1;fx.fillStyle(0xffce70,1-a);fx.fillCircle(x+Math.sin(a*7+k)*7,y-29-a*24,1.3);}}for(const c of this.coverPillars){const behind=this.player.y<c.y+5;const overlap=behind&&Math.abs(this.player.x-c.x)<29&&this.player.y>c.y-82;c.p.setDepth(behind?4:2);c.p.setAlpha(overlap ? .48 : 1);}const hidden=this.hideZones.some(q=>inCover(this.player,q));this.player.setAlpha(hidden ? .55 : 1);this.hiddenLabel.setPosition(this.player.x,this.player.y-23).setVisible(hidden);const cam=this.cameras.main,z=cam.zoom;const sx=this.stick.id===null?85:this.stick.ox,sy=this.stick.id===null?this.scale.height-85-(this.scale.width>=560&&this.scale.width>this.scale.height?0:84):this.stick.oy;const ux=(sx-this.scale.width/2)/z+this.scale.width/2,uy=(sy-this.scale.height/2)/z+this.scale.height/2;this.ui.clear();this.ui.fillStyle(0x14233b,.35);this.ui.fillCircle(ux,uy,42/z);this.ui.lineStyle(2,0xffffff,.5);this.ui.strokeCircle(ux,uy,42/z);this.ui.fillStyle(0xffffff,.45);this.ui.fillCircle(ux+this.stick.x*28/z,uy+this.stick.y*28/z,16/z);}}});};
