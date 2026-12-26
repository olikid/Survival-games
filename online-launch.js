/* Wait for the existing free multiplayer service only when the player opens Online.
   A cache-busted, real image must load successfully: HTML interstitials cannot satisfy
   this check. No cross-origin API credentials, server changes or idle keepalive traffic. */
(function(){
  'use strict';
  const link=document.getElementById('onlineTile'),dialog=document.getElementById('onlineWake');
  if(!link||!dialog||typeof dialog.showModal!=='function')return;
  const title=document.getElementById('onlineWakeTitle'),hint=document.getElementById('onlineWakeHint'),
    status=document.getElementById('onlineWakeStatus'),cancel=document.getElementById('onlineWakeCancel'),
    retry=document.getElementById('onlineWakeRetry'),direct=document.getElementById('onlineWakeDirect');
  const LIMIT=120000, PROBE_TIMEOUT=9000, RETRY_DELAY=3500;
  let generation=0, active=false, pending=null, timer=null, started=0;
  const clean=()=>{
    clearTimeout(timer);timer=null;
    if(pending){pending.onload=pending.onerror=null;pending.removeAttribute('src');pending=null;}
  };
  function stop(){
    ++generation;active=false;clean();
    if(dialog.open)dialog.close();
    link.focus();
  }
  function failed(id){
    if(id!==generation||!active)return;
    clean();active=false;dialog.dataset.state='failed';
    title.textContent='SERVER TAKING LONGER';
    hint.textContent='The server did not respond in time. Try again, or open the hosted lobby directly.';
    status.textContent='No connection yet.';
    retry.hidden=false;direct.hidden=false;
  }
  function probe(id){
    if(id!==generation||!active)return;
    if(Date.now()-started>=LIMIT){failed(id);return;}
    const icon=new URL('/icon.svg',link.href);
    icon.searchParams.set('wake',String(Date.now()));
    const img=new Image();pending=img;
    let done=false;
    const finish=(ok)=>{
      if(done||id!==generation||!active)return;
      done=true;clean();
      if(ok){
        status.textContent='Server ready. Joining online…';
        timer=setTimeout(()=>{if(id===generation&&active){active=false;location.assign(link.href);}},Math.max(0,600-(Date.now()-started)));
        return;
      }
      if(Date.now()-started>=LIMIT){failed(id);return;}
      status.textContent='Waiting for the server…';
      timer=setTimeout(()=>probe(id),Math.min(RETRY_DELAY,LIMIT-(Date.now()-started)));
    };
    img.onload=()=>finish(img.naturalWidth>0&&img.naturalHeight>0);
    img.onerror=()=>finish(false);
    timer=setTimeout(()=>finish(false),Math.min(PROBE_TIMEOUT,LIMIT-(Date.now()-started)));
    img.src=icon.href;
  }
  function start(){
    ++generation;clean();active=true;started=Date.now();
    dialog.dataset.state='waiting';title.textContent='CONNECTING TO ONLINE';
    hint.textContent='The multiplayer server may be waking up. The first connection can take about a minute.';
    status.textContent='Contacting server…';retry.hidden=true;direct.hidden=true;
    direct.href=link.href;
    if(!dialog.open)dialog.showModal();
    cancel.focus();
    probe(generation);
  }
  link.addEventListener('click',event=>{
    if(event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
    event.preventDefault();
    if(!active)start();
  });
  cancel.addEventListener('click',stop);
  retry.addEventListener('click',start);
  dialog.addEventListener('cancel',e=>{e.preventDefault();stop();});
  window.addEventListener('pagehide',()=>{++generation;active=false;clean();if(dialog.open)dialog.close();});
})();
