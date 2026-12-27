/* Survival Games: local solo Elo-style ladder, adapted from the player's Fight Club. */
const SurvivalRank=(()=>{
  'use strict';
  const KEY='survival-games-ranking-v1',NAMES=['ROOKIE','CHALLENGER','CONTENDER','ELITE','LEGEND'],LIMITS=[1000,1250,1500,1750,2000],COLORS=['#00cfff','#00f88c','#ae4dff','#ffbd12','#ff2559'];
  const PLACEMENT=[25,20,10,0,0,0,-2,-7,-11,-16,-20,-25],KILL_POINTS=3,KILL_CAP=5;
  const fresh=()=>({rating:1000,matches:0,wins:0,kills:0,history:[],active:null});
  const $=id=>document.getElementById(id);
  const number=(x,fallback=0)=>Number.isFinite(x)?Math.max(0,Math.round(x)):fallback;
  let memory=fresh(),persistent=true,timer=0,frame=0,summary=null,generation=0;
  function read(){
    if(!persistent)return memory;
    try{
      const data=JSON.parse(localStorage.getItem(KEY)||'null');
      if(!data)return memory;
      memory={rating:number(data.rating,1000),matches:number(data.matches),wins:number(data.wins),kills:number(data.kills),history:Array.isArray(data.history)?data.history.filter(x=>x&&Number.isFinite(x.rating)&&Number.isFinite(x.delta)).slice(0,50):[],active:typeof data.active==='string'?data.active:null};
    }catch{persistent=false}
    return memory;
  }
  function save(profile){
    memory=profile;
    try{localStorage.setItem(KEY,JSON.stringify(profile));persistent=true}catch{persistent=false}
  }
  function division(r){for(let i=LIMITS.length-1;i>0;i--)if(r>=LIMITS[i])return i;return 0}
  function progress(r){const i=division(r),next=LIMITS[i+1];return {i,next,percent:next?Math.max(0,Math.min(100,(r-LIMITS[i])/(next-LIMITS[i])*100)):100}}
  function signed(v){return (v>0?'+':v<0?'−':'')+Math.abs(v)}
  function score(result,oldRating=1000,forfeit=false){
    const place=forfeit?12:Math.max(1,Math.min(12,Math.round(Number(result.place)||12)));
    const kills=forfeit?0:Math.min(11,number(result.kills));
    const placement=PLACEMENT[place-1],killBonus=Math.min(kills,KILL_CAP)*KILL_POINTS;
    const rating=Math.max(0,oldRating+placement+killBonus);
    return {place,kills,seconds:forfeit?0:number(result.seconds),placement,killBonus,delta:rating-oldRating,oldRating,rating,won:!forfeit&&place===1,forfeit};
  }
  function settle(id,result,forfeit=false){
    const p=read();
    if(!id||p.active!==id)return null;
    const row={...score(result,p.rating,forfeit),id,date:Date.now()};
    save({...p,rating:row.rating,matches:p.matches+1,wins:p.wins+(row.won?1:0),kills:p.kills+row.kills,active:null,history:[row,...p.history].slice(0,50)});
    updateMenu();return row;
  }
  function begin(){
    const p=read();
    if(p.active)settle(p.active,{place:12,kills:0},true);
    const id=Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
    save({...read(),active:id});return id;
  }
  function abandon(id){return settle(id,{place:12,kills:0},true);}
function emblem(index,scope='result'){
 // Five distinct identities: steel rookie, electric challenger, ice contender, royal elite, legendary fire.
 const palettes=[
  ['#00cfff','#0067e9','#c8faff','#002a7c'],
  ['#00f88c','#00a54e','#c6ff39','#004d33'],
  ['#ae4dff','#6425e8','#f36dff','#270076'],
  ['#ffbd12','#ec6500','#fff35a','#7b2300'],
  ['#ff2559','#dd003e','#ff9a22','#780019']
 ];
 const [light,dark,shine,deep]=palettes[index];
 const symbol=[
 '<path d="M30 21 41 32 41 51 30 62 19 51 19 32Z" stroke-width="2.6"/><path d="M30 26v29M23 40h14" stroke-width="4"/>',
 '<path d="m34 19-16 24h12l-5 20 19-29H32z" stroke-width="2.8" fill="'+light+'" fill-opacity=".76"/>',
 '<path d="M30 17 34 32 48 25 41 40 52 49 36 50 30 65 24 50 8 49 19 40 12 25 26 32Z" stroke-width="2.7" fill="'+light+'" fill-opacity=".65"/><path d="m22 41 8-8 8 8-8 11z" stroke-width="2"/>',
 '<path d="M12 50 10 29 22 39 30 19 38 39 50 29 48 50Z" stroke-width="3.2" fill="'+light+'" fill-opacity=".68"/><path d="M15 56h30M21 44h18" stroke-width="3.5"/>',
 '<path d="M30 14 36 30 48 21 45 37 55 45 42 50 30 69 18 50 5 45 15 37 12 21 24 30Z" stroke-width="3" fill="'+light+'" fill-opacity=".65"/><path d="m30 29 6 10-6 13-6-13z" stroke-width="2.5" fill="'+shine+'" fill-opacity=".8"/>'
 ][index];
 const sparks=index===4?'<circle cx="9" cy="13" r="2" fill="'+shine+'"/><circle cx="51" cy="13" r="2" fill="'+shine+'"/><path d="m5 64 4-7m42 7-4-7" stroke="'+light+'" stroke-width="2"/>':index===3?'<path d="m10 14 3-6m34 6 3-6" stroke="'+shine+'" stroke-width="2.5"/>':index===2?'<path d="m6 19 5-7m38 7 5-7" stroke="'+light+'" stroke-width="2"/>':'';
 return '<svg viewBox="0 0 60 88" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><linearGradient id="rank-metal-'+scope+'-'+index+'" x1="0" y1="0" x2="1" y2="1"><stop stop-color="'+shine+'"/><stop offset=".42" stop-color="'+light+'"/><stop offset="1" stop-color="'+dark+'"/></linearGradient><linearGradient id="rank-core-'+scope+'-'+index+'" x1="0" y1="0" x2="0.9" y2="1"><stop stop-color="'+dark+'"/><stop offset="1" stop-color="'+light+'"/></linearGradient></defs><path d="M14 3h32l-5 20H19z" fill="'+dark+'" opacity=".95"/><path d="M30 8 54 21v37L30 82 6 58V21Z" fill="url(#rank-core-'+scope+'-'+index+')" stroke="url(#rank-metal-'+scope+'-'+index+')" stroke-width="3.6"/><path d="M30 14 47 24v30L30 73 13 54V24Z" fill="'+light+'" fill-opacity=".34" stroke="'+shine+'" stroke-opacity=".88" stroke-width="1"/><path d="M15 22 30 14 45 22" fill="none" stroke="'+shine+'" stroke-opacity=".9" stroke-width="1.5"/><g fill="none" stroke="'+shine+'" stroke-linecap="round" stroke-linejoin="round">'+symbol+'</g><path d="M20 77h20" stroke="'+light+'" stroke-width="2" opacity=".7"/>'+sparks+'</svg>';
}

  function updateMenu(){
    if(typeof document==='undefined'||!$('menuRank'))return;
    const p=read(),i=division(p.rating);
    $('menuRankEmblem').innerHTML=emblem(i,'menu');
    $('menuRankName').textContent=NAMES[i];$('menuRankElo').textContent=p.rating+' ELO';
    $('menuRank').style.setProperty('--rank-color',COLORS[i]);
  }
  function renderProfile(){
    const p=read(),v=progress(p.rating),i=v.i;
    $('profileRankEmblem').innerHTML=emblem(i,'profile');
    $('profileRankName').textContent=NAMES[i];$('profileRankName').style.color=COLORS[i];
    $('profileRankElo').textContent=p.rating+' ELO';$('profileRankNext').textContent=v.next?(v.next-p.rating)+' ELO to '+NAMES[i+1]:'Highest division reached';
    $('profileRankLadder').innerHTML=NAMES.map((name,j)=>'<div class="'+(j===i?'current':j<i?'earned':'locked')+'">'+emblem(j,'ladder')+'<b>'+name+'</b><small>'+LIMITS[j]+'</small></div>').join('');
    $('profileMatches').textContent=p.matches;$('profileWins').textContent=p.wins;$('profileKills').textContent=p.kills;
    const history=$('profileRankHistory');history.replaceChildren();
    if(!p.history.length){history.textContent='Complete your first match to start your record.';return}
    for(const row of p.history.slice(0,5)){
      const elem=document.createElement('div'),label=document.createElement('span'),change=document.createElement('strong');
      label.textContent=row.forfeit?'MATCH LEFT':('#'+row.place+' / 12 · '+row.kills+' KILLS');
      change.textContent=signed(row.delta)+' ELO';change.dataset.direction=row.delta>=0?'up':'down';elem.append(label,change);history.append(elem);
    }
  }
  function resetView(){
    generation++;clearTimeout(timer);cancelAnimationFrame(frame);summary=null;
    const panel=$('defeatPanel'),card=$('rankResultCard');
    if(panel){delete panel.dataset.stage;panel.classList.remove('rankLeaving');panel.setAttribute('aria-labelledby','resultTitle')}
    if(card)card.hidden=true;
    const first=panel?.querySelector('.resultCard');if(first)first.hidden=false;
    const change=$('rankChange');if(change)change.hidden=true;
  }
  function finish(id,result,revealDelay=0){
    // Commit at match end, not when the animation finishes. Refresh/retry can never award twice.
    resetView();summary=settle(id,result);
    if(!summary)return;
    $('resultContinue').hidden=false;
    timer=setTimeout(showRank,6500+revealDelay);
  }
  function showRank(){
    if(!summary||$('defeatPanel').hidden||$('defeatPanel').dataset.stage==='rank')return;
    clearTimeout(timer);
    const panel=$('defeatPanel'),data=summary,g=++generation,card=$('rankResultCard');
    panel.dataset.stage='rank';
    panel.setAttribute('aria-labelledby','rankHeading');panel.setAttribute('aria-label','Rank update');
    panel.querySelector('.resultCard').hidden=true;card.hidden=false;panel.focus({preventScroll:true});
    $('rankDelta').textContent=signed(data.delta)+' ELO';$('rankDelta').dataset.direction=data.delta>=0?'up':'down';
    $('rankMatchPlace').textContent='#'+data.place+' / 12';
    $('rankMatchKills').textContent=String(data.kills);
    $('rankMatchTime').textContent=Math.floor(data.seconds/60)+':'+String(data.seconds%60).padStart(2,'0');
    $('rankPlacementPoints').textContent=signed(data.placement)+' ELO';$('rankPlacementPoints').dataset.direction=data.placement<0?'down':data.placement>0?'up':'same';
    $('rankKillPoints').textContent=signed(data.killBonus)+' ELO';$('rankKillPoints').dataset.direction=data.killBonus>0?'up':'same';
    $('rankSaveNotice').hidden=persistent;
    const from=division(data.oldRating),to=division(data.rating);let painted=-1;
    function paint(rating){
      const v=progress(rating),i=v.i;
      if(painted!==i){$('rankResultEmblem').innerHTML=emblem(i,'result');$('rankResultName').textContent=NAMES[i];card.style.setProperty('--rank-color',COLORS[i]);painted=i}
      $('rankEloValue').textContent=rating;
      $('rankProgressFill').style.width=v.percent+'%';$('rankProgressFill').parentElement.setAttribute('aria-valuenow',String(Math.round(v.percent)));
      $('rankProgressCurrent').textContent=NAMES[i];$('rankProgressNext').textContent=v.next?(v.next-rating)+' ELO TO '+NAMES[i+1]:'MAX RANK';
    }
    const reduced=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
    const started=performance.now();paint(data.oldRating);
    function animate(now){
      if(g!==generation||panel.hidden)return;
      const t=reduced?1:Math.min(1,(now-started)/1500),ease=1-Math.pow(1-t,3);
      paint(Math.round(data.oldRating+(data.rating-data.oldRating)*ease));
      if(t<1){frame=requestAnimationFrame(animate);return}
      if(from!==to){
        const change=$('rankChange');change.hidden=false;change.dataset.direction=to>from?'up':'down';
        $('rankChangeIcons').innerHTML=emblem(from,'from')+'<span>➜</span>'+emblem(to,'to');
        $('rankChangeText').textContent=to>from?'RANK UP!':'RANK DOWN';$('rankChangeNames').textContent=NAMES[from]+' → '+NAMES[to];
      }
    }
    frame=requestAnimationFrame(animate);
  }
  function init(){
    // Same unfinished-match rule as Fight Club. A match is active only after GO.
    const p=read();if(p.active)abandon(p.active);updateMenu();
    $('resultContinue').onclick=showRank;
    $('menuRank').onclick=()=>{renderProfile();$('rankProfile').showModal()};
    $('rankProfileClose').onclick=()=>$('rankProfile').close();
  }
  if(typeof document!=='undefined')init();
  return {begin,finish,abandon,resetView,score,division,progress,read,settle};
})();
