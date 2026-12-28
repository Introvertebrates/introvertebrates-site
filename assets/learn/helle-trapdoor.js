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
  label('Trapdoor',narrow?857:760,narrow?100:81,u,v);label('Silk lining',narrow?857:841,561,603,531);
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
 range.setAttribute('aria-valuetext',pct+'%, '+(t<.058?'door closed':t<.37?'door lifting':t<.77?'Helle coming out':'Helle at the entrance'))
}
function controls(){
 btn('top').setAttribute('aria-pressed',String(!side));btn('side').setAttribute('aria-pressed',String(side));
 find.hidden=found;scrubs.hidden=!found;
 text(btn('play'),playing?'Pause':t>=1?'Replay':'Play');
 text(q('[data-ht="hint"] span'),hint===0?'Hint':hint===1?'Closer':'Hide hint');
 sheet.tabIndex=found?-1:0;sheet.setAttribute('role',found?'img':'button');
 sheet.setAttribute('aria-label',!found?'Find the hidden trapdoor':side?'Side view of Helle, the silk-lined retreat and its hinged door.':'View from above as Helle lifts her camouflaged door.');
 sheet.classList.toggle('ht-searching',!found);
 if(!found)text(message,miss?'That’s solid ground. Try another spot.':hint===1?'Look just to the right of the little yellow leaf.':hint===2?'Look for a curved seam inside the ring.':'Tap to find Helle’s door.');
 else if(side)text(message,t===0&&!playing?'Helle’s just beneath the door. Press Play to see her lift it.':'The silk lining follows the walls of the burrow right up to the door.');
 else if(t===1)text(message,'There she is! Switch to Cutaway to see underneath.');
 else if(success)text(message,'You found it! Try switching views as Helle comes out.');
 else text(message,'Drag the slider to follow Helle’s feet as the door lifts.');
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
// The original footage is local to this page. Only the deliberate YouTube link opens another site.
const dialog=q('dialog'),movie=q('video'),clipline=q('.ht-clipline');
let slow=false,stopped=false,session=0;
const cutStart=3.68,cutEnd=5.08;
function videoLabel(){
 text(clipline,slow?'The catch · ¼ speed · Silent':'Full clip · 12 seconds · Silent');
 btn('normal').setAttribute('aria-pressed',String(!slow));btn('quarter').setAttribute('aria-pressed',String(slow));
}
function startClip(slower){
 pause();if(!dialog.open)dialog.showModal();
 const seq=++session;
 slow=slower;stopped=false;videoLabel();movie.pause();
 const run=()=>{
  if(seq!==session||!dialog.open)return;
  movie.currentTime=slow?cutStart:0;movie.playbackRate=slow?.25:1;
  movie.play().catch(()=>{if(seq===session)text(clipline,'Press Play on the video or open the original Short.')})
 };
 if(movie.readyState>=1)run();
 else{movie.addEventListener('loadedmetadata',run,{once:true});movie.load()}
}
movie.addEventListener('timeupdate',()=>{
 if(slow&&!stopped&&movie.currentTime>=cutEnd){movie.pause();stopped=true;text(clipline,'Choose ¼ speed to replay the catch.')}
});
movie.addEventListener('play',()=>{if(slow&&stopped){stopped=false;movie.currentTime=cutStart;movie.playbackRate=.25;videoLabel()}});
movie.addEventListener('error',()=>{if(dialog.open)text(clipline,'The clip couldn’t load here. Open the original Short below.')});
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
 }).catch(()=>{text(message,'The interactive illustration couldn’t load. You can still watch Helle in my footage.')})
}
if('IntersectionObserver' in window){
 const io=new IntersectionObserver(rows=>{for(let e of rows){if(e.isIntersecting)mount();else if(playing)pause()}},{rootMargin:'340px'});io.observe(root)
}else mount();

})();
