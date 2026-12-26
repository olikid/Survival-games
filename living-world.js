// The Fallen Valley — Whispers of the Valley. Pure, scene-local ambience logic.
// The authored layout and all gameplay/loot rules remain the source of truth.
const ValleyLife=(()=>{
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const mod=(v,n)=>((v%n)+n)%n;
  const stories={
    'forgotten-west-boundary':['The forgotten boundary','The old road ended here long before the valley fell.'],
    'woodland-hunters-rest':['Hunter’s rest','Cold ashes. Whoever camped here left in a hurry.'],
    'north-valley-camp':['The wayfarers’ fire','Someone has kept the fire alive.'],
    'river-ward':['The river ward','The ancient stone answers your footsteps.'],
    'lost-cinder-caravan':['The lost caravan','Its cargo never reached the mountain.'],
    'east-travellers-rest':['Travellers’ rest','A little warmth on the long road east.'],
    'old-south-border':['The southern ward','A faint light still guards the forgotten border.'],
    'south-valley-ruined-croft':['The abandoned croft','Nature is slowly taking back the homestead.'],
    'southern-drovers-camp':['The drovers’ camp','The embers have long since gone cold.'],
    'east-river-abandoned-shelter':['The deserted shelter','The river remembers what the road has forgotten.']
  };
  function discoveries(layout){
    return (layout.discoveries?.sites||[]).filter(s=>stories[s.id]).map(s=>{
      const props=layout.landmarks.filter(p=>p.site===s.id),focus=props.find(p=>p.name==='discoveryRune')||props[0]||s;
      const anchor={x:focus.x,y:focus.y+17};
      // One place can be approached from multiple directions; never require
      // standing at an invisible exact point in front of one prop.
      const anchors=[anchor,...props.flatMap(p=>[{x:p.x,y:p.y+17},{x:p.x-p.w*.38-12,y:p.y+14},{x:p.x+p.w*.38+12,y:p.y+14}])];
      return {...s,anchor,anchors,title:stories[s.id][0],story:stories[s.id][1]};
    });
  }
  function discover(sites,seen,player,canReach){
    const candidates=sites.filter(s=>!seen.has(s.id)).flatMap(site=>(site.anchors||[site.anchor]).map(anchor=>({site,anchor,d:Math.hypot(anchor.x-player.x,anchor.y-player.y)}))).filter(c=>c.d<145).sort((a,b)=>a.d-b.d);
    const match=candidates.find(c=>canReach(player,c.anchor));if(match)seen.add(match.site.id);return match?.site||null;
  }
  // Parametric movement on the existing swept, collision-tested patrol
  // segments only. An animal notices the player, pauses, then retreats
  // along its safe route rather than running blindly into obstacles.
  function animalState(p,now){
    const f=mod(now/p.cycle+p.phase,p.points.length);
    return {path:f,last:now,mode:'wander',dir:1,until:now+250,face:1};
  }
  function pose(p,s){
    const n=p.points.length,k=Math.floor(s.path),u=s.path-k,a=p.points[mod(k,n)],b=p.points[mod(k+1,n)];
    return {x:a.x+(b.x-a.x)*u,y:a.y+(b.y-a.y)*u,a,b,u};
  }
  function animalStep(p,s,now,player){
    const dt=clamp((now-s.last)/1000,0,.12);s.last=now;
    let q=pose(p,s),dist=Math.hypot(q.x-player.x,q.y-player.y),moving=false;
    const alertRange=p.name==='deer'?110:p.name==='boar'?72:92;
    if(s.mode==='wander'&&dist<alertRange){
      s.mode='alert';s.until=now+(p.name==='deer'?560:380);
      s.face=player.x>q.x?1:-1;
    }else if(s.mode==='alert'&&now>=s.until){
      s.mode=dist<alertRange+35?'flee':'wander';
      const da=Math.hypot(q.a.x-player.x,q.a.y-player.y),db=Math.hypot(q.b.x-player.x,q.b.y-player.y);
      s.dir=db>=da?1:-1;s.until=now+1450;
    }else if(s.mode==='flee'&&now>s.until&&dist>alertRange+38){
      s.mode='settle';s.until=now+1000;
    }else if(s.mode==='settle'&&now>s.until){
      s.mode='wander';s.until=now;
    }
    if(s.mode==='flee'||(s.mode==='wander'&&now>=s.until)){
      // For negative motion from an exact vertex, use the previous leg.
      const k=Math.floor(s.path+(s.dir<0?-1e-8:1e-8)),n=p.points.length,a=p.points[mod(k,n)],b=p.points[mod(k+1,n)];
      const length=Math.max(1,Math.hypot(b.x-a.x,b.y-a.y)),speed=s.mode==='flee'?(p.rabbit||p.name==='rabbit'?67:60):p.name==='deer'?22:25;
      const limit=s.dir>0?k+1:k,step=dt*speed/length;
      const next=s.dir>0?Math.min(limit,s.path+step):Math.max(limit,s.path-step);
      moving=next!==s.path;s.path=mod(next,n);
      if(moving){const dx=(b.x-a.x)*s.dir;if(Math.abs(dx)>1)s.face=dx>0?1:-1;}
      if(next===limit&&s.mode==='wander')s.until=now+450+Math.round(mod(p.phase,1)*450);
      q=pose(p,s);
    }
    return {x:q.x,y:q.y,mode:s.mode,moving,face:s.face};
  }
  function runeStrength(player,p,now){
    const d=Math.hypot(player.x-p.x,player.y-p.y),u=clamp(1-(d-72)/143,0,1);
    return u*u*(3-2*u)*(.91+.09*Math.sin(now/530+p.x*.03));
  }
  function wind(now,x,y){
    return .72+.28*Math.sin(now/5300+x*.006-y*.004)+.15*Math.sin(now/1800+x*.012);
  }
  return {discoveries,discover,animalState,animalStep,runeStrength,wind};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=ValleyLife;
