/* One game client, one online connection flow. A real, CORS-readable health
   response is required; Render's HTML wake-up page cannot pass this check. */
const OnlineWake=(()=>{
  'use strict';
  const el=id=>document.getElementById(id);
  const LIMIT=120000, PROBE_TIMEOUT=9000, RETRY_DELAY=3500;
  let generation=0,active=false,timer=null,controller=null,started=0,endpoint=null,onReady=null,bound=false;
  function clean(){clearTimeout(timer);timer=null;if(controller){controller.abort();controller=null;}}
  function stop(focus=true){
    ++generation;active=false;clean();
    if(el('onlineWake').open)el('onlineWake').close();
    if(focus)el('onlineTile').focus();
  }
  function failed(id){
    if(id!==generation||!active)return;
    clean();active=false;el('onlineWake').dataset.state='failed';
    el('onlineWakeTitle').textContent='SERVER TAKING LONGER';
    el('onlineWakeHint').textContent='The server is not ready yet. Try again or return to the lobby.';
    el('onlineWakeStatus').textContent='No connection yet.';el('onlineWakeRetry').hidden=false;
  }
  async function probe(id){
    if(id!==generation||!active)return;
    if(Date.now()-started>=LIMIT){failed(id);return;}
    const abort=new AbortController();controller=abort;
    const url=new URL('health',endpoint);url.searchParams.set('wake',String(Date.now()));
    const timeout=setTimeout(()=>abort.abort(),Math.min(PROBE_TIMEOUT,LIMIT-(Date.now()-started)));
    let ready=false;
    try{
      const response=await fetch(url,{cache:'no-store',credentials:'omit',signal:abort.signal});
      if(response.ok){const data=await response.json();ready=data.online===true&&data.protocol===2&&data.loot===true;}
    }catch{}finally{clearTimeout(timeout);if(controller===abort)controller=null;}
    if(id!==generation||!active)return;
    if(ready){
      el('onlineWakeStatus').textContent='Server ready. Joining online…';
      timer=setTimeout(()=>{if(id===generation&&active){const callback=onReady;stop(false);callback();}},Math.max(0,600-(Date.now()-started)));
      return;
    }
    if(Date.now()-started>=LIMIT){failed(id);return;}
    el('onlineWakeStatus').textContent='Waiting for the server…';
    timer=setTimeout(()=>probe(id),Math.min(RETRY_DELAY,LIMIT-(Date.now()-started)));
  }
  function start(api,callback){
    if(active)return;
    if(!bound){
      el('onlineWakeCancel').addEventListener('click',()=>stop());
      el('onlineWakeRetry').addEventListener('click',()=>start(endpoint,onReady));
      el('onlineWake').addEventListener('cancel',e=>{e.preventDefault();stop();});
      window.addEventListener('pagehide',()=>stop(false));
      bound=true;
    }
    ++generation;clean();active=true;started=Date.now();endpoint=api;onReady=callback;
    el('onlineWake').dataset.state='waiting';el('onlineWakeTitle').textContent='CONNECTING TO ONLINE';
    el('onlineWakeHint').textContent='The multiplayer server may be waking up. The first connection can take about a minute.';
    el('onlineWakeStatus').textContent='Contacting server…';el('onlineWakeRetry').hidden=true;
    if(!el('onlineWake').open)el('onlineWake').showModal();
    el('onlineWakeCancel').focus();
    probe(generation);
  }
  return {start};
})();
