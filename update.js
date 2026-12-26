// Manual update always forces a new page request, even if the build number matches.
document.getElementById('checkUpdate').onclick=async()=>{
  const b=document.getElementById('checkUpdate');b.disabled=true;b.textContent='CHECKING…';
  try{
    const base=new URL('./',location.href),v=new URL('version.json',base);v.searchParams.set('t',Date.now());
    const r=await fetch(v,{cache:'no-store'});if(!r.ok)throw Error('Network');
    const {version}=await r.json();if(typeof version!=='string'||!/^ALPHA \d+\.\d+\.\d+(?: · ONLINE LAB)?$/.test(version))throw Error('Version');
    b.textContent='LOADING '+version;const page=new URL('index.html',base);
    page.searchParams.set('v',version.replace(/\D/g,''));page.searchParams.set('refresh',Date.now());location.replace(page.href);
  }catch(e){b.textContent='CHECK FAILED • RETRY';b.disabled=false;}
};
