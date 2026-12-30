/* Kryp & Krabater · Edderkopper i aksjon. Activities are initialised on first use. */
(() => {
  'use strict';
  const pages=[...document.querySelectorAll('[data-ka-page]')];
  const gallery=pages[0], cards=[...gallery.querySelectorAll('.ivg-link')];
  const active=new Set(),baseTitle=document.title;
  const starter = {
    alle(){
// One short preview at a time. All eight links and posters work without JS.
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
    const name=card.querySelector('.ivg-name').lastChild.textContent.trim();
    const display=mode=>{
      card.dataset.state=mode;
      const label=({ready:'Spill av klippet',playing:'Sett klippet på pause',paused:'Fortsett klippet',ended:'Spill av klippet på nytt'})[mode]+'. '+name;
      button.setAttribute('aria-label',label);button.title=label
    };
    function fallback(){
      if(active===video)active=null;
      video.hidden=true;
      button.hidden=true;
      delete card.dataset.state;
      live.textContent='Klippet kunne ikke spilles av. Trykk på tittelen for å åpne hele aktiviteten.'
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
})();
    },
    luka(){
(function(){
'use strict';
function workshop(surface,plates){
 'use strict';
 const pi=Math.PI,tau=2*pi,{sin,cos,abs,min,max,sqrt,atan2,hypot,pow}=Math;
 const sat=x=>max(0,min(1,x)),mix=(a,b,x)=>a+(b-a)*x;
 const go=(a,b,x)=>{x=sat((x-a)/(b-a));return x*x*(3-2*x)};
 const vMix=(p,q,u)=>p.map((x,i)=>mix(x,q[i],u));
 const add=(p,q)=>p.map((n,i)=>n+q[i]),delta=(p,q)=>q.map((n,i)=>n-p[i]);
 const scale=(p,k)=>p.map(n=>n*k),unit=p=>scale(p,1/(hypot(...p)||1)),v=(x=0,y=0,z=0)=>[x,y,z];
 let seed=164939;
 function R(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 const choose=a=>a[Math.floor(R()*a.length)];
 const W=1080,H=720,alpha=(color,a)=>color+('0'+Math.round(255*sat(a)).toString(16)).slice(-2);
 function board(w,h,s){
   const canvas=surface(Math.round(w*s),Math.round(h*s)),c=canvas.getContext('2d');
   c.scale(s,s);c.lineCap=c.lineJoin='round';return {canvas,c,w,h}
 }
 function gradient(g,cols){
   cols.forEach((color,i)=>Array.isArray(color)?g.addColorStop(...color):g.addColorStop(i/(cols.length-1),color));return g
 }
 const lin=(c,x,y,u,v,...cols)=>gradient(c.createLinearGradient(x,y,u,v),cols);
 const rad=(c,x,y,r,...cols)=>gradient(c.createRadialGradient(x,y,0,x,y,r),cols);
 function fill(c,color,stroke,width=1){
   if(color){c.fillStyle=color;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}
 }
 function oval(c,x,y,rx,ry,color,rot=0,stroke,w){
   c.beginPath();c.ellipse(x,y,rx,ry,rot,0,tau);fill(c,color,stroke,w)
 }
 function stroke(c,color,w,...p){
   c.beginPath();c.moveTo(p[0],p[1]);
   if(p.length===6)c.quadraticCurveTo(...p.slice(2));
   else if(p.length===8)c.bezierCurveTo(...p.slice(2));
   else c.lineTo(p[2],p[3]);
   fill(c,null,color,w)
 }
 function aura(c,x,y,rx,ry,color){
   c.save();c.translate(x,y);c.scale(rx,ry);c.fillStyle=rad(c,0,0,1,color,'#00000000');c.fillRect(-1,-1,2,2);c.restore()
 }

 // Shared hinge and burrow coordinates. Local +x points towards the free edge.
 const door={x:443,y:324,a:.285,rx:133,ry:118};
 function rim(a,offset=0){
   const k=1+.029*sin(5*a)+.023*cos(9*a)+.013*sin(15*a)+.009*cos(26*a);
   return [cos(a)*(door.rx*k+offset),sin(a)*(door.ry*k+offset)]
 }
 function edge(c,off=0,lo=0,hi=tau){
   c.beginPath();for(let i=0;i<=150;i++){const p=rim(mix(lo,hi,i/150),off);if(i)c.lineTo(...p);else c.moveTo(...p)}
   if(hi-lo>6.28)c.closePath()
 }
 const groundY=276,sideX=529,sideScale=1.2;

// Every articulated part is a rectangle in one pre-rendered texture.
 const sprites={"shaft":[5,5,519,504,346,336,173,168],"opisthosomatrue":[534,5,594,452,264,201,143,100],"opisthosomafalse":[5,519,594,452,264,201,143,100],"flapfalse":[609,519,480,407,320,271,160,136],"shieldtrue":[5,981,461,401,205,178,102,89],"shieldfalse":[476,981,461,401,205,178,102,89],"brown0D":[947,981,227,198,101,88,26,44],"brown1D":[1184,981,189,198,84,88,26,44],"brown2D":[5,1392,367,198,163,88,26,44],"brown3D":[382,1392,252,198,112,88,26,44],"brown4D":[644,1392,320,198,142,88,26,44],"blue5D":[974,1392,313,198,139,88,26,44],"blue6D":[5,1600,252,198,112,88,26,44],"brown6D":[267,1600,252,198,112,88,26,44],"jaw-1":[529,1600,200,176,89,78,44,39],"jaw1":[739,1600,200,176,89,78,44,39],"sideLid":[5,1808,673,108,299,48,15,28]};
 const pr={brown:{side:'#3a2620'},blue:{side:'#283f56'}};
 function stamp(c,img,x,y,a=0,sx=1,sy=sx,opacity=1){
   if(opacity<=.005)return;
   const [u,v,pw,ph,w,h,dx,dy]=img;
   c.save();c.translate(x,y);c.rotate(a);c.scale(sx,sy);c.globalAlpha*=opacity;
   c.drawImage(plates.pieces,u,v,pw,ph,-dx,-dy,w,h);c.restore()
 }
 const segment=(color,id)=>sprites[color+id+'D'];
 const belly=side=>sprites['opisthosoma'+side],thorax=side=>sprites['shield'+side],jaw=s=>sprites['jaw'+s];
 const shaft=()=>sprites.shaft,flap=()=>sprites.flapfalse,sideLid=()=>sprites.sideLid;

 const lengths=[33,16,95,44,74,71,44],widths=[18,16,17.2,16.2,14.9,12.6,11.1];

 // One spatial pose drives both projections. Distances are illustrative.
 const between=(a,b)=>mix(a,b,R());
 function key(t,table){
  for(let i=1;i<table.length;i++)if(t<=table[i][0]){
   let [a,...p]=table[i-1],[b,...q]=table[i];
   return vMix(p,q,go(a,b,t))
  }
  return table[table.length-1].slice(1)
 }
 function motion(t){
  const [a]=key(t,[[0,0],[.046,0],[.133,.112],[.174,.092],[.286,.254],[.378,.317],[.443,.46],[.544,.726],[.614,.76],[.665,.687],[.73,.701],[.805,.644],[.95,.567],[1,.556]]);
  const [x,z,pitch,y]=key(t,[[0,-45,-138,.405,-4],[.166,-38,-107,.416,-3],[.292,-20,-73,.47,1],[.426,7,-20,.54,-4],[.565,48,26,.34,2],[.722,115,56,.086,7],[.82,149,53,.006,1],[.955,198,57,-.045,-2],[1,198,54,-.046,-2]]);
  const travel=go(.66,.98,t),center=v(x-23*travel,y,z),loc=(u,v,h)=>add(center,[u*cos(pitch)-h*sin(pitch),v,u*sin(pitch)+h*cos(pitch)]);
  const rear=loc(-111,2*sin(19*t),-3+7*go(.45,.82,t));
  const legs=[];
  // P is a pedipalp. The four longer pairs have a metatarsus and tarsus.
  const roots=[[36,17],[22,25],[7,31],[-12,32],[-31,22]];
  const measure=[[5.4,3.5,3.1,0,4.3],[7.2,4.8,4.6,4.2,3.5],[6.5,4.4,4.2,4.1,3.5],[5.7,3.7,3.7,5,3.6],[7.4,4.1,5.2,7,4.1]];
  for(let s of [-1,1])for(let i=0;i<=4;i++){
   const near=s===1,d=near?0:1;
   const u=t-d*[.024,.029,-.023,.027,-.03][i];
   const coords=[
    [[0,66,26,-48],[.18,72,26,-25],[.31,95,32,24],[.418,158,36,51],[.52,180,37,9],[.63,180,37,9],[.714,235,31,32],[.784,276,41,9],[.839,276,41,9],[.905,317,32,29],[.97,351,37,9]],
    [[0,87,48,-12],[.062,87,48,-9],[.15,95,51,13],[.199,96,52,15],[.305,117,61,46],[.391,174,77,19],[.45,219,94,9],[.532,219,94,9],[.615,280,111,37],[.705,332,135,9],[.77,332,135,9],[.86,390,133,35],[.95,438,123,8]],
    [[0,77,82,-60],[.233,83,80,-28],[.352,96,98,9],[.412,126,135,37],[.5,173,165,10],[.591,173,165,10],[.696,208,203,43],[.747,239,223,10],[.817,239,223,10],[.89,280,239,31],[.952,316,239,10]],
    [[0,-116,105,-205],[.155,-116,105,-205],[.257,-83,113,-138],[.302,-83,113,-138],[.435,-45,106,-42],[.518,-39,136,25],[.6,-28,173,10],[.677,-28,173,10],[.746,23,194,35],[.799,65,212,10],[.852,65,212,10],[.91,103,208,31],[.96,138,215,10]],
    [[0,-296,72,-268],[.149,-296,72,-268],[.278,-226,77,-188],[.33,-226,77,-188],[.467,-157,79,-119],[.594,-101,82,-67],[.68,-101,82,-67],[.751,-73,114,24],[.811,-52,139,9],[.876,-52,139,9],[.927,-29,148,26],[.97,-12,157,10]]
   ][i];
   let [xx,yy,zz]=key(u,coords);
   xx-=travel*[32,57,50,36,12][i];yy-=travel*[0,9,21,13,2][i];
   let tip=[xx+(near?0:[-8,-17,15,-17,13][i]),s*(yy+d*4),zz];
   if(i===1 && t<.226)tip[2]=(tip[0]+132)*Math.tan(a)-10;
   const [rx,ry]=roots[i],base=loc(rx,s*ry,-8);
   const bearing=atan2(tip[1]-base[1],tip[0]-base[0]);
   const fan=[.44,.91,1.37,1.96,2.66][i]*s;
   let hip=add(base,[17*cos(fan),17*sin(fan),-5]),ball=add(hip,[9*cos(fan),9*sin(fan),2]);
   // Resolve the knee from the planted tarsus, then split the upper span at the patella.
   const [f,pa,ti,mt,ta]=measure[i].map(x=>x*9.57);
   let heading=bearing+[.2,-.12,-.08,-.23,-.18][i]*s;
   let drop=go(.04,.4,t)*(.11+.13*(1-go(.45,.79,t)));
   let lift=drop+(i>=3?.27*(1-go(.27,.75,t)):-.16*(1-go(.2,.49,t)));
   const toe=add(tip,[-ta*cos(heading)*cos(lift),-ta*sin(heading)*cos(lift),ta*sin(lift)]);
   if(i===4&&t<.8)toe[2]+=16*(1-go(.53,.8,t));
   const run=delta(ball,toe),dist=max(1,hypot(...run)),D=unit(run);
   const arc=[.45,.29,.44,.7,.46][i];
   let bend=[cos(fan+arc*s)*.97,sin(fan+arc*s)*.97,1],dot=D.reduce((r,j,k)=>r+j*bend[k],0);
   const up=unit(add(bend,scale(D,-dot))),legA=f+.74*pa,legB=ti+mt+.28*pa;
   let along=(legA*legA-legB*legB+dist*dist)/(2*dist);
   let height=sqrt(max(7*7,legA*legA-along*along));
   let knee=add(add(ball,scale(D,along)),scale(up,height));
   let elbow=vMix(knee,ball,.47*pa/legA);
   let shin=vMix(knee,toe,.47*pa/legB);
   elbow[2]+=2;shin[2]+=2;
   let ankle=vMix(shin,toe,ti/(ti+mt));ankle[2]-=mt?7:0;
   let chain=[base,hip,ball,elbow,shin,ankle,toe,tip];
   // Contact with the underside of the opening silken flap.
   for(let pt of chain){
    if(abs(pt[1])<116&&pt[0]>-135&&pt[0]<-133+266*cos(a))pt[2]=min(pt[2],(pt[0]+133)*Math.tan(a)-10)
   }
   legs.push({s,i,chain})
  }
  return {a,center,pitch,loc,rear,legs,t}
 }
 function project(p,side){
   let [x,y,z]=p;
   return side?[sideX+x*sideScale+.31*y,groundY-.907*z+.056*y*go(15,65,abs(z))]:[x+z*.055,y-z*.087]
 }
 function spider(c,m,side){
  const P=p=>project(p,side),sm=side?1.07:1,r=.717*sm,ang=side?-m.pitch*.8:0;
  const A=P(m.rear),B=P(m.center);
  function limb({s,i,chain}){
   for(let j=0;j<7;j++){
    if(i===0&&j===5)continue;
    const a=P(chain[j]),b=P(chain[j+1]),u=b[0]-a[0],v=b[1]-a[1],dist=hypot(u,v);
    let col=i>0&&j>=5?'blue':'brown';
    let thick=r*(i===0?.84:1);
    oval(c,...a,thick*widths[j]*.89,thick*widths[j]*.89,pr[col].side);
    stamp(c,segment(col,j),...a,atan2(v,u),max(.14,(dist+3.5)/lengths[j]),thick);
   }
  }
  if(!side){
   c.save();c.globalAlpha=go(.12,.53,m.t);
   for(let l of m.legs)for(let j=2;j<=6;j++){
    let p=l.chain[j],q=l.chain[j+1],a=P(p),b=P(q),offset=2+max(0,q[2]*.16);
    stroke(c,'#0e090876',15,...add(a,[offset,offset]),...add(b,[offset,offset]));
    stroke(c,'#110b0b38',26,...add(a,[offset,offset]),...add(b,[offset,offset]))
   }
   for(let p of [A,B])aura(c,p[0]+7,p[1]+13,105,85,'#070505fc');
   c.restore()
  }else{
    aura(c,A[0],A[1]+28,137,66,'#040305a2');aura(c,B[0],B[1]+38,133,64,'#0807099d')
  }
  const order=m.legs.slice().sort((a,b)=>b.i-a.i);
  if(side){c.save();c.globalAlpha=.73}
  for(let l of order)if(!side||l.s===-1)limb(l);
  if(side)c.restore();
  stamp(c,belly(side),...A,ang+(side?-.05:.022*sin(m.t*19)),r,r);
  for(let s of [-1,1]){
   let p=P(m.loc(55,s*12,-10));
   stamp(c,jaw(s),...p,ang+(side?.51:.09*s),r*1.11,r);
  }
  stamp(c,thorax(side),...B,ang,r,r);
  if(side){
   for(let l of order)if(l.s===1)limb(l)
  }
 }

 function overhead(c,m){
  c.save();c.translate(door.x,door.y);c.rotate(door.a);
  let a=m.a,d=cos(a)-.64*sin(a),mx=-133+133*d;
  c.save();c.globalAlpha=go(.0,.046,a);stamp(c,shaft(),0,0);c.restore();
  c.save();
  if(m.t<.84){
    // Soil beyond the mouth occludes the body below ground.
    edge(c,1);
    if(m.t>.205){
     let x=mix(71,-136,go(.21,.77,m.t)),b=mix(35,320,go(.21,.51,m.t));
     c.rect(x,-b,680,2*b)
    }c.clip()
  }
  spider(c,m,false);
  if(a<1.28){
   edge(c);fill(c,alpha('#030306',.88*(1-go(.02,.64,a))))
  }c.restore();
  if(a>.001){
   c.save();c.translate(mx+8*sin(a),10*sin(a));c.scale(max(.14,abs(d)),1);
   edge(c,3);fill(c,alpha('#0b0606',.4*min(1,4*a)));c.restore();
   c.save();c.translate(mx,0);c.scale(abs(d)<.042?.042:d,1);
   edge(c,1.6);fill(c,'#b59f8b','#34231d',1.6);stamp(c,flap(d<0),0,0);
   edge(c);fill(c,alpha('#0f0908',.53*sin(a)));c.restore()
  }
  c.restore()
 }
 function section(c,m,narrow){
  const L=sideX-133*sideScale;
  c.save();
  const g=go(0,1.24,m.a);
  c.beginPath();c.moveTo(L,groundY);c.bezierCurveTo(330,375,100,370,83,522);
  c.bezierCurveTo(57,662,270,671,425,628);c.bezierCurveTo(580,585,605,546,645,434);
  c.quadraticCurveTo(663,369,689,groundY);c.closePath();c.clip();
  aura(c,L+203,groundY,207+130*g,228+160*g,alpha('#fae0b7',g*.32));
  c.restore();
  spider(c,m,true);
  c.save();c.translate(L,groundY);c.scale(sideScale,.907);c.rotate(-m.a);
  stamp(c,sideLid(),0,0);c.restore()
  // Follow the visible edge of the door. Keep lettering clear of the animal.
  const u=L+174*sideScale*cos(m.a),v=groundY-158*sin(m.a)-7;
  function label(txt,x,y,tx,ty){
    c.save();c.font='600 32px "DejaVu Sans", sans-serif';c.textAlign='center';c.textBaseline='middle';
    if(narrow)c.font='600 44px "DejaVu Sans", sans-serif';
    const w=c.measureText(txt).width+48;
    stroke(c,'#172126bf',6,x,y,tx,ty);stroke(c,'#f7e1af',2.5,x,y,tx,ty);
    oval(c,tx,ty,8,8,'#ffe1a5',0,'#2c2519',3);
    c.beginPath();
    if(c.roundRect)c.roundRect(x-w/2,y-30,w,60,28);else c.rect(x-w/2,y-30,w,60);
    fill(c,'#07121cec','#c3d1c165',1.5);c.fillStyle='#fff4db';c.fillText(txt,x,y+2);c.restore()
  }
  label('Luke',narrow?857:760,narrow?100:81,u,v);label('Silke',narrow?857:841,561,603,531);
 }
 function paint(c,t,side=false,narrow=false){
  c.save();c.lineCap=c.lineJoin='round';c.drawImage(side?plates.burrow:plates.floor,0,0,W,H);
  if(side||t>.0461){
   let m=motion(t);
   if(side)section(c,m,narrow);else overhead(c,m)
  }
  c.restore()
 }
 function hit(x,y){
   let X=x-door.x,Y=y-door.y;
   return hypot((X*cos(door.a)+Y*sin(door.a))/152,(Y*cos(door.a)-X*sin(door.a))/137)<=1
 }
 function guide(c,level,cursor,miss,win){
  c.save();
  if(level>0||win){
   let r=win?148:level>1?169:234;
   c.save();c.translate(door.x,door.y);c.rotate(door.a);c.scale(1,.92);
   c.fillStyle=rad(c,0,0,2*r,'#06090800',[.45,'#06090800'],[.54,'#05071060'],'#03070c95');c.fillRect(-1100,-1100,2200,2200);
   if(win||level>1){
    c.setLineDash(win?[]:[7,11]);oval(c,0,0,r,r,null,0,'#0b1e20dd',7);
    oval(c,0,0,r,r,null,0,win?'#7dffdc':'#ffe7b1',3.4)
   }c.restore()
  }
  if(cursor){
   oval(c,...cursor,25,25,null,0,'#101214',7);
   oval(c,...cursor,25,25,null,0,'#f9e3b1',3.4);oval(c,...cursor,4,4,'#fff7dc')
  }else if(miss){oval(c,...miss,19,19,null,0,'#241d14',6);oval(c,...miss,19,19,null,0,'#ffdead',3)}
  c.restore()
 }
 return {paint,hit,guide,motion}

}
// User-initiated playback. Surface and section always use the same frame.
const root=document.getElementById('helle-trapdoor');
if(!root)return;
const q=x=>root.querySelector(x),btn=name=>q('[data-ht="'+name+'"]');
const sheet=q('canvas'),bg=q('.ht-floor'),message=q('#ht-message'),views=q('.ht-views'),tag=q('.ht-tag');
const scrubs=q('.ht-scrub'),range=q('input'),find=q('.ht-find');
const create=(w,h)=>{const v=document.createElement('canvas');v.width=w;v.height=h;return v};
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let side=false,found=false,success=false,hint=0,miss=null,cursor=null,playing=false,t=0;
let cachedWidth=0,art,ctx=sheet.getContext('2d'),frame=0,then=0,hold=0,loading;
const playingTime=6200;
const text=(el,s)=>{if(el.textContent!==s)el.textContent=s};
function render(){
 if(!art)return;
 const widthOnPage=cachedWidth||(cachedWidth=q('.ht-stage').clientWidth);
 let width=Math.round(Math.min(1944,Math.max(600,widthOnPage*Math.min(2.4,devicePixelRatio||1)))/3)*3;
 if(width!==sheet.width){sheet.width=width;sheet.height=width*2/3}
 ctx.setTransform(width/1080,0,0,width/1080,0,0);
 art.paint(ctx,t,side,widthOnPage<500);
 if(!found)art.guide(ctx,hint,cursor,miss,false);
 if(found&&!side&&t<.052)art.guide(ctx,0,null,null,true);
 tag.hidden=!(success&&!side&&t<.23);
 range.value=Math.round(1000*t);
 const pct=Math.round(100*t);
 range.setAttribute('aria-valuetext',pct+'%, '+(t<.058?'luka er lukket':t<.37?'luka åpner seg':t<.77?'Helle kommer ut':'Helle ved inngangen'))
}
function controls(){
 btn('top').setAttribute('aria-pressed',String(!side));btn('side').setAttribute('aria-pressed',String(side));
 find.hidden=found;scrubs.hidden=!found;
 text(btn('play'),playing?'Pause':t>=1?'Spill igjen':'Spill');
 text(q('[data-ht="hint"] span'),hint===0?'Hint':hint===1?'Nærmere':'Skjul hint');
 sheet.tabIndex=found?-1:0;sheet.setAttribute('role',found?'img':'button');
 sheet.setAttribute('aria-label',!found?'Finn den skjulte luka':side?'Helle sett fra siden. Hulen er kledd med silke, og luka er festet i den ene kanten.':'Helle løfter den skjulte luka. Vi ser henne ovenfra.');
 sheet.classList.toggle('ht-searching',!found);
 if(!found)text(message,miss?'Her var det bare jord. Prøv et annet sted!':hint===1?'Se rett til høyre for det lille gule bladet.':hint===2?'Ser du en buet kant inni ringen?':'Trykk der du tror luka er.');
 else if(side)text(message,t===0&&!playing?'Helle sitter rett under luka. Trykk på «Spill» for å se henne åpne den.':'Helle har kledd veggene med silke helt opp til luka.');
 else if(t===1)text(message,'Der er hun! Velg «Fra siden» for å se ned i hulen.');
 else if(success)text(message,'Du fant den! Prøv å bytte mellom «Fra siden» og «Ovenfra».');
 else text(message,'Dra i skyveknappen og se hva Helle gjør med beina.');
}
function stop(){cancelAnimationFrame(frame);playing=false;then=0;hold=0}
function pause(){stop();controls()}
function tick(now){
 if(!playing)return;
 if(!then)then=now;
 const d=Math.max(0,now-then);then=now;
 if(hold>0){hold-=d;frame=requestAnimationFrame(tick);return}
 else t=Math.min(1,t+d/playingTime);
 render();if(t<1)frame=requestAnimationFrame(tick);else pause()
}
function play(delay=0){
 stop();if(t===1)t=0;
 hold=delay;playing=true;controls();render();then=performance.now();frame=requestAnimationFrame(tick)
}
function reveal(right,keyboard){
 if(found)return;
 found=true;success=right;cursor=null;miss=null;
 if(reduced.matches){t=1;controls();render()}else play(550);
 if(keyboard)btn('play').focus({preventScroll:true})
}
function chooseSpot(x,y,keys){
 if(art.hit(x,y))reveal(true,keys);
 else {miss=[x,y];controls();render()}
}
sheet.addEventListener('click',e=>{
 if(found||!art)return;
 if(!e.detail){if(!cursor)cursor=[540,360];chooseSpot(...cursor,true);return}
 const r=sheet.getBoundingClientRect();cursor=null;
 chooseSpot((e.clientX-r.left)*1080/r.width,(e.clientY-r.top)*720/r.height,false)
});
sheet.addEventListener('keydown',e=>{
 if(found||!art)return;
 const dir={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowDown:[0,1],ArrowUp:[0,-1]}[e.key];
 if(!dir&&e.key!=='Enter'&&e.key!==' ')return;
 e.preventDefault();cursor=cursor||[785,405];
 if(dir){cursor=cursor.map((x,i)=>Math.max(23,Math.min(i?697:1057,x+dir[i]*(e.shiftKey?12:51))));miss=null;controls();render()}
 else chooseSpot(...cursor,true)
});
sheet.addEventListener('focus',()=>{if(sheet.matches(':focus-visible')&&!found){cursor=[785,405];render()}});
sheet.addEventListener('blur',()=>{cursor=null;render()});
btn('hint').onclick=()=>{hint=(hint+1)%3;miss=null;controls();render()};
btn('reveal').onclick=e=>reveal(false,e.detail===0);
btn('play').onclick=()=>{if(playing)pause();else play()};
btn('reset').onclick=e=>{
 stop();side=found=success=false;hint=t=0;miss=cursor=null;controls();render();
 if(!e.detail)sheet.focus({preventScroll:true})
};
range.oninput=()=>{stop();t=Number(range.value)/1000;controls();render()};
function switchView(b){side=b;found=true;cursor=miss=null;controls();render()}
btn('side').onclick=()=>switchView(true);
btn('top').onclick=()=>{if(side)switchView(false)};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)pause()});
reduced.addEventListener?.('change',()=>{if(playing)pause()});
// The original footage is local to this page.
const dialog=q('dialog'),movie=q('video'),clipline=q('.ht-clipline');
let slow=false,stopped=false,session=0;
const cutStart=3.68,cutEnd=5.08;
function videoLabel(){
 text(clipline,slow?'Fangsten · Kvart fart · Uten lyd':'Hele filmen · 12 sekunder · Uten lyd');
 btn('normal').setAttribute('aria-pressed',String(!slow));btn('quarter').setAttribute('aria-pressed',String(slow));
}
function startClip(slower){
 pause();if(!dialog.open)dialog.showModal();
 const seq=++session;
 slow=slower;stopped=false;videoLabel();movie.pause();
 const run=()=>{
  if(seq!==session||!dialog.open)return;
  movie.currentTime=slow?cutStart:0;movie.playbackRate=slow?.25:1;
  movie.play().catch(()=>{if(seq===session)text(clipline,'Trykk på avspillingsknappen i filmen.')})
 };
 if(movie.readyState>=1)run();
 else{movie.addEventListener('loadedmetadata',run,{once:true});movie.load()}
}
movie.addEventListener('timeupdate',()=>{
 if(slow&&!stopped&&movie.currentTime>=cutEnd){movie.pause();stopped=true;text(clipline,'Velg «Fangsten i sakte film» for å se det en gang til.')}
});
movie.addEventListener('play',()=>{if(slow&&stopped){stopped=false;movie.currentTime=cutStart;movie.playbackRate=.25;videoLabel()}});
movie.addEventListener('error',()=>{if(dialog.open)text(clipline,'Filmen kunne ikke spilles av. Prøv å åpne den igjen.')});
dialog.addEventListener('close',()=>{session++;movie.pause();movie.playbackRate=1});
dialog.addEventListener('click',e=>{if(e.target===dialog&&e.clientX>=0){let box=dialog.getBoundingClientRect();if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)dialog.close()}});
btn('close').onclick=()=>dialog.close();
for(let k of ['watch','slow','normal','quarter'])btn(k).onclick=()=>startClip(k==='slow'||k==='quarter');
if(typeof dialog.showModal==='function'){btn('watch').hidden=btn('slow').hidden=false}
function mount(){
 if(loading||!ctx)return;loading=true;
 const pieces=new Image();pieces.src='assets/learn/helle-details.webp?v=d8a7a96f77';
 const burrow=new Image();burrow.src='assets/learn/helle-burrow.webp?v=0b0fcd1b3f';bg.loading='eager';
 Promise.all([bg.decode(),burrow.decode(),pieces.decode()]).then(()=>{
   art=workshop(create,{floor:bg,burrow,pieces});render();controls();sheet.hidden=views.hidden=false;bg.hidden=true;
   const size=()=>{cachedWidth=0;render()};
   if('ResizeObserver' in window)new ResizeObserver(size).observe(q('.ht-stage'));
   else window.addEventListener('resize',size)
 }).catch(()=>{text(message,'Tegningen kunne ikke lastes inn. Du kan fortsatt se filmen av Helle.')})
}
if('IntersectionObserver' in window){
 const io=new IntersectionObserver(rows=>{for(let e of rows){if(e.isIntersecting)mount();else if(playing)pause()}},{rootMargin:'340px'});io.observe(root)
}else mount();

})();
    },
    pusten(){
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
    label(c,'Fremre par',205,391,teal,small,[399,381]);
    label(c,'Bakre par',813,493,teal,small,[614,465])
   }else if(z>.75)label(c,'Åpning',540,556,gold,small,[500,360]);
   else if(hint&&!reveal)label(c,'Bakkropp',800,535,gold,small,[633,499])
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
       label(c,'Åpning',390,612,gold,small,[180,536]);
       label(c,'Luftrom',183,83,sky,small,[201,311])
     }
   }else if(labels){
     let [x,y,w,d]=sheets[0];
     label(c,'Lamell',small?652:777,65,teal,small,[x+w*.53,y-18]);
     label(c,'Luft',143,330,sky,small,[405,mid-4]);
     if(v>.65){
      let [x,y]=sheets[5];label(c,'Hemolymfe',675,638,teal,small,[x+149,y+1])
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
     label(c,'Luft',500,72,sky,small);
     label(c,'Hemolymfe',500,626,teal,small);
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
    [chapter.textContent,heading.textContent,explain.textContent,'','Hint','Vis meg',
      'Tarantellen sett nedenfra, med hodet øverst. Velg «Vis meg» for å finne alle fire boklungene.'],
    ['Inni ei boklunge','Gjennom en liten sprekk',
      'Lufta kommer inn gjennom en smal åpning. Derfra kommer den videre inn mellom «sidene» i boklunga.',
      'Følg de blå prikkene. De viser veien lufta kan ta.','Tilbake','Skill sidene',
      'En åpning under et lite lokk. Vi ser fra siden hvordan lufta kommer inn mellom lagene.'],
    ['Lamellene','Hvorfor heter det boklunger?',
      'Hver «side» er et tynt, hult lag. Det kalles en lamell. Inni strømmer hemolymfe, edderkoppens svar på blod. Mellom sidene er det luft.',
      'Dra i skyveknappen for å spre sidene i tegningen. Inni edderkoppen ligger de tett sammen.','Tilbake','Følg gassene',
      'Seks tynne lag med luft mellom og hemolymfe inni. Du kan endre avstanden i tegningen med skyveknappen.'],
    ['Gjennom veggen','Hvor blir det av oksygenet?',
      'Oksygen går gjennom den tynne veggen fra lufta og inn i hemolymfen. Karbondioksid går motsatt vei.',
      'De gule parene viser oksygen. De røde gruppene på tre viser karbondioksid.','Tilbake','Start på nytt',
      'Oksygen går fra lufta øverst til hemolymfen nederst. Karbondioksid går fra hemolymfen og ut i lufta.']
  ];
  const discovered=['Sett nedenfra','Fire boklunger!',
    'De lyse flekkene er små lokk. Lufta kommer inn gjennom en smal sprekk langs bakkanten av hvert lokk. Bak hvert lokk ligger ei boklunge.',
    'Trykk på det lokket du vil se nærmere på.','Prøv igjen','Se nærmere',
    'Fire lyse lokk på undersiden av bakkroppen. Langs bakkanten av hvert lokk er det en smal åpning.'];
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
    const action=playing?'Pause':view.t>=1?'Spill igjen':'Spill';
    motion.setAttribute('aria-label',action==='Pause'?'Sett på pause':(action==='Spill igjen'?'Spill på nytt':'Spill av')+(tour?' · alle trinn':' · dette trinnet'));
    motion.title=action;
    motion.querySelector('path').setAttribute('d',playing?'M5 3h5v18H5zM14 3h5v18h-5z':'M6 3 21 12 6 21Z');
  }
  function describe(announce=true){
    const i=view.scene,found=i===0&&view.reveal;
    const copy=found?[...discovered]:[...content[i]];
    if(found&&hit)copy[1]='Du fant ei boklunge!';
    if(i===0&&!found&&view.hint){
      copy[1]=view.wrong?'Prøv på bakkroppen':'Her er et hint';
      copy[2]='Se etter fire lyse flekker på undersiden av bakkroppen. Ser du en mørk sprekk langs kanten av en av dem?';
      copy[4]='Skjul hint';
    }
    if(i===3&&view.mode!=='both'){
      const o=view.mode==='o2';
      if(!o)copy[1]='Hvordan slipper karbondioksidet ut?';
      copy[3]=o?'De gule parene viser oksygen på vei fra lufta inn i hemolymfen.':'De røde gruppene viser karbondioksid på vei ut i lufta.';
      copy[6]=copy[3];
    }
    chapter.textContent=copy[0];heading.textContent=copy[1];explain.textContent=copy[2];
    tip.textContent=copy[3];tip.hidden=!copy[3];prev.textContent=copy[4];go.querySelector('span').textContent=copy[5];
    canvas.setAttribute('aria-label',copy[6]);
    canvas.classList.toggle('br-pick',i===0);
    nav.forEach((b,n)=>n===i?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'));
    gasGroup.hidden=i!==3;gases.forEach(b=>b.setAttribute('aria-pressed',String(view.mode===b.dataset.gas)));
    film.hidden=tour||i!==0;playback.hidden=!film.hidden;
    bar.textContent=i===2?'Avstand':tour?'Trinn '+(i+1)+' av 4':'Avspilling';
    slider.setAttribute('aria-label',i===2?'Avstand':'Hvor langt har du kommet?');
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
        tour=false;play(false);bar.textContent=view.scene===2?'Avstand':'Avspilling';return;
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
    const name=open?'Lukk den store tegningen':'Forstørr tegningen';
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
(() => {
  const lung = document.querySelector('#book-lung');
  if (!lung) return;
  const key = lung.querySelector('.lung-key');
  const steps = [...lung.querySelectorAll('[data-step]')];
  const buttons = steps.map((step, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = (index + 1) + ' · ' + step.querySelector('strong').textContent;
    button.addEventListener('click', () => select(index));
    key.append(button);
    return button;
  });
  const select = index => {
    lung.dataset.show = steps[index].dataset.step;
    steps.forEach((step, number) => {
      step.hidden = number !== index;
      buttons[number].setAttribute('aria-pressed', String(index === number));
    });
  };
  // The diagram and its keyboard controls share the same three steps.
  lung.querySelectorAll('[data-region]').forEach(region => {
    const index = steps.findIndex(step => step.dataset.step === region.dataset.region);
    if (index >= 0) region.addEventListener('click', () => select(index));
  });
  select(0);
  key.hidden = false;
})();
    },
    maten(){
(function(){
'use strict';
function workshop(plates){
 'use strict';
 const pi=Math.PI,tau=2*pi,{sin,cos,abs,min,max,sqrt,atan2,hypot,pow}=Math;
 const sat=x=>max(0,min(1,x)),mix=(a,b,x)=>a+(b-a)*x;
 const go=(a,b,x)=>{x=sat((x-a)/(b-a));return x*x*(3-2*x)};
 const vMix=(p,q,u)=>p.map((x,i)=>mix(x,q[i],u));
 const add=(p,q)=>p.map((n,i)=>n+q[i]),delta=(p,q)=>q.map((n,i)=>n-p[i]);
 const scale=(p,k)=>p.map(n=>n*k),unit=p=>scale(p,1/(hypot(...p)||1)),v=(x=0,y=0,z=0)=>[x,y,z];
 let seed=164939;
 function R(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 const choose=a=>a[Math.floor(R()*a.length)];
 const W=1080,H=720,alpha=(color,a)=>color+('0'+Math.round(255*sat(a)).toString(16)).slice(-2);
 function gradient(g,cols){
   cols.forEach((color,i)=>Array.isArray(color)?g.addColorStop(...color):g.addColorStop(i/(cols.length-1),color));return g
 }
 const lin=(c,x,y,u,v,...cols)=>gradient(c.createLinearGradient(x,y,u,v),cols);
 const rad=(c,x,y,r,...cols)=>gradient(c.createRadialGradient(x,y,0,x,y,r),cols);
 function fill(c,color,stroke,width=1){
   if(color){c.fillStyle=color;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}
 }
 function oval(c,x,y,rx,ry,color,rot=0,stroke,w){
   c.beginPath();c.ellipse(x,y,rx,ry,rot,0,tau);fill(c,color,stroke,w)
 }
 function stroke(c,color,w,...p){
   c.beginPath();c.moveTo(p[0],p[1]);
   if(p.length===6)c.quadraticCurveTo(...p.slice(2));
   else if(p.length===8)c.bezierCurveTo(...p.slice(2));
   else c.lineTo(p[2],p[3]);
   fill(c,null,color,w)
 }
 function aura(c,x,y,rx,ry,color){
   c.save();c.translate(x,y);c.scale(rx,ry);c.fillStyle=rad(c,0,0,1,color,'#00000000');c.fillRect(-1,-1,2,2);c.restore()
 }

// All geometry is in the 1080 × 720 plate coordinate system.
const amber='#ffcb6f',venom='#ff8e79',mint='#63f2d7',white='#f7f4ea';
function mark(c,x,y,col,r=8){
 aura(c,x,y,r*3,r*3,alpha(col,.68));oval(c,x,y,r,r,col,0,'#0a1017',2.7);oval(c,x-2,y-2,r*.34,r*.34,'#fffeed')
}
function label(c,word,x,y,px,py,col,small,align=0){
 c.save();const size=small?39:29,h=small?64:55;
 c.font='600 '+size+'px system-ui,"DejaVu Sans",sans-serif';
 const w=c.measureText(word).width+44;
 const l=max(16,min(W-w-16,x-(align+1)*w*.5)),xl=max(l+32,min(l+w-32,px)),yv=y+(py>y?h*.5:-h*.5);
 for(let i=0;i<2;i++){
  c.strokeStyle=i?col:'#04101bdd';c.lineWidth=i?3:8;c.beginPath();
  c.moveTo(xl,yv);c.lineTo(xl,mix(yv,py,.49));c.lineTo(px,py);c.stroke();
 }
 mark(c,px,py,col,small?11:8);
 c.beginPath();c.roundRect(l,y-h/2,w,h,h*.37);fill(c,'#04111df5',alpha(col,.8),1.9);
 c.textAlign='center';c.textBaseline='middle';c.fillStyle=col;c.fillText(word,l+w/2,y+1);
 c.restore()
}
function curve(p,u) {
 const q=vMix(p[0],p[1],u),r=vMix(p[1],p[2],u),s=vMix(p[2],p[3],u);
 return vMix(vMix(q,r,u),vMix(r,s,u),u)
}
function tube(c,p,w,color){
 stroke(c,color,w,...p[0],...p[1],...p[2],...p[3])
}
function beam(c,pts,col,period,r=6,dir=1,gloss=true) {
 const u=dir<0?1-period:period;
 for(let j=9;j>=0;j--){
  const q=u-dir*j*.013;
  if(q<0||q>1)continue;
  const [x,y]=curve(pts,q);
  const a=1-j/10;oval(c,x,y,r*a,r*a,alpha(col,a))
 }
 if(u>=0&&u<=1){
  const [x,y]=curve(pts,u);
  aura(c,x,y,r*3.7,r*3.7,alpha(col,.51));
  oval(c,x,y,r,r,col);
  if(gloss)oval(c,x-1,y-1,r*.53,r*.5,'#fffbe6')
 }
}
function gland(c,show,time){
 c.save();c.globalAlpha*=show;
 aura(c,382,201,118,181,'#ff501b6d');
 c.beginPath();c.moveTo(377,294);c.bezierCurveTo(342,263,309,172,338,112);
 c.bezierCurveTo(364,61,429,83,436,151);c.bezierCurveTo(444,225,400,267,383,294);
 c.closePath();fill(c,rad(c,377,149,126,'#ffa37a','#e15743','#852623','#46171c'),'#ffc0a7',4);
 c.save();c.clip();
 for(let i=0;i<21;i++){
  let x=324+i*6.3;
  stroke(c,'#ffceb145',1.9,x,76,x-21,135,x+3,201,376,286)
 }
 c.restore();
 stroke(c,'#ffe8beaa',6,360,111,334,137,346,177);
 const p=[[384,192],[393,247],[375,282],[378,335]];
 tube(c,p,15,'#4b1a1a');tube(c,p,8,venom);
 if(time>0&&time<1.2)beam(c,p,venom,time,10);
 c.restore()
}
function fang(c,closure,show,t){
 c.save();c.translate(378,318);c.scale(1,.66+.34*closure);c.rotate(.087+.082*(1-closure));
 c.beginPath();c.moveTo(-49,-2);c.bezierCurveTo(-55,63,-42,153,51,223);
 c.bezierCurveTo(30,170,16,94,42,13);c.bezierCurveTo(43,-17,-46,-27,-49,-2);
 fill(c,lin(c,-47,69,32,50,'#251719','#ac6947','#6e3020','#321914','#140e13','#080b10','#302421'),'#180e10',3.8);
 c.save();c.clip();
 c.fillStyle=lin(c,-50,-10,-30,142,'#ff9c494a','#490c000a','#090d15c2','#070910ea');c.fillRect(-95,-45,209,300);
 for(let i=0;i<17;i++){
   let x=-46+i*6.6;stroke(c,alpha('#f9b98b',.044+.19*(cos(.5*i)**4)),1.4,x,-16,x-15,91,14,172,58,227)
 }
 c.restore();
 stroke(c,'#c2b4ac9c',3.5,-41,10,-51,91,3,178,45,216);
 stroke(c,'#ffedcd8b',4.1,-30,6,-32,24,-32,35);
 stroke(c,'#ffedd477',2.4,30,18,18,56,25,104);
 stroke(c,'#ffe9cb9e',1.8,39,196,45,215,51,223);
 const duct=[[0,6],[-13,71],[8,153],[36,201]];
 c.globalAlpha*=show;
 tube(c,duct,13,'#4e211b');tube(c,duct,6.7,venom);
 if(t>0)for(let i=0;i<3;i++)beam(c,duct,venom,t-i*.45,7.8);
 oval(c,36,201,5.5,8,venom,-.41);
 c.restore()
}
function windowPath(c){
 c.beginPath();c.moveTo(329,521);c.bezierCurveTo(395,519,531,545,708,486);
 c.bezierCurveTo(777,465,784,515,732,537);c.bezierCurveTo(614,585,362,600,324,562);
 c.quadraticCurveTo(291,544,329,521);c.closePath()
}
function digestive(c,t,lift){
 const open=go(.01,.14,t);
 c.save();c.globalAlpha=open;c.translate(0,lift);windowPath(c);
 fill(c,lin(c,0,493,12,577,'#512316','#743e21','#4d2514','#281b19'),'#ffdc91',4);
 c.save();c.clip();
 let change=go(.22,.88,t);
 c.globalAlpha*=change;c.fillStyle=lin(c,0,520,23,589,'#ffa131','#e5892c','#ad5520','#724222');c.fillRect(292,484,498,115);
 c.globalAlpha=open;seed=76522;
 for(let j=0;j<155;j++){
   const u=R(),x=320+u*425,dy=R()*79-38;
   let a=R()*tau,y=551-42*u*u+16*sin(u*pi)+dy;
   let f=go(.13+.46*abs(u-.5)+.24*R(),1,t);
   let q=x+f*(17*sin(a+t*tau*1.3)+15*cos(3*u*pi));
   y+=f*9*cos(t*9+a);
   const radius=(6+R()*12)*(1-.88*f);
   const col=choose(['#e69c42','#ffd985','#e6bb6d','#ac6933','#db8635']);
   oval(c,q,y,radius,radius*.72,col,a,'#5f351f8c',1);
   oval(c,q-radius*.27,y-radius*.35,radius*.35,radius*.13,'#ffefb28f',a)
 }
 for(let side of [-1,1]){
   const p=[[540,542],[side*52+540,545],[540+side*102,545],[540+side*150,side===1?517:551]];
   for(let j=0;j<3;j++) beam(c,p,mint,(t-.279)*4.65-j,6)
 }
 c.restore();windowPath(c);fill(c,null,'#ffe0a0a3',2);c.restore()
 const flow=[[540,321],[527,395],[557,453+lift],[540,543+lift]];
 c.save();c.globalAlpha=open;
 tube(c,flow,31,'#001a20d4');tube(c,flow,18,'#3ae3d77a');
 for(let i=0;i<10;i++){
  let u=(t-.05)*4.15-i*.32;
  beam(c,flow,mint,u,9.8)
 }
 for(let j=0;j<3;j++){
  let z=389+j*35;
  stroke(c,'#ccfff0',3.8,530,z-6,540,z+3);stroke(c,'#ccfff0',3.8,540,z+3,551,z-7)
 }
 mark(c,540,323,mint,9);c.restore()
}
function front(c,k,t,small,labels,answer){
 c.drawImage(plates.jaws,0,0,W,H);
 const closure=k===0?.2:k===1?go(.1,.345,t):1;
 const lift=k===0?6:k===1?8*(1-closure):-(16+go(0,.23,t)*13);
 c.drawImage(plates.larva,0,lift,W,H);
 if(k===2)digestive(c,t,lift);
 const visible=k===1?go(.28,.46,t):0;
 for(let i=0;i<2;i++){
  c.save();if(i){c.translate(W,0);c.scale(-1,1)}else c.translate(0,3);
  if(i===0&&visible)gland(c,visible,(t-.42)*8);
  fang(c,closure,i===0?visible:0,(t-.535)*6.25);
  c.restore()
 }
 if(k===1&&t>.65){
  const q=go(.65,.93,t);aura(c,397,524,16+82*q,11+37*q,alpha('#f96548',q*.76));
  for(let j=0;j<13;j++){
   const a=j*2.4,u=go(.66+.009*j,.87+.009*j,t);
   const x=397+u*(9+j*3.36)*cos(a),y=524+u*(7+j*2)*sin(a);
   oval(c,x,y,4*u,4*u,'#ffc09a')
  }
 }
 if(k===0){
  const ends=[[361,432],[540,322]],starts=[[212,411],[856,238]];
  for(let i=0;i<2;i++){
   const [x,y]=starts[i],[px,py]=ends[i],col=(answer===1&&i===0)?venom:(answer===2&&i===1)?mint:'#fffae6';
   for(let j=0;j<2;j++){
    c.beginPath();c.moveTo(x,y);c.lineTo(mix(x,px,.49),y);c.lineTo(px,py);
    fill(c,null,j?col:'#02101aec',j?3.7:9.2)
   }
   oval(c,px,py,22,22,'#08142177',0,'#060f18',7);
   oval(c,px,py,22,22,null,0,col,3.4);mark(c,px,py,col,9)
  }
 }else if(labels){
  if(k===1){
   if(t>.31)label(c,'Giftkjertel',26,80,393,170,venom,small,-1);
   if(t<.49)label(c,'Giftklo',1011,403,715,383,white,small,1);
   else label(c,'Giftkanal',1011,399,375,435,venom,small,1);
   if(t>.68)label(c,'Liten åpning',436,653,397,524,venom,small)
  }else{
   label(c,'Munn',1044,213,540,322,mint,small,1);
   if(t>.1)label(c,'Fordøyelsesvæske',24,399,540,414,mint,small,-1);
   if(t>.15)label(c,t<.7?'Bytte':'Flytende mat',626,650,618,512,amber,small)
  }
 }
}

// The same mouth, oesophagus and waist landmarks as the internal anatomy diagram.
const before=[[181,389],[191,363],[203,356],[229,351]];
const throat=[[229,351],[253,346],[272,345],[293,346]];
const stomach=[[293,346],[311,344],[351,343],[375,349]];
const after=[[375,349],[418,358],[439,388],[477,390]];
const waist=[[477,390],[527,392],[531,315],[687,319]];
const gut=[[687,319],[817,314],[894,347],[933,389]];
const end=[[933,389],[958,397],[966,406],[977,409]];
const branches=[
 [[571,343],[581,314],[580,282],[608,259]],
 [[639,320],[665,301],[626,249],[666,222]],
 [[685,319],[728,299],[690,242],[754,226]],
 [[736,320],[783,299],[774,260],[812,251]],
 [[803,328],[852,324],[846,295],[890,301]],
 [[863,347],[885,348],[886,331],[918,338]],
 [[583,338],[580,373],[614,373],[601,406]],
 [[657,320],[625,360],[690,381],[663,402]],
 [[717,320],[720,370],[762,360],[749,433]],
 [[774,323],[780,373],[852,379],[819,432]],
 [[848,340],[867,382],[913,375],[897,413]]
];
const routes=[before,throat,after,waist,gut,end];
function pipes(c){
 seed=404;
 for(let i=0;i<branches.length;i++){
  const p=branches[i],d=i<6?-1:1;
  for(let j=0;j<5;j++){
   const o=curve(p,.26+j*.155);
   const u=j%2?-1:1,x=o[0]+u*(16+R()*13),y=o[1]+d*(13+R()*14);
   stroke(c,'#663f25',8,...o,x,o[1],x,y);stroke(c,'#c18b4e',3.3,...o,x,o[1],x,y);
   oval(c,x,y,4,7,'#936342',u*.2,'#ffc2719c',1)
  }
  tube(c,p,15,'#291a17');tube(c,p,10,'#a16739');tube(c,p,4,'#d59d58')
 }
 for(let i=0;i<routes.length;i++){
  const p=routes[i],w=i<2?14:i===5?13:21;
  tube(c,p,w+8,'#1b1013');tube(c,p,w+3,'#f4c782');tube(c,p,w,'#91542f');tube(c,p,w*.65,'#472818')
 }
 oval(c,180,389,12,9,'#482312',-.81,'#ffd783',3);
}
function pump(c,opened){
 const y=342-35*opened,bot=353+18*opened;
 for(let i=0;i<6;i++){
  const u=i/5,x=307+u*56;
  stroke(c,'#804e38',8,x-9+17*u,288+u*21,x,y+5+8*(u-.5)**2);
  stroke(c,'#c68a75',3,x-9+17*u,288+u*21,x,y+5+8*(u-.5)**2);
 }
 c.beginPath();c.moveTo(288,345);
 c.bezierCurveTo(302,y,316,y-8,331,y-8);c.bezierCurveTo(359,y-9,370,y+10,380,348);
 c.bezierCurveTo(360,bot,315,bot+5,288,345);
 fill(c,lin(c,327,y,331,bot,'#64311c','#cf7837','#66341a'),'#311819',12);
 fill(c,null,'#ffd386',5);c.save();c.clip();
 c.fillStyle=lin(c,315,y,330,bot,'#ffb857','#ffdb83','#d9943d');
 c.fillRect(288,346-opened*31,102,44+31*opened);
 stroke(c,'#ffffd5ac',4,302,343,322,y+6,342,y+3,357,y+10);
 c.restore()
}
function lateral(c,t,small,labels){
 c.drawImage(plates.section,0,0,W,H);
 // Schematic meal, held beneath the opening.
 c.save();c.translate(176,439);c.rotate(-.16);c.scale(.23,.23);
 c.drawImage(plates.larva,-533,-544,W,H);c.restore();
 const take=[[182,434],[165,416],[181,411],[181,389]];
 tube(c,take,12,'#c48240');
 pipes(c);
 const ticks=3*t,a=ticks%1,open=go(.01,.45,a)*(1-go(.49,.78,a));
 pump(c,open);
 for(let i=0;i<3;i++){
  let u=ticks-i;
  if(u<0||u>2)continue;
  for(let j=0;j<3;j++){
   let k=u-.046*j;
   beam(c,take,amber,k/.1,j===0?9:6);
   beam(c,before,amber,(k-.1)/.135,8);
   beam(c,throat,amber,(k-.235)/.105,7);
   beam(c,stomach,amber,(k-.34)/.222,9);
   beam(c,after,amber,(k-.562)/.169,9);
   beam(c,waist,amber,(k-.731)/.255,9);
   const along=(k-.986)/.306;
   if(along<.85){
    c.save();c.globalAlpha=1-go(.73,.85,along);
    beam(c,gut,amber,along,9);c.restore()
   }
   // The highlighted path stops at the midgut branches.

  }
  for(let j=0;j<branches.length;j++){
   let start=.88+((j<6?j:j-6)*.058);
   const phase=(u-start)*3.6;
   beam(c,branches[j],amber,phase,6.3);
   if(phase>=.9){
    const [bx,by]=branches[j][3],glow=go(.9,1.15,phase)*(1-go(1.17,2.62,phase));
    aura(c,bx,by,23,23,alpha(amber,.42*glow))
   }
  }
 }
 // Directional marks distinguish food coming in from fluid going out.
 for(const [p,u] of [[before,.701],[throat,.52],[after,.64],[waist,.33],[gut,.43]]){
   let o=curve(p,u),d=unit(delta(o,curve(p,u+.02)));
   c.save();c.translate(...o);c.rotate(atan2(d[1],d[0]));
   stroke(c,'#ffeac1',3.2,-5,-8,3,0);stroke(c,'#ffeac1',3.2,-5,8,3,0);c.restore()
 }
 if(labels){
  label(c,'Munn',24,651,183,388,amber,small,-1);
  label(c,'Sugemage',249,95,330,343-15*open,amber,small);
  label(c,'Midttarm',949,97,784,323,amber,small);
  label(c,'Midje',527,650,478,390,white,small)
 }
}
function paint(c,k,t,small=false,labels=true,answer=0){
 c.save();c.lineCap=c.lineJoin='round';c.imageSmoothingEnabled=true;
 if(k===3)lateral(c,t,small,labels);
 else front(c,k,t,small,labels,answer);
 c.restore()
}
return {paint}

}
const root=document.getElementById('how-tarantulas-eat');
if(!root)return;
const q=selector=>root.querySelector(selector),all=selector=>Array.from(root.querySelectorAll(selector)),ctrl=name=>q('[data-meal="'+name+'"]');
const region=q('.meal-interactive'),panel=q('.meal-plate'),bar=q('.meal-index'),canvas=q('canvas'),context=canvas.getContext('2d');
if(!context)return;
const play=ctrl('play'),range=q('input'),feedback=q('.meal-feedback'),films=all('video'),setText=(node,value)=>{if(node.textContent!==value)node.textContent=value};
const options=all('[data-site]'),chapters=all('.meal-chapter'),steps=all('[data-chapter]');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const pathPlay='M6 4 20 12 6 20Z',pathPause='M6 4H9V20H6ZM15 4H18V20H15Z';
const next=['Se bittet','Hva løser opp maten?','Følg maten','Tilbake til fangsten'];
const descriptions=[
 'Munndelene sett forfra. A peker på ei giftklo. B peker på åpningen bak klørne.',
 'Begge klørne beveger seg ned. En kanal leder giften til en liten åpning nær spissen.',
 'Væske fra munnen bak klørne løser opp maten inni melormen.',
 'Sett fra siden. Maten går fra munnen til sugemagen og videre gjennom den smale midjen.'
];
const duration=[0,6800,8200,12000];
const opening=[0,.53,.47,.49];
let art,chapter=0,choice=0,position=0,labels=true,playing=false,frame=0,stamp=0,width=0;
const message=()=>{
 if(chapter===1)return position<.32?'Begge giftklørne beveger seg ned samtidig.':position<.69?'Giften går fra kjertelen og ned i en tynn kanal i kloa.':'Giften kommer ut av en liten åpning nær spissen.';
 if(chapter===2)return position<.26?'Det kommer væske ut av munnen.':position<.75?'Enzymer i væsken løser opp maten inni melormen.':'Nå kan Helle suge i seg den flytende maten.';
 if(chapter===3)return position===1?'Fordøyelsen fortsetter i midttarmen.':(position*3)%1<.48?'Sugemagen utvider seg og suger inn mat.':'Pumpa trekker seg sammen og skyver maten videre.';
 return ''
};
function draw(){
 if(!art)return;
 const size=width||(width=panel.clientWidth||660);
 const px=Math.round(Math.max(600,Math.min(size*Math.min(2.6,window.devicePixelRatio||1),1620))/3)*3;
 if(px!==canvas.width){canvas.width=px;canvas.height=px*2/3}
 context.setTransform(px/1080,0,0,px/1080,0,0);
 art.paint(context,chapter,position,size<495,labels,choice);
 if(chapter){
  const info=message();
  if(!range.matches(':active'))range.value=Math.round(position*1000);
  range.setAttribute('aria-valuetext',Math.round(position*100)+'%. '+info);
  setText(q('.meal-caption'),info)
 }
}
function playLabel(){
 setText(play.querySelector('span'),playing?'Pause':position>=1?'Spill igjen':'Spill');
 play.querySelector('path').setAttribute('d',playing?pathPause:pathPlay)
}
function pause(){
 cancelAnimationFrame(frame);playing=false;stamp=0;playLabel()
}
function stopAll(){pause();for(const film of films)if(!film.paused)film.pause()}
function tick(now){
 if(!playing)return;
 if(!stamp)stamp=now;
 if(now-stamp>=1000/32){
   position=Math.min(1,position+(now-stamp)/duration[chapter]);
   stamp=now;draw();
   if(position===1){pause();return}
 }
 frame=requestAnimationFrame(tick)
}
function start(){
 if(!chapter)return;
 stopAll();if(position>=1)position=0;
 playing=true;draw();playLabel();frame=requestAnimationFrame(tick)
}
function go(ch,fromPager=false){
 stopAll();chapter=ch;position=0;
 chapters[0].classList.remove('meal-watching');
 if(ch===0)clearAnswer();
 steps.forEach((b,i)=>{
  if(i===ch)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');
  chapters[i].hidden=i!==ch;
 });
 q('.meal-console').hidden=!ch;
 q('.meal-quiz').hidden=!!ch;
 q('.meal-pins').hidden=!!ch;
 ctrl('back').hidden=!ch;
 setText(ctrl('next').querySelector('span'),next[ch]);
 canvas.setAttribute('aria-label',descriptions[ch]);
 if(ch&&motion.matches)position=opening[ch];
 draw();playLabel();
 if(fromPager){
  steps[ch].focus({preventScroll:true});
  if(bar.getBoundingClientRect().top<0)bar.scrollIntoView({block:'start',behavior:'instant'})
 }
 if(ch&&!motion.matches)start();
 setText(q('.meal-sr'),'Trinn '+(ch+1)+' av 4. '+descriptions[ch])
}
function clearAnswer(){
 choice=0;feedback.removeAttribute('data-choice');
 setText(feedback,'Trykk på A eller B for å finne det ut.');
 options.forEach(b=>b.setAttribute('aria-pressed','false'))
}
function chooseSite(n){
 if(chapter!==0)return;
 choice=n;
 feedback.dataset.choice=String(n);
 options.forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.site)===n)));
 setText(feedback,n===1?'Her kommer giften ut. Prøv B for å finne munnen.':'Helt riktig! Munnen er gjemt rett bak giftklørne. Her kommer maten inn.');
 draw()
}
options.forEach(b=>b.addEventListener('click',()=>chooseSite(Number(b.dataset.site))));
canvas.addEventListener('click',e=>{
 if(chapter)return;
 const b=canvas.getBoundingClientRect(),x=(e.clientX-b.left)*1080/b.width,y=(e.clientY-b.top)*720/b.height;
 if(Math.hypot(x-540,y-322)<97)chooseSite(2);
 else if(y>=283&&y<=518&&Math.abs(Math.abs(x-540)-178)<100)chooseSite(1)
});
steps.forEach((el,i)=>el.addEventListener('click',()=>go(i)));
play.addEventListener('click',()=>playing?pause():start());
ctrl('next').addEventListener('click',()=>go((chapter+1)%4,true));
ctrl('back').addEventListener('click',()=>go(Math.max(chapter-1,0),true));
ctrl('labels').addEventListener('click',()=>{
 labels=!labels;ctrl('labels').setAttribute('aria-pressed',String(labels));draw()
});
range.addEventListener('pointerdown',pause);
range.addEventListener('input',()=>{pause();position=Number(range.value)/1000;playLabel();draw()});
for(const movie of films){
 const b=movie.nextElementSibling,caption=b.querySelector('span span'),name=caption.textContent,aria=b.getAttribute('aria-label');
 const display=()=>{
  b.classList.toggle('is-playing',!movie.paused);
  setText(caption,movie.ended?'Spill igjen':movie.paused&&movie.currentTime>.01?'Fortsett':movie.paused?name:'Pause');
  b.querySelector('path').setAttribute('d',movie.paused?pathPlay:pathPause);
  b.setAttribute('aria-label',movie.paused?(movie.ended?'Spill igjen':movie.currentTime>.01?'Fortsett':'Spill')+aria.substring(5):'Sett filmen på pause')
 };
 b.addEventListener('click',()=>{
  if(!movie.paused){movie.pause();return}
  stopAll();movie.muted=true;
  if(movie===films[0]&&window.matchMedia('(max-width:739px)').matches){
   chapters[0].classList.add('meal-watching');
   const box=movie.getBoundingClientRect();
   if(box.bottom>window.innerHeight||box.top<0)movie.scrollIntoView({block:'center',behavior:'instant'})
  }
  if(movie.ended)movie.currentTime=0;
  const started=movie.play();
  if(started)started.catch(err=>{
   if(err.name==='AbortError')return;
   movie.controls=true;b.hidden=true;
   const note=document.createElement('p');
   note.textContent='Filmen kunne ikke spilles av. Prøv å åpne den igjen.';
   movie.parentElement.after(note)
  });
 });
 for(const event of ['playing','pause','ended'])movie.addEventListener(event,display)
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopAll()});
window.addEventListener('pagehide',stopAll);
if(motion.addEventListener)motion.addEventListener('change',()=>{if(motion.matches)pause()});
const resize=()=>{width=0;draw()};
if('ResizeObserver' in window)new ResizeObserver(resize).observe(panel);
else window.addEventListener('resize',resize,{passive:true});
function load(src){return new Promise((resolve,reject)=>{const p=new Image();p.onload=()=>resolve(p);p.onerror=reject;p.src=src})}
function boot(){
 Promise.all([load('assets/learn/meal-jaws.webp?v=04289e31aa'),load('assets/learn/meal-larva.webp?v=40a7ce15b9'),load('assets/learn/meal-section.webp?v=d1b66d3913')])
 .then(([jaws,larva,section])=>{
  art=workshop({jaws,larva,section});
  region.hidden=false;resize();q('.meal-fallback').hidden=true;
  if('IntersectionObserver' in window){
   const o=new IntersectionObserver(entries=>{if(!entries[0].isIntersecting)stopAll()});o.observe(region)
  }
 }).catch(()=>{region.hidden=true;q('.meal-fallback').hidden=false})
}
if('IntersectionObserver' in window){
 const obs=new IntersectionObserver(entries=>{if(entries[0].isIntersecting){obs.disconnect();boot()}},{rootMargin:'1050px 0px'});
 obs.observe(root)
}else boot();

})();
    },
    beina(){
(() => {
    'use strict';
    const root=document.querySelector('.iv-gait');
    const get=selector=>root.querySelector(selector);
    const canvas=get('canvas'),ctx=canvas.getContext && canvas.getContext('2d');
    if(!ctx)return;
// Positions are in drawing units. The gait definitions follow Kane et al.
// (2025), Fig. 1 and the phase differences in Methods, Gait analysis.
// The first set is on the ground during the first half of the stride.
function makeRunner(newCanvas) {
  const PI=Math.PI, TAU=2*PI, {sin,cos,sqrt,atan2,hypot}=Math;
  const names=['V1','V2','V3','V4','H1','H2','H3','H4'];
  const groups=[
    [['V2','V4','H1','H3'],['V1','V3','H2','H4']],
    [['V2','H2','H4'],['V1','V3','H3']],
    [['V2','H3'],['V1','V3','H2','H4']]
  ];
  const mint='#59f3cf', sand='#ffd18b';
  const stride=100, scale=2.5;
  let seed=1917;
  function rand() {seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}
  function pick(list) {return list[Math.floor(rand()*list.length)];}
  function path(c,x,y,rx,ry,angle=0) {
    c.beginPath();c.ellipse(x,y,rx,ry,angle,0,TAU);
  }
  function oval(c,x,y,rx,ry,col,angle) {
    path(c,x,y,rx,ry,angle);c.fillStyle=col;c.fill();
  }
  function line(c,x,y,x2,y2,col,width) {
    c.lineWidth=width;c.strokeStyle=col;c.beginPath();c.moveTo(x,y);c.lineTo(x2,y2);c.stroke();
  }
  function stops(g,pairs) {for(const [t,col] of pairs) g.addColorStop(t,col); return g;}
  function wash(c,x,y,r,colors) {
    return stops(c.createRadialGradient(x,y,0,x,y,r),colors);
  }
  // The irregular hairs and surface markings are painted once, in the
  // local coordinates of each part, then attached to its moving joints.
  function texture(w,h,paint,s=scale) {
    const tile=newCanvas(Math.ceil(s*w),Math.ceil(s*h));
    const c=tile.getContext('2d');
    c.scale(s,s); c.translate(w/2,h/2);c.lineCap='round';paint(c);
    return tile;
  }
  function tuft(c,x,y,a,len,width,color,bend=0) {
    c.strokeStyle=color;c.lineWidth=width;
    const dx=cos(a)*len,dy=sin(a)*len;
    c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+dx*.55-bend*dy,y+dy*.55+bend*dx,x+dx,y+dy);c.stroke();
  }
  function haloHair(c,x,y,rx,ry,num,size,colors) {
    for(let k=0;k<num;k++){
      const a=rand()*TAU,r=.88+.13*rand();
      const x0=x+rx*cos(a)*r,y0=y+ry*sin(a)*r;
      tuft(c,x0,y0,a+(rand()-.5)*.85+.38*cos(a),size*(.38+rand()**2),.27+rand()*.48,pick(colors),.19*(rand()-.5));
    }
  }
  const fine=['#170f13ae','#754731bc','#ffb77884','#e37d4271','#f6c69b93','#603d32a9'];
  const smoke=['#846d5b9d','#412c2ac7','#ffe0bb8b','#997151a5','#ffe3bb4b','#1c1920b8'];
  const trunk=texture(170,256,c=>{
    // Posterior lateral spinnerets, pedicel and paired chelicerae.
    for(const s of [-1,1]) {
      c.save(); c.translate(11*s,86);c.rotate(-s*.21);
      for(let j=0;j<3;j++) oval(c,0,j*6,5-j,6-j*.7,j===2?'#65514a':'#392d2b');
      c.restore();
      const x=11*s;
      oval(c,x,-69,12,17,wash(c,x-3,-77,19,[[0,'#996249'],[.25,'#493233'],[.7,'#18161c'],[1,'#0c0c10']]),.12*s);
      for(let j=0;j<50;j++)tuft(c,x-7+14*rand(),-76+8*rand(),-PI/2+s*.21,7+rand()*4,.47,pick(smoke));
    }
    oval(c,0,2,24,15,'#130e12');
    // Abdomen with a dark median band and paired, tapering lateral markings.
    const ay=48,rx=43,ry=50;
    haloHair(c,0,ay,rx,ry,1020,8,fine);
    oval(c,0,ay,rx,ry,wash(c,-11,ay-14,62,[[0,'#a04c24'],[.6,'#743519'],[.89,'#361e19'],[1,'#181014']]));
    function tiger(x,y) {
      const d=Math.abs(x);
      if(d<7+2*sin(.09*y)+.9*sin(.33*y))return true;
      for(let i=0;i<4;i++){
        const b=17+i*21+(d/36)**1.5*(16-i*1.5);
        if(d<(i===3?28:39)-i*1.6 && Math.abs(y-b)<10-d*.20)return true;
      }
      return false;
    }
    c.save();path(c,0,ay,rx,ry);c.clip();
    for(let y=1;y<99;y+=.86)for(let x=-42;x<43;x+=1.12)
      if(tiger(x,y)) oval(c,x,y,1.3,1.1,'#24161a');
    for(let j=0;j<4800;j++){
      const a=TAU*rand(),t=sqrt(rand()),x=rx*cos(a)*t,y=ay+ry*sin(a)*t;
      const tone=tiger(x+3*(rand()-.5),y+4*(rand()-.5));
      const colors=tone?['#1a131ae0','#130f15df','#754831c2','#45302ac3','#1d171ae0']:['#ea8a30af','#ce6329c2','#e97f36ca','#fbbb7680','#813812dc','#bd5722e0'];
      tuft(c,x,y,atan2(y-17,x*1.45)+(rand()-.5)*.44,2.8+rand()*7,.45+rand()*.75,pick(colors),.16*cos(a));
    }
    oval(c,0,ay,rx,ry,wash(c,-10,ay-10,61,[[0,'#ffcb8a10'],[.55,'#35100a00'],[.83,'#1a0b1166'],[1,'#0c0e13e3']]));
    c.restore();
    haloHair(c,0,ay,rx,ry,360,10,smoke);
    // Carapace. Radiating striae meet the fovea behind the raised eye field.
    const cy=-35;
    function shield() {
      c.beginPath();c.moveTo(0,-74);
      c.bezierCurveTo(16,-75,25,-73,32,-62);
      c.bezierCurveTo(38,-55,46,-42,43,-29);
      c.bezierCurveTo(44,-18,35,-7,26,-2);
      c.bezierCurveTo(15,4,8,3,0,1);
      c.bezierCurveTo(-8,3,-15,4,-26,-2);
      c.bezierCurveTo(-35,-7,-44,-18,-43,-29);
      c.bezierCurveTo(-46,-42,-38,-55,-32,-62);
      c.bezierCurveTo(-25,-73,-16,-75,0,-74);
      c.closePath();
    }
    haloHair(c,0,cy,43,39,830,6,fine);
    shield();c.lineWidth=3.8;c.strokeStyle='#2e1917';c.stroke();
    c.fillStyle=wash(c,-10,cy-9,54,[[0,'#a86334'],[.67,'#894629'],[.93,'#65331e'],[1,'#301d1b']]);c.fill();
    function ray(a,r) {return [r*cos(a),cy+7+.93*r*sin(a)-.17*r];}
    for(let s of [-1,1])for(const a of [-.91,-.44,.08,.64,1.09]) {
      const [x1,y1]=ray(a,7),[x2,y2]=ray(a-.25,31),[x3,y3]=ray(a,42);
      c.beginPath();c.moveTo(x1*s,y1);
      c.quadraticCurveTo(x2*s,y2,x3*s,y3);
      c.quadraticCurveTo((x2-3)*s,y2+13,x1*s,y1);
      c.fillStyle='#51291f99';c.fill();
    }
    c.save();shield();c.clip();
    for(let k=0;k<3500;k++){
      const a=rand()*TAU,r=41*sqrt(rand());
      const [x,y]=ray(a+.075*sin(r/10)+.03*sin(7*a),r);
      const edge=r>36.5,groove=cos((a+PI/2)*10+.35*sin(r/7))<-.38;
      const colors=edge?['#ffd59cb3','#ffb76eae','#ed9d57b3']:groove?
        ['#3c2320c9','#3e241aac','#7343269c','#91542eb3']:
        ['#d9944d82','#f6bf769d','#d079325a','#ffc57a91','#64311dc6','#bb6522bf'];
      tuft(c,x,y,a-.19*cos(a)+.26*(rand()-.5),2+rand()*6,.4+rand()*.75,pick(colors));
    }
    oval(c,0,cy,43,40,wash(c,-12,cy-10,59,[[0,'#ffd09a18'],[.48,'#fcc06e0c'],[.75,'#29141536'],[1,'#100a10bd']]));
    c.restore();
    oval(c,0,-27,8,4,'#6b351ed0');oval(c,0,-27,6,1.5,'#28151a');
    oval(c,0,-62,13,8,'#67341fa8');oval(c,0,-63,10,7,'#302021');
    for(const s of [-1,1])for(const [a,b,r] of [[3,-65,2.9],[7.8,-64.5,1.5],[6,-60.6,1.8],[2.4,-60.4,1.3]]){
      oval(c,a*s,b,r,r,'#0d0c12');oval(c,a*s-r*.23,b-r*.25,.35*r,.29*r,'#b3d3dd');
    }
  });
  function piece(i) {
    const w=[16,16,58,26,48,43,23][i],r=[11,10,11.6,10,8.6,6.7,5.3][i],end=i===6 ? .56 : .83;
    const tile=texture(w+30,50,c=>{
      c.translate(-w/2,0);
      const grad=stops(c.createLinearGradient(0,-r,0,r),[[0,'#604037'],[.15,'#352726'],[.42,i===3?'#714d37':'#473c39'],[.62,'#30282b'],[.86,'#17141a'],[1,'#0c0e16']]);
      c.beginPath(); c.moveTo(1,-r*.86);c.quadraticCurveTo(w*.39,-r*1.15,w,-r*end*.85);
      c.bezierCurveTo(w+r*.81,-r*end*.7,w+r*.81,r*end*.69,w,r*end*.85);
      c.quadraticCurveTo(w*.32,r*1.1,1,r*.86);
      c.bezierCurveTo(-r*.84,r*.73,-r*.84,-r*.65,1,-r*.86); c.fillStyle=grad;c.fill();
      if(i>=2&&i<6){
        oval(c,w*.91,0,2.6,r*.84,'#b47845bc');
        for(const d of [-1,1]){
          const y=d*r*.24;
          line(c,1,y,w*.86,y*.76,i===3?'#e7b975ac':'#d09e6858',i===3?1.85:1.1);
        }
      }
      for(let k=0;k<6.2*w+65;k++){
        const u=rand(),b=2*rand()-1,x=u*w,y=b*r*(1-u*(1-end));
        const guard=rand()<.058,outer=Math.abs(b)>.69;
        const len=guard?5+8*rand():1+rand()*4;
        let col=pick(outer||guard?smoke:['#44302b99','#ddb18147','#100d125d','#9674538e','#18131488']);
        if(i<6&&u>.84&&!guard)col=pick(['#ae704496','#e6a768b0','#f9bd7381','#361e16d3']);
        if(i===6&&!guard)col=pick(['#0b1016c7','#63534996','#bccbcc6a']);
        tuft(c,x,y,.29*(rand()-.5)+(outer||guard ? .48 : .15)*b,len,.26+rand()*.47,col,.13*b);
      }
    });
    return {tile,w,r};
  }
  const parts=Array.from({length:7},(_,i)=>piece(i));
  function segment(c,a,b,i,k=1) {
    const dx=b[0]-a[0],dy=b[1]-a[1],d=hypot(dx,dy),part=parts[i];
    c.save();c.translate(a[0],a[1]);c.rotate(atan2(dy,dx));
    c.drawImage(part.tile,-15*d/part.w,-25*k,(part.w+30)*d/part.w,50*k);c.restore();
  }
  function local(x,y,z,body) {
    return [body.x+x*cos(body.a)-y*sin(body.a),body.y+x*sin(body.a)+y*cos(body.a),z];
  }
  function blend(a,b,t) {return a.map((n,i)=>n+(b[i]-n)*t);}
  const joints=[[20,-57,34,-65],[29,-42,46,-43],[30,-24,46,-17],[22,-12,35,3]];
  const positions8=[[78,-163],[170,-65],[167,58],[96,158]];
  const positions6=[[96,-154],[178,0],[96,154]];
  function solve(id,mode,t,body) {
    const index=names.indexOf(id),s=index<4?-1:1,n=index%4;
    const first=groups[mode][0].includes(id);
    const f=(t+(first?0:.5))%1,down=f<.5, u=down?2*f:2*f-1;
    const lift=down?0:sin(PI*u)**2;
    // Constant planted velocity relative to the camera. During swing,
    // a smooth return meets the same velocity again at touchdown.
    const advance=down?u-.5:.5+u-2*u*u*(3-2*u);
    const [fx,fy]=mode?positions6[n-(s===1?1:0)]:positions8[n];
    const toe=[s*(fx-8*lift),fy+stride*.5*advance,19*lift];
    const [ax,ay,bx,by]=joints[n];
    const anchor=local(s*ax,ay,body.z,body), hip=local(s*bx,by,body.z+4,body);
    const mid=blend(anchor,hip,.55);
    const angle=atan2(toe[1]-hip[1],toe[0]-hip[0]);
    const heel=[toe[0]-20*cos(angle),toe[1]-20*sin(angle),toe[2]+4+6*lift];
    const dx=heel[0]-hip[0],dy=heel[1]-hip[1],dz=heel[2]-hip[2];
    const d=hypot(dx,dy,dz), h=hypot(dx,dy);
    // Two-link 3D solve for the elevated knee with an outward pole vector.
    // The far link is split into patella, tibia and metatarsus.
    const upper=[60,57,67,72][n],lower=[91,96,114,116][n];
    const along=(upper*upper-lower*lower+d*d)/(2*d);
    const rise=sqrt(Math.max(0,upper*upper-along*along));
    const pole=s*((mode?[.58,.23,-.225,-.53]:[.41,.125,-.135,-.36])[n]+.035*lift);
    const outward=rise*sin(pole),up=rise*cos(pole);
    const knee=[hip[0]+dx*along/d-dy/h*outward-dx*dz/(h*d)*up,
                hip[1]+dy*along/d+dx/h*outward-dy*dz/(h*d)*up,hip[2]+dz*along/d+h/d*up];
    const patella=blend(knee,heel,.23),shin=blend(knee,heel,.60);
    patella[2]+=8;shin[2]+=3;
    patella[0]-=dy/h*s*2;patella[1]+=dx/h*s*2;
    shin[0]+=dy/h*s*5;shin[1]-=dx/h*s*5;
    return {id,s,n,down,lift,toe,chain:[anchor,mid,hip,knee,patella,shin,heel,toe]};
  }
  function pose(mode,phase){
    const t=phase%1, beat=sin(t*TAU),pump=cos(2*t*TAU);
    const body={a:(mode?-.21:0)+.017*beat,x:1.7*beat,y:1.4*pump,z:27-1.8*pump};
    const legs=names.filter(id=>!mode||(id!=='V4'&&id!=='H1')).map(id=>solve(id,mode,t,body));
    return {legs,body,t};
  }
  const shadow=texture(166,245,c=>{
    c.scale(1,1.45);oval(c,0,0,82,82,wash(c,0,0,82,[[0,'#010409e0'],[.5,'#010408ac'],[1,'#01040900']]));
  },1);
  const floor=texture(480,448,c=>{
    c.fillStyle=wash(c,-12,-30,320,[[0,'#1a3a45'],[.56,'#0e2836'],[1,'#061724']]);
    c.fillRect(-240,-224,480,448);
    for(let j=0;j<9800;j++)oval(c,480*(rand()-.5),448*(rand()-.5),.3+rand()*.65,.52,pick(['#b2e4ed0a','#08203622','#fff6dc08']));
  },1.6);
  const dust=texture(480,100,c=>{
    for(let j=0;j<65;j++)oval(c,458*(rand()-.5),94*(rand()-.5),rand()*.8+.41,.36+rand()*.78,pick(['#add7dd3d','#a0d5d533','#aef8fc1e','#92e3e524']));
    for(let x=-200;x<=200;x+=50)for(let y of [-25,25]){
      line(c,x-2,y,x+2,y,'#9cdbed20',.95); line(c,x,y-2,x,y+2,'#9cdbed20',.95);
    }
  },1.4);
  function draw(c,mode,phase,options={}) {
    const {legs,body,t}=pose(mode,phase);
    const flat=legs.filter(l=>l.down).sort((a,b)=>atan2(a.toe[1],a.toe[0])-atan2(b.toe[1],b.toe[0]));
    c.save();c.translate(240,224);
    if(!options.clear) {
      c.drawImage(floor,-240,-224,480,448);
      for(let j=-4;j<3;j++)c.drawImage(dust,-240,(j+t)*stride,480,stride);
    }
    if(options.connect!==false) {
      c.beginPath();flat.forEach(({toe:[x,y]},j)=>{if(!j)c.moveTo(x,y);else c.lineTo(x,y);});
      if(flat.length>2){c.closePath();c.fillStyle='#35fedc10';c.fill();}
      c.lineWidth=2.2;c.strokeStyle='#67f7d2a6';c.lineJoin='round';c.stroke();
    }
    c.save();c.rotate(body.a);c.drawImage(shadow,-79,-112,166,245);c.restore();
    c.lineCap='round';c.lineJoin='round';
    for(const leg of legs) {
      for(let i=0;i<7;i++){
        const a=leg.chain[i],b=leg.chain[i+1];
        line(c,a[0]+a[2]*.11,a[1]+a[2]*.18,b[0]+b[2]*.11,b[1]+b[2]*.18,'#01060a4a',2.1*parts[i].r);
      }
    }
    for(const leg of legs) {
      for(let i=6;i>=0;i--) {
        const k=1.055+leg.lift*.041+leg.chain[i][2]*.00052;
        segment(c,leg.chain[i],leg.chain[i+1],i,k);
      }
    }
    c.save();c.translate(body.x,body.y);c.rotate(body.a);
    for(const s of [-1,1]) {
      const q=sin(t*TAU+.51)*s;
      const palp=[[s*15,-56],[s*31,-75],[s*38,-91],[s*(35+2*q),-107+3*q],[s*(29+2*q),-121+5*q]];
      for(let i=3;i>=0;i--)segment(c,palp[i],palp[i+1],[2,3,4,6][i],.83);
    }
    c.drawImage(trunk,-85,-128,170,256);c.restore();
    for(const {toe:[x,y],down,id,s} of legs) {
      const color=down?mint:sand;
      if(down) {
        oval(c,x,y,17,17,'#4bffe91c');
        oval(c,x,y,10.7,10.7,'#04212b');oval(c,x,y,8.4,8.4,color);
      } else {
        oval(c,x,y,8,8,'#0b1a24');path(c,x,y,8,8);c.lineWidth=2.6;c.strokeStyle=color;c.stroke();
      }
      if(options.labels!==false){
        c.font='600 19px Inter, Arial, sans-serif';c.textAlign='center';c.textBaseline='middle';
        c.fillStyle=down?'#a3ffe6':'#ffdda6';c.fillText(id,x+s*32,y+1);
      }
    }
    c.restore();
    return flat.map(f=>f.id);
  }
  return {draw,pose,groups,names};
}

    const runner=makeRunner((w,h)=>{
      const c=document.createElement('canvas');c.width=w;c.height=h;return c;
    });
    const modes=Array.from(root.querySelectorAll('.gt-mode'));
    const play=get('.gt-play'),next=get('.gt-next'),slow=get('.gt-slow'),scrub=get('.gt-scrub');
    const note=get('.gt-note'),key=root.querySelectorAll('.gt-key span');
    const ids=get('.gt-ids'),lines=get('.gt-lines'),status=get('[role=status]');
    const lesson=get('.gt-lesson'),prompt=lesson.querySelector('span'),compare=lesson.querySelector('button');
    const question=prompt.textContent;
    let stage=0;
    function guide(n){
      stage=n;
      prompt.textContent=[question,'V2 og H3 er i bakken. Hvilken av dem blir stående?','V2 blir stående. H3 løfter seg, og H2 og H4 overtar.'][stage];
      compare.textContent=['Stopp på to føtter','Bytt til 3 + 3','Tilbake til 2 + 4'][stage];
    }
    const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
    const messages=[
      'V betyr venstre og H betyr høyre. Beina er nummerert forfra og bakover.',
      'Her mangler H1 og V4. Nå bytter tre og tre bein på å være i bakken. Ser du trekanten?',
      'Her mangler H1 og V4. V2 og H3 er igjen i den ene gruppa. De fire andre følger hverandre.'
    ];
    let mode=0,t=.25,playing=!reduce.matches,rate=1,visible=true,request=0,last=0,prev='';
    function keyFor(index,half) {
      const groups=runner.groups[index];
      return groups[half].length+' nede ('+groups[half].join(', ')+'). '+
        groups[1-half].length+' oppe ('+groups[1-half].join(', ')+').';
    }
    // Draw the small comparison diagrams with the very same foot groups.
    function icons(half) {
      modes.forEach((btn,i)=>{
        const svg=btn.querySelector('svg');
        const points=runner.pose(i,half ? .75 : .25).legs;
        while(svg.firstChild)svg.removeChild(svg.firstChild);
        points.forEach(({toe:[x,y],down})=>{
          const dot=document.createElementNS('http://www.w3.org/2000/svg','circle');
          dot.setAttribute('cx',24+x*.108);dot.setAttribute('cy',24+y*.108);
          dot.setAttribute('r',down?3.52:2.95);
          dot.setAttribute('fill',down?'#59f3cf':'none');
          if(!down){dot.setAttribute('stroke','#ffd18b');dot.setAttribute('stroke-width','1.65');}
          svg.appendChild(dot);
        });
      });
    }
    function render(){
      const half=t>=.5&&t<1?1:0;
      const signature=mode+'-'+half;
      const n=runner.groups[mode][half].length;
      if(prev!==signature){
        key[0].textContent=n+' nede';
        key[1].textContent=runner.groups[mode][1-half].length+' oppe';
        canvas.setAttribute('aria-label','En tarantell sett ovenfra. '+keyFor(mode,half));
        icons(half);prev=signature;
      }
      ctx.setTransform(canvas.width/480,0,0,canvas.height/448,0,0);
      runner.draw(ctx,mode,t,{labels:ids.checked,connect:lines.checked});
      const pos=Math.floor(t*100);
      scrub.value=pos;scrub.style.setProperty('--t',pos+'%');
      scrub.setAttribute('aria-valuetext',pos+' % av et steg. '+keyFor(mode,half));
    }
    function tick(now){
      request=0;
      if(!playing||document.hidden||!visible){last=0;return;}
      if(last){
        t=(t+Math.min(75,now-last)*rate/2400)%1;
        render();
      }
      last=now; request=requestAnimationFrame(tick);
    }
    function resume(){
      if(request)cancelAnimationFrame(request);
      last=request=0;
      if(playing&&!document.hidden&&visible)request=requestAnimationFrame(tick);
    }
    function setPlay(on){
      if(stage)guide(0);
      playing=on;
      const title=on?'Pause':'Spill';
      play.setAttribute('aria-label',title);play.title=title;
      play.querySelector('span').textContent=title;
      play.querySelector('path').setAttribute('d',on?'M4 2h3v14H4zM11 2h3v14h-3z':'M4 1.5l12 7.5-12 7.5z');
      resume();
    }
    function describe(){
      status.textContent=(stage?prompt.textContent+' ':'')+keyFor(mode,t>=.5&&t<1?1:0);
    }
    function select(index){
      mode=index;
      modes.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===mode)));
      note.textContent=messages[mode];
      render();
    }
    // Use the same point in the stride to isolate the difference in phasing.
    compare.addEventListener('click',()=>{
      const target=stage===1?2:1;
      setPlay(false);t=.25;lines.checked=ids.checked=true;
      select(target===1?2:1);guide(target);describe();
    });
    modes.forEach((b,i)=>b.addEventListener('click',()=>{
      if(stage)guide(i===2?1:i===1?2:0);
      select(i);describe();
    }));
    play.addEventListener('click',()=>{setPlay(!playing);if(!playing)describe();});
    canvas.addEventListener('click',()=>play.click());
    next.addEventListener('click',()=>{setPlay(false);t=(t+.5)%1;render();describe();});
    slow.addEventListener('click',()=>{rate=rate===1 ? .5 : 1;slow.setAttribute('aria-pressed',String(rate===.5));});
    scrub.addEventListener('pointerdown',()=>setPlay(false));
    scrub.addEventListener('input',()=>{setPlay(false);t=Number(scrub.value)/100;render();});
    scrub.addEventListener('change',describe);
    for(const toggle of [ids,lines]) toggle.addEventListener('change',render);
    document.addEventListener('visibilitychange',resume);
    if(reduce.addEventListener)reduce.addEventListener('change',event=>{if(event.matches)setPlay(false);});
    if('IntersectionObserver' in window){
      const observer=new IntersectionObserver(entries=>{
        visible=entries[entries.length-1].isIntersecting;resume();
      });observer.observe(root);
    }
    // Keep a useful static figure until the first frame has actually drawn.
    select(0);get('.gt-grid').hidden=false;note.hidden=false;lesson.hidden=false;get('.gt-static').hidden=true;
    setPlay(playing);

  })();
    },
    hudskifte(){
(function(){
'use strict';
// Introvertebrates. Orthographic plate of a tarantula in ecdysis.
// All art is drawn here. No photographs are sampled or warped.
function moultPlate(surface){
 'use strict';
 const pi=Math.PI,tau=2*pi,{sin,cos,abs,min,max,sqrt,atan2,hypot,pow}=Math;
 const sat=x=>max(0,min(1,x)),mix=(a,b,x)=>a+(b-a)*x;
 const go=(a,b,x)=>{x=sat((x-a)/(b-a));return x*x*(3-2*x)};
 const vMix=(p,q,u)=>p.map((x,i)=>mix(x,q[i],u));
 const add=(p,q)=>p.map((n,i)=>n+q[i]),delta=(p,q)=>q.map((n,i)=>n-p[i]);
 const scale=(p,k)=>p.map(n=>n*k),unit=p=>scale(p,1/(hypot(...p)||1)),v=(x=0,y=0,z=0)=>[x,y,z];
 let seed=164939;
 function R(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 const choose=a=>a[Math.floor(R()*a.length)];
 const W=1000,H=660,alpha=(color,a)=>color+('0'+Math.round(255*sat(a)).toString(16)).slice(-2);
 function board(w,h,s){
   const canvas=surface(Math.round(w*s),Math.round(h*s)),c=canvas.getContext('2d');
   c.scale(s,s);c.lineCap=c.lineJoin='round';return {canvas,c,w,h}
 }
 function gradient(g,cols){
   cols.forEach((color,i)=>Array.isArray(color)?g.addColorStop(...color):g.addColorStop(i/(cols.length-1),color));return g
 }
 const lin=(c,x,y,u,v,...cols)=>gradient(c.createLinearGradient(x,y,u,v),cols);
 const rad=(c,x,y,r,...cols)=>gradient(c.createRadialGradient(x,y,0,x,y,r),cols);
 function fill(c,color,stroke,width=1){
   if(color){c.fillStyle=color;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}
 }
 function oval(c,x,y,rx,ry,color,rot=0,stroke,w){
   c.beginPath();c.ellipse(x,y,rx,ry,rot,0,tau);fill(c,color,stroke,w)
 }
 function stroke(c,color,w,...p){
   c.beginPath();c.moveTo(p[0],p[1]);
   if(p.length===6)c.quadraticCurveTo(...p.slice(2));
   else if(p.length===8)c.bezierCurveTo(...p.slice(2));
   else c.lineTo(p[2],p[3]);
   fill(c,null,color,w)
 }
 function aura(c,x,y,rx,ry,color){
   c.save();c.translate(x,y);c.scale(rx,ry);c.fillStyle=rad(c,0,0,1,color,'#00000000');c.fillRect(-1,-1,2,2);c.restore()
 }
 // A stationary mat of silk. The fixed seed also locks the setae to each limb.
 function ground(){
   const {canvas,c}=board(W,H,1.5);
   c.fillStyle=rad(c,490,325,600,'#425861','#263e47','#132733','#071521');c.fillRect(0,0,W,H);
   for(let i=0;i<380;i++)aura(c,R()*W,R()*H,10+R()*110,5+R()*47,choose(['#060c1840','#8d786122','#88bebe10','#0c1f2947']));
   for(let i=0;i<10800;i++){
     const x=R()*W,y=R()*H,l=.15+pow(R(),10)*6;
     oval(c,x,y,l,.18+l*.39,alpha(choose(['#d7bf93','#7aa7ac','#030307','#211e21']),R()*.19),R()*pi)
   }
   for(let i=0;i<3300;i++){
     const a=R()*tau,len=(.06+R()*.92)*pi,k=.22+R()*.89;
     const x=490+cos(a)*540*k,y=324+sin(a)*355*k,u=490+cos(a+len)*548*k,h=324+sin(a+len)*358*k;
     stroke(c,alpha(choose(['#c4f7ff','#bbdaeb','#dbd5bf']),(.01+R()*.06)*(1.3-.65*k)),.24+R()*.67,x,y,(x+u)/2+R()*134-67,(y+h)/2+R()*125-62,u,h)
   }
   for(let j=0;j<38;j++){
     const a=R()*tau,b=a+R()*2.5,x=500+cos(a)*630,y=330+sin(a)*445,u=500+cos(b)*634,h=330+sin(b)*440,z=(R()-.5)*255,k=(R()-.5)*165;
     for(let i=0;i<8;i++)stroke(c,alpha('#bce6eb',R()*.14),.3+R()*.68,x+R()*18,y+R()*14,(u+x)*.5+z+15*R(),(y+h)*.5+k+20*R(),u,h)
   }
   c.fillStyle=rad(c,500,315,573,'#04132100',[.65,'#05111d30'],'#010c18bb');c.fillRect(0,0,W,H);
   return canvas
 }
 const substrate=ground();
 const pr={
   velvet:{base:'#0d0c11',light:'#555868',side:'#221c21',glint:'#a4aec4',rim:'#d6a572',knee:'#fa5418',band:'#ffe0af',fuzz:['#d7e1ed','#e6baa1','#614540','#8e9199','#c18d76','#a4b1c6']},
   fresh:{base:'#14161f',light:'#6e8190',side:'#222832',glint:'#bfebf1',rim:'#cccbad',knee:'#ea6525',band:'#fce5c2',fuzz:['#b4c9de','#c9dfef','#788d9a','#cbd5db','#dea882']},
   cast:{base:'#291819',light:'#84604c',side:'#573828',glint:'#ebc297',rim:'#dfa567',knee:'#c86938',band:'#f6ca90',fuzz:['#e5c2a2','#e2b385','#7e625e','#d0815c','#a89788']},
   worn:{base:'#161316',light:'#61565a',side:'#322526',glint:'#c6aba0',rim:'#c89263',knee:'#e85821',band:'#e4c291',fuzz:['#b5a7a5','#a2a3a1','#eac8aa','#d69c80','#746669']}
 };
 const sprites=new Map();
 function cached(key,w,h,x,y,draw,res=2.25){
   if(!sprites.has(key)){
     const prev=seed;seed=1101;for(let i=0;i<key.length;i++)seed=Math.imul(seed^key.charCodeAt(i),16777619);
     const img=board(w,h,res);img.c.translate(x,y);draw(img.c);
     sprites.set(key,{...img,x,y});seed=prev
   }
   return sprites.get(key)
 }
 function stamp(c,img,x,y,a=0,sx=1,sy=sx,opacity=1){
   if(opacity<=.005)return;
   c.save();c.translate(x,y);c.rotate(a);c.scale(sx,sy);c.globalAlpha*=opacity;
   c.drawImage(img.canvas,-img.x,-img.y,img.w,img.h);c.restore()
 }
 const lengths=[33,16,95,44,74,71,44],widths=[19,16,18.3,18,14.1,11.7,10.5];
 function segment(mode,id,dorsal){
   const pal=pr[mode],r=widths[id]*1.052,l=lengths[id],top=dorsal||mode==='cast';
   const flame=id===3&&top,band=(id>=2&&id<=5)&&top;
   return cached(mode+id+(top?'D':'V'),l+68,88,26,44,c=>{
     const radius=t=>r*(.81+.22*sin(pi*pow(t,.9))+(id===6?.06*t:0)-(id===0?.2*(1-t):0));
     oval(c,0,0,r*.64,r*.66,rad(c,-3,-6,r*1.4,pal.light,pal.side,pal.base));
     c.beginPath();c.moveTo(-.32*r,0);
     c.bezierCurveTo(-.2*r,-r*1.15,l*.4,-r*1.04,l*.87,-r*.86);
     c.quadraticCurveTo(l+r*.6,-r*.83,l+r*.54,0);
     c.quadraticCurveTo(l+r*.62,r*.81,l*.85,r*.86);
     c.bezierCurveTo(.37*l,1.04*r,-.27*r,1.04*r,-.32*r,0);
     fill(c,lin(c,0,-r,0,r,pal.base,pal.light,pal.side,pal.base,'#09090e'),pal.base,1.6);
     c.save();c.clip();
     if(band){c.fillStyle=lin(c,l*.76,0,l*1.045,0,pal.base,pal.side,pal.band,pal.rim);c.fillRect(l*.76,-r,l*.38,r*2)}
     if(flame){
       c.beginPath();c.moveTo(-1,-.13*r);c.bezierCurveTo(l*.42,-r,l*.56,-.5*r,l*.93,-r*.43);
       c.lineTo(l*.92,r*.55);c.bezierCurveTo(l*.65,r*.35,l*.29,r*.85,-1,-.13*r);
       fill(c,lin(c,0,-.42*r,0,.42*r,pal.knee,'#fe9130','#dd3812'))
     }
     if(id>=5&&!top)oval(c,l*.53,0,l*.57,r*.51,lin(c,0,-r,0,r,pal.glint,pal.side,pal.base));
     c.restore();
     for(let i=0;i<l*r;i++){
       const t=R(),q=R()*2-1,d=radius(t),x=t*l-2.2,y=q*d,m=R();
       const light=pow(sat(1-abs(q+.45)),2);
       let color=R()<.38?pal.base:choose(pal.fuzz),a=(.05+.34*R())*(.35+.72*light);
       const lt=3+R()*l*.15;
       if(band&&t>(id===2?.96:.86)-R()*.075){color=R()>.32?pal.band:pal.rim;a=.24+R()*.6}
       if(flame&&t<.81&&abs(q)<(.12+.51*pow(t,.48))*(.68+R()*.47)){
         color=R()<.7?pal.knee:choose(['#ff9a38','#fb4b09','#b72d12']);a=.47+R()*.48
       }
       if(!top&&id>4&&abs(q)<.54&&m>.28){color=pal.glint;a=R()*.24}
       stroke(c,alpha(color,a),.24+R()*.66,x,y,x+lt*.5,y+q*1.9,x+lt,y+q*1.2+R()*2.4-1.2)
     }
     const longest=id===2||id===4||id===5;
     for(let i=0;i<l*3.8+22;i++){
       let q=choose([-1,1]),t=R(),x=t*l,y=q*radius(t)*(.64+R()*.36);
       let z=(1+pow(R(),2)*(longest?19:10)),mx=(R()+.19)*z;
       let color=choose(pal.fuzz);if(band&&t>.83)color=pal.band;
       stroke(c,alpha(color,.13+.48*R()),.26+R()*.56,x,y,x+mx*.55,y+q*z*.64,x+mx*1.45+3,y+q*z*(.45+.55*R()))
     }
     stroke(c,alpha(pal.glint,.45),.85,l*.06,-r*.64,l*.37,-r*.86,l*.6,-r*.63);
     stroke(c,alpha(pal.rim,.38),.61,l*.12,.8*r,l*.52,r,l*.76,.88*r);
     if(id===6)for(let t of [-1,1]){
       stroke(c,'#10131b',2,l,.33*r*t,l+9,.52*r*t,l+9,0);
       stroke(c,pal.rim,.72,l+3,.32*r*t,l+8,.4*r*t,l+8,t)
     }
   })
 }


 function volume(c,x,y,a,b,pal,rot=0){
   c.save();c.translate(x,y);c.rotate(rot);c.scale(a,b);
   oval(c,0,0,1,1,rad(c,-.24,-.47,1.57,pal.light,pal.side,pal.base,'#05080c'),0,pal.base,.022);c.restore()
 }
 function guard(c,x,y,rx,ry,pal,count,l,dx=0,dark=false){
   for(let i=0;i<count;i++){
     const a=R()*tau,r=sqrt(R()),u=cos(a),w=sin(a),z=pow(r,3);
     const glint=sat(-.73*w-.34*u);
     let len=(.25+R()*.62+pow(R(),32)*1.5)*l;
     let sx=(u*(z+.16)+dx+.66*R()-.33)*len,sy=(w*(z+.26)+.69*R()-.35)*len;
     const xx=x+rx*r*u,yy=y+ry*r*w;
     const color=R()<.32?pal.base:choose(pal.fuzz),brightness=(.11+.28*glint+.34*z)*R()*(dark?.62:1);
     stroke(c,alpha(color,brightness),.25+.74*R(),xx,yy,xx+sx*.6+sy*.17,yy+sy*.76-sx*.15,xx+sx,yy+sy)
   }
 }
 function abdomen(mode,dorsal){
   return cached('abd'+mode+dorsal,264,238,132,119,c=>{
     const pal=pr[mode];
     volume(c,0,0,92,72,pal);
     c.save();c.beginPath();c.ellipse(0,0,92,72,0,0,tau);c.clip();
     if(dorsal){
       for(let j=0;j<6;j++)for(let side of [-1,1]){
         const x=48-j*18;
         stroke(c,'#080c1140',6,x+9,side*2,x+2,side*14,x-18,side*(30-j*.85))
       }
       aura(c,-56,-31,68,40,mode==='worn'?'#b0795549':'#66606835');
       stroke(c,alpha(pal.rim,.4),2,-86,-14,-70,-82,54,-94,82,-18);
     }else aura(c,-14,5,78,70,'#05060bad');
     c.restore();
     guard(c,0,0,91,72,pal,dorsal?6000:3700,dorsal?16:10,-.32,!dorsal);
     if(!dorsal){
       for(let j=0;j<2;j++)for(let side of [-1,1]){
         const x=46-j*39,y=side*(27+8*j);
         oval(c,x,y,13,8,lin(c,x-10,y,x+10,y,pal.side,pal.light,pal.base),side*.35,'#c9b39765',1);
         stroke(c,'#0a1119',1.8,x-9,y-7,x-14,y,x-12,y+6)
       }
       stroke(c,'#080309bb',2,43,-17,36,0,43,17);stroke(c,'#dbb58c77',.9,41,-18,34,0,41,18)
     }
     for(let s of [-1,1]){
       volume(c,-89,s*11,15,6,pal,-s*.38);volume(c,-102,s*16,9,4.5,pal,-s*.42);
       guard(c,-100,s*15,8,4,pal,65,4,-1)
     }
   })
 }
 function lid(mode){
   return cached('carapace'+mode,180,174,90,87,c=>{
     const pal=pr[mode];
     c.beginPath();c.moveTo(68,0);c.bezierCurveTo(70,56,35,64,-6,65);c.bezierCurveTo(-62,67,-80,36,-68,0);
     c.bezierCurveTo(-80,-36,-62,-67,-6,-65);c.bezierCurveTo(35,-64,70,-56,68,0);
     fill(c,rad(c,-13,-22,109,pal.light,pal.side,pal.base),pal.base,1.9);
     c.save();c.clip();
     for(let i=0;i<9;i++){
       const a=i*tau/9,x=cos(a)*82,y=sin(a)*78;
       stroke(c,'#0a061566',5,-11,0,.29*x-18,y*.8,x,y);
       stroke(c,alpha(pal.glint,.17),3,-11,-3,.28*x-22,y*.8,x-5,y)
     }
     aura(c,18,-23,38,32,'#08090cba');c.restore();
     guard(c,0,0,62,58,pal,5300,8,.06,true);
     for(let i=0;i<1520;i++){
       const a=R()*tau,x=cos(a),y=sin(a),u=x*(67+9*R()),w=y*(61+8*R());
       const d=4+8*R()+6*max(0,-x);
       stroke(c,alpha(R()>.35?pal.band:pal.rim,.18+R()*.68),.26+R()*.96,u,w,u-d*.39*x-1,w-d*y*.4,u-d*x-5,w-d*y+R()*4-2)
     }
     stroke(c,'#111017',3,-14,-12,-18,0,-14,12);stroke(c,'#eda56c88',.95,-16,-10,-20,0,-16,10);
     oval(c,53,0,10,13,rad(c,52,-8,18,pal.light,pal.base,'#08060b'),0,pal.rim,1);
     for(let s of [-1,1])for(let [x,y,r] of [[56,3.4,3.18],[56,9,2.1],[49,6,2.45],[50,10,1.82]]){
       oval(c,x,y*s,r,r,'#060616',0,'#a5c1ca98',.65);oval(c,x+.42,y*s-.7,r*.34,r*.23,'#e5feff')
     }
   })
 }
 function underside(mode){
   return cached('sternum'+mode,160,154,80,77,c=>{
     const pal=pr[mode];
     volume(c,0,0,62,57,pal);volume(c,1,0,39,29,pal);guard(c,0,0,33,27,pal,900,6,0,true);
     for(let i of [-1,1])for(let [x,y] of [[-22,15],[0,21],[20,17]])oval(c,x,i*y,2.9,1.9,pal.side,0,'#c69e8288',.85);
     volume(c,36,0,12,13,pal)
   })
 }
 function inner(){
   return cached('hollow',170,154,85,77,c=>{
     oval(c,0,0,67,58,rad(c,4,2,67,'#200f15','#3a2320','#87553f','#bc875b'),0,'#efa970',2);
     for(let side of [-1,1]){
       for(let [x,y,l,w,a] of [[49,19,13,9,.4],[32,36,15,12,.75],[11,43,12,14,1.42],[-15,43,14,13,1.83],[-40,29,16,12,2.26]]){
         oval(c,x,y*side,l,w,lin(c,x-4,y*side-10,x,y*side+15,'#110c0e','#2b1817','#6e3e2d'),a*side,'#e6b88a',1.7);
         stroke(c,'#e7bb978c',1.7,x*.31,y*.32*side,x*.74,y*.74*side)
       }
     }
     oval(c,0,0,25,22,rad(c,-2,-4,31,'#251319','#4d2b27','#845344'),0,'#d0a479',1.7);
     for(let i=0;i<280;i++){const a=R()*tau;stroke(c,alpha('#ebc397',R()*.5),R()*1.25,63*cos(a),56*sin(a),76*cos(a+.05*R()),66*sin(a+.07*R()))}
   })
 }
 function chelicera(mode,side,ventral){
   return cached('chelicera'+mode+side+ventral,94,80,45,40,c=>{
     const pal=pr[mode];volume(c,1,0,29,17,pal,.06*side);guard(c,1,0,27,15,pal,570,8,.4);
     if(ventral)for(let i=0;i<195;i++){
       const x=R()*35-9,y=-side*(3+R()*10);
       stroke(c,alpha(choose(['#de5c33','#f29055','#c04224']),.75*R()),.72,x,y,x-3,y-side*8,x-7,y-side*(8+3*R()))
     }
   })
 }
 function fang(c,x,y,side,pigment){
   const tint=(a,b,h)=>'rgb('+a.map((k,i)=>Math.round(mix(k,b[i],h))).join(',')+')';
   const enamel=pigment<.45?tint([252,244,214],[168,71,34],pigment/.45):tint([168,71,34],[28,23,29],(pigment-.45)/.55);
   c.save();c.translate(x,y);c.scale(1,side);
   c.beginPath();c.moveTo(1,6);c.bezierCurveTo(-5,10,-27,7,-35,-8);c.bezierCurveTo(-21,1,-8,0,-3,-4);c.bezierCurveTo(2,-7,6,2,1,6);
   fill(c,lin(c,0,-6,0,8,'#743527',enamel,enamel,'#62322b'),alpha('#d1ab94',.66),.56);
   stroke(c,'#fff6e9ab',.95,-1,4,-13,7,-27,-2);c.restore()
 }


 // In local coordinates the head faces +x and the viewer is towards +z.
 // Four pairs of walking legs. Pair zero is the pedipalps, without metatarsi.
 const pairs=[];
 for(let side of [-1,1])for(let j=4;j>=0;j--){
   const [x,y,angle,size,flair]=[[39,14,19,.71,-8],[24,22,45,1.01,-15],[6,28,78,.93,-10],[-16,25,108,.9,9],[-31,18,141,1.08,12]][j];
   const chain=j?[0,1,2,3,4,5,6]:[0,1,2,3,4,6];
   const lens=chain.map(k=>lengths[k]*size*(j===0&&k===2?.87:1));
   pairs.push({x,y,angle,side,j,flair,chain,lens,span:lens.reduce((a,b)=>a+b),phase:side*2.64+j*4.34})
 }
 function vector(az,el){az*=pi/180;el*=pi/180;return [cos(az)*cos(el),sin(az)*cos(el),sin(el)]}
 function pose(pair,dorsal,t,openness=0){
   const {side,j,x,y,angle,phase,chain,lens,flair}=pair;
   const grow=sin(t*13+phase)*2.2,drift=sin(phase+4.1*t)*2.6;
   const arcs=dorsal?[4,15,44,1,-46,-31,-4]:[4,19,29,40,65,100,132];
   const open=[5,13,10,18,22,21,38],fold=[9,31,53,67,87,127,156];
   const roots=[v(x,side*y)],dirs=[];
   for(let i=0;i<chain.length;i++){
     const k=chain[i];let az=angle+drift+flair*sat((k-2)/3),el=arcs[k]+grow;
     if(dorsal){
       const aim=(side>0?[19,47,79,115,151]:[20,47,84,120,149])[j];
       const wrist=(side>0?[5,20,60,94,144]:[7,24,67,122,160])[j];
       az=mix(aim,wrist,go(2,4.5,k))+drift+sin(phase+6*t+k*.55)*4;
       if(k===6)az+=sin(phase*4)*11;
       if(k===2)el+=7+5*sin(phase*3.6)-(j===0?22:0);
       if(k===4)el+=7*sin(2*phase)-7;
       if(k===5)el+=8*sin(2*phase)-7
     }else{
       el=mix(el,openness>0?open[k]:fold[k],abs(openness))+grow;
       az+=flair*.22+sin(phase+3*t)*5+(k>=4?4*sin(phase+k*.2):0);
       if(!j){az+=2;el+=k>2?11:1}
       az+=((side>0?[3,-8,-19,-17,11]:[6,-12,-4,9,25])[j]+5*grow)*go(2,5,k);
       if(k>=4)el+=6*sin(2*phase+k)
     }
     const dir=vector(side*az,el);roots.push(add(roots[i],scale(dir,lens[i])));dirs.push(dir)
   }
   return {roots,dirs}
 }
 function spin([x,y,z],a){return [x*cos(a)-z*sin(a),y,z*cos(a)+x*sin(a)]}
 function tilt([x,y,z],a){return [cos(a)*x-sin(a)*y,sin(a)*x+cos(a)*y,z]}
 function camera([x,y,z],a){return [x,y*cos(a)-z*sin(a),z*cos(a)+y*sin(a)]}
 let tinted=false;
 function limb(c,list,pair,mode,dorsal,weight,coverage,shade){
   const {chain,j}=pair,s=j?1:.82;
   for(let k=0;k<list.length-1;k++){
     const [x,y,z]=list[k],[u,h]=list[k+1];
     const a=atan2(h-y,u-x),len=hypot(h-y,u-x),id=chain[k],r=widths[id]*s*weight;
     const cut=coverage?coverage[k]:1;
     if(cut<.015)continue;
     if(shade){
       if(tinted)continue;
       const shadow=cached('contact',120,72,60,36,g=>aura(g,0,0,60,36,'#00030ad9'),1.5);
       stamp(c,shadow,(x+u)*.5+5,(y+h)*.5+12+max(0,z)*.037,a,(len+52)/120,(r+19)/36);
       continue
     }
     const sprite=segment(mode,id,dorsal);
     const norm=lengths[id]*s*weight,ratio=len/(norm*cut),sy=weight*s*(cos(a)<0?-1:1);
     if(ratio<.7)oval(c,x,y,r*.89,r*.9,rad(c,x-4,y-7,r*1.7,pr[mode].light,pr[mode].side,pr[mode].base));
     stamp(c,sprite,x,y,a,max(len,min(r*1.12,norm)*cut)/lengths[id],sy);
   }
 }
 function drawFace(c,P,mode,dorsal,rot,size,harden){
   for(let s of [-1,1]){
     const q=P(v(74,16*s,dorsal?-8:8));
     stamp(c,chelicera(mode,s,!dorsal),q[0],q[1],rot,size,size);
     if(!dorsal){
       c.save();c.translate(q[0],q[1]);c.rotate(rot);c.scale(size,size);
       fang(c,22,-s*5,s,harden);c.restore()
     }
   }
 }
 function drawAbdomen(c,P,mode,dorsal,rot,size){
   const q=P(v(-146,0,1));stamp(c,abdomen(mode,dorsal),q[0],q[1],rot,size,size*.98)
 }
 function pivot(c,P,mode,dorsal,rot,size){
   const q=P(v(0,0,2));stamp(c,dorsal?lid(mode):underside(mode),q[0],q[1],rot,size,size*.99)
 }
 function bodyShadow(c,P,n){
   if(tinted)return;
   for(let [x,y,w,h] of [[-150,0,124,95],[0,0,108,89],[66,0,63,54]]){
     const p=P(v(x,y));aura(c,p[0],p[1]+10,w*n,h*n,'#01040bec')
   }
 }
 function still(c,P,t,mode,rot,n){
   const parts=pairs.map(pair=>[pair,pose(pair,true,t).roots.map(P)]);
   bodyShadow(c,P,n);
   for(const [pair,pts] of parts)limb(c,pts,pair,mode,true,n,null,true);
   drawAbdomen(c,P,mode,true,rot,n);drawFace(c,P,mode,true,rot,n,1);
   for(const [pair,pts] of parts)limb(c,pts,pair,mode,true,n);
   pivot(c,P,mode,true,rot,n)
 }
 // Arc-length sampling between the new coxa and its sleeve. As the opening
 // recedes, more distal segments are revealed. The release order is illustrative.
 function extraction(pair,origin,socket,t,free,stretch){
   const {side,chain,j,lens,phase,span}=pair;
   const out=[origin],portion=[],bend=sin(phase+t*64)*4;
   const resting=pose(pair,false,t,stretch);
   if(free>=1)return {roots:resting.roots.map(p=>add(origin,delta(resting.roots[0],p)))};
   const width=j?(.57+.15*j):.34;
   const dist=hypot(...delta(origin,socket)),bow=sat(dist/244);
   const curveAmount=[10,52,97,90,52][j];
   const bridge=f=>{
     const line=vMix(origin,socket,f),arc=sin(f*pi)*bow;
     return add(line,[arc*curveAmount*.23,side*arc*(curveAmount+bend),arc*((4-j)*14+12)])
   };
   const samples=[origin],measures=[0];
   for(let k=1;k<=24;k++){
     const p=bridge(k/24);measures.push(measures[k-1]+hypot(...delta(samples[k-1],p)));samples.push(p)
   }
   const length=measures[24],emerged=free>0||length>=span;
   let along=0;
   for(let i=0;i<chain.length;i++){
     const f=emerged?1:sat((length-along)/lens[i]);
     if(f<.015)break;
     portion.push(f);along+=lens[i];
     const mark=min(length,along*(emerged?length/span:1));
     let k=1;
     while(k<24&&measures[k]<mark)k++;
     const p=vMix(samples[k-1],samples[k],(mark-measures[k-1])/(measures[k]-measures[k-1]||1));
     if(free>0){
       const b=resting.dirs[i],a=unit(delta(bridge((along-lens[i])/span),bridge(along/span)));
       const turn=go(0,1,sat(free+sin(free*pi)*(.1-.026*i)));
       let d=vMix(a,b,turn);d[2]+=.54*sin(turn*pi);
       d[1]+=side*.14*width*sin(turn*pi);
       out.push(add(out[i],scale(unit(d),(1+(length/span-1)*(1-go(0,.13,turn)))*lens[i])))
     }else out.push(p)
   }
   return {roots:out,portion}
 }


 function openScene(t){
   const pull=go(.248,.675,t),flip=go(.255,.74,t);
   const angle=go(.217,.42,t)*.66+go(.37,.61,t)*.57+go(.59,.705,t)*1.72;
   const crack=go(.16,.32,t),extend=go(.635,.765,t),harden=go(.812,.964,t);
   const flex=(.14*sin(109*t)+.08*sin(t*64-4))*go(.3,.48,t)*(1-go(.76,.88,t));
   const size=1+.076*extend,rot=-.09+.048*pull,elev=.257-.14*flip;
   const dist=23*crack+395*pull+50*go(.63,.81,t);
   const front=dist*.51+12;
   const offset=v(-dist,0,31*crack+88*sin(flip*pi)+18*pull);
   const local=p=>add(offset,spin(p,angle));
   const toCamera=p=>camera(tilt(add(p,v(front/size,0,0)),rot),elev);
   const livePoint=p=>toCamera(scale(p,size)),castPoint=p=>toCamera(local(p));
   const old=[],fresh=[],concealed=[];
   for(const pair of pairs){
     const j=pair.j,s=pair.side,release=[.399,.516,.471,.481,.591][j]+.006*s;
     const open=-.63*go(.26,.515,t)+.83*go(.63,.71,t);
     const pose0=pose(pair,false,.21+pull*.5,open);
     old.push([pair,pose0.roots.map(castPoint)]);
     const o=pose0.roots[0],joint=local(o);
     const start=scale(o,size),f=go(release,release+.089,t);
     const stretch=-.82+.63*go(.58,.666,t)+1.02*extend-.9*go(.76,.811,t)+flex*sin(pair.phase+t*31);
     const leg=extraction(pair,start,joint,t,f,stretch);
     fresh.push([pair,leg.roots.map(toCamera),leg.portion]);
     if(f===0){
       let left=pair.span-leg.roots.slice(1).reduce((sum,p,i)=>sum+hypot(...delta(leg.roots[i],p)),0);
       const hidden=[castPoint(o)];
       for(let i=0;i<pair.lens.length&&left>0;i++){
         const q=pair.lens[i];hidden.push(castPoint(vMix(pose0.roots[i],pose0.roots[i+1],sat(left/q))));left-=q
       }
       concealed.push([pair,hidden])
     }
   }
   function live(c){
     if(tinted){
       c.save();c.globalAlpha=.72;
       for(const [a,b] of concealed)limb(c,b,a,'fresh',false,size*.85);
       c.restore()
     }
     bodyShadow(c,livePoint,size);
     for(const [a,b,d] of fresh)limb(c,b,a,'fresh',false,size,d,true);
     drawAbdomen(c,livePoint,'fresh',false,rot,size*(1-.039*pull));
     pivot(c,livePoint,'fresh',false,rot,size);
     for(const [a,b,d] of fresh)limb(c,b,a,'fresh',false,size,d);
     drawFace(c,livePoint,'fresh',false,rot,size,harden)
   }
   function shell(c){
     const turning=cos(angle),sx=max(.23,abs(turning));
     const belly=go(.257,.464,t),fold=go(.235,.434,t),inside=go(1.27,1.78,angle);
     const [x,y]=castPoint(v()),[u,h]=castPoint(v(-149+129*belly,0,2));
     for(const [a,b] of old)limb(c,b,a,'cast',false,1,null,true);
     if(belly<1)stamp(c,abdomen('worn',false),u,h,rot-.4*belly,1-.68*belly,1-.25*belly,1-go(.19,1,belly));
     if(belly>0){
       const remnant=cached('membrane',190,155,28,74,g=>{
         for(let i=0;i<11;i++){
           const sg=i%2?1:-1,xx=17+i*7,yy=sg*(2+R()*18),a=R()*2.2;
           g.save();g.translate(xx,yy);g.rotate((a-1)*.54);
           g.beginPath();g.moveTo(-20,-8);g.bezierCurveTo(-12,-31,1,-33,12,-19);
           g.quadraticCurveTo(41,-6,40,8);g.bezierCurveTo(37,31,1,23,-7,15);g.lineTo(-20,-8);
           fill(g,lin(g,-7,-20,28,20,'#895837de','#442b229e','#e2aa71ae','#723f21dd','#311e19ed'),'#d9b48f73',1);
           for(let j=0;j<9;j++)stroke(g,alpha('#ffdeaa',R()*.42),.38+R()*.56,0,R()*28-24,8,R()*45-26,37,R()*27-14);
           guard(g,9,1,26,18,pr.cast,140,9,.3);g.restore()
         }
       });
       stamp(c,remnant,x,y,rot+.2,.92*belly,.85,belly)
     }
     if(inside<1)stamp(c,underside('worn'),x,y,rot,sx,1,1-inside);
     for(let s of [-1,1]){
       const mouth=castPoint(v(72,s*16,8));
       stamp(c,chelicera('worn',s,true),mouth[0],mouth[1],rot,turning,1);
       c.save();c.translate(mouth[0],mouth[1]);c.rotate(rot);c.scale(turning,1);fang(c,24,-s*5,s,1);c.restore()
     }
     const turn=go(.268,.471,t);
     if(turn<1)for(const [a,b] of old)limb(c,b,a,'worn',false,1);
     if(turn>0){
       c.save();c.globalAlpha*=turn;
       for(const [a,b] of old)limb(c,b,a,'cast',false,1);
       c.restore()
     }
     if(inside>0)stamp(c,inner(),x,y,rot,-sx,1,inside);
     if(fold<1&&crack>.05){
       c.save();c.translate(x,y);c.rotate(rot);c.globalAlpha*=sin(pi*fold)*crack;
       stroke(c,'#ffcf87',2,37,-41,76,-26,72,36,40,45);c.restore()
     }
   }
   function cap(c){
     const q=toCamera(v(-10+crack*50-288*go(.29,.64,t),-crack*135-100*go(.31,.62,t),-42));
     stamp(c,lid('worn'),q[0],q[1],rot+crack*1.23,.98-.12*crack,.95-.23*crack,crack*.9)
   }
   return {shell,cap,live,crack,pull,extend,angle}
 }
 let composite;
 function layer(c,f,name,focus){
   if(focus==='both'){f(c);return}
   if(!composite)composite=board(1360,930,1.25);
   const b=composite.c,is=focus===name;
   c.save();b.save();b.clearRect(0,0,1360,930);b.translate(680,465);tinted=true;f(b);tinted=false;
   if(is){
     b.globalCompositeOperation='source-atop';b.fillStyle=name==='old'?'#ffa72782':'#03ffce72';
     b.fillRect(-680,-465,1360,930)
   }
   b.restore();c.globalAlpha*=is?1:.17;
   c.drawImage(composite.canvas,-680,-465,1360,930);c.restore()
 }
 function paint(c,t,focus='both'){
   c.save();c.drawImage(substrate,0,0,W,H);c.translate(W/2,H/2);
   if(t<.151){
     const n=.918+.017*go(.02,.15,t),angle=-.145-.017*sin(t*16);
     function top(size,mode){
       return ctx=>still(ctx,p=>add(camera(tilt(scale(p,size),angle),.17),v(17)),t,mode,angle,size)
     }
     if(focus==='new')layer(c,top(n*.94,'fresh'),'new',focus);
     layer(c,top(n,'worn'),'old',focus)
   }else if(t<.855){
     const art=openScene(t);
     const zoom=1.116-.242*go(.26,.62,t)-.09*go(.64,.74,t);
     c.translate(0,16*art.extend+10);c.scale(zoom,zoom);
     layer(c,art.cap,'old',focus);
     if(t>.246||focus==='new')layer(c,art.live,'new',focus);
     layer(c,art.shell,'old',focus)
   }else{
     const n=.88+.035*go(.855,1,t),rot=-.077;
     const old=openScene(.79);
     c.save();c.translate(-150,4);c.scale(.63,.63);
     layer(c,old.shell,'old',focus);layer(c,old.cap,'old',focus);c.restore();
     const project=p=>add(camera(tilt(scale(p,n),rot),.17),v(143,0));
     layer(c,ctx=>still(ctx,project,t,'velvet',rot,n),'new',focus)
   }
   c.restore()
 }
 return {paint,fang,lin,oval,rad,stroke,go}
}

// Each chapter has its own magnified study. Amber is old, turquoise is new.
function study(c,art,t,i,focus){
 const {stroke,oval,lin,rad,go,fang}=art;
 const {sin,cos,PI}=Math,A='#ffbf78',B='#53ecd1';
 const visibility=n=>n===focus||focus==='both'?1:.32;
 const mark=(s,x,y,col,align='left')=>{
   c.fillStyle=col;c.font='600 14px system-ui,sans-serif';c.textAlign=align;c.fillText(s,x,y)
 };
 function arrow(x1,y1,x2,y2,color){
   c.save();c.translate(x2,y2);c.rotate(Math.atan2(y2-y1,x2-x1));
   stroke(c,color,2.1,-Math.hypot(y2-y1,x2-x1),0,0,0);
   stroke(c,color,2.1,-7,-5,0,0);stroke(c,color,2.1,-7,5,0,0);c.restore()
 }
 function folds(u,level,extent){
   c.save();c.globalAlpha=visibility('new');
   const start=(320-extent)*.5;
   const height=x=>level+Math.cos(x*12*PI+.5)*u*9+2*sin(x*2*PI);
   c.beginPath();
   for(let n=0;n<=300;n++)c.lineTo(start+extent*n/300,height(n/300));
   c.lineTo(320-start,level+24);c.lineTo(start,level+24);
   c.fillStyle=lin(c,0,level-12,0,level+25,'#32a38f','#185058','#122c38');c.fill();
   for(let j=0;j<2;j++){
     c.beginPath();
     for(let n=0;n<=300;n++)c.lineTo(start+extent*n/300,height(n/300)+j*6);
     c.lineWidth=j?1.4:4.1;c.strokeStyle=j?'#279b91':B;c.stroke()
   }
   c.restore()
 }
 c.save();c.clearRect(0,0,320,146);c.lineJoin=c.lineCap='round';
 c.fillStyle=rad(c,154,60,192,'#132d39','#071522');c.fillRect(0,0,320,146);
 for(let x=10;x<=320;x+=15)for(let y=11;y<140;y+=15)oval(c,x,y,.68,.68,'#89d6e02b');
 if(i===0){
   const u=go(0,.151,t);
   c.save();c.globalAlpha=visibility('old');
   for(let j=0;j<12;j++){
     const x=18+17*j;
     stroke(c,'#e8b18494',1.45,x,49,x+2,33,x+11+5*cos(j*6),25+9*sin(j*2))
   }
   stroke(c,'#96613d',14,18,52,153,46,301,52);
   stroke(c,A,3,18,45,153,39,301,45);stroke(c,'#ef9d598c',2,18,54,153,48,301,54);c.restore();
   folds(.53+.47*u,75+4*u,284);
   mark('Gammel hud',302,24,A,'right');mark('Ny hud',18,131,B);
   stroke(c,B,1,110,126,124,126,146,88);oval(c,146,88,2,2,B);
   stroke(c,A,1,278,31,279,46);oval(c,279,46,2,2,A)
 }else if(i===1){
   const u=go(.151,.33,t);
   c.save();c.globalAlpha=visibility('new');
   c.beginPath();c.moveTo(58,92);c.bezierCurveTo(93,61,169,47,241,89);
   c.quadraticCurveTo(269,109,233,111);c.lineTo(77,111);c.closePath();c.fillStyle=lin(c,0,67,0,122,'#45bcab','#164950','#0a313c');
   c.fill();c.strokeStyle=B;c.lineWidth=2.1;c.stroke();c.restore();
   c.save();c.globalAlpha=visibility('old');
   stroke(c,'#b98451',9,51,92,83,132,211,133,267,98);stroke(c,A,2,48,94,83,138,211,140,268,101);
   c.translate(51,89);c.rotate(-.22*u);
   c.beginPath();c.moveTo(0,0);c.bezierCurveTo(27,-36,164,-70,217,-3);c.quadraticCurveTo(107,-18,0,0);
   c.fillStyle=lin(c,0,-43,0,0,'#ce925b','#593a35');c.fill();c.strokeStyle=A;c.lineWidth=2;c.stroke();
   for(let n=0;n<12;n++)stroke(c,'#f7be799b',.87,34+n*12,-18-14*sin(PI*n/12),28+n*12,-32-12*sin(PI*n/12));
   c.restore();
   mark('Ryggskjold',13,24,A);stroke(c,A,1,55,30,87,69-8*u);oval(c,87,69-8*u,2,2,A);
   arrow(281,91,281,69-34*u,A)
 }else if(i===2){
   const u=go(.33,.638,t),tip=31+u*177;
   c.save();c.globalAlpha=visibility('old');oval(c,172,73,10,21,'#573723',0,A,1.2);
   c.beginPath();c.moveTo(171,50);c.lineTo(38,54);c.bezierCurveTo(1,54,1,90,37,92);c.lineTo(171,95);
   c.fillStyle=lin(c,0,48,0,95,'#cb8d52','#503527','#281e20','#94643f');c.fill();c.strokeStyle=A;c.lineWidth=2.3;c.stroke();
   for(let j=0;j<14;j++){
     const x=39+10*j;
     stroke(c,A+'80',1,x,53-j*.22,x-6,46,x-9,40+6*cos(j*5));
     stroke(c,A+'80',1,x,92+j*.23,x-3,101,x-9,101+4*sin(j*3))
   }c.restore();
   c.save();c.globalAlpha=visibility('new');c.beginPath();c.rect(7,40,295,65);c.clip();
   for(let j=0;j<4;j++){
     const x=tip+j*73;
     c.beginPath();c.moveTo(x+12,60-j);c.lineTo(x+64,60-j);c.quadraticCurveTo(x+82,70,x+66,84+j);
     c.lineTo(x+12,84+j);c.bezierCurveTo(x-4,84+j,x-4,60-j,x+12,60-j);
     c.fillStyle=lin(c,0,58,0,90,'#63ebca','#268687','#0e494e');c.fill();c.strokeStyle=B;c.lineWidth=1.4;c.stroke();
     stroke(c,'#c4fff695',1.4,x+11,66,x+39,63,x+68,66)
   }
   c.restore();c.save();c.globalAlpha=visibility('old');
   stroke(c,A,2.8,171,50,150,70,167,92,171,95);
   for(let v of [58,108]){stroke(c,A,1.4,v,54,v-2,61);stroke(c,A,1.3,v,87,v,93)}
   c.restore();mark('Gammelt skall',17,25,A);arrow(232,42,284,42,B);
   mark('Bein',302,128,B,'right');stroke(c,B,1,265,123,241,123,232,83);oval(c,232,83,2.4,2.4,B)
 }else if(i===3){
   const u=go(.64,.79,t);
   folds(1-.95*u,77,193+94*u);arrow(138,42,82-45*u,42,B);arrow(182,42,238+45*u,42,B);
   mark('Foldene retter seg ut',160,131,B,'center')
 }else{
   const u=go(.815,.969,t);
   const sample=(x,k)=>{
     c.save();c.translate(x,81);c.scale(-2.5,2.5);c.rotate(.39);fang(c,0,0,1,k);c.restore()
   };
   sample(33,0);sample(209,u);arrow(143,62,176,62,'#b1c5cc');
   mark('Ny giftklo',74,125,'#fbe3ba','center');mark('Senere',245,125,'#d6e6f4','center')
 }
 c.restore()
}

const root=document.querySelector('[data-moult]');
if(!root)return;
const $=s=>root.querySelector(s),all=s=>Array.from(root.querySelectorAll(s));
const parent=root.closest('.iv-moult'),holder=root.parentElement;
const modal=parent.querySelector('.em-dialog'),pop=$('.em-pop');
const image=$('.em-main'),inset=$('.em-detail'),clock=$('.em-time'),time=$('input[type=range]');
const player=$('.em-play'),speed=$('.em-rate'),chapters=all('[data-em-stage]'),modes=all('[data-em-mode]');
const entries=all('.em-step'),orientation=$('.em-orientation span');
const labels=chapters.map(e=>e.querySelector('span').textContent);
const focusNames={both:'Vanlige farger',new:'Edderkoppen er markert i turkis',old:'Det gamle skallet er markert i gult'};
const states=[
 ['Tarantellen sett ovenfra før hudskiftet.','Ny hud ligger i folder under den gamle.'],
 ['Tarantellen ligger på ryggen. Det gamle ryggskjoldet løsner.','Ryggskjoldet løsner, sett fra siden.'],
 ['Tarantellen trekker beina ut av det gamle skallet og kommer ut mot høyre.','Et bein glir ut av det hule skallet.'],
 ['Tarantellen strekker seg ved siden av det tomme skallet.','Foldene i den nye huden retter seg ut.'],
 ['Tarantellen hviler. Det tomme skallet ligger til venstre.','Den lyse giftkloa blir gradvis mørkere.']
];
const starts=[0,.151,.33,.645,.815],seek=[0,.306,.485,.745,.968],duration=24000;
let t=0,mode='both',index=-1,previous='',art,playing=false,last=0,request=0,slow=false,ready=false;
const stage=()=>t<starts[1]?0:t<starts[2]?1:t<starts[3]?2:t<starts[4]?3:4;
function createSurface(w,h){
 const n=document.createElement('canvas');n.width=w;n.height=h;return n
}
function describe(){
 const i=stage();if(i===index&&previous===mode)return;
 image.setAttribute('aria-label',states[i][0]+' '+focusNames[mode]+'.');
 inset.setAttribute('aria-label',states[i][1]);previous=mode;
 if(i===index)return;
 index=i;
 entries.forEach((e,k)=>{e.hidden=k!==i});
 chapters.forEach((e,k)=>e.setAttribute('aria-pressed',String(k===i)))
}
function render(){
 if(!art)return;
 describe();
 const c=image.getContext('2d'),d=inset.getContext('2d');
 c.setTransform(image.width/1000,0,0,image.height/660,0,0);
 art.paint(c,t,mode);
 d.setTransform(2,0,0,2,0,0);
 study(d,art,t,index,mode);
 time.value=Math.round(t*1000);
 time.setAttribute('aria-valuetext',labels[index]+', '+Math.round(100*t)+'%');
 $('.em-rail span').style.width=(100*t)+'%';
 const stamp='0:'+String(Math.floor(t*24)).padStart(2,'0')+' / 0:24';
 if(clock.textContent!==stamp)clock.textContent=stamp;
 const view=t<.151?'Før hudskiftet':t<.855?'På ryggen':'Etter hudskiftet';
 if(view!==orientation.textContent)orientation.textContent=view;
 const action=playing?'Pause':t>=1?'Spill igjen':'Spill';
 if(player.dataset.action!==action){
   const title=action==='Pause'?'Sett hudskiftet på pause':action==='Spill igjen'?'Spill hudskiftet på nytt':'Spill av hudskiftet';
   player.setAttribute('aria-label',title);player.title=title;player.dataset.action=action
 }
}
function resize(){
 if(!ready)return;
 const width=Math.max(620,Math.min(1900,Math.round(image.clientWidth*(window.devicePixelRatio||1.15))));
 if(image.width!==width){image.width=width;image.height=Math.round(width*.66);render()}
}
function stop(){playing=false;cancelAnimationFrame(request);last=0}
function tick(now){
 if(!playing)return;
 if(last)t=Math.min(1,t+Math.min(120,Math.max(0,now-last))*(slow?.5:1)/duration);
 last=now;
 if(t===1)stop();
 render();if(playing)request=requestAnimationFrame(tick)
}
function pause(){if(playing){stop();render()}}
function setT(u){stop();t=u;render()}
function toggle(){
 if(playing){pause();return}
 if(t===1)t=0;
 playing=true;last=0;render();request=requestAnimationFrame(tick)
}
function enlarge(){
 if(modal.open){modal.close();return}
 holder.style.minHeight=root.offsetHeight+'px';
 modal.appendChild(root);modal.showModal();
 pop.title='Lukk den store tegningen';pop.setAttribute('aria-label',pop.title);pop.focus({preventScroll:true});resize()
}
function mount(){
 if(ready)return;
 const c=image.getContext('2d'),d=inset.getContext('2d');
 if(!c||!d)return;
 try{art=moultPlate(createSurface);render()}
 catch(err){art=null;entries.forEach(e=>{e.hidden=false});return}
 ready=true;
 player.addEventListener('click',toggle);
 time.addEventListener('pointerdown',pause);
 time.addEventListener('input',()=>setT(Number(time.value)/1000));
 speed.addEventListener('click',()=>{slow=!slow;speed.setAttribute('aria-pressed',String(slow))});
 chapters.forEach((el,i)=>el.addEventListener('click',()=>setT(seek[i])));
 modes.forEach(el=>el.addEventListener('click',()=>{
   mode=el.dataset.emMode;modes.forEach(b=>b.setAttribute('aria-pressed',String(b===el)));render()
 }));
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
 if(modal&&typeof modal.showModal==='function'){
   pop.hidden=false;pop.addEventListener('click',enlarge);
   modal.addEventListener('close',()=>{
     holder.appendChild(root);holder.style.minHeight='';
     pop.title='Forstørr tegningen';pop.setAttribute('aria-label',pop.title);resize();pop.focus({preventScroll:true})
   });
   modal.addEventListener('click',e=>{if(e.target===modal)modal.close()})
 }
 root.classList.add('em-active');
 for(const node of [image,inset,$('.em-orientation'),$('.em-player'),$('.em-chapters'),$('.em-focus'),parent.querySelector('.em-hint')])node.hidden=false;
 $('.em-poster').hidden=true;
 resize();
 if('ResizeObserver' in window)new ResizeObserver(resize).observe(image);
 else window.addEventListener('resize',resize);
 if('IntersectionObserver' in window){
   new IntersectionObserver(entries=>{
     if(!entries[0].isIntersecting&&!modal.open)pause()
   }).observe(root)
 }
}
if('IntersectionObserver' in window){
 const nearby=new IntersectionObserver(rows=>{
   if(rows.some(r=>r.isIntersecting)){nearby.disconnect();mount()}
 },{rootMargin:'500px'});
 nearby.observe(root)
}else mount();

})();
    },
    sanser(){
(() => {
const {sin,abs,exp,pow}=Math,tau=2*Math.PI;
function halo(c,x,y,r,col){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)}
function dot(c,x,y,r,col){c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=col;c.fill()}
function bg(c,w,h){const g=c.createRadialGradient(w*.55,h*.4,0,w*.54,h*.4,w*.77);g.addColorStop(0,'#1f414a');g.addColorStop(.52,'#0c2433');g.addColorStop(1,'#05131f');c.fillStyle=g;c.fillRect(0,0,w,h);
 for(let i=0;i<w;i+=45){c.fillStyle='#74b5bd0c';c.fillRect(i,0,1,h);c.fillRect(0,i,w,1)}
}
// A magnified conceptual view of the existing air-sensitive hairs. Particles show air flow.
function senses(){
 let seed=27;const rnd=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
 const strands=Array.from({length:1950},()=>[rnd()*864-30,rnd(),rnd(),rnd()]);
 const dust=Array.from({length:178},()=>[rnd()*1040,rnd()*340,rnd()]);
 return (c,u,r,strength)=>{
  c.save();c.scale(r/800,r/800);const h=800/r;c.translate(0,0);bg(c,800,540);
  const gust=(i)=>Math.sin((u-i*.042)*tau)*strength*.142;
  c.save();c.globalAlpha=Math.min(strength*2,1);for(const [x,y,j] of dust){c.fillStyle=j>.8?'#c8fff381':'#a6f7ff4c';c.fillRect((x+u*650*(.5+.5*j))%1040,y+12*sin(tau*u+j*5),1+j*3,1+j*3)}
  for(let j=0;j<4;j++){
    const y=98+j*40;c.beginPath();
    for(let x=-10;x<=820;x+=4){let v=y+16*strength*sin(x/115-u*tau)+5*sin(j+u*tau*2);c.lineTo(x,v)}
    let g=c.createLinearGradient(0,0,800,0);for(let i=0;i<=20;i++){let d=abs(1.45*(u%1)-.22-i/20);g.addColorStop(i/20,'rgba(97,237,214,'+(.12+.87*exp(-d*d*60))+')')}
    c.lineWidth=3;c.strokeStyle=g;c.stroke()
  }
  c.restore();const surface=x=>347+pow(x-386,2)*.00024;
  const g=c.createLinearGradient(0,347,0,516);g.addColorStop(0,'#926034');g.addColorStop(.36,'#5a3928');g.addColorStop(1,'#140e16');
  c.beginPath();c.moveTo(-15,731);for(let i=-15;i<=820;i+=4)c.lineTo(i,surface(i));c.lineTo(820,731);c.fillStyle=g;c.fill();
  for(let [x,q,v,k] of strands){
    let y=surface(x)+q*241; c.strokeStyle=['#ffd5987d','#55312099','#f2c08290','#201820bc'][Math.floor(k*4)];c.lineWidth=1+v*1.6;
    c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+v*21,y-16*v,x+v*50,y-19*v);c.stroke()
  }
  for(let [i,l] of [132,216,294,182,253,148].entries()){
    const x=96+i*118,y=surface(x);
    c.fillStyle='#160f11';c.strokeStyle='#d7a562';c.lineWidth=4;c.beginPath();c.ellipse(x,y,24,11,0,0,tau);c.fill();c.stroke();
    c.save();c.translate(x,y);c.rotate(gust(i)+.04+i*.024);
    c.beginPath();c.moveTo(-7,0);c.quadraticCurveTo(-8,-l*.64,18,-l);c.quadraticCurveTo(2,-l*.6,8,0);c.fillStyle='#f6d39b';c.fill();
    c.strokeStyle='#fff2c5';c.lineWidth=1.65;c.beginPath();c.moveTo(-5,0);c.quadraticCurveTo(-7,-l*.55,18,-l);c.stroke();
    c.restore();halo(c,x,y,31,'#62ffdd80');dot(c,x,y,6,'#baffee')
  }
  c.restore()
 }
}

// An interactive version of the air-sensitive hair illustration from the gallery.
const box=document.querySelector('.ka-wind'),canvas=box.querySelector('canvas'),ctx=canvas.getContext('2d');
if(!ctx)return;
const play=box.querySelector('button'),range=box.querySelector('input'),level=box.querySelector('output');
const paint=senses(),reduced=matchMedia('(prefers-reduced-motion: reduce)');
let playing=!reduced.matches,frame=0,phase=.24,previous=0,inView=true;
function draw(){
  ctx.setTransform(1.2,0,0,1.2,0,0);
  const strength=Number(range.value)/50;
  paint(ctx,phase,800,strength);
}
function tick(now){
  if(!playing||document.hidden||!inView||!Number(range.value)){frame=0;previous=0;return}
  if(!previous||now-previous>=32){
    if(previous)phase+=Math.min(now-previous,65)/3350*(.55+Number(range.value)/115);
    draw();previous=now;
  }
  frame=requestAnimationFrame(tick)
}
function sync(){
  cancelAnimationFrame(frame);previous=0;
  const val=Number(range.value),label=val===0?'Stille':val<35?'Svak':val<70?'Middels':'Sterk';
  play.disabled=!val;
  range.setAttribute('aria-valuetext',label);
  level.textContent=label;
  play.textContent=playing&&val?'Pause':'Spill';
  canvas.setAttribute('aria-label',val?'Seks sansehår på et edderkoppbein. Luftstrømmen bøyer hårene. Styrke '+label.toLowerCase()+'.':'Lufta står stille. De seks sansehårene er i ro.');
  draw();if(playing&&val&&inView&&!document.hidden)frame=requestAnimationFrame(tick)
}
play.addEventListener('click',()=>{playing=!playing;sync()});
range.addEventListener('input',sync);
reduced.addEventListener?.('change',()=>{if(reduced.matches){playing=false;sync()}});
document.addEventListener('visibilitychange',sync);
if('IntersectionObserver' in window)new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;sync()}).observe(canvas);
box.querySelector('.ka-wind-tools').hidden=false;canvas.hidden=false;
box.querySelector('img').hidden=true;sync();
})();

    },
    giftkloer(){
(function(){
'use strict';
// Introvertebrates · drawings in local anatomical coordinates.
// The eye maps and outlines are original simplified illustrations.
// In face coordinates +x is to the viewer's right and +y is down.
function makePlates(makeCanvas) {
  const {PI,cos,sin,hypot,sqrt,pow,atan2}=Math, TAU=2*PI;
  const aqua='#5bf2d3',gold='#ffd081', white='#ecf8fb';
  const kind=sp=>sp===2?gold:aqua;
  let seed=37;
  function noise(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
  function pick(a){return a[Math.floor(noise()*a.length)]}
  const cream=['#baa68fab','#ffe1b4b3','#ba885580','#e9ceb09c','#ffe6c99d','#88482390'];
  const warm=['#f48e4697','#ffbb697f','#d87a3eb7','#8f4c2db6','#ffb677bf','#ffd59991'];
  const dark=['#372c2ea3','#81767585','#b2957c7a','#17161ccc','#c3b6a07c','#1a1719be'];
  const silver=['#fdf6e5dd','#e4ecee96','#ccc8b5c9','#bac2c4b7','#767e88c3','#f5eee0de'];
  const black=['#3a465589','#cfd1c95d','#b4bdbb63','#16181f9e','#a4b5bb66','#191e28bf'];
  function dots(g,l){l.forEach(([p,s])=>g.addColorStop(p,s));return g}
  function glow(c,x,y,r,a,b,d){return dots(c.createRadialGradient(x,y,0,x,y,r),[[0,a],[.58,b],[1,d]])}
  function shade(c,x,y,X,Y,list){return dots(c.createLinearGradient(x,y,X,Y),list.map((s,i)=>[i/(list.length-1),s]))}
  function ep(c,x,y,a,b,r=0){c.beginPath();c.ellipse(x,y,a,b,r,0,TAU)}
  function oval(c,x,y,a,b,col,r){ep(c,x,y,a,b,r);c.fillStyle=col;c.fill()}
  function stroke(c,col,w){c.strokeStyle=col;c.lineWidth=w;c.stroke()}
  function line(c,x,y,a,b,col,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(a,b);stroke(c,col,w)}
  function mark(c,x,y,a=5,col=aqua){
    oval(c,x,y,a+3.6,a+3.6,'#061723e8');oval(c,x,y,a,a,col);
    ep(c,x,y,a+7,a+7);stroke(c,col+'99',1.8)
  }
  function fibre(c,x,y,ang,len,w,col,curve=0){
    const xx=cos(ang)*len,yy=sin(ang)*len;
    c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+xx*.55-curve*yy,y+yy*.55+curve*xx,x+xx,y+yy);
    stroke(c,col,w)
  }
  function halo(c,x,y,rx,ry,N,l,cols,slant=0,offset=0){
    for(let j=0;j<N;j++){
      const a=noise()*TAU,d=.85+noise()*.17;
      fibre(c,x+rx*d*cos(a),y+ry*d*sin(a),a+(noise()-.5)*.81+slant*cos(a)+offset,
        l*(.28+noise()**2),.35+noise()*.78,pick(cols),.13*cos(a))
    }
  }
  function velvet(c,x,y,rx,ry,cols,n,l=9,rear=.26){
    for(let i=0;i<n;i++){
      const a=noise()*TAU,d=sqrt(noise()),dx=rx*d*cos(a),dy=ry*d*sin(a);
      fibre(c,x+dx,y+dy,atan2(dy+ry*rear,dx)+.61*(noise()-.5),l*(.32+.86*noise()),.38+noise()*.92,pick(cols),.16*cos(a))
    }
  }
  const layers={};
  // Limit the number of large transparent layers retained on mobile devices.
  const cacheOrder=[];
  function tile(key,w,h,paint,res=2) {
    if(!layers[key]){
      const cvs=makeCanvas(w*res,h*res),g=cvs.getContext('2d');
      g.scale(res,res);g.translate(w/2,0);g.lineCap=g.lineJoin='round';
      const variation=key.replace(/^(face|lungs)([0-2]).*$/,'$1$2');
      const old=seed;seed=19271+variation.split('').reduce((a,d)=>31*a+d.charCodeAt(0)|0,0);
      paint(g);seed=old;layers[key]=cvs;
      if(res>1){cacheOrder.push(key);if(cacheOrder.length>8)delete layers[cacheOrder.shift()]}
    }
    return layers[key]
  }
  function backdrop(c,sp,h) {
    const bg=tile('field'+sp+'_'+h,520,h,g=>{
      g.fillStyle=glow(g,0,h*.5,310,sp===2?'#22384d':'#1e4147',sp===2?'#10283b':'#102d3a','#071a29');
      g.fillRect(-260,0,520,h);
      for(let i=0;i<5900;i++){
        const x=(noise()-.5)*520,y=noise()*h;
        oval(g,x,y,noise()*.8+.15,noise()*.82+.13,pick(['#fff4cb0b','#0409121d','#68dccd0f','#ebf4f407']))
      }
      for(let i=0;i<70;i++)oval(g,(noise()-.5)*520,noise()*h,.28+noise()*1.15,.28+noise(),pick(['#accbd93e','#f1c27e2b','#9ccad140']))
    },1);
    c.drawImage(bg,0,0,520,h)
  }
  function eye(c,x,y,r,h=r,rot=0,jumper=false){
    c.save();c.translate(x,y);c.rotate(rot);c.scale(r,h);
    oval(c,0,.03,1.14,1.14,'#090e12ed');
    oval(c,0,0,1.06,1.06,shade(c,-.6,-1,.8,.8,[jumper?'#dad9ce':'#b09268','#4c4437','#151820','#655343']));
    oval(c,0,0,.99,.99,glow(c,.24,.3,1.36,'#070c13','#050912','#353838'));
    oval(c,0,0,.94,.94,glow(c,-.24,-.37,1.42,'#344857','#0a141d','#020510'));
    oval(c,-.02,.045,.818,.83,glow(c,.02,.17,1.03,'#04070b','#010408','#0b121b'));
    ep(c,0,0,.945,.945);stroke(c,'#b2f0ef44',.039);
    c.beginPath();c.arc(0,-.02,.897,.57,2.5);stroke(c,jumper?'#8ddbd18e':'#ccab7889',.048);
    c.beginPath();c.arc(0,.04,.83,3.78,5.53);stroke(c,'#f9faf078',.045);
    oval(c,-.34,-.49,.31,.135,'#d9f3ff61',-.37);
    oval(c,-.43,-.5,.174,.101,'#fcffffdd',-.56);
    oval(c,-.17,-.58,.071,.069,'#f8ffffc7');
    if(r>16){
      oval(c,.39,.48,.19,.085,'#93f2ff30',-.71);
      oval(c,.62,-.22,.067,.13,'#f7fff925',-.42);
      oval(c,-.62,.05,.044,.044,'#faffff70')
    }
    c.restore()
  }
  // A single tapered limb segment. Bands and hairs are attached in its own frame.
  function piece(c,a,b,r0,r1,pal,thick=.5,light=0){
    const [x,y]=a,dx=b[0]-x,dy=b[1]-y,d=hypot(dx,dy);
    c.save();c.translate(x,y);c.rotate(atan2(dy,dx));
    const colors=pal==='ember'?['#482519','#ab5125','#f3923e','#be5724','#71301b','#281718']:
      pal==='wheat'?['#3c291e','#7a573a','#dca869','#95693e','#583722','#281816']:
      pal==='rust'?['#1e1011','#422423','#753d2a','#53281e','#251717','#0f1215']:
      pal==='snow'?['#424241','#e3dfcc','#f4eddf','#c0beb4','#858681','#343638']:
      pal==='brown'?['#211716','#372420','#62412e','#402b27','#241719','#15121a']:
      pal==='slate'?['#161522','#212835','#394651','#242b34','#12121a','#060910']:
      ['#161217','#2d2323','#423837','#241c1f','#131316','#0c0b10'];
    const strands=pal==='ember'?warm:pal==='wheat'?cream:pal==='snow'?silver:pal==='slate'?black:dark;
    const r=(r0+r1)/2;
    c.beginPath();c.moveTo(0,-r0);c.bezierCurveTo(.25*d,-r0*1.05,.72*d,-r1*1.06,d,-r1);
    c.bezierCurveTo(d+r1*.95,-r1,d+r1*.95,r1,d,r1);c.quadraticCurveTo(.5*d,r*1.06,0,r0);
    c.bezierCurveTo(-r0*.8,r0,-r0*.8,-r0,0,-r0);c.closePath();
    c.fillStyle=shade(c,0,-r,0,r,colors);c.fill();stroke(c,'#080a1166',1.7);
    for(let j=0;j<Math.floor(d*r*.28+50);j++){
      const u=noise(),v=noise()*2-1,rr=r0*(1-u)+r1*u;
      const outer=Math.abs(v)>.8;
      const len=(outer?5+19*noise()**2:3+8*noise())*(thick+.37);
      const color=light&&u>.73?pick(cream):pick(strands);
      fibre(c,d*u-3,rr*v,.46*(noise()-.5)+v*(outer?.63:.28),len,.31+noise()*.79,color,v*.155)
    }
    c.restore()
  }
  function feet(c,sp,lights,overlay=false){
    const j=sp===2,b=sp===1;
    for(const s of [-1,1]){
      c.save();c.scale(s,1);
      // Only the first walking leg on each side is inside this close crop.
      const leg=j?[[98,163],[166,158],[213,189],[228,241],[209,281],[226,299]]:
              b?[[85,147],[194,77],[223,104],[240,207],[261,267],[275,295]]:
                [[82,153],[185,86],[218,117],[238,211],[216,270],[232,301]];
      const rr=j?[19,21,16,13,9,6]:b?[23,22,19,15,11,7]:[31,31,24,21,16,11];
      if(!overlay)for(let i=4;i>=0;i--){
        piece(c,leg[i],leg[i+1],rr[i],rr[i+1],j?['slate','snow','slate','wheat','slate'][i]:
          b?['brown','rust','brown','brown','brown'][i]:['charcoal','ember','charcoal','charcoal','charcoal'][i],b?.32:j?.56:.95,!j&&!b&&i===2);
      }
      if(lights){
        c.strokeStyle=aqua;c.lineWidth=2.6;c.beginPath();
        c.moveTo(leg[0][0],leg[0][1]);
        for(let i=1;i<leg.length;i++){
          const [x,y]=leg[i];c.lineTo(Math.min(x,252),y);if(x>252)break
        }
        stroke(c,'#071b28aa',7);stroke(c,aqua,3.7);
        for(const p of leg.slice(1,-1))oval(c,...p,4,4,aqua)
      }
      c.restore()
    }
  }
  function dome(c,sp){
    if(sp===2){
      // A zebra jumper, viewed from in front. Four more eyes sit further back.
      const cap=()=>{
        c.beginPath();c.moveTo(0,32);c.bezierCurveTo(92,25,139,49,145,99);
        c.bezierCurveTo(157,163,117,184,64,194);
        c.bezierCurveTo(31,203,-31,203,-64,194);c.bezierCurveTo(-117,184,-157,163,-145,99);
        c.bezierCurveTo(-139,49,-92,25,0,32);c.closePath()
      };
      cap();c.fillStyle=glow(c,-27,69,170,'#49413c','#211e1e','#090d13');c.fill();
      c.save();c.clip();velvet(c,0,102,155,83,black,3200,10,.44);
      c.restore();
      for(const s of [-1,1]){
        for(let k=0;k<1700;k++){
          const x=noise()*140,a=(x-56)/56,t=noise(),bottom=(k%3===0);
          let y=bottom?165+18*t-20*a*a:46+21*t+21*(a+.02)**2;
          if(!bottom&&k%4===1)y-=9;
          fibre(c,s*x,y,(s<0?PI:0)+s*(noise()-.48-.63*(bottom?1:-1)*a),
            5+15*noise(),.4+noise()*.96,pick(k%7===0?black:silver),-.27*s);
        }
        for(let k=0;k<185;k++){
          const a=noise()*PI*2;
          fibre(c,s*(120+24*cos(a)),111+24*sin(a),a+.45*(noise()-.5),4+14*noise(),.43+noise(),pick(silver));
        }
        eye(c,s*122,109,20.5,21,0,true);
      }
      for(const s of [-1,1])eye(c,s*52,114,44.5,45,0,true);
      return
    }
    const fall=sp===1,rx=fall?121:142,ry=fall?65:74;
    halo(c,0,121,rx,ry,1150,16,fall?warm:cream);
    oval(c,0,121,rx,ry,glow(c,-19,73,153,fall?'#d67932':'#644632',fall?'#ae4619':'#302624','#100f14'));
    c.save();ep(c,0,121,rx,ry);c.clip();
    for(let k=0;k<5900;k++){
      const a=noise()*TAU,d=sqrt(noise()),x=rx*d*cos(a),y=121+ry*d*sin(a);
      const band=d>.8+.075*cos(6*a)||Math.abs(x)<24&&y<58;
      let tone=fall?(Math.cos(a*13+d)>.52?cream:warm):band?cream:dark;
      if(noise()<.12)tone=dark;
      fibre(c,x,y,atan2(y-94,x)+(noise()-.5)*.7,3+noise()*16,.34+noise()*1.03,pick(tone),cos(a)*.23)
    }
    oval(c,0,121,rx,ry,shade(c,0,58,0,173,['#1f0f100a','#150d100d','#100d12b9']));
    c.restore();
    oval(c,0,88,fall?33:35,20,glow(c,-8,76,38,'#78604b','#3c2e26','#201821'));
    for(let s of [-1,1]){
      eye(c,s*25,82,5.5,5.4);eye(c,s*15.5,81,4.3,4.3);
      eye(c,s*22.3,94,6.7,6.3);eye(c,s*8,92,fall?6.1:5.8,5.8)
    }
    for(let k=0;k<280;k++){
      const x=70*noise()-35;
      fibre(c,x,100+noise()*14,1.6-x*.037+noise()*.45,5+noise()*11,.47+noise()*.61,pick(fall?warm:cream))
    }
  }
  function palps(c,sp,lit){
    const j=sp===2,b=sp===1;
    for(const s of [-1,1]){
      c.save();c.scale(s,1);
      const rows=j?[[90,171],[108,185],[113,206],[101,239],[79,259]]:
                  b?[[79,132],[145,108],[165,140],[150,221],[125,267]]:
                  [[88,144],[148,135],[169,172],[146,244],[116,286]];
      const rr=j?[14,14,15,16,13]:b?[16,16,15,13,10]:[22,24,23,21,17];
      for(let i=0;i<4;i++){
        piece(c,rows[i],rows[i+1],rr[i],rr[i+1],j?'snow':b?(i===1?'rust':'brown'):i===1?'ember':'charcoal',j?.88:b?.56:1.06,!j&&!b&&i===2)
      }
      if(lit){
        c.beginPath();c.moveTo(...rows[0]);for(let i=1;i<5;i++)c.lineTo(...rows[i]);
        stroke(c,'#071b28aa',7);stroke(c,aqua,3.6);for(let p of rows.slice(1,-1))oval(c,...p,4,4,aqua);
      }
      c.restore()
    }
  }
  // Basal segment and tooth rotate as separate, rigid parts. The cutaway
  // uses the same hinge angle as the face. Endpoints are illustrative.
  function base(c,sp,lit){
    const j=sp===2,b=sp===1,w=j?24:b?30:37,h=j?39:b?56:60;
    const x=j?30:b?34:42,y=j?209:b?176:175;
    const tone=b?'#72351e':j?'#44362e':'#372728';
    for(const s of [-1,1]){
      c.save();c.scale(s,1);
      const col=glow(c,x+8,y-20,h*1.5,tone,b?'#351a19':'#18141b','#080911');
      halo(c,x,y,w,h,510,b?7:j?6:11,b?warm:dark,.46);
      oval(c,x,y,w,h,col,-.05);
      for(let k=0;k<1100;k++){
        const a=noise()*TAU,t=sqrt(noise()),xx=w*t*cos(a),yy=h*t*sin(a);
        const hair=((xx<-.54*w&&yy>0)||yy>h*.78)?warm:b?dark:j?black:dark;
        fibre(c,x+xx,y+yy,1.57-.62*xx/w+(noise()-.5)*.42,4+(j?6:11)*noise(),.34+noise()*.64,pick(hair),-.13)
      }
      oval(c,x,y,w*.99,h,shade(c,x-w,y,x+w,y,['#07081165','#0b091188','#f99c6308','#0506083d']),-.05);
      if(lit){ep(c,x,y,w,h,-.05);stroke(c,'#091b28',7);stroke(c,aqua,3.5)}
      c.restore()
    }
  }
  function at(j,cl) {return j?1.77+2.22*cl:1.47+1.60*cl}
  function hinge(j,cl,t,l){
    const a=at(j,cl)-.44*(1-t);
    return [l*t*cos(a),l*t*sin(a)]
  }
  // Draw a curved sclerotised fang, tapering to a fine point.
  function tooth(c,xy,r,accent,trace=true){
    const left=[],right=[],shine=[];
    const [x0,y0]=xy(0), [x1,y1]=xy(1), d=hypot(x1-x0,y1-y0);
    if(d<3)return;
    const dx=(y1-y0)/d,dy=(x0-x1)/d;
    for(let k=0;k<=36;k++){
      const t=k/36,[x,y]=xy(t),[p,q]=xy(t+.001),a=atan2(q-y,p-x);
      const w=(1-t)**.77*r*(1+.05*sin(t*PI));
      left.push([x+w*sin(a),y-w*cos(a)]);right.push([x-w*sin(a),y+w*cos(a)]);
      shine.push([x+w*.45*sin(a),y-w*.45*cos(a)])
    }
    c.beginPath();c.moveTo(...left[0]);for(const p of left.concat(right.slice().reverse()))c.lineTo(...p);
    c.closePath();c.fillStyle=shade(c,x0-r*dx,y0-r*dy,x0+r*dx,y0+r*dy,['#0c0d17','#281720','#734029','#412431','#100d13']);c.fill();
    stroke(c,'#110f19',2.1);stroke(c,accent||'#edb078',1.45);
    c.beginPath();c.moveTo(...shine[2]);for(const p of shine.slice(3,31))c.lineTo(...p);
    stroke(c,accent?accent+'aa':'#ffd3abaf',Math.max(1,r*.22));
    if(accent&&trace)mark(c,x1,y1,3.2,accent)
  }
  // Brachypelma hamorii, frontal detail. Coordinate lists follow the visible
  // axes of the walking legs and pedipalps. Jaws occlude the folded fangs.
  const hamLeg=[
    [[89,165],[159,101],[194,147],[218,223],[278,279],[316,299]],
    [[89,169],[158,95],[197,132],[226,211],[279,267],[319,294]]
  ];
  const hamPalp=[
    [[70,174],[103,150],[107,189],[96,245],[71,295]],
    [[72,175],[109,150],[114,186],[95,247],[80,295]]
  ];
  const hamBlack=['#080910cd','#060912cc','#34343d84','#4e48434f','#10141bda','#6f66615b','#1919219f'];
  const hamStraw=['#ddb98a8c','#f5d8b4a3','#e2ceaeac','#ad875a89','#b8947188','#ffeecca8','#f7cb94aa'];
  const hamApricot=['#ffad5c92','#fd893eae','#e379349c','#f3994aba','#fabb77a8','#ffc79389','#9b4b3466'];
  const hamSilk=['#d9c8ac61','#e4d3c874','#f1e5cd83','#ddc5a160','#f3e8db8b','#cba37292','#7d7887a1'];
  function hem(){return noise()<.68?pick(hamStraw):pick(hamSilk)}
  // Segment in a local frame, with a dark band at either articulation.
  function redKneeSegment(c,a,b,r0,r1,kind){
    const dx=b[0]-a[0],dy=b[1]-a[1],d=hypot(dx,dy);
    const knee=kind===1,ankle=kind===2,end=kind===4;
    c.save();c.translate(...a);c.rotate(atan2(dy,dx));
    const contour=()=>{
      c.beginPath();c.moveTo(-r0*.5,0);
      c.bezierCurveTo(-r0*.45,-r0*1.05,0,-r0*.94,d*.29,-r0);
      c.bezierCurveTo(.61*d,-r0*1.09,d,-r1,d+.36*r1,-r1*.58);
      c.bezierCurveTo(d+.74*r1,-r1*.11,d+.54*r1,r1*.78,d-.06*d,r1*.88);
      c.bezierCurveTo(.61*d,r1*1.08,.24*d,r0*1.05,-r0*.18,r0*.82);
      c.quadraticCurveTo(-r0*.5,r0*.58,-r0*.5,0);c.closePath()
    };
    const colors=knee?['#18151a','#34231f','#ba6935','#c77843','#a86337','#70472c','#3d2d28']:
       end?['#060911','#0d111d','#20222b','#181921','#090a0e','#08090c']:
       ['#070709','#11141b','#24252a','#111119','#090910','#040609'];
    contour();c.fillStyle=shade(c,0,-r0,0,r0,colors);c.fill();stroke(c,'#070813ac',2);
    c.save();c.clip();
    if(ankle){
      c.fillStyle=shade(c,.47*d,0,d,0,['#78675900','#a789666b','#b79c7bb8','#e0c9aba3']);
      c.fillRect(0,-r0*1.3,d,r0*2.6);
    }
    const n=Math.round(d*r0*(knee?.94:.52));
    for(let k=0;k<n;k++){
      const u=noise()*1.43-.37,v=(noise()-.5)*2.06,rr=r0+(r1-r0)*u;
      const patch=knee&&Math.abs(v+.1)<(.61-.42*u+.21*noise())&&u<.75+noise()*.19;
      const pale=ankle&&u>.63+.15*v+.25*(noise()-.5);
      const color=knee?(Math.abs(v)>.88+.14*noise()||u<-.15+.18*noise())?pick(hamBlack):patch?pick(hamApricot):hem():pale?hem():pick(hamBlack);
      fibre(c,d*u,rr*v,.38*v+.31*(noise()-.5),5+13*noise(),.35+noise()*.56,color,.17*v)
    }
    c.fillStyle=shade(c,0,-r0,0,r0,['#05071382','#b8cde40d','#77534200','#00010b78']);
    c.fillRect(-r0,-1.3*r0,d+r0*2,2.6*r0);
    if(knee){
      c.fillStyle=shade(c,-.25*r0,0,d,0,['#190e14a3','#ffd88d08','#e8752910','#fff4d502']);
      c.fillRect(-.6*r0,-1.3*r0,d+r0,2.6*r0)
    }
    c.restore();
    for(let k=0;k<(knee?560:410);k++){
      const u=noise(),v=(noise()<.5?-1:1)*(.59+noise()*.38),rr=r0+(r1-r0)*u;
      const pale=ankle&&u>.63+noise()*.15;
      const fine=noise()<.24;
      const color=fine?pick(hamSilk):(knee&&noise()>.3||pale)?hem():pick(hamBlack);
      const len=4+noise()**2*(fine&&!end?27:13);
      fibre(c,d*u,rr*v,v*.71+.5*(noise()-.5),len,.26+noise()*.69,color,v*.29)
    }
    if(knee)for(let k=0;k<310;k++){
      const y=(noise()-.5)*r0*2;
      fibre(c,-r0*.19+noise()*7,y,.52*y/r0+.52*(noise()-.5),3+noise()*11,.34+.61*noise(),noise()>.31?hem():pick(hamBlack),y*.01)
    }
    if(knee||ankle)for(let k=0;k<200;k++){
      const yy=(noise()-.5)*1.55;
      fibre(c,.69*d+noise()*d*.33,r1*yy,yy*.22+(noise()-.5)*.33,3+noise()*12,.39+noise()*.5,hem(),yy*.08)
    }
    c.restore()
  }
  function hamAppendages(c,palps){
    for(const s of [-1,1]){
      const points=(palps?hamPalp:hamLeg)[s===1?1:0];
      const rr=palps?[23,23,21,19,15]:[32,32,30,25,18,16];
      c.save();c.scale(s,1);
      redKneeSegment(c,points[0],points[1],rr[0],rr[1],0);
      for(let i=points.length-2;i>0;i--){
        redKneeSegment(c,points[i],points[i+1],rr[i],rr[i+1],i===points.length-2?4:i)
      }
      c.restore()
    }
  }
  function hamHead(c){
    // Low carapace with a tawny border around a single dark central field.
    const field=()=>{
      c.beginPath();c.moveTo(-135,142);
      c.bezierCurveTo(-145,63,-78,36,-2,37);
      c.bezierCurveTo(82,34,138,73,135,136);
      c.bezierCurveTo(131,172,88,186,58,172);
      c.quadraticCurveTo(-3,154,-63,178);
      c.bezierCurveTo(-96,192,-131,164,-135,142);
    };
    field();c.fillStyle=glow(c,5,69,168,'#3b3330','#16141a','#080911');c.fill();
    c.save();c.clip();
    for(let i=0;i<7200;i++){
      const x=290*noise()-145,y=150*noise()+34;
      const ux=x/125,uy=(y-116)/73;
      const outer=ux*ux+uy*uy>.74+.05*(noise()-.5);
      const dark=pick(hamBlack),color=outer?hem():(noise()<.09?pick(hamSilk):dark);
      fibre(c,x,y,atan2(y-111,x*.94)+.65*(noise()-.5),3+8*noise(),.33+noise()*.78,color,.14)
    }
    c.fillStyle=glow(c,-34,62,172,'#17151930','#0d0b1261','#080910d1');c.fillRect(-144,28,288,170);
    c.restore();
    for(let k=0;k<2050;k++){
      const a=PI+.998*PI*noise(),x=127*cos(a),y=123+74*sin(a);
      fibre(c,x+10*(noise()-.5),y+10*(noise()-.5),a+.8*(noise()-.5),
        3+11*noise()**2,.28+.7*noise(),noise()<.82?hem():pick(hamBlack),.17*cos(a))
    }
    // A cluster set into the carapace. Only the close-up map flattens all rows.
    oval(c,0,101,25.8,13.2,glow(c,-2,94,30,'#50403b','#211b1a','#100c0d'));
    for(let i=0;i<75;i++){
      const x=noise()*54-27;
      fibre(c,x,93-6*cos(x/28*1.7),-PI*.5+x*.067+(noise()-.5)*.8,3+9*noise(),.52,pick(hamSilk))
    }
    for(const s of [-1,1]){
      eye(c,s*17.5,96,4.1,3.4,-.2*s);eye(c,s*9.3,96.7,3.4,3.2);
      eye(c,s*15.3,105.7,5,5.2,.22*s);eye(c,s*5.4,104.3,4.6,4.6)
    }
  }
  function hamJawPath(c){
    c.beginPath();c.moveTo(.5,145);
    c.bezierCurveTo(6,119,52,116,69,144);
    c.bezierCurveTo(82,168,73,211,60,227);
    c.bezierCurveTo(49,239,13,239,5,225);
    c.bezierCurveTo(1,216,-1,166,.5,145);c.closePath()
  }
  function hamJaws(c){
    // Joined proximal silhouettes, darker along the midline.
    oval(c,0,175,75,48,'#100d10');
    for(const side of [-1,1]){
      c.save();c.scale(side,1);hamJawPath(c);
      c.fillStyle=shade(c,0,0,79,0,['#070609','#211d20','#2b2928','#19171b','#0b0a0e']);c.fill();
      c.save();c.clip();
      for(let k=0;k<2600;k++){
        const x=80*noise(),y=130+114*noise();
        const bright=noise()<.074&&(x>11&&x<57);
        const tone=bright?pick(hamSilk):pick(hamBlack);
        fibre(c,x,y,1.6+(x-36)*.007+.32*(noise()-.5),4+15*noise(),.3+noise()*.82,tone,-.1)
      }
      c.fillStyle=shade(c,0,127,0,239,['#010207e2','#92786317','#0c0a0b55','#02040abe']);
      c.fillRect(-2,118,92,129);c.restore();
      for(let k=0;k<240;k++){
        const x=7+noise()*60,y=223-(x-37)**2*.017+noise()*9;
        const fringe=k%6===1&&x>17&&x<61;
        fibre(c,x,y,1.54+(x-37)*.011+noise()*.36,4+noise()*13,.48+noise()*.76,fringe?'#ad582b91':pick(hamBlack))
      }
      for(let k=0;k<65;k++){
        const x=noise()*64+6,y=noise()*58+144;
        fibre(c,x,y,1.65+(x-35)*.009+.4*(noise()-.5),9+23*noise(),.3+.5*noise(),pick(hamSilk),-.13)
      }
      c.restore()
    }
    // Narrow pale margin over the bases. Its contour follows the front rim.
    for(let k=0;k<1860;k++){
      const x=noise()*200-100,u=x/100,y=118+u*u*30+noise()*11;
      const tone=noise()>.23?hem():pick(hamBlack);
      fibre(c,x,y,1.56-u*1.09+(noise()-.5)*.83,3+7*noise(),.36+.71*noise(),tone,.085*u)
    }
  }
  function hamTooth(c,fold,active){
    // Same angle as the enlarged lateral hinge, projected toward the viewer.
    // The short visible length results from foreshortening and occlusion.
    const edge=[],back=[],glint=[];
    for(let k=0;k<=46;k++){
      const t=k/46,[a,h]=hinge(false,fold,t,62);
      const x=6.2*t-10*t*t+.075*a,y=.955*h+.222*a;
      const w=13*(1-t)**.75;
      edge.push([x+w,y]);back.push([x-w,y]);glint.push([x-w*.45,y])
    }
    if(Math.max(...edge.map(p=>p[1]))<4)return;
    c.beginPath();c.moveTo(...edge[0]);for(let p of edge.concat(back.reverse()))c.lineTo(...p);
    c.closePath();
    c.fillStyle=shade(c,-13,6,11,6,['#0c0e13','#392a2a','#161316','#080914','#473229']);c.fill();
    stroke(c,active?aqua:'#b89e81',active?2.6:1.3);
    c.beginPath();c.moveTo(...glint[10]);for(let p of glint.slice(11,42))c.lineTo(...p);
    stroke(c,'#ffd9b588',1.7)
  }
  function hamRear(g){
    const rear=tile('distant0',520,332, g=>{
    // Rear leg segments, in shadow, to give the frontal crop some depth.
    for(const s of [-1,1]){
      g.save();g.scale(s,1);
      const hi=s===1?0:8;
      const paths=[
        [[70,132],[104,55+hi],[125,38+hi],[180,82+hi]],
        [[80,142],[139,80+hi],[170,53+hi],[234,83],[272,157]],
        [[89,148],[160,122+hi],[205,83+hi],[262,120+hi],[297,171+hi]]
      ];
      for(const p of paths){
        for(let i=p.length-2;i>=0;i--){
          const r=i===0?24:i===1?21:17;
          redKneeSegment(g,p[i],p[i+1],r,r-2,i);
        }
      }
      g.restore()
    }
    const brush=['#8a766633','#b9a08242','#c6b29361','#9a8e7b56','#7169636f','#342d2b68','#6c5a5562'];
    // Tone the rear row down before adding the close structures.
    g.save();g.globalCompositeOperation='source-atop';g.fillStyle='#030c18a4';g.fillRect(-260,0,520,330);g.restore();
    g.save();g.translate(-7,5);g.scale(1.11,.99);
    halo(g,0,87,86,70,1550,14,brush);
    oval(g,0,87,88,70,glow(g,-26,19,117,'#514846','#292325','#110f15'));
    velvet(g,0,87,87,70,brush,2700,10,.4);
    oval(g,0,87,88,70,shade(g,0,16,0,96,['#07091052','#0709108f','#070910bd']));
    g.restore()
    },.5);
    g.drawImage(rear,-260,0,520,332)
  }
  function redKnee(c,fold,selected){
    const layer=tile('face0',520,332,g=>{
      hamRear(g);
      g.save();g.translate(0,22);g.scale(.97,.81);hamHead(g);g.restore();
      hamAppendages(g,false);
      hamJaws(g);hamAppendages(g,true)
    });
    c.save();c.translate(260,0);c.lineCap=c.lineJoin='round';
    for(const s of [-1,1]){
      c.save();c.scale(s,1);c.translate(36,222);
      hamTooth(c,fold,selected==='fang');c.restore()
    }
    c.drawImage(layer,-260,0,520,332);
    if(selected){
      const key={palp:'Pedipalper',leg:'Frambein',jaw:'Kjever',fang:'Giftklør'}[selected];
      for(const s of [-1,1]){
        c.save();c.scale(s,1);const side=s>0?1:0;
        let x,y;
        if(selected==='jaw'){
          hamJawPath(c);stroke(c,'#091b28',6);stroke(c,aqua,3.2);x=36;y=183
        }else if(selected==='fang'){
          mark(c,36,222,4);x=34;y=260
        }else{
          let pp=selected==='leg'?hamLeg[side].slice(0,4):hamPalp[side];
          if(selected==='leg')pp.push([244,side?230:247]);
          c.beginPath();c.moveTo(...pp[0]);for(let p of pp.slice(1))c.lineTo(...p);
          stroke(c,'#071b28bb',7);stroke(c,aqua,3.7);
          for(const p of pp.slice(1,-1))oval(c,...p,4,4,aqua);
          [x,y]=pp[pp.length-1]
        }
        const end=selected==='jaw'?74:selected==='fang'?49:83;
        c.beginPath();c.moveTo(x,y);c.lineTo(Math.max(end+22,x-11),349);c.lineTo(end,349);
        stroke(c,'#06111e',5.7);stroke(c,aqua,2.5);mark(c,x,y,4.3);c.restore()
      }
      label(c,key,0,348,24,white)
    }
    c.restore()
  }

  // Linothele fallax. The front is tipped down a little in this projection
  // to keep the patterned abdomen in view above the chelicerae.
  const lfFront=[
    [[46,189],[68,196],[128,200],[151,225],[182,299],[188,355]],
    [[46,189],[71,193],[130,190],[160,215],[198,284],[211,360]]
  ];
  const lfPalps=[
    [[31,214],[48,215],[73,209],[86,228],[85,266],[66,305]],
    [[31,213],[48,215],[72,211],[85,231],[80,272],[57,302]]
  ];
  // Each segment is lit in local coordinates. Short hairs lie flat along
  // the dark shafts, with a few longer, stiffer spines on the outside.
  function lfSegment(c,a,b,r,R,part){
    const dx=b[0]-a[0],dy=b[1]-a[1],L=hypot(dx,dy),joint=part===0;
    c.save();c.translate(...a);c.rotate(atan2(dy,dx));
    const m=(r+R)/2, tone=joint?
      ['#2c1416','#772e1c','#c26935','#884022','#623025','#3f2119','#23151a']:
      ['#100f17','#30272a','#534441','#3c3433','#292426','#1a181a','#101117'];
    c.beginPath();c.moveTo(0,-r*.82);
    c.bezierCurveTo(.17*L,-1.1*r,.58*L,-R*1.05,L,-R*.9);
    c.bezierCurveTo(L+R*.91,-R*.73,L+R*.86,R*.62,L,R*.86);
    c.bezierCurveTo(.73*L,R*1.09,.27*L,r*1.06,0,r*.88);
    c.bezierCurveTo(-r*.72,.52*r,-r*.78,-r*.64,0,-r*.82);
    c.closePath();c.fillStyle=shade(c,0,-m,0,m,tone);c.fill();stroke(c,'#120f17d9',1.35);
    c.save();c.clip();
    c.fillStyle=dots(c.createLinearGradient(0,0,L,0),[[0,'#120e18bb'],[.18,'#2c100600'],[.6,'#888a9f0e'],[.92,'#59231166'],[1,'#180e15ba']]);
    c.fillRect(-r,-r*1.2,L+2*r,r*2.4);
    for(let i=0;i<L*2.5;i++){
      const t=noise(),y=(2*noise()-1)*(r+(R-r)*t);
      fibre(c,L*t,y,.19*(noise()-.5),noise()*7+1,noise()*.73+.23,pick(['#eac79933','#11101688','#c7cfdb44','#c6a4803e','#2314138f']),.07)
    }
    oval(c,L*.52,-m*.43,L*.43,m*.23,'#bdcffe19',.018);
    oval(c,L*.36,-m*.46,L*.14,m*.11,'#e5f3ff40',.014);
    line(c,L*.23,-m*.47,L*.41,-m*.46,'#f0e8f386',.86);
    c.restore();
    if(part<4){
      oval(c,L,0,R*.48,R*.85,shade(c,0,-R,0,R,['#2f1517','#8f5441','#4b2821','#251318']));
      oval(c,L-1,-.4*R,1.6,.17*R,'#ffe0bd76',-.1)
    }
    for(let i=0;i<L*.58;i++){
      const t=noise(),s=noise()>.5?1:-1;
      const len=joint?4:6, ang=s*(noise()*.82+.1);
      fibre(c,L*t,s*(.67+.31*noise())*(r+(R-r)*t),ang,len*(.2+noise()),.34+noise()*.52,
        joint?pick(warm):pick(['#c1cad168','#121119d5','#0e0e16e1','#d3b29866','#19131eb2']),-s*.11)
    }
    if(!joint)for(let i=0;i<Math.floor(L/19);i++){
      const t=(i+.25+.45*noise())/Math.floor(L/19),s=noise()<.5?1:-1;
      const x=L*t,y=s*.86*(r+(R-r)*t),l=6+noise()*7;
      c.beginPath();c.moveTo(x-1,y);c.quadraticCurveTo(x+2,y+s*l*.6,x+3+l*.27,y+s*l);
      c.lineTo(x+.88,y);c.fillStyle='#140f15fa';c.fill();
      line(c,x-.65,y,x+1,y+s*l*.59,'#a7a1a95f',.59)
    }
    c.restore()
  }
  function lfLimb(g,side,path,radii){
    g.save();g.scale(side?1:-1,1);
    for(let i=1;i<path.length;i++)lfSegment(g,path[i-1],path[i],radii[i-1],radii[i],i-1);
    g.restore()
  }
  function lfAbdomen(g){
    g.save();g.translate(8,87);g.rotate(.1);g.scale(.94,.9);
    for(const s of [-1,1]){
      g.save();g.scale(s,1);
      lfSegment(g,[10,-39],[11,-62],6.5,4.2,1);
      lfSegment(g,[11,-62],[13,-74],4.3,3.2,2);
      lfSegment(g,[13,-74],[14,-89],3.3,1.4,4);
      g.restore()
    }
    oval(g,-2,47,40,28,shade(g,0,43,0,74,['#281a1a','#712e17','#552011','#361824']));
    const shape=()=>{
      g.beginPath();g.moveTo(-3,-57);
      g.bezierCurveTo(36,-57,56,-26,54,12);g.bezierCurveTo(52,48,34,65,-2,65);
      g.bezierCurveTo(-36,65,-54,43,-54,7);g.bezierCurveTo(-54,-29,-32,-57,-3,-57);g.closePath()
    };
    shape();g.fillStyle=glow(g,-16,-20,84,'#2b2626','#18161b','#090c13');g.fill();stroke(g,'#7b574770',1.4);
    halo(g,0,4,54,60,415,5,['#847b7170','#201d23d2','#140f18de','#d6c2a154'],0,-.3);
    g.save();shape();g.clip();
    for(let i=0;i<5100;i++){
      const x=noise()*109-54,y=noise()*124-57;
      fibre(g,x,y,-PI/2+x*.012+(noise()-.5)*.86,.6+noise()*2.7,.25+noise()*.94,pick(['#0e0c129c','#151119b1','#7c716741','#b9a59422','#151117a6']))
    }
    // Paired bars taper towards the spinnerets, with the midline left dark.
    const bars=[[-39,4,33,12,6.5],[-25,5,45,16,9.3],[-8,7,54,18,11.8],[10,8,57,13,14.5],[30,13,47,4,14.7]];
    for(const s of [-1,1]){
      g.save();g.scale(s,1);
      for(const [y,x,X,lift,w] of bars){
        const dis=(noise()-.5)*2.6;
        function pos(t){return y+dis-lift*Math.sin(t*1.68)+4*t*t}
        function half(t){return (.16+.41*Math.sin(t*2.3)**.68)*w}
        g.beginPath();
        for(let i=0;i<=60;i++){
          const t=(i<=30?i:60-i)/30;
          const px=x+(X-x)*t,py=pos(t)+(i<=30?-1:1)*half(t);
          if(i)g.lineTo(px,py);else g.moveTo(px,py)
        }
        g.closePath();g.fillStyle=shade(g,x,0,X,0,['#a96126','#db903d','#c47932','#84481e']);g.fill();
        for(let i=0;i<w*37;i++){
          const t=noise(),px=x+(X-x)*t+(noise()-.5)*4,py=pos(t)+(noise()*2-1)*half(t)*1.09;
          fibre(g,px,py+.7,-1.32+t*.47+(noise()-.5)*.63,noise()*3.9+.7,.54+noise()*.85,pick(['#ffc968bc','#88431981','#d88938d4','#ffac42d7','#63362188','#ffdf9977','#a55220b7']))
        }
      }
      g.restore()
    }
    g.fillStyle=dots(g.createLinearGradient(-55,0,55,0),[[0,'#050912ae'],[.17,'#190f1508'],[.57,'#06070900'],[.8,'#120d1527'],[1,'#0b0912e3']]);
    g.fillRect(-60,-60,120,130);
    g.fillStyle=shade(g,0,19,0,60,['#0d0a1000','#0a090e18','#08070cf9']);g.fillRect(-60,19,120,55);
    g.restore();g.restore()
  }
  function lfCarapace(g){
    function shield(){
      g.beginPath();g.moveTo(0,129);
      g.bezierCurveTo(34,127,60,136,64,155);g.bezierCurveTo(68,174,51,203,29,213);
      g.bezierCurveTo(20,220,-22,220,-34,212);
      g.bezierCurveTo(-51,202,-70,179,-64,156);g.bezierCurveTo(-59,135,-33,128,0,129);
      g.closePath()
    }
    shield();g.fillStyle=glow(g,-14,152,69,'#f58022','#ad3d0b','#67210e');g.fill();stroke(g,'#632316',2);
    g.save();g.clip();
    // A small central depression with radiating furrows and fine copper setae.
    for(const s of [-1,1]){
      g.save();g.scale(s,1);
      for(const [x,y,bend,w] of [[32,128,1,2],[60,138,1,3],[68,159,-1,3],[62,181,-2,4],[44,206,-8,5],[20,217,-11,3]]){
        g.beginPath();g.moveTo(4,154);
        g.quadraticCurveTo(.59*x,151+(y-151)*.39+bend,x,y);
        stroke(g,'#6f210c50',w*1.75);stroke(g,'#7b2a1185',w*.6)
      }
      g.restore()
    }
    oval(g,0,154,17,11,glow(g,0,154,13,'#9c330e','#a9461862','#b9652100'));
    g.beginPath();g.moveTo(-10,151);g.quadraticCurveTo(0,157,10,151);stroke(g,'#822e108e',2.6);
    g.beginPath();g.moveTo(-9,154);g.quadraticCurveTo(0,159,9,154);stroke(g,'#f6974399',1.3);
    g.fillStyle=shade(g,0,171,0,217,['#84290800','#9f360f52','#73210fba']);g.fillRect(-70,171,140,50);
    const hot=['#ffd375c5','#f6ac50b2','#ffeb9eb5','#ffc669e2','#f59838c5','#ff9e428d'];
    const copper=['#ac4619ca','#f1833198','#d978247a','#ffab4d86','#f7a6457a','#7b2a12a5','#fcc45f75'];
    for(let i=0;i<4600;i++){
      const x=noise()*136-68,y=126+noise()*88,dx=x*.83,dy=y-153;
      const d=hypot(dx,dy);
      if(d<6)continue;
      const a=atan2(dy,dx)+(noise()-.5)*.38+.13*sin(.19*x);
      const b=(x<0?.88:.52)*Math.exp(-((d-29)**2)/255)*(.35+.62*sin(a*3+.5)**2);
      const gold=noise()<b;
      fibre(g,x,y,a,Math.min(d*.42,.9+noise()*6.8),.19+noise()*.61,pick(gold?hot:copper),x<0?-.075:.075)
    }
    for(const s of [-1,1]){
      g.save();g.scale(s,1);
      for(let i=0;i<98;i++){
        const t=noise(),y=157+t*27,x=9+24*t+noise()*10;
        fibre(g,x,y,.55+t*.57+.23*noise(),.8+noise()*6,.3+noise()*.52,pick(hot),.06)
      }
      g.restore()
    }
    g.fillStyle=dots(g.createLinearGradient(0,129,0,211),[[0,'#522017b3'],[.26,'#77200700'],[.67,'#d3450908'],[1,'#5e140e9d']]);g.fillRect(-70,127,140,96);
    g.fillStyle=glow(g,-3,150,66,'#ffe37d07','#ffc05c00','#54100c60');g.fillRect(-70,128,140,96);
    g.restore();shield();stroke(g,'#ff9a465e',1.16);
    for(let i=0;i<250;i++){
      const a=noise()*TAU;
      fibre(g,62*cos(a),167+37*sin(a),a+(noise()-.5),1.5+noise()*4,.28+noise()*.61,pick(warm),.08)
    }
    // A compact, raised group of eight eyes at the anterior margin.
    oval(g,0,196,26,16,glow(g,0,197,22,'#32120e','#631c12be','#a7310b00'));
    oval(g,0,194.5,17.4,8.8,shade(g,0,185,0,203,['#ce7136','#2a1414','#120e13','#572116']));
    for(const s of [-1,1]){
      eye(g,s*7.3,191.2,2.52,2.18,s*.1);
      eye(g,s*12.9,192.3,3.38,2.82,s*.34);
      eye(g,s*11.8,198.2,3.28,2.68,-s*.33);
      eye(g,s*4.22,196.6,3.92,3.76);
      oval(g,s*4.2-1.3,195.2,.98,.64,'#f6f9ff',-.35)
    }
  }
  function lfJaw(g){
    g.beginPath();g.moveTo(3,210);
    g.bezierCurveTo(9,204,24,205,30,215);
    g.bezierCurveTo(36,225,37,243,30,250);
    g.bezierCurveTo(25,256,13,258,8,251);
    g.bezierCurveTo(3,243,-3,217,3,210);g.closePath()
  }
  function lfChelicerae(g){
    oval(g,0,221,31,17,shade(g,0,205,0,238,['#661e0c','#39100c','#150b0e']));
    for(const s of [-1,1]){
      g.save();g.scale(s,1);
      lfJaw(g);
      g.fillStyle=shade(g,3,229,36,221,['#180d0e','#48150c','#6c2515','#481912','#29120f','#120e12']);
      g.fill();stroke(g,'#3a1512',1.4);
      g.save();g.clip();
      g.fillStyle=shade(g,0,207,0,255,['#a055365c','#90401d00','#200f1133','#0f0b0ee5']);
      g.fillRect(0,205,41,52);
      for(let i=0;i<260;i++){
        const x=1+noise()*36,y=203+noise()*51;
        fibre(g,x,y,1.28+(y-212)*.009+noise()*.3,1+noise()*6,noise()*.6+.23,pick(['#dec39e29','#aa603859','#1b101299','#34120f95','#b0744933']),.03)
      }
      const dx=s<0?2:-4;
      for(const [w,col] of [[7,'#eeaa7f22'],[4,'#f2deff2b'],[1.82,'#ffe8eb64']]){
        g.beginPath();g.moveTo(13+dx,214);g.bezierCurveTo(16+dx,216,20+dx,225,20+dx,236);stroke(g,col,w)
      }
      oval(g,18.8+dx,224,1,3.7,'#fff5f7ae',-.24);
      oval(g,20.1+dx,233,.9,1.6,'#fcebdabc');
      g.restore();
      for(let i=0;i<32;i++){
        const t=noise();
        fibre(g,28+sin(t*PI)*5,216+t*33,1.08+.45*noise(),2+8*noise(),.29+.54*noise(),pick(['#130e13ea','#c19e7773','#532418e0']),.09)
      }
      g.restore()
    }
  }
  function lfFace(g){
    lfAbdomen(g);
    g.save();g.translate(0,175);g.scale(1,.76);oval(g,0,0,103,100,glow(g,0,0,101,'#0e090fed','#120c0e86','#100c0f00'));g.restore();
    for(const i of [0,1]){
      const rear=i?[[39,147],[58,131],[80,70],[83,41],[111,-38]]:[[39,147],[54,135],[75,76],[83,46],[88,-33]];
      const third=i?[[52,160],[73,148],[138,75],[169,70],[243,28],[283,-11]]:[[52,160],[72,147],[125,82],[161,80],[230,50],[285,6]];
      const second=i?[[54,174],[75,170],[150,127],[185,129],[270,202]]:[[54,174],[74,171],[151,135],[186,151],[268,220]];
      lfLimb(g,i,rear,[10,9.5,7.5,6.4,5.4]);lfLimb(g,i,third,[11,9,7,6.5,5.3,4]);
      lfLimb(g,i,second,[11,9.4,7.9,7,6]);lfLimb(g,i,lfFront[i],[11,11,9,8,6.5,5])
    }
    lfCarapace(g);
    for(const i of [0,1])lfLimb(g,i,lfPalps[i],[9.5,8.3,7.5,7.1,6.35,4.5]);
    lfChelicerae(g);
    g.save();g.globalCompositeOperation='destination-in';
    g.fillStyle=dots(g.createLinearGradient(0,0,0,332),[[0,'#000'],[.91,'#000'],[.93,'#000000f8'],[1,'#0000']]);
    g.fillRect(-260,0,520,332);g.restore()
  }
  function lfTooth(c,fold,lit){
    const edge=[],back=[],glint=[];
    for(let k=0;k<=40;k++){
      const t=k/40,[z,h]=hinge(false,fold,t,49);
      const x=4*t-6.5*t*t+.046*z,y=.837*h+.547*z;
      const w=8.1*(1-t)**.76;
      edge.push([x+w,y]);back.push([x-w,y]);glint.push([x-w*.5,y])
    }
    if(Math.max(...edge.map(p=>p[1]))<3)return;
    c.beginPath();c.moveTo(...edge[0]);for(const p of edge.concat(back.reverse()))c.lineTo(...p);
    c.closePath();c.fillStyle=shade(c,-8,0,8,0,['#100d14','#654235','#322020','#130d12','#382720']);c.fill();
    stroke(c,lit?aqua:'#d7ab7b',lit?2.5:1.24);
    c.beginPath();c.moveTo(...glint[7]);for(const p of glint.slice(8,37))c.lineTo(...p);
    stroke(c,'#ffe0b292',1.28)
  }
  function curtainWeb(c,fold,selected){
    const layer=tile('face1',520,332,lfFace);
    c.save();c.translate(260,0);c.lineCap=c.lineJoin='round';
    for(const s of [-1,1]){
      c.save();c.scale(s,1);c.translate(19,249);
      lfTooth(c,fold,selected==='fang');c.restore()
    }
    c.drawImage(layer,-260,0,520,332);
    if(selected){
      const key={palp:'Pedipalper',leg:'Frambein',jaw:'Kjever',fang:'Giftklør'}[selected];
      for(const s of [-1,1]){
        c.save();c.scale(s,1);const i=s>0?1:0;
        let x,y;
        if(selected==='jaw'){
          lfJaw(c);stroke(c,'#071722',5);stroke(c,aqua,2.8);x=21;y=232
        }else if(selected==='fang'){
          mark(c,19,249,3.8);x=19;y=277
        }else{
          const points=selected==='leg'?lfFront[i].slice(0,5):lfPalps[i];
          c.beginPath();c.moveTo(...points[0]);for(const p of points.slice(1))c.lineTo(...p);
          stroke(c,'#071722',6.6);stroke(c,aqua,3.35);
          for(const p of points.slice(1,-1))oval(c,...p,3.6,3.6,aqua);
          [x,y]=points[points.length-1]
        }
        const end=selected==='jaw'?74:selected==='fang'?49:83;
        c.beginPath();c.moveTo(x,y);c.lineTo(Math.max(end+20,x-12),349);c.lineTo(end,349);
        stroke(c,'#06111e',5.7);stroke(c,aqua,2.5);mark(c,x,y,4.1);c.restore()
      }
      label(c,key,0,348,24,white)
    }
    c.restore()
  }

  function portrait(c,sp,fold,selected=''){
    if(sp===1)return curtainWeb(c,fold,selected);
    if(sp===0)return redKnee(c,fold,selected);
    const j=sp===2,b=sp===1;
    const baseLayer=tile('face'+sp+selected,520,332,g=>{
      feet(g,sp,false);dome(g,sp);base(g,sp,selected==='jaw');
      palps(g,sp,selected==='palp');
      if(selected==='leg')feet(g,sp,true,true)
    });
    c.drawImage(baseLayer,0,0,520,332);
    c.save();c.translate(260,0);c.lineJoin=c.lineCap='round';
    for(const s of [-1,1]){
      const x=j?46:b?33:41,y=j?238:b?221:226;
      c.save();c.scale(s,1);c.translate(x,y);
      // As the fangs fold rearwards, the frontal silhouette recedes.
      const fn=t=>{
        const [a,h]=hinge(j,fold,t,j?44:b?73:82);
        return j?[a,h]:[t*1.7-4*t*t,.98*h+.12*a]
      };
      c.save();if(!j){c.beginPath();c.rect(-32,-2,64,102);c.clip()}
      const active=selected==='fang';
      tooth(c,fn,j?8:b?10:13,active?aqua:null,false);c.restore();
      oval(c,0,0,j?9:12,j?7:10,glow(c,-2,-3,13,'#935338','#452221','#160e16'));
      if(active)mark(c,0,0,4,aqua);c.restore()
    }
    // Labels use a target and two independent leader lines.
    if(selected){
      const key=selected==='palp'?'Pedipalper':selected==='leg'?'Frambein':selected==='fang'?'Giftklør':'Kjever';
      const [x,y]=selected==='palp'?(j?[83,255]:b?[126,266]:[119,283]):selected==='leg'?(j?[212,280]:b?[245,231]:[220,269]):selected==='fang'?(j?[47,265]:b?[34,267]:[41,280]):(j?[26,204]:b?[34,176]:[42,175]);
      for(const s of [-1,1]){
        const end=selected==='jaw'?71:selected==='fang'?47:82;
        c.beginPath();c.moveTo(x*s,y);c.lineTo(Math.max(x-12,end+24)*s,349);c.lineTo(s*end,349);
        stroke(c,'#071622cf',5.5);stroke(c,aqua,2.45);mark(c,x*s,y,4.3)
      }
      label(c,key,0,348,24,white)
    }
    c.restore()
  }
  function label(c,t,x,y,size=20,col=white,weight=600) {
    c.font=weight+' '+size+'px Inter, Arial, sans-serif';c.fillStyle=col;
    c.textAlign='center';c.textBaseline='middle';c.fillText(t,x,y)
  }
  function motion(c,sp,fold,trail=true){
    const j=sp===2,col=kind(sp);
    c.save();c.translate(260,0);c.lineCap=c.lineJoin='round';
    const length=j?52:82;
    for(const s of (j?[-1,1]:[1])){
      c.save();c.scale(s,1);c.translate(j?56:44,j?69:43);
      c.beginPath();
      if(j){
        c.moveTo(1,2);c.bezierCurveTo(25,-2,13,-45,6,-51);
        c.bezierCurveTo(-12,-67,-46,-58,-46,-41);c.bezierCurveTo(-47,-17,-19,4,1,2)
      }else{
        c.moveTo(-102,-20);c.quadraticCurveTo(-37,-44,-8,-18);
        c.bezierCurveTo(10,-5,5,4,-3,6);c.quadraticCurveTo(-51,14,-101,1);c.closePath()
      }
      c.fillStyle=shade(c,0,-55,0,7,['#496171','#263e51','#172c3c']);c.fill();stroke(c,'#95b4c4ac',1.5);
      if(trail){
        c.beginPath();c.setLineDash([3,5]);for(let k=0;k<=40;k++){
          let p=hinge(j,k/40,1,length);
          if(k)c.lineTo(...p);else c.moveTo(...p)
        }
        stroke(c,col+'a9',2.0);c.setLineDash([]);
        for(const t of [0,1])oval(c,...hinge(j,t,1,length),3.3,3.3,col+'8f')
      }
      tooth(c,t=>hinge(j,fold,t,length),j?8:10,col);
      oval(c,0,0,6.8,6.8,'#082032');ep(c,0,0,5.2,5.2);stroke(c,'#fff7e6',2);
      c.restore()
    }
    c.restore()
  }

  // Flattened eye map. Each tuple describes a pair mirrored about the midline.
  // Order is AME, ALE, PME, PLE. The maps have independent magnifications.
  const groups=[
    [[43,201,29,30,0],[132,216,33,42,.37],[76,131,26,20,-.04],[140,121,29,21,-.29]],
    [[46,201,36,37,0],[139,216,29,44,.43],[80,124,25,18,-.15],[142,113,27,19,-.37]],
    [[65,253,55,55,0],[162,243,28,28,0],[164,158,10,10,0],[169,81,26,25,0]]
  ];
  function eyes(c,sp,choice){
    const j=sp===2,b=sp===1,col=kind(sp);
    const field=tile('eyes'+sp,520,366,g=>{
      if(j){
        g.beginPath();g.moveTo(-199,38);
        g.bezierCurveTo(-136,-14,136,-14,199,38);
        g.bezierCurveTo(219,109,228,200,200,278);
        g.bezierCurveTo(158,328,-158,328,-200,278);
        g.bezierCurveTo(-228,200,-219,109,-199,38);
        g.fillStyle=glow(g,0,140,245,'#483d33','#2b292b','#0b0e15');g.fill();
        g.save();g.clip();velvet(g,0,162,240,208,black,9000,13,.6);g.restore();
        for(const s of [-1,1]){
          for(let k=0;k<1850;k++){
            const z=noise(),r=noise(),y=38+z*230;
            const x=196-r*18+15*sin(z*PI);
            fibre(g,s*x,y,1.57+(r-.5)*1.6,4+noise()*19,.45+noise(),pick(silver))
          }
          for(let k=0;k<1800;k++){
            const x=180*noise(),a=noise();
            const y=184-32*sin(x/175*PI)+a*20;
            fibre(g,s*x,y,s===1?-.45*cos(x/180*PI):PI+.45*cos(x/180*PI),10+noise()*15,.5+noise(),pick(k%4===1?black:silver),.31*s)
          }
        }
      }else{
        const hair=b?warm:cream;
        halo(g,0,166,203,119,1700,37,hair,-.2);
        oval(g,0,166,211,126,glow(g,-10,90,228,b?'#b26134':'#675347','#48392e','#17161a'));
        velvet(g,0,166,210,119,hair,6200,25);
        oval(g,0,171,189,105,glow(g,0,100,208,'#806857',b?'#74442b':'#392d28','#101015'));
        velvet(g,0,171,186,102,dark,2100,8,.4);
        oval(g,0,168,185,105,shade(g,0,63,0,270,['#231c1b28','#100f1346','#171215aa']));
      }
      for(const [x,y,r,h,angle] of groups[sp]){
        for(const s of [-1,1])eye(g,x*s,y,r,h,angle*s,j)
      }
    });
    c.drawImage(field,0,0,520,366);
    if(choice>=0){
      c.save();c.translate(260,0);
      c.beginPath();c.rect(-260,0,520,365);
      const [x,y,r,h,a]=groups[sp][choice];
      for(const s of [-1,1]){
        c.moveTo(x*s+(r+10)*cos(a),y+(r+10)*sin(a*s));
        c.ellipse(x*s,y,r+10,h+10,s*a,0,TAU)
      }
      c.fillStyle='#05131faa';c.fill('evenodd');
      for(const s of [-1,1]){
        ep(c,x*s,y,r+9,h+9,s*a);stroke(c,'#02070f',8);stroke(c,col,4)
      }
      c.restore()
    }
    front(c,342,1)
  }
  function front(c,y,dir){
    c.save();c.translate(260,y);
    label(c,'Foran',0,0,20,'#d5e1e6');
    for(const s of [-1,1]){
      const x=s*49;
      line(c,x,-10*dir,x,10*dir,'#b6ccd9',2);
      for(const t of [-1,1])line(c,x,10*dir,x+t*6,3*dir,'#b6ccd9',2)
    }
    c.restore()
  }
  // Underside. Only the rear of the front body region and the abdomen
  // are included. Slits and sheets are enlarged for legibility.
  function belly(g,sp){
    const j=sp===2,b=sp===1,rx=j?122:b?120:142,ry=j?141:144;
    const fur=j?black:b?dark:cream;
    for(const s of [-1,1]){
      g.save();g.scale(s,1);
      piece(g,[25,1],[92,21],23,18,j?'slate':'brown',.45);
      piece(g,[94,19],[182,2],18,20,j?'slate':'charcoal',.45);
      g.restore()
    }
    oval(g,0,2,55,46,glow(g,4,13,64,'#856952','#483b30','#131722'));
    velvet(g,0,13,40,28,dark,250,5);
    piece(g,[0,39],[0,78],25,28,'brown',.27);
    halo(g,0,200,rx,ry,1470,j?10:17,fur,.78);
    oval(g,0,200,rx,ry,glow(g,-13,129,237,j?'#695f57':b?'#754c34':'#644433',j?'#37373c':'#412f28','#141318'));
    velvet(g,0,200,rx,ry,fur,6900,j?7:10,1.28);
    oval(g,0,200,rx,ry,shade(g,-rx,190,rx,190,['#140e1841','#2a172087','#16171b86','#0a101788']));
    for(const s of [-1,1]){
      g.save();g.scale(s,1);
      // Spinnerets. The longest pair in Linothele is cropped at the edge.
      if(b){
        piece(g,[30,318],[47,345],14,11,'brown');piece(g,[48,348],[70,382],11,8,'rust');
        piece(g,[70,382],[131,458],8,4,'brown')
      }else if(j){
        piece(g,[21,315],[34,338],9,8,'slate');piece(g,[15,327],[24,353],9,6,'snow')
      }else{
        piece(g,[29,318],[42,343],15,12,'brown');piece(g,[42,344],[52,366],11,7,'charcoal')
      }
      piece(g,[10,318],[11,342],8,5,'brown',.32);
      g.restore()
    }
    g.beginPath();g.moveTo(-51,147);g.quadraticCurveTo(0,135,51,147);
    stroke(g,'#140f16',5);stroke(g,'#b8947563',2);
  }
  function leaf(g,x,y,s,inside,scale){
    g.save();g.translate(x*s,y);g.scale(s*scale,scale);g.rotate(.11);
    const shape=()=>{
      g.beginPath();g.moveTo(-34,18);g.bezierCurveTo(-36,-6,-35,-34,-1,-35);
      g.bezierCurveTo(25,-34,39,-20,34,12);g.bezierCurveTo(32,33,-33,38,-34,18);g.closePath()
    };
    shape();g.fillStyle=glow(g,-10,-18,68,inside?'#64c6b3':'#f0c989',inside?'#196b70':'#c48459',inside?'#0a2935':'#593729');g.fill();
    stroke(g,inside?'#83efdb':'#ffdbac',1.8);
    if(inside){
      g.save();g.clip();
      for(let k=0;k<9;k++){
        const a=-27+k*5.7,l=26-(k-5)**2*.39;
        g.beginPath();g.moveTo(-l,a);g.quadraticCurveTo(-2,a-3,l,a-3);g.lineTo(l-3,a+.1);
        g.quadraticCurveTo(-1,a-.4,-l,a+3);
        g.fillStyle=shade(g,-l,a,l,a,['#5bdfc7','#d0fff2','#40bea9']);g.fill();
        stroke(g,'#124851',.85)
      }
      g.restore()
    }else{
      for(let i=0;i<105;i++){
        const a=noise()*TAU,r=noise()*28;
        oval(g,r*cos(a),r*sin(a)-2,.7,.95,'#56332435')
      }
    }
    g.beginPath();g.moveTo(-26,23);g.quadraticCurveTo(-2,27,27,17);
    stroke(g,'#05111c',10);stroke(g,aqua,3.6);g.restore()
  }
  function airways(g,inside){
    if(inside){
      // Single atrium, four main tubes and representative bundles of secondary tubes.
      function tube(coords,w){
        g.beginPath();g.moveTo(coords[0],coords[1]);g.bezierCurveTo(...coords.slice(2));
        stroke(g,'#63371acc',w+2.2);stroke(g,'#d88d43',w);stroke(g,'#ffe7a4',.5*w)
      }
      for(const s of [-1,1]){
        g.save();g.scale(s,1);
        tube([4,286,44,265,82,260,79,196],6);
        tube([3,284,7,254,26,228,15,175],6);
        for(let n=0;n<5;n++){
          const q=4*n;
          tube([79,207,83-q,181,101-q,184,92-q,159],1.7);
          tube([16,184,5+q,124,16+q*.7,85,8+q*.7,34],1.7);
          tube([16,218,29,214+q,43,158+q,64,165+q],1.65)
        }
        g.restore()
      }
      oval(g,0,286,17,11,'#bd6a35');oval(g,-1,286,14,8,'#ffe5a6')
    }
    line(g,-19,294,19,294,'#0b131b',13);
    line(g,-19,294,19,294,gold,5);
    if(!inside){ep(g,0,294,29,15);stroke(g,gold,1.7)}
  }
  function lungs(c,sp,inside){
    const layer=tile('lungs'+sp+inside,520,399,g=>{
      belly(g,sp);
      if(inside){
        oval(g,0,201,sp?115:136,140,'#081b28bf');
        ep(g,0,201,sp?115:136,140);stroke(g,'#71909a8c',1.8)
      }
      for(const s of [-1,1]){
        leaf(g,sp?55:62,123,s,inside,sp===2?.82:.98);
        if(sp!==2)leaf(g,sp?64:73,211,s,inside,.91)
      }
      if(sp===2)airways(g,inside)
    });
    c.drawImage(layer,0,0,520,399);
    // Orientation is indicated beside the drawing, clear of the leg bases.
    c.save();c.translate(-192,0);front(c,92,-1);c.restore()
  }

  const height=[504,372,366,399];
  function panel(c,sp,mode,fold,choice){
    backdrop(c,sp,height[mode]);
    if(mode===0){
      portrait(c,sp,fold);
      c.save();c.translate(-65,332);c.scale(1.25,1.25);motion(c,sp,fold);c.restore()
    }
    if(mode===1)portrait(c,sp,.05,choice);
    if(mode===2)eyes(c,sp,choice);
    if(mode===3)lungs(c,sp,choice)
  }
  return {height,panel,label}
}

const plates=makePlates((w,h)=>{const cv=document.createElement('canvas');cv.width=w;cv.height=h;return cv});
const names=[
  ['Mygalomorphae','Sabrina','Brachypelma hamorii'],
  ['Mygalomorphae','Linothele fallax','Dipluridae'],
  ['Araneomorphae','Hoppeedderkopp','Salticus scenicus']
];
const labels=[
  [],
  [['palp','Pedipalper'],['leg','Frambein'],['jaw','Kjever'],['fang','Giftklør']],
  [[-1,'Alle åtte'],[0,'Foran i midten'],[1,'Foran på sidene'],[2,'Bak i midten'],[3,'Bak på sidene']],
  [[false,'Utenpå'],[true,'Inni']]
];
const copy=[
  [],
  [
    ['Har den ti bein?','De to korte delene ved munnen ser nesten ut som et ekstra par bein. De kalles pedipalper. Edderkoppen bruker dem blant annet til å kjenne på ting og holde fast maten.'],
    ['Det første beinparet','Dette er de to fremste beina. Legg merke til hvor mye kortere pedipalpene er. Prøv å bytte mellom de to knappene.'],
    ['Hvor sitter giftklørne?','Hver giftklo sitter på en kraftig kjeve. Hos edderkoppen til venstre peker kjevene framover. Hos hoppeedderkoppen henger de ned.'],
    ['Hvor kan kloa bøye seg?','Hele den buede delen er ei giftklo. Den lille ringen viser leddet der kloa sitter fast. Velg «Giftklør» øverst for å se hvordan den beveger seg.']
  ],
  [
    ['Åtte øyne hver','Fire av øynene til hoppeedderkoppen peker framover. Klarer du å finne de fire andre? Bruk knappene til å lyse opp ett par om gangen.'],
    ['De to store øynene','Disse kalles hovedøyne. Hos hoppeedderkoppen tar de opp mye av ansiktet. Sammenlign størrelsen med øynene på den andre edderkoppen.'],
    ['Et par til foran','På hver side av hovedøynene sitter et mindre øye. Nå har du funnet alle de fire øynene som vender framover hos hoppeedderkoppen.'],
    ['To bitte små øyne','Disse er lette å overse! Hos hoppeedderkoppen sitter de omtrent midt på hver sin side av hodet.'],
    ['Helt bakerst','Hos hoppeedderkoppen sitter disse langt bak. På den andre edderkoppen sitter alle åtte øynene tett sammen på en liten forhøyning.']
  ],
  [
    ['Hvor kommer lufta inn?','Hver turkise strek er en åpning til ei boklunge. Tell strekene. Hoppeedderkoppen har også en gul åpning ved spinnvortene. Velg «Inni» og se hvor den fører.'],
    ['Hvorfor heter det boklunger?','Lagene inni lungene ligner på boksider. Edderkoppen til venstre har fire boklunger. Hoppeedderkoppen har to. Den har også små luftrør som kalles trakéer. Følg de gule rørene!']
  ]
];
function mount(host){
  const q=sel=>host.querySelector(sel), all=sel=>Array.from(host.querySelectorAll(sel));
  const main=q('.ivc-body'),fallback=q('.ivc-static'),modes=all('[data-mode]'),duo=q('.ivc-duo');
  const play=q('.ivc-play'),slider=q('input'),swap=q('.ivc-swap'),parts=q('.ivc-parts');
  const cards=all('.ivc-card').map(card=>{
    const canvas=card.querySelector('canvas'),zoom=card.querySelector('button');
    return {card,canvas,zoom,ctx:canvas.getContext('2d'),head:card.querySelector('.ivc-id'),caption:card.querySelector('.ivc-angle')}
  });
  if(cards.some(el=>!el.ctx))return;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  let mode=0,left=0,selected=[0,0,0,0],zoom=-1,visible=false,running=!reduced.matches;
  let phase=0,fold=0,raf=0,previous=0,initialized=false;
  const fraction=()=>Math.min(1,Math.max(0,.5-.59*Math.cos(phase)));
  function draw(){
    const h=plates.height[mode],choice=mode?labels[mode][selected[mode]][0]:null;
    cards.forEach(({card,canvas,ctx},i)=>{
      if(card.hidden)return;
      const sp=i===0?left:2;
      const res=zoom>=0||window.devicePixelRatio>1?2:1;
      if(canvas.height!==h*res||canvas.width!==520*res){
        canvas.width=520*res;canvas.height=h*res;
      }
      ctx.setTransform(res,0,0,res,0,0);ctx.lineCap=ctx.lineJoin='round';
      plates.panel(ctx,sp,mode,fold,choice)
    })
  }
  function position(){
    const amount=Math.round(fold*100);
    slider.value=String(amount);
    slider.style.setProperty('--ivc-position',amount+'%');
    slider.setAttribute('aria-valuetext',amount===0?'Helt ute':amount===100?'Helt inne':amount+' % bøyd inn')
  }
  function tick(t){
    raf=0;
    if(!visible||document.hidden||!running||mode!==0)return;
    if(!previous)previous=t;
    if(t-previous>=1000/32){
      phase=(phase+Math.min(t-previous,85)*2*Math.PI/5300)%(2*Math.PI);
      previous=t;
      const f=fraction();
      if(f!==fold){fold=f;position();draw()}
    }
    raf=requestAnimationFrame(tick)
  }
  function sync(){
    if(raf)cancelAnimationFrame(raf);
    raf=0;previous=0;
    play.querySelector('span').textContent=running?'Pause':'Spill';
    play.querySelector('path').setAttribute('d',running?'M5 3h3v14H5zM12 3h3v14h-3z':'M5 2l13 8-13 8z');
    if(mode===0&&running&&visible&&!document.hidden)raf=requestAnimationFrame(tick)
  }
  function update(){
    modes.forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===mode)));
    q('.ivc-move').hidden=mode!==0;
    parts.hidden=mode===0;
    const idx=selected[mode];
    Array.from(parts.children).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===idx)));
    const name=left?'<i>Linothele fallax</i>':'Sabrina';
    const [title,explain]=mode?copy[mode][idx]:['Hvor ble det av giftklørne?',name+' bøyer begge klørne bakover, side om side. De er nesten umulige å se forfra! Se på den lille tegningen fra siden. Hoppeedderkoppen bøyer klørne mot hverandre som ei tang.'];
    q('.ivc-what').textContent=title;
    q('.ivc-detail').innerHTML=explain;
    const extra=q('.ivc-extra');extra.hidden=!left;
    if(left)extra.innerHTML='<i>Linothele fallax</i> er i slekt med tarantellene, men hører til en annen familie. Begge bøyer giftklørne samme vei.';
    swap.querySelector('span').innerHTML=left?'Tilbake til Sabrina':'Bytt til <i>Linothele fallax</i>';
    duo.classList.toggle('ivc-close',zoom>=0);
    cards.forEach(({card,canvas,zoom:button,caption,head},i)=>{
      const sp=i===0?left:2;
      const [lineage,common,sci]=names[sp];
      card.hidden=zoom>=0&&zoom!==i;
      head.children[0].textContent=lineage;head.children[1].textContent=common;head.children[2].textContent=sci;
      const view=[i?'Forfra · begge klør':'Fra siden · én klo',mode===1?labels[1][idx][1]:'Forfra','Hodet nederst',idx?'Inni · nedenfra':'Undersiden'][mode];
      const alt=[i?'Giftklørne bøyer seg mot hverandre.':'Begge klørne bøyer seg bakover. Du ser den ene fra siden.',
        (mode===1?labels[1][idx][1]:'')+' er markert på begge sider.',
        (i?'To store hovedøyne, to mindre ved siden av dem og fire langs sidene.':'Åtte øyne tett sammen på en liten forhøyning.')+(mode===2&&idx?' '+title+' er markert.':''),
        i?'To boklunger og en felles åpning for luftrørene ved spinnvortene.':'Fire boklunger med hver sin åpning.'][mode];
      caption.textContent=view;
      button.setAttribute('aria-label',(zoom>=0?'Vis begge edderkoppene':'Forstørr '+common)+'. '+alt);
      canvas.setAttribute('aria-label',(sp===1?common:sci)+'. '+alt);
      button.querySelector('path').setAttribute('d',zoom<0?'M8 4H4v4m8-4h4v4M8 16H4v-4m8 4h4v-4':'M4 8h4V4m8 4h-4V4M4 12h4v4m8-4h-4v4')
    });
    draw();sync()
  }
  modes.forEach((b,i)=>b.addEventListener('click',()=>{
    if(i===mode)return;
    mode=i;parts.replaceChildren();
    labels[i].forEach(([,label],n)=>{
      const btn=document.createElement('button');btn.type='button';btn.textContent=label;
      if(mode===1)btn.setAttribute('aria-label','Marker '+label.toLowerCase());
      btn.addEventListener('click',()=>{selected[mode]=n;update()});
      parts.append(btn)
    });
    update()
  }));
  play.addEventListener('click',()=>{running=!running;sync()});
  slider.addEventListener('input',()=>{
    running=false;fold=Number(slider.value)/100;
    phase=Math.acos((.5-fold)/.59);position();sync();draw()
  });
  swap.addEventListener('click',()=>{left=1-left;if(zoom===1)zoom=-1;update()});
  cards.forEach(({zoom:button},i)=>button.addEventListener('click',()=>{zoom=zoom===i?-1:i;update()}));
  host.addEventListener('keydown',e=>{if(e.key==='Escape'&&zoom>=0){const before=zoom;zoom=-1;update();cards[before].zoom.focus()}});
  document.addEventListener('visibilitychange',sync);
  if(reduced.addEventListener)reduced.addEventListener('change',e=>{if(e.matches){running=false;sync()}});
  function show(isNear){
    visible=isNear;
    if(!initialized&&isNear){
      position();update();fallback.hidden=true;main.hidden=false;initialized=true
    }else sync()
  }
  if('IntersectionObserver' in window){
    const io=new IntersectionObserver(entries=>show(entries[0].isIntersecting),{rootMargin:'100px 0px'});
    io.observe(host)
  }else show(true)
}
document.querySelectorAll('[data-iv-compare]').forEach(mount);

})();
    },
    inni(){
(() => {
  const figure = document.querySelector('.side-cutaway');
  if (!figure) return;

  const key = figure.querySelector('.side-cutaway-key');
  const notes = [...figure.querySelectorAll('[data-note]')];
  const targets = [...figure.querySelectorAll('svg [data-organ]')];

  // Use the numbered descriptions as the key, including when scripts are off.
  const buttons = notes.map((note, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = note.className;
    button.dataset.organ = note.dataset.note;
    if (note.dataset.note !== 'whole') {
      const number = document.createElement('span');
      number.textContent = index + 1;
      number.setAttribute('aria-hidden', 'true');
      button.append(number);
    }
    button.append(note.querySelector('strong').textContent);
    key.append(button);
    return button;
  });

  const select = (organ) => {
    if (figure.dataset.activeOrgan === organ) return;
    figure.dataset.activeOrgan = organ;
    targets.forEach(target => target.classList.toggle('is-active', target.dataset.organ === organ));
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.organ === organ)));
    notes.forEach(note => note.classList.toggle('is-active', note.dataset.note === organ));
  };

  // Only a click (including a completed tap) changes the selection. Swiping
  // across the diagram or moving towards a video must leave the reading intact.
  [...buttons, ...targets].forEach(target => {
    target.addEventListener('click', () => select(target.dataset.organ));
  });
  figure.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      if (event.target.closest('.side-cutaway-notes')) key.querySelector('[aria-pressed="true"]').focus();
      select('whole');
    }
  });
  select('whole');
  figure.querySelector('[data-note="whole"]').hidden = false;
  key.hidden = false;
})();
    }
  };
  const s=window.speechSynthesis,readers=[...document.querySelectorAll('.ka-listen')];
  let voice=null,speaking=null,last=null,token=0;
  const saved = key => { try { return localStorage.getItem(key); } catch { return null; } };
  const save = (key,value) => { try { localStorage.setItem(key,value); } catch { /* Session only */ } };
  const rates=['0.75','0.9','1.1'];
  let rate='0.9';
  const speeds=readers.map(b=>{
    const label=document.createElement('label');
    label.hidden=true;
    label.className='ka-speed';
    label.innerHTML='Lesetempo <select class="ka-pill" autocomplete="off" data-reading-rate><option value="0.75">Rolig</option><option value="0.9">Vanlig</option><option value="1.1">Raskere</option></select>';
    b.after(label);
    const select=label.querySelector('select');
    select.addEventListener('change',()=>{
      setRate(select.value);
      save('kk-reading-rate',rate);
    });
    return select;
  });
  function setRate(value){
    rate=rates.includes(value)?value:'0.9';
    speeds.forEach(select=>select.value=rate);
  }
  function voices(){
    if(!s || !window.SpeechSynthesisUtterance)return;
    // Show this option only for Norwegian voices installed on the device.
    const local=s.getVoices().filter(v=>v.localService && /^(nb|no)(-|_|$)/i.test(v.lang));
    voice=local.find(v=>v.default)||local[0]||null;
    readers.forEach((el,i)=>{el.hidden=!voice;speeds[i].parentElement.hidden=!voice});
    if(!voice)stopReading();
  }
  function stopReading(){
    if(!speaking)return;
    token++;const b=speaking;speaking=null;
    b.textContent='Lytt';b.setAttribute('aria-pressed','false');
    s.cancel()
  }
  readers.forEach(b=>b.addEventListener('click',()=>{
    const was=b===speaking;
    stopReading();if(was||!voice)return;
    const page=b.closest('[data-ka-page]');
    let text=[...page.querySelectorAll('h1,.ka-lead,.br-heading,.br-explain,.meal-quiz h3,.meal-feedback,.meal-chapter h3,.meal-copy p:not(.meal-overline),.em-step h3,.em-step p:not(.em-number),.gt-note,.ivc-what,.ivc-detail,.ivc-extra,.side-cutaway-notes .is-active,#ht-message,.ka-wind figcaption,.ka-think h2,.ka-think details[open] p')].filter(x=>x.getClientRects().length).map(el=>el.textContent.trim()).filter(Boolean);
    if(page===gallery)text=text.concat(cards.map(c=>c.querySelector('.ivg-name').lastChild.textContent));
    const id=++token; speaking=b;b.textContent='Stopp';b.setAttribute('aria-pressed','true');
    const say=()=>{
      if(token!==id)return;
      const sentence=text.shift();if(!sentence){stopReading();return}
      const u=new SpeechSynthesisUtterance(sentence);
      u.lang=voice.lang;u.voice=voice;u.rate=Number(rate);
      u.onend=say;u.onerror=()=>{if(id===token)stopReading()};
      s.speak(u);
    };
    say()
  }));
  voices();s?.addEventListener?.('voiceschanged',voices);
  window.addEventListener('pagehide',stopReading);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stopReading()});
  document.addEventListener('play',stopReading,true);
  document.addEventListener('click',e=>{if(!e.target.closest('.ka-listen'))stopReading()},true);
  document.addEventListener('input',stopReading,true);
  document.querySelectorAll('.ka-shuffle').forEach(btn=>{
    btn.hidden=false;
    btn.addEventListener('click',()=>{
      const choices=cards.filter(c=>c.hash!==location.hash);
      location.hash=choices[Math.floor(Math.random()*choices.length)].hash
    })
  });
  const enlarge=document.querySelectorAll('.ka-size');
  function setSize(yes){
    document.documentElement.classList.toggle('ka-bigger',yes);
    enlarge.forEach(b=>{b.setAttribute('aria-pressed',String(yes));b.textContent=yes?'Vanlig tekst':'Større tekst'});
  }
  function restorePreferences(){
    setSize(saved('kk-large-text')==='true');
    setRate(saved('kk-reading-rate'));
  }
  restorePreferences();
  addEventListener('pageshow',()=>setTimeout(restorePreferences,0));
  enlarge.forEach(el=>{
    el.hidden=false;
    el.addEventListener('click',()=>{
      const yes=!document.documentElement.classList.contains('ka-bigger');
      setSize(yes);
      save('kk-large-text',String(yes));
    });
  });
  const show=(first=false)=>{
    const id=location.hash.slice(1);
    const page=pages.find(p=>p.dataset.kaPage===id)||gallery;
    if(page===last){
      if(page===gallery&&id==='alle')window.scrollTo(0,0);
      return
    }
    stopReading();
    document.querySelectorAll('dialog[open]').forEach(d=>d.close());
    document.querySelectorAll('video').forEach(v=>{if(!v.paused)v.pause()});
    let previous=last;
    pages.forEach(p=>p.hidden=p!==page);
    last=page;
    const key=page.dataset.kaPage;
    page.querySelector('h1').setAttribute('tabindex','-1');
    document.title=page===gallery?baseTitle:page.querySelector('h1').textContent+' · Kryp & Krabater';
    if(!active.has(key)){
      starter[key]?.();
      active.add(key)
    }
    if(page===gallery&&previous){
      const card=cards.find(a=>a.hash==='#'+previous.dataset.kaPage);
      if(card){card.focus({preventScroll:true});card.closest('article').scrollIntoView({block:'center'});return}
    }
    if(!first||id){page.querySelector('h1').focus({preventScroll:true});window.scrollTo(0,0)}
  };
  addEventListener('hashchange',()=>show());
  document.querySelector('.skip-link').addEventListener('click',e=>{
    e.preventDefault();
    const heading=last.querySelector('h1');
    heading.focus({preventScroll:true});heading.scrollIntoView({block:'start'})
  });
  show(true);
  document.documentElement.classList.add('ka-ready');
})();

