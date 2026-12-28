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
   if(t>.31)label(c,'Venom gland',26,80,393,170,venom,small,-1);
   if(t<.49)label(c,'Fang',1011,403,715,383,white,small,1);
   else label(c,'Venom duct',1011,399,375,435,venom,small,1);
   if(t>.68)label(c,'Opening near the tip',436,653,397,524,venom,small)
  }else{
   label(c,'Mouth',1044,213,540,322,mint,small,1);
   if(t>.1)label(c,'Digestive fluid',24,399,540,414,mint,small,-1);
   if(t>.15)label(c,t<.7?'Prey tissue':'Liquid food',626,650,618,512,amber,small)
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
  label(c,'Mouth',24,651,183,388,amber,small,-1);
  label(c,'Sucking stomach',249,95,330,343-15*open,amber,small);
  label(c,'Midgut',949,97,784,323,amber,small);
  label(c,'Waist',527,650,478,390,white,small)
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
const next=['See the bite','What breaks it down?','Follow the meal','Back to the catch'];
const descriptions=[
 'Front view of the mouthparts. A points to a fang. B points to the gap behind the fangs.',
 'The fangs move down together. A duct carries venom from the gland in the jaw to an opening near the tip of a fang.',
 'Digestive fluid leaves the mouth behind the fangs and breaks down tissue within the mealworm.',
 'Side view. Liquid food moves from the mouth to the sucking stomach and along the midgut through the narrow waist.'
];
const duration=[0,6800,8200,12000];
const opening=[0,.53,.47,.49];
let art,chapter=0,choice=0,position=0,labels=true,playing=false,frame=0,stamp=0,width=0;
const message=()=>{
 if(chapter===1)return position<.32?'The two fangs come down together.':position<.69?'A narrow duct carries venom from the gland down the fang.':'Venom leaves through a tiny opening near the tip.';
 if(chapter===2)return position<.26?'Digestive fluid comes out through the mouth.':position<.75?'Enzymes in the fluid break down tissues inside the mealworm.':'The tarantula can now draw the liquid food back in.';
 if(chapter===3)return position===1?'Digestion continues in the branched midgut.':(position*3)%1<.48?'The sucking stomach expands and draws liquid food in.':'The pump contracts, moving food towards the midgut.';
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
 setText(play.querySelector('span'),playing?'Pause':position>=1?'Replay':'Play');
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
 setText(q('.meal-sr'),'Stage '+(ch+1)+' of 4. '+descriptions[ch])
}
function clearAnswer(){
 choice=0;feedback.removeAttribute('data-choice');
 setText(feedback,'Tap A or B to find out.');
 options.forEach(b=>b.setAttribute('aria-pressed','false'))
}
function chooseSite(n){
 if(chapter!==0)return;
 choice=n;
 feedback.dataset.choice=String(n);
 options.forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.site)===n)));
 setText(feedback,n===1?'That’s where venom comes out. Try B to find the mouth.':'Exactly! Her mouth is tucked away just behind the fangs. That’s where the food goes in.');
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
  setText(caption,movie.ended?'Replay':movie.paused&&movie.currentTime>.01?'Resume':movie.paused?name:'Pause');
  b.querySelector('path').setAttribute('d',movie.paused?pathPlay:pathPause);
  b.setAttribute('aria-label',movie.paused?(movie.ended?'Replay':movie.currentTime>.01?'Resume':'Play')+aria.substring(4):'Pause footage')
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
   note.textContent='If the clip won’t play here, use the YouTube link below.';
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
