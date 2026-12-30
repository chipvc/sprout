(function(){
  const VERSION='little-learning-explorers-static-v28';
  const texts={
    checking:['Checking offline availability…','Đang kiểm tra ngoại tuyến…'],
    loading:['Downloading the game, videos and Vietnamese audio… Keep this app open.','Đang tải trò chơi, video và giọng tiếng Việt… Hãy giữ ứng dụng mở.'],
    ready:['✓ Offline ready · Game + videos + Vietnamese audio downloaded','✓ Sẵn sàng ngoại tuyến · Đã tải trò chơi, video và giọng tiếng Việt'],
    missing:['Offline files not ready. Connect to Wi-Fi and retry.','Chưa sẵn sàng ngoại tuyến. Kết nối Wi-Fi rồi thử lại.'],
    unsupported:['Offline storage is unavailable here. Open the game in your browser or its Home Screen app.','Không lưu được ngoại tuyến tại đây. Mở trò chơi trong trình duyệt hoặc ứng dụng màn hình chính.']
  };
  let status='checking',busy=false;
  const refresh=()=>{document.querySelectorAll('[data-offline-status]').forEach(el=>{
    const vi=document.documentElement.lang.startsWith('vi');
    el.textContent=texts[status][vi?1:0];
    el.dataset.ready=status==='ready'?'yes':'no';
  })};
  const set=s=>{status=s;refresh()};
  const ask=(worker,type,timeout=12000)=>new Promise((resolve,reject)=>{
    const channel=new MessageChannel();
    const timer=setTimeout(()=>{channel.port1.close();reject(Error('Timed out'));},timeout);
    channel.port1.onmessage=e=>{clearTimeout(timer);channel.port1.close();resolve(e.data)};
    worker.postMessage({type},[channel.port2]);
  });
  async function check(force=false){
    if(busy)return;busy=true;
    try{
      if(!('serviceWorker' in navigator)||!('caches' in window)||!window.isSecureContext){set('unsupported');return}
      const sw=navigator.serviceWorker;
      let worker=sw.controller, result;
      if(worker){try{result=await ask(worker,'OFFLINE_CHECK')}catch{}}
      if(result?.ready&&result.version===VERSION){set('ready');return}
      if(!navigator.onLine){set('missing');return}
      set('loading');
      const registration=await sw.register('./sw.js',{scope:'./',updateViaCache:'none'});
      if(force)try{await registration.update()}catch{}
      // Wait for the installed worker to control this context, not just register.
      for(let i=0;i<360;i++){
        worker=sw.controller;
        if(worker){
          try{
            result=await ask(worker,'OFFLINE_CHECK',2000);
            if(result?.version===VERSION){
              if(result.ready){set('ready');return}
              const repair=await ask(worker,'OFFLINE_REPAIR',240000);
              if(repair.ready&&repair.version===VERSION){set('ready');return}
              break;
            }
          }catch{}
        }
        if(registration.installing?.state==='redundant')break;
        await new Promise(r=>setTimeout(r,500));
      }
      set('missing');
    }catch{set('missing')}finally{busy=false}
  }
  window.ExplorersOffline={refresh,check};
  document.addEventListener('click',e=>{
    const btn=e.target.closest('[data-offline-retry]');
    if(btn){if(navigator.storage?.persist)navigator.storage.persist().catch(()=>{});check(true);}
  });
  window.addEventListener('online',()=>check());
  window.addEventListener('offline',()=>check());
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)check()});
  window.addEventListener('load',()=>check());
})();
