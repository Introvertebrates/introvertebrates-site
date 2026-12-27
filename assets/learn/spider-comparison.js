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
      const key={palp:'Pedipalps',leg:'Front legs',jaw:'Jaw bases',fang:'Fangs'}[selected];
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
      const key={palp:'Pedipalps',leg:'Front legs',jaw:'Jaw bases',fang:'Fangs'}[selected];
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
      const key=selected==='palp'?'Pedipalps':selected==='leg'?'Front legs':selected==='fang'?'Fangs':'Jaw bases';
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
    label(c,'Front',0,0,20,'#d5e1e6');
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
  ['Mygalomorphae','Curtain-web spider','Linothele fallax'],
  ['Araneomorphae','Zebra jumper','Salticus scenicus']
];
const labels=[
  [],
  [['palp','Pedipalps'],['leg','Front legs'],['jaw','Jaw bases'],['fang','Fangs']],
  [[-1,'All eight'],[0,'Front middle'],[1,'Front sides'],[2,'Rear middle'],[3,'Rear sides']],
  [[false,'Outside'],[true,'Inside']]
];
const copy=[
  [],
  [
    ['An extra pair of legs?','It’s easy to mistake the pedipalps for another pair of legs, especially on a tarantula. There’s one on either side of the jaws. Spiders use them to feel their surroundings and handle food. Mature males also use them to transfer sperm.'],
    ['The first of four pairs','These are the front walking legs. The pedipalps are the shorter appendages between the front legs and the jaws. Try switching between the two.'],
    ['Where does the fang start?','Each chelicera has a thick base and a hinged fang. The bases point forwards in the mygalomorphs and hang down in the jumping spider.'],
    ['Where’s the hinge?','The whole curved part is the fang. The circle at its base marks the hinge. Select Fangs at the top to see it move.']
  ],
  [
    ['Eight eyes each','The zebra jumping spider has four eyes facing forwards. Where are the other four? Select the two rear pairs in turn. I’ve enlarged the eye groups separately so you can compare the positions.'],
    ['Anterior median eyes','These are the principal eyes. On the zebra jumping spider they take up a good portion of the face. Now compare them with the pair in the same position on the other spider.'],
    ['Anterior lateral eyes','These sit on either side of the principal eyes. Together the two pairs make up the row of four you can see from the front of the jumping spider.'],
    ['Posterior median eyes','These are easy to miss on a jumping spider. They’re the tiny pair halfway along the sides, between the front and rear corners.'],
    ['Posterior lateral eyes','These sit well behind the other eyes on the jumping spider. In both mygalomorphs here, the two rear pairs sit close together on the same little mound.']
  ],
  [
    ['Where does the air get in?','Each short turquoise slit leads into a book lung. Count them on the two abdomens. The jumping spider also has a single opening just in front of the spinnerets, marked in gold. Switch to Inside to see where it leads.'],
    ['Why call it a book lung?','The thin layers inside are stacked like the pages of a book. The mygalomorph has two pairs of book lungs. The zebra jumping spider has one pair, plus a system of air tubes called tracheae. Follow the gold tubes back to their shared opening.']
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
    slider.setAttribute('aria-valuetext',amount===0?'Fully open':amount===100?'Folded away':amount+'% folded')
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
    play.querySelector('span').textContent=running?'Pause':'Play';
    play.querySelector('path').setAttribute('d',running?'M5 3h3v14H5zM12 3h3v14h-3z':'M5 2l13 8-13 8z');
    if(mode===0&&running&&visible&&!document.hidden)raf=requestAnimationFrame(tick)
  }
  function update(){
    modes.forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===mode)));
    q('.ivc-move').hidden=mode!==0;
    parts.hidden=mode===0;
    const idx=selected[mode];
    Array.from(parts.children).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===idx)));
    const name=left?'My <i>Linothele fallax</i>':'Sabrina';
    const [title,explain]=mode?copy[mode][idx]:['Where did the fangs go?',name+' folds both fangs back under the jaws, side by side. From the front they almost disappear. The little side view shows where they go. The jumping spider’s fangs swing towards each other like a pair of pincers.'];
    q('.ivc-what').textContent=title;
    q('.ivc-detail').innerHTML=explain;
    const extra=q('.ivc-extra');extra.hidden=!left;
    if(left)extra.innerHTML='My <i>Linothele fallax</i> belongs to the family Dipluridae. Sabrina is a tarantula, so she belongs to Theraphosidae. Different families, both mygalomorphs.';
    swap.querySelector('span').innerHTML=left?'Back to Sabrina':'Try my <i>Linothele fallax</i>';
    duo.classList.toggle('ivc-close',zoom>=0);
    cards.forEach(({card,canvas,zoom:button,caption,head},i)=>{
      const sp=i===0?left:2;
      const [lineage,common,sci]=names[sp];
      card.hidden=zoom>=0&&zoom!==i;
      head.children[0].textContent=lineage;head.children[1].textContent=common;head.children[2].textContent=sci;
      const view=[i?'Front · both fangs':'Side · one fang',mode===1?labels[1][idx][1]:'Front view','Front at bottom',idx?'Cutaway from below':'Slits on underside'][mode];
      const alt=[i?'The two fangs fold towards one another.':'The fangs fold backwards in parallel. Side view of one hinge.',
        (mode===1?labels[1][idx][1]:'')+' highlighted on both sides of the face.',
        (i?'Two large principal eyes, two smaller ones beside them and four more along the sides.':'Eight eyes in a tight cluster on a small mound.')+(mode===2&&idx?' '+title+' highlighted.':''),
        i?'One pair of book lungs and a shared opening for the tracheae near the spinnerets.':'Two pairs of book lungs, each with a separate opening.'][mode];
      caption.textContent=view;
      button.setAttribute('aria-label',(zoom>=0?'Show both spiders':'Enlarge '+common)+'. '+alt);
      canvas.setAttribute('aria-label',sci+'. '+alt);
      button.querySelector('path').setAttribute('d',zoom<0?'M8 4H4v4m8-4h4v4M8 16H4v-4m8 4h4v-4':'M4 8h4V4m8 4h-4V4M4 12h4v4m8-4h-4v4')
    });
    draw();sync()
  }
  modes.forEach((b,i)=>b.addEventListener('click',()=>{
    if(i===mode)return;
    mode=i;parts.replaceChildren();
    labels[i].forEach(([,label],n)=>{
      const btn=document.createElement('button');btn.type='button';btn.textContent=label;
      if(mode===1)btn.setAttribute('aria-label','Highlight '+label.toLowerCase());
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
