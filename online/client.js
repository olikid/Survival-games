/* Private, unranked multiplayer transport. All authoritative match state comes from the server. */
const SurvivalOnline=(()=>{
  let session=null,attempt=0;
  const el=id=>document.getElementById(id);
  const canonical='https://olikid.github.io/Survival-games/';
  const hosted=location.hostname==='olikid.github.io'||location.hostname==='survival-games-online.onrender.com';
  const api=location.hostname==='olikid.github.io'
    ?new URL('https://survival-games-online.onrender.com/api/online/')
    :new URL('api/online/',location.href);
  function openOnline(){OnlineWake.start(api,show);}
  
  async function request(route,data,token,keepalive=false){
    const headers={'Content-Type':'application/json'};if(token)headers.Authorization='Bearer '+token;
    const r=await fetch(new URL(route,api),{method:'POST',headers,body:JSON.stringify(data),cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(4500),keepalive});
    const result=await r.json();if(!r.ok)throw Error(result.error||'Server unavailable');return result;
  }
  function message(value){el('onlineMessage').textContent=value;}
  function busy(value){for(const id of ['onlineCreate','onlineJoin','onlineName','onlineCode'])el(id).disabled=value;}
  function show(){
    el('onlineDialog').showModal();message('Private 1v1 · Unranked · Shared loot');
    const code=new URLSearchParams(location.search).get('room');if(code)el('onlineCode').value=code.slice(0,6).toUpperCase();
  }
  function closeLobby(){attempt++;if(session&&!session.scene)session.close();el('onlineDialog').close();busy(false);el('onlineInvite').hidden=true;}
  async function connect(kind){
    if(session)return;const generation=++attempt;busy(true);message('Connecting…');
    try{
      const data=await request(kind,{name:el('onlineName').value,code:el('onlineCode').value});
      if(generation!==attempt){request('leave',{},data.token,true).catch(()=>{});return;}
      session=new Session(data);el('onlineInvite').hidden=false;el('onlineRoomCode').textContent=data.code;
      message('Waiting for opponent…');session.poll();
    }catch(e){if(generation===attempt){message('Could not connect: '+e.message);busy(false);}}
  }
  function init(){
    el('onlineTile').onclick=openOnline;el('onlineClose').onclick=closeLobby;
    el('onlineDialog').addEventListener('cancel',e=>{e.preventDefault();closeLobby();});
    el('onlineCreate').onclick=e=>{gameAudio.begin(e);connect('create');};
    el('onlineJoin').onclick=e=>{gameAudio.begin(e);connect('join');};
    el('onlineCopy').onclick=async()=>{if(!session)return;const url=new URL(hosted?canonical:location.href);url.search='';url.hash='';url.searchParams.set('room',session.code);try{await navigator.clipboard.writeText(url.href);message('Invite copied!');}catch{message('Share room code '+session.code);}};
    window.addEventListener('pagehide',()=>session?.close());
    if(new URLSearchParams(location.search).has('room'))openOnline();
  }
  function sword(){return initCondition({kind:'Sword',name:'Wood Sword'});}
  class Session{
    constructor(data){
      Object.assign(this,data);this.seq=0;this.attackSeq=0;this.intent={x:0,y:0,sprint:false,angle:0};this.closed=false;this.ready=false;this.lastReply=performance.now();this.lastPhase='';this.launched=false;this.scene=null;this.lootRev=-1;this.actionSeq=0;this.actions=[];this.actionAck=0;this.worldLoot=null;this.actionFeedback=[];this.lastCombatEventId=0;this.lastOwnAttackId=0;
    }
    async poll(){
      if(this.closed)return;
      try{
        const state=await request('input',{...this.intent,seq:++this.seq,attack:this.attackSeq,ready:this.ready,lootRev:this.lootRev,action:this.actions[0]},this.token);
        if(this.closed)return;
        this.state=state;this.lastReply=performance.now();
        if(state.chests&&state.drops){this.worldLoot={chests:state.chests,drops:state.drops,rev:state.lootRev};this.lootRev=state.lootRev;}
        if(state.actionAck>this.actionAck){this.actionAck=state.actionAck;this.actions=this.actions.filter(a=>a.seq>this.actionAck);if(state.actionResult){this.actionFeedback.push(state.actionResult);if(this.actionFeedback.length>8)this.actionFeedback.shift();}}
        if(state.players.length===2&&!this.launched){
          this.launched=true;el('onlineDialog').close();busy(false);el('onlineInvite').hidden=true;
          startMatch(this);
        }
        if(!this.launched){message('Waiting for opponent · '+this.code);}
      }catch(e){
        if(this.closed)return;
        if(!this.launched){message('Connection lost: '+e.message);this.close();busy(false);return;}
        if(performance.now()-this.lastReply>10000){
          this.intent={x:0,y:0,sprint:false,angle:this.intent.angle};
          if(this.scene&&!this.scene.matchEnded)el('onlineConnection').textContent='CONNECTION LOST · BACK TO MENU';
        }
      }
      if(!this.closed)this.timer=setTimeout(()=>this.poll(),65);
    }
    close(){
      if(this.closed)return;this.closed=true;clearTimeout(this.timer);
      request('leave',{},this.token,true).catch(()=>{});
      if(session===this)session=null;
      el('onlineConnection').hidden=true;
    }
    setup(scene){
      this.scene=scene;this.ready=true;
      scene.equipment={Sword:sword()};scene.bag=[];scene.chests.forEach((c,i)=>{c.onlineId=i;c.items=[];});scene.attackHUDKey='';scene.updateCombatHUD(scene.time.now);
      scene.rivals=[];scene.rival=null;scene.playerDead=false;scene.matchEnded=false;
      scene.player.body.moves=false;scene.player.setVelocity(0,0);
      scene.roundStartAt=Infinity;
      const me=this.state.players.find(p=>p.id===this.id);
      if(me){scene.player.body.reset(me.x,me.y);scene.walkFacing=me.facing;scene.playerNameplate?.setText(me.name);}
      for(const q of this.state.players.filter(p=>p.id!==this.id)){
        const b={id:q.id,name:q.name,alive:true,hp:q.hp,survival:{health:q.hp,stamina:q.stamina},bodySprite:{x:q.x,y:q.y,setVelocity(){}},
          equipment:q.equipment||{Sword:sword()},facing:q.facing,frame:0,walkDistance:0,flashUntil:0,sprinting:false,attackState:null};
        b.gear=scene.add.image(q.x,q.y-7,'hero-body').setDepth(3.1);
        b.shadow=scene.add.graphics().setDepth(2.9);b.hud=scene.add.graphics().setDepth(6);
        b.label=actorNameplate(scene,q.x,q.y,q.name,'rival');
        scene.rivals.push(b);scene.rival=b;scene.drawRival(b,scene.time.now);
      }
      el('game').classList.add('onlineMode');el('onlineConnection').hidden=false;
      el('onlineConnection').textContent='ONLINE · '+this.code;
      el('matchCounts').hidden=false;scene.refreshMatchCounts();
      el('onlineResultExit').onclick=()=>leaveMatch(false);
      this.syncLoot(scene,this.state);
    }
    move(scene,x,y,sprint){
      const live=this.state?.phase==='playing'&&performance.now()-this.lastReply<1000&&!scene.worldMapOpen&&!scene.matchEnded&&!document.hidden&&el('bagPanel').hidden&&el('lootPanel').hidden;
      this.intent.x=live?x:0;this.intent.y=live?y:0;this.intent.sprint=live&&!!sprint;
      if(Math.hypot(x,y)>.12)this.intent.angle=Math.atan2(y,x);
      scene.player.setVelocity(0,0);
    }
    attack(scene){
      if(this.state?.phase!=='playing'||scene.matchEnded||scene.worldMapOpen||!el('bagPanel').hidden||!el('lootPanel').hidden||performance.now()-this.lastReply>1000)return false;
      this.attackSeq++;return true;
    }
    action(type,fields={}){
      if(this.state?.phase!=='playing'||this.scene?.matchEnded||this.actions.length>=8||performance.now()-this.lastReply>2000)return false;
      this.actions.push({seq:++this.actionSeq,type,...fields});return true;
    }
    worldPress(scene,p){
      const d=scene.drops.find(q=>Math.hypot(q.x-p.worldX,q.y-p.worldY)<27&&Math.hypot(q.x-scene.player.x,q.y-scene.player.y)<65&&terrainReach(scene.valleyLayout,scene.player,q));
      if(d){this.action('pickup',{drop:d.onlineId});return true;}
      const c=scene.chests.find(c=>Math.hypot(c.x-p.worldX,c.y-p.worldY)<25&&Math.hypot(c.x-scene.player.x,c.y-scene.player.y)<65&&terrainReach(scene.valleyLayout,scene.player,c));
      if(!c)return false;
      scene.resetMatchInput();this.intent.x=this.intent.y=0;this.intent.sprint=false;
      if(this.action('open',{chest:c.onlineId})){
        scene.inventorySelection=null;scene.activeChest=c;el('bagPanel').hidden=true;el('lootPanel').hidden=false;scene.renderLoot();
      }
      return true;
    }
    syncLoot(scene,state){
      const me=state.players.find(p=>p.id===this.id);if(!me)return;
      const invKey=JSON.stringify([me.equipment,state.bag]);
      const invChanged=invKey!==this.invKey;
      if(invChanged){this.invKey=invKey;scene.equipment=me.equipment||{};scene.bag=state.bag||[];}
      let otherLoot=false;
      const loot=this.worldLoot,changed=loot&&loot.rev!==this.appliedLootRev;
      if(changed){
        this.appliedLootRev=loot.rev;
        for(const q of loot.chests){
          const c=scene.chests[q.id];if(!c)continue;
          if(c===scene.activeChest&&c.opened&&q.opened){const ours=new Set(this.actionFeedback.filter(f=>f.ok).flatMap(f=>[f.movedId,...(f.items||[f.item]).map(i=>i?.id)]));if(c.items.some(i=>!q.items.some(j=>j.id===i.id)&&!ours.has(i.id)))otherLoot=true;}
          const dirty=c.opened!==q.opened||JSON.stringify(c.items)!==JSON.stringify(q.items);
          if(q.opened&&!c.opened){c.openTime=scene.time.now;c.lidDone=false;}
          c.opened=q.opened;c.items=q.items;
          if(dirty)scene.drawChest(c,c===scene.nearChest||c===scene.activeChest);
        }
        const ids=new Set(loot.drops.map(d=>d.id));
        for(const d of [...scene.drops])if(!ids.has(d.onlineId)){d.g.destroy();scene.drops.splice(scene.drops.indexOf(d),1);}
        for(const q of loot.drops)if(!scene.drops.some(d=>d.onlineId===q.id)){
          scene.spawnDrop(q.item,q.x,q.y);const d=scene.drops.at(-1);Object.assign(d,{onlineId:q.id,x:q.x,y:q.y,fromX:q.x,fromY:q.y});
        }
      }
      // A server-confirmed pickup may merge the selected potion into a stack.
      // Keep that stack selected for USE rather than discarding the selection.
      const moved=this.actionFeedback.findLast(f=>f.ok&&f.selectedId!==undefined);
      if(moved)scene.inventorySelection=[...scene.bag,...Object.values(scene.equipment),...(scene.activeChest?.items||[])].find(i=>i.id===moved.selectedId)||scene.inventorySelection;
      const selected=scene.inventorySelection;
      if(selected?.kind.includes('Potion')&&this.actionFeedback.some(f=>f.ok&&Number.isFinite(f.x)&&(f.items||[f.item]).some(i=>i?.id===selected.id))){
        scene.inventorySelection=scene.bag.find(i=>i.id===selected.id)||scene.bag.find(i=>i.kind===selected.kind&&i.name===selected.name)||selected;
      }
      if(scene.activeChest&&(changed||invChanged))scene.renderLoot();
      if(!el('bagPanel').hidden&&invChanged)scene.renderBag();
      if(otherLoot)scene.notice('ANOTHER SURVIVOR TOOK LOOT');
      for(const f of this.actionFeedback.splice(0)){
        const collected=f.ok&&Number.isFinite(f.x)?(f.items?.length?f.items:f.item?[f.item]:[]):[];
        if(collected.length){
          const best=collected.find(i=>lootRarity(i).id==='rare')||collected[0];
          for(const item of collected)scene.pickupFx(item,f.x,f.y,scene.player,true);
          scene.sound(lootRarity(best).id==='rare'?'rarePickup':'pickup');
        }else if(f.ok&&f.message==='CHEST OPENED'){
          scene.sound('chest');if(f.openedNew!==false)scene.chestRevealFx(scene.chests[f.chest]||scene.activeChest);
        }else if(f.ok&&f.message?.startsWith('+'))scene.sound('potion');
        else if(f.ok&&!['BACKPACK SORTED','ITEM MOVED'].includes(f.message))scene.sound((f.message==='DROPPED'||f.message?.startsWith('STORED '))?'drop':'equip');
        if(!collected.length&&f.message&&f.message!=='CHEST OPENED')scene.notice(f.message);
        if(!f.ok&&['MOVE CLOSER','NOT AVAILABLE'].includes(f.message)&&scene.activeChest&&!scene.activeChest.opened){scene.activeChest=null;el('lootPanel').hidden=true;}
      }
    }
    frame(scene,delta){
      const state=this.state;if(!state||scene.matchEnded)return;
      const now=scene.time.now,me=state.players.find(p=>p.id===this.id);if(!me)return;
      const connected=performance.now()-this.lastReply<1000;
      el('onlineConnection').textContent=connected?'ONLINE · '+this.code:'RECONNECTING…';
      const phase=state.phase;
      scene.roundStartAt=phase==='playing'?0:Infinity;
      const label=phase==='lobby'?'WAITING FOR PLAYER':phase==='countdown'?String(Math.max(1,Math.ceil(state.countdown/1000))):'';
      el('roundStart').hidden=!label;el('roundStartText').textContent=label;
      const applyPosition=(p,q,local=false)=>{
        const d=Math.hypot(q.x-p.x,q.y-p.y),f=d>100||phase!=='playing'?1:Math.min(1,Math.max(.15,(delta||16)/60));
        const x=p.x+(q.x-p.x)*f,y=p.y+(q.y-p.y)*f;
        if(local)p.body.reset(x,y);else{p.x=x;p.y=y;}return d;
      };
      applyPosition(scene.player,me,true);
      let receivedHit=false;
      for(const event of state.combatEvents||[]){
        if(event.id<=this.lastCombatEventId)continue;this.lastCombatEventId=event.id;
        if(state.elapsed-event.at>1500)continue;
        const incoming=event.victim===this.id;
        if(incoming){receivedHit=true;scene.sound('hurt');this.nextHurt=now+250;}
        scene.impactFeedback({x:event.x,y:event.y},{x:event.fromX,y:event.fromY},event.damage,incoming,event.sword,false);
      }
      if(!receivedHit&&this.lastHp!==undefined&&me.hp<this.lastHp-.05&&now>=(this.nextHurt||0)){scene.sound(!zoneContains(state.zone.current,me)?'stormHurt':'hurt');scene.playerHitUntil=now+120;this.nextHurt=now+(zoneContains(state.zone.current,me)?250:900);}
      if(me.attack?.id>this.lastOwnAttackId){this.lastOwnAttackId=me.attack.id;scene.sound('attack');}
      this.lastHp=me.hp;
      this.syncLoot(scene,state);
      Object.assign(scene.survival,{health:me.hp,stamina:me.stamina,still:me.still,exhausted:me.exhausted});
      scene.sprinting=me.sprinting;scene.walkFacing=me.facing;scene.kills=me.kills;
      const mkAttack=q=>q.attack?{start:now-q.attack.age,duration:combatRules.duration,impact:combatRules.impact,facing:q.facing,angle:q.attack.angle,equipment:q.attack.equipment||q.equipment||{},spec:attackSpec((q.attack.equipment||q.equipment||{}).Sword),hit:true}:null;
      scene.attackState=mkAttack(me);scene.nextAttackAt=now+me.cooldown;scene.attackCooldownLength=combatRules.cooldown;
      scene.combatFx.clear();scene.warningFx.clear();
      if(scene.attackState)scene.drawAttackSlash(scene.attackState,scene.player,now,1);
      for(const b of scene.rivals){
        const q=state.players.find(p=>p.id===b.id);if(!q)continue;
        const old={x:b.bodySprite.x,y:b.bodySprite.y},wasAlive=b.alive;applyPosition(b.bodySprite,q);
        const moved=Math.hypot(old.x-b.bodySprite.x,old.y-b.bodySprite.y);
        const gait=actorGait(b.walkDistance||0,moved,q.sprinting);b.walkDistance=gait.distance;b.frame=gait.frame;
        if(q.hp<b.hp)b.flashUntil=now+120;
        b.equipment=q.equipment||{};b.hp=q.hp;b.survival.health=q.hp;b.survival.stamina=q.stamina;b.facing=q.facing;b.sprinting=q.sprinting;b.attackState=mkAttack(q);b.alive=q.hp>0;
        if(b.alive){scene.drawRival(b,now);if(b.attackState&&rivalOnScreen(scene,b.bodySprite))scene.drawAttackSlash(b.attackState,b.bodySprite,now,.9);}
        else if(wasAlive){b.label.setVisible(false);b.shadow.clear();b.hud.clear();scene.tweens.add({targets:b.gear,angle:80,alpha:0,duration:420,ease:'Quad.easeOut',onComplete:()=>b.gear.setVisible(false)});}
      }
      scene.zone.state=state.zone;scene.zone.elapsed=state.elapsed;
      if(phase==='playing'){
        const z=state.zone,danger=!zoneContains(z.current,me),seconds=Math.ceil(z.remaining/1000);
        el('zoneHud').hidden=false;el('zoneLabel').textContent=z.mode==='final'?'FINAL STORM':'ZONE '+z.phase+(z.mode==='closing'?' · CLOSING':' · CLOSES IN');
        el('zoneTimer').textContent=z.mode==='final'?'':Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
        el('zoneWarning').hidden=!danger;el('zoneWarning').textContent=danger?'OUTSIDE THE SAFE ZONE! · −'+z.dps+' HP/s':'';
        el('game').classList.toggle('zoneDanger',danger);drawClosingZone(scene,z);
        const camp=healingAt(scene.healingCamps,me);el('campHealStatus').hidden=!camp;el('campHealStatus').textContent=camp?campStatus(scene.weather,me.hp):'';
      }
      scene.refreshSurvivalHUD();scene.updateCombatHUD(now);scene.refreshMatchCounts();
      if(phase==='ended'){
        if(state.reason==='disconnect'&&state.winner===this.id)for(const b of scene.rivals){b.alive=false;b.gear.setVisible(false);b.label.setVisible(false);b.shadow.clear();b.hud.clear();}
        scene.onlineResult={won:state.winner===this.id,place:state.winner===this.id?1:2,kills:me.kills,seconds:Math.floor(state.elapsed/1000)};
        scene.finishMatch(scene.onlineResult.won);
        el('resultMessage').textContent=state.reason==='disconnect'?'Opponent disconnected. Unranked match.':state.reason==='draw'?'Both players fell. Unranked match.':'Private online duel · Unranked';
        el('onlineConnection').hidden=true;
        this.close();
      }
    }
  }
  return {init};
})();
