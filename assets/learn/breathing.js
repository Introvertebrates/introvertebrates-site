(() => {
'use strict';
// Shared by the interactive and its silent previews. Coordinates are illustrative.
function lungStudio(art){
 const {sin,cos,PI,min,max,hypot,atan2}=Math,TAU=PI*2;
 const teal='#74f6d3',gold='#ffda82',coral='#ff998e',sky='#9bdffb';
 const targets=[[432,390],[568,390],[419,475],[581,475]];
 const clamp=u=>min(1,max(0,u)),ease=u=>clamp(u)**2*(3-2*clamp(u));
 const ramp=(t,a,b)=>ease((t-a)/(b-a)),mix=(a,b,t)=>a+(b-a)*t;
 function dot(c,x,y,r,color){
   c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=color;c.fill()
 }
 function halo(c,x,y,r,col,alpha){
   c.save();c.globalAlpha*=alpha;const g=c.createRadialGradient(x,y,0,x,y,r);
   g.addColorStop(0,col);g.addColorStop(1,col+'00');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);c.restore()
 }
 function line(c,color,w,points,dash=[]){
   c.save();c.beginPath();c.moveTo(...points[0]);for(const p of points.slice(1))c.lineTo(...p);
   c.strokeStyle=color;c.lineWidth=w;c.setLineDash(dash);c.stroke();c.restore()
 }
 function rim(c,x,y,r,col,w=3,dash=[]){
   c.save();c.beginPath();c.arc(x,y,r,0,TAU);c.lineWidth=w;c.strokeStyle=col;c.setLineDash(dash);c.stroke();c.restore()
 }
 function label(c,txt,x,y,col,small,point){
   c.save();const px=small?38:28,h=small?63:49;
   c.font='600 '+px+'px system-ui, "DejaVu Sans", sans-serif';c.textAlign='center';c.textBaseline='middle';
   const w=c.measureText(txt).width+(small?39:32);
   x=max(15+w/2,min(985-w/2,x));
   if(point){
     let dx=point[0]-x,dy=point[1]-y;
     let path=absX(dx)>absX(dy)*1.6?[[x,y],[x+dx*.65,y],point]:[[x,y],[x,y+dy*.52],point];
     line(c,'#021321d4',7,path);line(c,col,2.7,path);dot(c,...point,10,'#04121e');dot(c,...point,6.2,col)
   }
   c.beginPath();c.roundRect(x-w/2,y-h/2,w,h,h*.41);c.fillStyle='#041421f7';c.fill();c.strokeStyle=col+'b0';c.lineWidth=1.8;c.stroke();
   c.fillStyle=col;c.fillText(txt,x,y+1);c.restore()
 }
 const absX=Math.abs;
 function field(c){
   const g=c.createRadialGradient(450,354,45,479,338,585);
   g.addColorStop(0,'#18414a');g.addColorStop(.64,'#0c2533');g.addColorStop(1,'#05141f');
   c.fillStyle=g;c.fillRect(0,0,1000,700);
   for(let x=20;x<=980;x+=40)line(c,'#bdd8e00a',1,[[x,0],[x,700]]);
   for(let y=30;y<=690;y+=40)line(c,'#bdd8e00a',1,[[0,y],[1000,y]]);
   for(let j=0;j<2;j++)for(let x=32;x<984;x+=18){
     const y=j?686:14;
     line(c,'#9fced54d',1.55,[[x,y],[x,y+(j?-1:1)*((x-32)%90?5:11)]])
   }
   for(let r of [151,231,313])rim(c,500,353,r,'#82b4bf1e',1.3,[4,6]);
   for(let i=0;i<92;i++)dot(c,11+(i*131)%983,20+((i*i+48)*97)%651,(i%6)*.27+.34,'#b1d7d950')
 }
 function body(c,z,index,reveal,hint,wrong,labels,small){
   const [x,y]=targets[index],u=ease(z),k=.90*pow(6.3,u);
   c.save();c.translate(500,350);c.scale(k,k);c.translate(-mix(500,x,u),-mix(350,y+23,u));
   c.drawImage(art.ventral,0,0,1000,700);
   if(hint&&!reveal&&!z){
    c.fillStyle='#07131d84';c.beginPath();c.rect(-100,-100,1200,900);c.ellipse(500,464,163,169,0,0,TAU);c.fill('evenodd');
    rim(c,500,464,170,gold,3,[11,12])
   }
   if(reveal||z){
    for(const [i,[tx,ty]] of targets.entries()){
     const col=i===index?gold:teal;
     rim(c,tx,ty,41,'#04111bc9',7/k);
     rim(c,tx,ty,41,col,3.5/k);
     if(i===index)rim(c,tx,ty,46,gold+'ae',1.6/k)
    }
   }
   c.restore();
   if(wrong&&!reveal&&!z){
     let [x0,y0]=wrong;rim(c,x0,y0,16,coral,3);line(c,coral,3,[[x0-6,y0-6],[x0+6,y0+6]]);line(c,coral,3,[[x0+6,y0-6],[x0-6,y0+6]])
   }
   if(!labels)return;
   if(!z&&reveal){
    label(c,'Front pair',205,391,teal,small,[399,381]);
    label(c,'Rear pair',813,493,teal,small,[614,465])
   }else if(z>.75)label(c,'Spiracle',540,556,gold,small,[500,360]);
   else if(hint&&!reveal)label(c,'Abdomen',800,535,gold,small,[633,499])
 }
 const pow=Math.pow;
 function arrow(c,p,q,col,w=5,sz=15,dash=[]){
   const a=atan2(q[1]-p[1],q[0]-p[0]);
   line(c,col,w,[p,q],dash);
   line(c,col,w,[[q[0]-sz*cos(a-.58),q[1]-sz*sin(a-.58)],q,[q[0]-sz*cos(a+.58),q[1]-sz*sin(a+.58)]])
 }
 function page(c,x,y,w,depth,front){
   const im=art.lamella,ht=im.height,sy=Math.round(ht*60/106);
   c.drawImage(im,0,0,im.width,sy,x,y-depth-10,w,depth+.6);
   c.drawImage(im,0,sy,im.width,ht-sy,x,y-10,w,front)
 }
 // Visual separation increases the distance between the layers solely for inspection.
 function stack(c,u=0,air=null,labels=true,small=false){
   const v=u,step=48+36*v,mid=345+12*v;
   c.save();c.globalAlpha*=1-ramp(v,0,.52);c.drawImage(art.section,0,0,1000,700);c.restore();
   const sheets=[];
   for(let i=5;i>=0;i--){
     const n=i-2.5,y=mid+n*step;
     const x=mix(252+10*n*n,136+13*n*n,v),w=mix(585-14*n*n,711-14*n*n,v);
     const depth=(i===0?54:15)+(i===0?12:20)*v;
     sheets[i]=[x,y,w,depth];
     c.save();c.globalAlpha*=.48;
     c.fillStyle='#030e1d';c.beginPath();c.ellipse(x+w*.54,y+10,w*.46,12,0,0,TAU);c.fill();c.restore();
     page(c,x,y,w,depth,27+6*v);
     if(i>0&&v<.55){
       c.save();c.globalAlpha*=1-v/.55;
       for(let j=0;j<9;j++){
        const a=x+122+j*46;
        line(c,'#b9ccab82',1.8,[[a,y-22],[a+1.5,y-step+10]]);
        line(c,'#d2edcf87',2.4,[[a-1,y-step+10],[a+4,y-step+10]])
       }
       c.restore()
     }
   }
   if(air!==null){
     // Show access to the air spaces. This is a path diagram, not a ventilatory cycle.
     const path=(t,d)=>{
       if(t<.48){
         let r=t/.48;return [91+113*r+31*sin(r*PI),639-244*r]
       }
       const r=(t-.48)/.52,dy=341+48*d;
       return [204+480*r*r,mix(395,dy,ease(r*2.75))]
     };
     for(let i=-2;i<=2;i++){
       const pts=Array.from({length:86},(_,j)=>path(j/85,i));
       const main=i===0;
       line(c,main?'#062134b0':'#071d2c55',main?8:3,pts);
       line(c,main?'#b1eaffaf':'#96d5fc46',main?3.7:2.4,pts,[7,11]);
       const p=path(1,i);arrow(c,[p[0]-18,p[1]],p,main?sky:'#aceaff78',3,10);
       for(let n=0;n<3;n++){
         const t=(air*1.7+n/3+(i+2)*.039)%1;
         if(!main&&t<.55)continue;
         const [x,y]=path(t,i);
         halo(c,x,y,18,sky,.85);dot(c,x,y,main?5.7:3.6,'#c1f3ff');dot(c,x-1,y-1,2.2,'#f9ffff')
       }
     }
     if(labels){
       label(c,'Spiracle',390,612,gold,small,[180,536]);
       label(c,'Air chamber',183,83,sky,small,[201,311])
     }
   }else if(labels){
     let [x,y,w,d]=sheets[0];
     label(c,'Lamella',small?652:777,65,teal,small,[x+w*.53,y-18]);
     label(c,'Air space',143,330,sky,small,[405,mid-4]);
     if(v>.65){
      let [x,y]=sheets[5];label(c,'Haemolymph',675,638,teal,small,[x+149,y+1])
     }
   }
 }
 function sphere(c,x,y,r,col){
   const s=c.createRadialGradient(x-r*.32,y-r*.32,.7,x,y,r);
   s.addColorStop(0,'#fffeee');s.addColorStop(.3,col);s.addColorStop(.89,col+'b3');s.addColorStop(1,'#311422b5');
   dot(c,x,y,r,s);rim(c,x,y,r,col+'dc',1.1)
 }
 function molecule(c,x,y,r,a,co2){
   const col=co2?coral:gold;
   c.save();c.translate(x,y);c.rotate(a);
   halo(c,0,0,r*4.4,col,.46);
   if(co2){
    sphere(c,-r*1.65,0,r,coral);sphere(c,r*1.65,0,r,coral);sphere(c,0,0,r*.90,'#b599a3')
   }else{
    sphere(c,-r*.82,0,r,gold);sphere(c,r*.82,0,r,gold)
   }
   c.restore()
 }
 function exchange(c,t,mode,labels,small){
   c.drawImage(art.wall,0,0,1000,700);
   for(let i=0;i<97;i++){
     const x=((57*i+177*t)%1100)-50,y=412+(i*i*11)%273+4*sin(i+t*11);
     dot(c,x,y,1.6+i%4*.63,'#8de3d250')
   }
   for(let side=0;side<=1;side++){
     if((mode==='o2'&&side===1)||(mode==='co2'&&side===0))continue;
     let x=side?675:325,col=side?coral:gold;
     const y1=side?531:161,y2=side?161:531;
     arrow(c,[x,y1],[x,y2],'#041a28b8',13,28);
     arrow(c,[x,y1],[x,y2],col,4.6,26,[9,11]);
     for(let i=0;i<10;i++){
       let k=i*1.91+side*.62,off=(t*1.19+i*.136+side*.25)%1;
       let a=x+150*cos(k+3.8*t)+23*sin(t*22+k),
       b=mix(y1,y2,off)+14*sin(k+t*38);
       c.save();c.globalAlpha*=.4*min(1,off*6,(1-off)*6);
       molecule(c,a,b,5+i%2,t*12+i,side);c.restore()
     }
     const q=.055+.90*t;
     const px=x+14*sin(q*33)+9*sin(q*79),py=mix(y1,y2,q)+12*sin(q*50);
     c.save();c.shadowColor='#061628';c.shadowBlur=5;
     molecule(c,px,py,small?18:15,t*11+side*1.8,side);c.restore();
     if(labels)label(c,side?'CO₂':'O₂',side?822:175,side?496:199,col,small)
   }
   if(labels){
     label(c,'Air space',500,72,sky,small);
     label(c,'Haemolymph',500,626,teal,small);
   }
 }
 function paint(c,o={}){
   let {scene=0,t=0,index=3,reveal=false,hint=false,wrong=null,labels=true,small=false,mode='both'}=o;
   c.save();c.lineCap=c.lineJoin='round';
   if(scene!==3||o.fromStack&&t<.14){
     if(o.paper)c.drawImage(o.paper,0,0,1000,700);
     else field(c);
   }
   if(scene===0)body(c,0,index,reveal,hint,wrong,labels,small);
   if(scene===1){
     const z=ramp(t,0,.22),cut=ramp(t,.275,.405);
     if(cut<1)body(c,z,index,true,false,null,labels&&t>.15&&cut<.1,small);
     if(cut>0){
      c.save();c.globalAlpha*=cut;const a=mix(.77,1,cut);
      c.translate(500,350);c.scale(a,a);c.translate(-500,-350);
      if(cut<1)field(c);
      stack(c,0,clamp((t-.35)/.65),labels&&cut>.92,small);
      c.restore()
     }
   }
   if(scene===2)stack(c,t,null,labels,small);
   if(scene===3){
     // On the guided path, move from the air gap to one wall of the layer below it.
     const f=o.fromStack?ramp(t,0,.14):1;
     if(f<1){
       const k=1+f*5;
       c.save();c.translate(500,350);c.scale(k,k);c.translate(-500,-mix(350,375,f));
       stack(c,o.spacing,null,false,small);c.restore();
     }
     if(f>0){
       c.save();c.globalAlpha*=f;
       exchange(c,o.fromStack?clamp((t-.14)/.86):t,mode,labels&&f>.95,small);c.restore();
     }
   }
   c.restore()
 }
 function find(x,y){
   const dx=(x-500)/.9+500,dy=(y-350)/.9+350;
   let best=0,d=Infinity;
   targets.forEach(([a,b],i)=>{const dist=hypot(dx-a,dy-b);if(dist<d){d=dist;best=i}});
   return d<60?best:-1
 }
 return {paint,find,stack,field,targets};
}


const root=document.querySelector('#respiration.br');
if(!root)return;
const get=s=>root.querySelector(s),all=s=>Array.from(root.querySelectorAll(s));
const lab=get('.br-lab'),canvas=get('.br-drawing'),diagram=get('.br-diagram');
const urls={"ventral": "assets/learn/lung-ventral.webp?v=502f9943d1", "section": "assets/learn/lung-section.webp?v=796f18d5d9", "lamella": "assets/learn/lung-lamella.webp?v=f17bfee6c1", "wall": "assets/learn/lung-wall.webp?v=cbf0bfb6c6"};
const syncLink=()=>{
  if(location.hash==='#book-lung'){
    diagram.open=true;
    requestAnimationFrame(()=>get('#book-lung').scrollIntoView({block:'start'}));
  }
};
window.addEventListener('hashchange',syncLink);
// Reserve the illustration’s space while waiting for the four plates.
lab.inert=true;
lab.setAttribute('aria-busy','true');
lab.hidden=false;
diagram.open=location.hash==='#book-lung';
function start(){
  const art={};
  Promise.all(Object.entries(urls).map(([name,src])=>new Promise((ok,fail)=>{
    const image=art[name]=new Image();
    image.onload=()=>image.decode?image.decode().then(ok,fail):ok();image.onerror=fail;image.src=src;
  }))).then(()=>activate(art)).catch(()=>{
    lab.hidden=true;diagram.open=true;get('.br-unavailable').hidden=false;
  });
}
if('IntersectionObserver' in window){
  const loader=new IntersectionObserver(entries=>{
    if(entries.some(entry=>entry.isIntersecting)){loader.disconnect();start()}
  },{rootMargin:'1000px 0px'});
  loader.observe(root);
}else start();

function activate(art){
  const ctx=canvas.getContext('2d'),studio=lungStudio(art);
  if(!ctx||!ctx.roundRect)throw Error('2D canvas unavailable');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const view={scene:0,index:3,t:0,hint:false,reveal:false,wrong:null,labels:true,small:false,mode:'both'};
  const layout=get('.br-layout'),dialog=get('.br-dialog'),expand=get('.br-expand');
  const nav=all('[data-br]'),gases=all('[data-gas]'),gasGroup=get('.br-gases');
  const chapter=get('.br-chapter'),heading=get('.br-heading'),explain=get('.br-explain'),tip=get('.br-tip');
  const go=get('.br-go'),prev=get('.br-prev'),labels=get('.br-labels'),motion=get('.br-motion');
  const slider=get('.br-track input'),percent=get('.br-position output'),bar=get('.br-position span');
  const film=get('.br-film'),playback=get('.br-playback'),status=get('.br-sr');
  const duration=[3100,7500,4700,7500];
  let raf=0,playing=false,tour=false,then=null,visible=true,hold=0,hit=false;
  const content=[
    [chapter.textContent,heading.textContent,explain.textContent,'','Hint','Show me',
      'A tarantula from below. Its head is at the top. Choose Show me to locate the four book lungs.'],
    ['Inside a book lung','A little slit called a spiracle',
      'Air passes through the slit into a small chamber called the atrium. From there it can reach the gaps between the “pages”.',
      'The blue dots trace the route air can take.','Back','Separate the pages',
      'The view zooms in on the slit beneath one cover. A cutaway shows air reaching the spaces between stacked layers.'],
    ['The lamellae','Why call it a book?',
      'Each “page” is a hollow layer called a lamella. Haemolymph, the spider’s equivalent of blood, flows inside. There’s air between the pages.',
      'I’ve drawn the layers so you can pull them apart for a closer look. They stay close together in the spider.','Back','Follow the gases',
      'Six layers are shown in section, with air in the gaps and haemolymph inside each layer. Use the slider to adjust their spacing in the drawing.'],
    ['Across the wall','Where does the oxygen go?',
      'Oxygen diffuses through the thin wall of each lamella into the haemolymph. Carbon dioxide diffuses the other way.',
      'Follow the gold pairs for oxygen and the coral trios for carbon dioxide.','Back','Start again',
      'Oxygen moves from the air above into the haemolymph below. Carbon dioxide moves from the haemolymph into the air.']
  ];
  const discovered=['View from below','Two pairs of book lungs',
    'Each pale patch is a cover. The little slit along its back edge is where air gets in. There’s a book lung behind each one.',
    'Tap any of the four covers to choose which one to explore.','Try again','Zoom in',
    'Two pairs of pale covers sit on the underside of the abdomen. A narrow opening runs along the back edge of each one.'];
  // Keep the grid and tick marks on a separate surface at the display resolution.
  view.paper=document.createElement('canvas');
  function draw(repaint=true){
    if(repaint){
      ctx.setTransform(canvas.width/1000,0,0,canvas.height/700,0,0);
      studio.paint(ctx,view);
    }
    const p=Math.round(view.t*100);
    if(slider.valueAsNumber!==p*10)slider.value=p*10;
    if(percent.textContent!==p+'%'){
      percent.textContent=p+'%';
      slider.setAttribute('aria-valuetext',p+'%');
      slider.style.setProperty('--br-value',p+'%');
    }
  }
  function fit(){
    const w=canvas.getBoundingClientRect().width;
    if(!w)return;
    const n=Math.min(200,Math.max(1,Math.round(w*Math.min(devicePixelRatio||1,2)/10)));
    if(canvas.width!==n*10){canvas.width=n*10;canvas.height=n*7}
    if(view.paper.width!==canvas.width||view.paper.height!==canvas.height){
      view.paper.width=canvas.width;view.paper.height=canvas.height;
      const pen=view.paper.getContext('2d');
      pen.scale(n/100,n/100);
      studio.field(pen);
    }
    view.small=w<525;draw();
  }
  function icon(){
    const action=playing?'Pause':view.t>=1?'Replay':'Play';
    motion.setAttribute('aria-label',action+(tour?' all steps':' this step'));
    motion.title=action;
    motion.querySelector('path').setAttribute('d',playing?'M5 3h5v18H5zM14 3h5v18h-5z':'M6 3 21 12 6 21Z');
  }
  function describe(announce=true){
    const i=view.scene,found=i===0&&view.reveal;
    const copy=found?[...discovered]:[...content[i]];
    if(found&&hit)copy[1]='You found one!';
    if(i===0&&!found&&view.hint){
      copy[1]=view.wrong?'Try the abdomen':'Here’s a hint';
      copy[2]='Look for four pale patches on the underside of the abdomen. Can you spot a dark slit along the edge of one?';
      copy[4]='Hide hint';
    }
    if(i===3&&view.mode!=='both'){
      const o=view.mode==='o2';
      if(!o)copy[1]='How does carbon dioxide get out?';
      copy[3]=o?'The gold pairs show oxygen moving from air into the haemolymph.':'The coral trios show carbon dioxide moving from the haemolymph into the air.';
      copy[6]=copy[3];
    }
    chapter.textContent=copy[0];heading.textContent=copy[1];explain.textContent=copy[2];
    tip.textContent=copy[3];tip.hidden=!copy[3];prev.textContent=copy[4];go.querySelector('span').textContent=copy[5];
    canvas.setAttribute('aria-label',copy[6]);
    canvas.classList.toggle('br-pick',i===0);
    nav.forEach((b,n)=>n===i?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'));
    gasGroup.hidden=i!==3;gases.forEach(b=>b.setAttribute('aria-pressed',String(view.mode===b.dataset.gas)));
    film.hidden=tour||i!==0;playback.hidden=!film.hidden;
    bar.textContent=i===2?'Page spacing':tour?'Step '+(i+1)+' of 4':'Playback';
    slider.setAttribute('aria-label',i===2?'Page spacing':'Animation position');
    if(announce)status.textContent=copy[1]+' '+copy[2]+(i===3?' '+copy[3]:'');
    icon();draw();
  }
  function schedule(){
    cancelAnimationFrame(raf);
    // A hidden tab or an offscreen drawing pauses the clock as well as the rendering.
    then=null;
    if(playing&&!document.hidden&&visible){
      then=performance.now();raf=requestAnimationFrame(tick);
    }
  }
  function play(value){
    playing=value;
    icon();schedule();
  }
  function tick(){
    if(then===null||!playing||document.hidden||!visible)return;
    // Elapsed time keeps the tour on pace even when frames are dropped.
    const now=performance.now(),dt=now-then;
    if(dt<1000/36){raf=requestAnimationFrame(tick);return}
    then=now;
    const d=duration[view.scene],elapsed=view.t*d+dt;
    if(view.t<1){
      view.t=Math.min(1,elapsed/d);
      draw(view.scene!==0);
    }
    if(view.t>=1){
      if(!tour||view.scene===3){
        tour=false;play(false);bar.textContent=view.scene===2?'Page spacing':'Playback';return;
      }
      hold+=Math.max(0,elapsed-d);
      if(hold>=(view.scene===2?1700:450)){
        change(view.scene+1,true);return;
      }
    }
    raf=requestAnimationFrame(tick);
  }
  function change(i,auto=false,back=false){
    tour=auto;hold=0;hit=false;
    Object.assign(view,{fromStack:i===3&&view.scene===2&&!back,spacing:view.t,scene:i,reveal:i===0&&(auto||back),wrong:null,hint:false,
      t:i>0&&!auto&&(reduced.matches||back)?1:0,mode:'both'});
    playing=tour||(i>0&&view.t===0);
    describe();schedule();
  }
  function pick(index,wrong=null){
    tour=false;play(false);
    hit=index>=0;
    if(hit)view.index=index;
    view.reveal=hit||!wrong;view.wrong=wrong;view.hint=!!wrong;
    describe();
  }
  canvas.addEventListener('click',event=>{
    if(view.scene!==0)return;
    const r=canvas.getBoundingClientRect(),x=1000*(event.clientX-r.left)/r.width,y=700*(event.clientY-r.top)/r.height;
    const index=studio.find(x,y);
    if(index<0&&view.reveal)return;
    pick(index,index<0?[x,y]:null);
  });
  nav.forEach((b,i)=>b.addEventListener('click',()=>change(i)));
  prev.addEventListener('click',()=>{
    if(view.scene>0)change(view.scene-1,false,true);
    else if(view.reveal)change(0);
    else{view.hint=!view.hint;view.wrong=null;describe()}
  });
  go.addEventListener('click',()=>{
    if(view.scene===0&&!view.reveal)pick(-1);
    else change((view.scene+1)%4);
  });
  film.addEventListener('click',()=>{change(0,true);motion.focus({preventScroll:true})});
  motion.addEventListener('click',()=>{
    if(!playing&&view.t>=1){view.t=0;hold=0;draw()}
    play(!playing);
  });
  slider.addEventListener('input',()=>{
    play(false);hold=0;view.t=slider.valueAsNumber/1000;draw();icon();
  });
  labels.addEventListener('click',()=>{
    view.labels=!view.labels;labels.setAttribute('aria-pressed',String(view.labels));draw();
  });
  gases.forEach(b=>b.addEventListener('click',()=>{
    tour=false;view.fromStack=false;view.mode=b.dataset.gas;view.t=reduced.matches?1:0;
    playing=!reduced.matches;describe();schedule();
  }));
  function fullscreen(open){
    const name=open?'Close enlarged illustration':'Enlarge the illustration';
    expand.setAttribute('aria-label',name);expand.title=name;
    expand.querySelector('path').setAttribute('d',open?'M5 5l14 14M19 5 5 19':'M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5');
    fit();expand.focus({preventScroll:true});
  }
  if(typeof dialog.showModal==='function'){
    expand.addEventListener('click',()=>{
      if(dialog.open){dialog.close();return}
      lab.style.minHeight=lab.getBoundingClientRect().height+'px';
      dialog.append(layout,status);dialog.showModal();fullscreen(true);
    });
    dialog.addEventListener('close',()=>{lab.append(layout,status);lab.style.minHeight='';fullscreen(false)});
    dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
  }else expand.hidden=true;
  document.addEventListener('visibilitychange',schedule);
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(([e])=>{visible=e.isIntersecting;schedule()});
    observer.observe(canvas);
  }
  if(reduced.addEventListener)reduced.addEventListener('change',()=>{if(reduced.matches)play(false)});
  lab.inert=false;lab.removeAttribute('aria-busy');
  fit();describe(false);
  if('ResizeObserver' in window)new ResizeObserver(fit).observe(canvas);
  window.addEventListener('resize',fit,{passive:true});
  syncLink();
}

})();
