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
   mark('Old cuticle',302,24,A,'right');mark('New cuticle',18,131,B);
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
   mark('Carapace',13,24,A);stroke(c,A,1,55,30,87,69-8*u);oval(c,87,69-8*u,2,2,A);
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
   c.restore();mark('Old shell',17,25,A);arrow(232,42,284,42,B);
   mark('Leg',302,128,B,'right');stroke(c,B,1,265,123,241,123,232,83);oval(c,232,83,2.4,2.4,B)
 }else if(i===3){
   const u=go(.64,.79,t);
   folds(1-.95*u,77,193+94*u);arrow(138,42,82-45*u,42,B);arrow(182,42,238+45*u,42,B);
   mark('The folds open out',160,131,B,'center')
 }else{
   const u=go(.815,.969,t);
   const sample=(x,k)=>{
     c.save();c.translate(x,81);c.scale(-2.5,2.5);c.rotate(.39);fang(c,0,0,1,k);c.restore()
   };
   sample(33,0);sample(209,u);arrow(143,62,176,62,'#b1c5cc');
   mark('Fresh fang',74,125,'#fbe3ba','center');mark('Later',245,125,'#d6e6f4','center')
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
const focusNames={both:'Natural colours',new:'Spider highlighted in turquoise',old:'Old shell highlighted in amber'};
const states=[
 ['The tarantula before the moult, seen from above.','A folded new cuticle forms under the old cuticle.'],
 ['The tarantula has turned onto its back. The old carapace separates.','A side view of the old carapace lifting away.'],
 ['The tarantula emerges to the right, drawing its legs out of the old exoskeleton.','A single leg slides out of its hollow covering.'],
 ['The spider stretches out beside its empty moult.','The folds in the new cuticle open out.'],
 ['The tarantula recovers. The empty moult is on the left.','The pale new fang gradually darkens.']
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
 const view=t<.151?'Before the moult':t<.855?'On its back':'After the moult';
 if(view!==orientation.textContent)orientation.textContent=view;
 const action=playing?'Pause':t>=1?'Replay':'Play';
 if(player.dataset.action!==action){
   player.setAttribute('aria-label',action+' moult');player.title=action+' moult';player.dataset.action=action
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
 pop.title='Close enlarged view';pop.setAttribute('aria-label',pop.title);pop.focus({preventScroll:true});resize()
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
     pop.title='Enlarge animation';pop.setAttribute('aria-label',pop.title);resize();pop.focus({preventScroll:true})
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
