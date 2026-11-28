/* ---------- boucle ---------- */
let prev=performance.now(),acc=0;const HS=1/120;
function path(s,off){
  ctx.beginPath();
  s.pts.forEach((p,i)=>{const j=s.j[i],x=p[0]*W+(off?j[2]:j[0]),y=(p[1]+(s.dy||0))*H+(off?j[3]:j[1]);i?ctx.lineTo(x,y):ctx.moveTo(x,y)});
  if(s.pts.length===1)ctx.lineTo(s.pts[0][0]*W+.1,(s.pts[0][1]+(s.dy||0))*H);
}
let LD=0,EDC=0,EDF=false;
let GSZ=0,FR=0,dgD=0,frErr=0,LF=performance.now(),wdN=0,PBS=null;function frame(ts){LF=performance.now();FR++;if(FR===2)document.body.classList.remove('boot');if(PBS!==playing){PBS=playing;try{const pb=$('play');pb.innerHTML=playing?IC.pause:IC.play;pb.setAttribute('aria-label',playing?'Pause':'Lecture')}catch(x){_ce(x)}}try{const t0=performance.now();frameB(ts);const dd=performance.now()-t0;try{PERF.fd(dd,ts)}catch(x){_ce(x)}if(dd>120)try{DBG.add('slow',Math.round(dd))}catch(x){_ce(x)}}catch(e){requestAnimationFrame(frame);if(frErr++<5){console.error(e);dbgToast('Erreur d’affichage : '+(e&&e.message||e))}}}
let ctL=-1,ctT=0;setInterval(()=>{try{if(playing&&ac&&!document.hidden){if(ac.state!=='running'&&ac.state!=='closed'){DBG.add('acres',ac.state);ac.resume().catch(_ce)}else{const c=ac.currentTime,n=performance.now();if(c!==ctL){ctL=c;ctT=n}else if(n-ctT>1500){ctT=n;DBG.add('clockstall',c);ac.resume().catch(_ce);nextT=ac.currentTime+.05}}}}catch(e){_ce(e)}if(!document.hidden&&performance.now()-LF>1500){LF=performance.now();requestAnimationFrame(frame);try{DBG.add('restart','')}catch(x){_ce(x)}}},1000);
function frameB(ts){
  if(++EDC>20){EDC=0;EDF=!!document.querySelector('.box.sy')}if(EDF&&!playing&&mode==='seq'&&ts-LD<66){requestAnimationFrame(frame);return}LD=ts;
  const dt=Math.min(.05,(ts-prev)/1000);prev=ts;
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
  if(mode==='balls'){
    acc+=dt;PT.forEach(p=>{if(ts-p.lt>170){p.lt=ts;spawn(p.x+(Math.random()-.5)*10,p.y)}});
    let n=0;while(acc>=HS&&n<5){step(HS);acc-=HS;n++}if(n===5)acc=0;
    for(const b of bodies){ctx.save();ctx.translate(b.x,b.y);ctx.rotate(b.a);ctx.drawImage(b.spr,-b.S/2,-b.S/2,b.S,b.S);ctx.restore()}
  }else{
    if(mode==='list'||autOpen)plHead();if(playing){
      if(ac)posUpd();
      
      
    }
    if(mode==='inst')drawInst(dt);if(mode==='lab'){if(LABV==='vis')drawLabVis(dt);else if(LABV!=='yt')drawLab(dt)}if(mode==='seq'){try{miniTick();miniHead();drumCur()}catch(e){_ce(e)}}if(mode!=='seq'){requestAnimationFrame(frame);return}
    ctx.lineCap=ctx.lineJoin='round';const cw=W/COLS;
    {const k=Math.max(1,Math.round(cw/40)),gs=cw/k;if(Math.abs(gs-GSZ)>.01){GSZ=gs;document.body.style.backgroundSize=gs+'px '+gs+'px';document.body.style.backgroundPosition='-.6px -.6px'}ctx.fillStyle=TH.grid;for(let i=0;i<=COLS*k;i++){ctx.globalAlpha=i%k?.55:1;ctx.fillRect(i*gs-.6,0,1.2,H)}ctx.globalAlpha=1;const oy=((oct*.38*H)%gs+gs)%gs;for(let y=oy-gs;y<=H;y+=gs)ctx.fillRect(0,y-.6,W,1.2)}
    ctx.globalAlpha=.12;ctx.fillStyle='#f2cf3a';ctx.fillRect(colMap(Math.floor(pos))*cw,0,cw,H);ctx.globalAlpha=.14;ctx.fillStyle=TH.fg;for(let i=4;i<COLS;i+=4)ctx.fillRect(i*cw-1,0,2,H);
    const dsq=(SET.ghost&&playing&&arrPlay()&&mSet(barV).length&&arrMelC(barV))||strokes;try{sqLabel()}catch(e){_ce(e)}
    const pcol=colMap(Math.floor(pos)),brPx=brush==='px';
    const drawSeq=(arr,ga0)=>{tbBegin();try{for(const s of arr){
      const ga=ga0*((!!s.px)===brPx?1:.16);{const tg=(oct-(s.o||0))*.38;s.dy=tg}const arp=!isSusS(s),tm=performance.now();
      if(s.px){if(!s.cells)computeCols(s);const gs=s.gs||(cw),dy=(s.dy||0)*H,gl=s.gl||(s.gl=new Array(COLS).fill(0)),dk=Math.exp(-dt/.3);for(let c=0;c<COLS;c++)gl[c]*=dk;if(playing&&ga0>.9)gl[pcol]=1;
        ctx.fillStyle=s.k.color;ctx.strokeStyle=TH.ink;ctx.lineWidth=1;const cw0=W/COLS;
        for(const cell of s.cells){const X=cell[0]*gs+1,Y=s.oy0+cell[1]*gs+dy+1,c=Math.min(COLS-1,Math.floor((cell[0]+.5)*gs/cw0)),g=gl[c];ctx.globalAlpha=(.74+.2*g)*ga;ctx.fillRect(X,Y,gs-2,gs-2);ctx.globalAlpha=.2*ga;ctx.strokeRect(X+.5,Y+.5,gs-3,gs-3);
          if(g>.02){ctx.globalAlpha=.7*g*ga;ctx.fillStyle='#fff';ctx.fillRect(X,Y,gs-2,gs-2);ctx.fillStyle=s.k.color;ctx.globalAlpha=.55*g*ga;ctx.lineWidth=2;ctx.strokeStyle=s.k.color;ctx.strokeRect(X-1.5,Y-1.5,gs+1,gs+1);ctx.lineWidth=1;ctx.strokeStyle=TH.ink}}
        ctx.globalAlpha=1;if(ga>.9&&(s.k.inst==='ambre'||s.k.inst.slice(0,6)==='ambre~'))ambreFx(s,tm,dt);continue}
      if(tHas(s)){toolStroke(s,ga,arr.length);ctx.strokeStyle=s.k.color}else{ctx.strokeStyle=s.k.color;ctx.globalAlpha=.5*ga;ctx.lineWidth=13;path(s,0);ctx.stroke();
      if(arr.length<=14){ctx.globalAlpha=.3*ga;ctx.lineWidth=8;path(s,1);ctx.stroke()}}
      if(ga>.9&&arp&&arr.length<=20){ctx.globalAlpha=.07+.05*Math.sin(tm/160);ctx.lineWidth=18;/* halo des traits en arpège : il ne passe plus sous les parties pixelisées (on voyait la courbe d'origine sous les pixels) */if(s.tp&&s.tp.some(v=>v>.06)){ctx.beginPath();let op=false;const dyS=(s.dy||0)*H;for(let i=0;i<s.pts.length;i++){if((s.tp[i]||0)>.06){op=false;continue}const x=s.pts[i][0]*W,y=s.pts[i][1]*H+dyS;if(op)ctx.lineTo(x,y);else{ctx.moveTo(x,y);op=true}}ctx.stroke()}else{path(s,0);ctx.stroke()}}
      if(ga>.9&&(s.k.inst==='ambre'||s.k.inst.slice(0,6)==='ambre~'))ambreFx(s,tm,dt);
    }}finally{tbEnd()}};
    try{if(dsq!==strokes)drawSeq(strokes,.25);drawSeq(dsq,1)}catch(e){console.error(e);if(dgD++<2)dbgToast('Erreur de dessin des traits : '+(e&&e.message||e))}
    try{drawUni(performance.now(),dt)}catch(e){_ce(e)}try{if(SCUT||SFX.length||SFALL.length)scisDraw(dt)}catch(e){_ce(e)}if(TOOLP&&!GS&&performance.now()-TOOLP.t<160){ctx.save();ctx.globalAlpha=.5*(1-(performance.now()-TOOLP.t)/160);ctx.strokeStyle=TH.ink;ctx.lineWidth=1.5;ctx.setLineDash([4,4]);ctx.beginPath();ctx.arc(TOOLP.x,TOOLP.y,TOOLP.r,0,6.283);ctx.stroke();ctx.restore()}const now=performance.now();
    for(let i=flashes.length-1;i>=0;i--){
      const f=flashes[i],a=(now-f.t)/450;if(a>=1){flashes.splice(i,1);continue}if(a<0)continue;
    }
    if(playing)hdA=.65;else hdA=Math.max(0,hdA-dt*2.4);const hx=headX(),x=hx*cw;if(hdA>.01){ctx.globalAlpha=hdA;ctx.strokeStyle=TH.fg;ctx.lineWidth=1.8;
    ctx.beginPath();for(let y=0;y<=H;y+=16)ctx.lineTo(x+(Math.random()-.5)*1.4,y);ctx.stroke()}
    if(playing){const xn=hx/COLS;ctx.globalAlpha=1;ctx.fillStyle='#7f7f87';for(const s of dsq){if(s.px)continue;const p=s.pts;for(let i=0;i<p.length-1;i++){const a=p[i],b=p[i+1];if((a[0]-xn)*(b[0]-xn)<=0&&a[0]!==b[0]){const t=(xn-a[0])/(b[0]-a[0]),y=a[1]+t*(b[1]-a[1])+(s.dy||0);/* effet Vague : la boule suit l'ondulation dessinée du trait (même calcul que le dessin) */let wy=0;if(s.tw){const WS=s._wsm&&s._wsm.length===p.length?s._wsm:s.tw,ww=Math.min(3.4,(WS[i]||0)+((WS[i+1]||0)-(WS[i]||0))*t);if(ww>.03)wy=Math.sin(x/26-performance.now()/1000*4.2)*ww*9}ctx.beginPath();ctx.arc(x,y*H+wy,5.5,0,6.283);ctx.fill()}}}}
    ctx.globalAlpha=1;
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
