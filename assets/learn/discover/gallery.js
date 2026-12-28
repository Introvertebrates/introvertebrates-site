// One short preview at a time. All seven links and posters work without JS.
(() => {
  'use strict';
  const section=document.getElementById('spider-illustrations');
  if (!section) return;
  const cards=[...section.querySelectorAll('.ivg-card')];
  const live=section.querySelector('.ivg-status');
  let active=null;
  function stop(){
    if (active && !active.paused) active.pause();
  }
  const watch='IntersectionObserver' in window ? new IntersectionObserver(entries=>{
    for(const entry of entries)if(!entry.isIntersecting && entry.target===active)stop()
  }) : null;
  cards.forEach(card=>{
    const button=card.querySelector('button'),video=card.querySelector('video');
    if(!button || !video || !video.canPlayType('video/mp4'))return;
    const name=card.querySelector('.ivg-name').textContent.trim();
    const display=mode=>{
      card.dataset.state=mode;
      const label=({ready:'Play',playing:'Pause',paused:'Resume',ended:'Replay'})[mode]+' preview. '+name;
      button.setAttribute('aria-label',label);button.title=label
    };
    function fallback(){
      if(active===video)active=null;
      video.hidden=true;
      button.hidden=true;
      delete card.dataset.state;
      live.textContent='The preview couldn’t play here. You can still open the illustration using its title.'
    }
    display('ready');
    button.hidden=false;section.querySelector('.ivg-tip').hidden=false;
    button.addEventListener('click',()=>{
      if(!video.paused){video.pause();return}
      stop();active=video;live.textContent='';
      video.muted=true;
      if(!video.hasAttribute('src'))video.src=video.dataset.clip;
      if(video.ended)video.currentTime=0;
      const pending=video.play();
      if(pending)pending.catch(e=>{if(e.name!=='AbortError')fallback()})
    });
    video.addEventListener('playing',()=>{
      if(active!==video || document.hidden){video.pause();return}
      display('playing')
    });
    video.addEventListener('timeupdate',()=>{
      if(video.duration)card.style.setProperty('--ivg-progress',(360*video.currentTime/video.duration)+'deg')
    });
    video.addEventListener('pause',()=>{if(!button.hidden)display(video.ended?'ended':'paused')});
    video.addEventListener('ended',()=>{display('ended');if(active===video)active=null});
    video.addEventListener('error',fallback);
    watch?.observe(video)
  });
  window.addEventListener('pagehide',stop);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  // Mirror the existing comparison's species switch for links from the two profiles.
  function selectSpecies(){
    if(!['#linothele-fallax','#lineages'].includes(location.hash))return;
    const panel=document.getElementById('linothele-fallax');
    if(!panel)return;
    const swap=panel.querySelector('.ivc-swap'),extra=panel.querySelector('.ivc-extra');
    if(!swap||!extra)return;
    const current=!extra.hidden;
    if(current!==(location.hash==='#linothele-fallax'))swap.click()
  }
  selectSpecies();
  window.addEventListener('hashchange',selectSpecies);
})();