(() => {
  const viewer = document.querySelector('.anatomy-viewer');
  const links = [...document.querySelectorAll('.anatomy-page .macro-link')];
  if (!viewer || typeof viewer.showModal !== 'function' || !links.length) return;

  const stage = viewer.querySelector('.viewer-stage');
  const count = viewer.querySelector('.viewer-count');
  const look = viewer.querySelector('.viewer-look');
  const caption = viewer.querySelector('.viewer-caption');
  const zoom = viewer.querySelector('[data-action="zoom"]');
  let current = 0;
  let opener;

  const fit = () => {
    stage.classList.remove('is-zoomed');
    stage.style.removeProperty('--detail-width');
    zoom.textContent = 'Forstørr';
    stage.scrollLeft = stage.scrollTop = 0;
  };

  const display = index => {
    current = (index + links.length) % links.length;
    const link = links[current];
    const photo = link.querySelector('img');
    const image = new Image();
    image.alt = photo.alt;
    image.width = Number(photo.getAttribute('width'));
    image.height = Number(photo.getAttribute('height'));
    image.src = photo.src;
    fit();
    stage.replaceChildren(image);
    count.textContent = (current + 1) + ' / ' + links.length;
    look.textContent = link.dataset.look;
    const credit = link.closest('figure').querySelector('figcaption');
    caption.replaceChildren(...[...credit.childNodes].map(node => node.cloneNode(true)));
  };

  links.forEach((link, index) => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.defaultPrevented || event.button > 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      display(index);
      viewer.showModal();
      document.documentElement.classList.add('viewing-anatomy');
    });
  });

  zoom.addEventListener('click', () => {
    if (stage.classList.contains('is-zoomed')) return fit();
    // Zoom the fitted photo, excluding the letterbox around wide images on phones.
    const source = links[current].querySelector('img');
    const ratio = Number(source.getAttribute('width')) / Number(source.getAttribute('height'));
    const fittedWidth = Math.min(stage.clientWidth, stage.clientHeight * ratio);
    stage.style.setProperty('--detail-width', (fittedWidth * 2.4) + 'px');
    stage.classList.add('is-zoomed');
    zoom.textContent = 'Vis hele bildet';
    stage.scrollLeft = (stage.scrollWidth - stage.clientWidth) / 2;
    stage.scrollTop = (stage.scrollHeight - stage.clientHeight) / 2;
    stage.focus({ preventScroll: true });
  });
  viewer.querySelector('[data-action="close"]').addEventListener('click', () => viewer.close());
  viewer.querySelector('[data-action="previous"]').addEventListener('click', () => display(current - 1));
  viewer.querySelector('[data-action="next"]').addEventListener('click', () => display(current + 1));
  viewer.addEventListener('keydown', event => {
    // Leave arrow keys to the scrollable image while inspecting a detail.
    if (event.altKey || event.metaKey || event.ctrlKey || stage.classList.contains('is-zoomed')) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      display(current + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  viewer.addEventListener('click', event => {
    if (event.target !== viewer) return;
    const box = viewer.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) viewer.close();
  });
  viewer.addEventListener('close', () => {
    document.documentElement.classList.remove('viewing-anatomy');
    stage.replaceChildren();
    opener?.focus({ preventScroll: true });
  });
})();
