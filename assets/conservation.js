(function(){
  'use strict';
  const root=document.querySelector('.conservation-page');
  if(!root)return;
  function pressed(button,on){button.setAttribute('aria-pressed',String(on))}
  // The chart counts ONLY links that stay under cover within this drawing.
  // Each path shares its endpoints with the corresponding shelter buttons.
  const map=root.querySelector('[data-landscape]');
  if(map){
    const q=sel=>map.querySelector(sel), all=sel=>Array.from(map.querySelectorAll(sel));
    const scenes=all('.map-scene'),steps=all('[data-stage]'),pins=all('[data-pin]');
    const pts=Object.fromEntries(pins.map(el=>[el.dataset.pin,[+el.dataset.x,+el.dataset.y]]));
    const shape=[
      {AB:'C290 291 341 203 438 216 S630 106 788 123',AC:'C282 340 339 313 423 355 S644 469 794 450',BC:'C865 185 746 280 787 341 Q820 395 794 450'},
      {AB:'C227 241 203 113 363 99 S485 66 599 93 S679 131 788 123',AC:'C245 351 262 450 408 435 S547 476 632 458 S749 426 794 450',BC:'C865 185 746 280 787 341 Q820 395 794 450'},
      {BC:'C865 185 746 280 787 341 Q820 395 794 450'},
      {}
    ];
    let scene=0,origin='A';
    function show(){
      const paths=shape[scene];
      const connected=Object.keys(paths).filter(key=>key.includes(origin)).map(key=>key.replace(origin,'')).sort();
      scenes.forEach((el,n)=>{el.hidden=n!==scene});
      steps.forEach((button,n)=>pressed(button,n===scene));
      for(const line of all('[data-pair]')){
        const key=line.dataset.pair;
        line.style.display=paths[key]?'':'none';
        if(paths[key]){
          line.classList.toggle('indirect',!key.includes(origin));
          const d='M'+pts[key[0]].join(' ')+paths[key];
          line.querySelectorAll('path').forEach(p=>p.setAttribute('d',d));
        }
      }
      for(const pin of pins){
        const name=pin.dataset.pin;
        pressed(pin,name===origin);
        pin.classList.toggle('reached',connected.includes(name));
      }
      const info=scenes[scene].querySelector('figcaption');
      q('.map-eyebrow').textContent='0'+(scene+1)+' / 04   ·   '+steps[scene].textContent.trim();
      q('.map-response h3').textContent=info.querySelector('strong').textContent;
      q('.map-explain').textContent=info.querySelector('span').textContent;
      q('.route-result span').textContent='Tree cover from '+origin;
      q('.route-result strong').textContent=connected.length?'Route to '+connected.join(' and '):'No route to another shelter';
    }
    pins.forEach(pin=>{
      const [x,y]=pts[pin.dataset.pin];
      pin.style.left=(x/10)+'%';pin.style.top=(y/5.6)+'%';
      pin.addEventListener('click',()=>{origin=pin.dataset.pin;show()})
    });
    steps.forEach((button,i)=>button.addEventListener('click',()=>{scene=i;show()}));
    show();
    scenes.forEach(s=>s.querySelector('figcaption').setAttribute('aria-hidden','true'));
    // Fetch the other views only when the reader gets close to the map.
    if('IntersectionObserver' in window){
      const nearby=new IntersectionObserver(changes=>{
        if(!changes.some(x=>x.isIntersecting))return;
        scenes.forEach(scene=>scene.querySelector('img').loading='eager');
        nearby.disconnect()
      },{rootMargin:'360px'});
      nearby.observe(map)
    }
    map.classList.add('enhanced');
    ['.map-controls','.waypoints','.map-text'].forEach(sel=>q(sel).hidden=false);
  }
  for(const guide of root.querySelectorAll('.status-guide')){
    const buttons=Array.from(guide.querySelectorAll('button[data-code]'));
    const panels=Array.from(guide.querySelectorAll('.meaning'));
    function activate(i){
      panels.forEach((panel,n)=>panel.hidden=n!==i);
      buttons.forEach((button,n)=>pressed(button,i===n))
    }
    buttons.forEach((button,i)=>button.addEventListener('click',()=>activate(i)));
    activate(buttons.findIndex(b=>b.getAttribute('aria-pressed')==='true'));
    guide.querySelector('[role="group"]').hidden=false;
  }
  root.querySelector('.status-instruction').hidden=false;
  const box=root.querySelector('.wild-lightbox');
  if(box&&typeof box.showModal==='function'){
    const photo=box.querySelector('img'),caption=box.querySelector('figcaption');
    let opener;
    for(const button of root.querySelectorAll('.photo-opener')){
      button.hidden=false;
      button.addEventListener('click',()=>{
        opener=button;
        const source=button.parentElement.querySelector('img');
        photo.src=source.currentSrc||source.src;photo.alt=source.alt;
        caption.textContent=button.dataset.title;
        box.showModal()
      })
    }
    box.querySelector('.wild-close').addEventListener('click',()=>box.close());
    box.addEventListener('click',e=>{if(e.target===box)box.close()});
    box.addEventListener('close',()=>{if(opener)opener.focus({preventScroll:true})})
  }
})();
