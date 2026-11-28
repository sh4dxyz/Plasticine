/* ---------- batterie ---------- */
const ROWS=[['Kick','#f26d7d'],['Snare','#f5a23c'],['Hat','#52a7e0'],['Open','#5fbf7a'],['Clap','#a47bd6'],['Perc','#ef7fb8']];
const KITS={
 '707':{k:[140,60,.25,.75],s:[220,.12,.14,3000,.5],h:[9000,.04,.4,0],o:[9000,.25,.38,0],c:[1500,.12,.5],t:[170,90,.25]},
 '909':{k:[200,48,.45,1],s:[190,.2,.22,1800,.7],h:[8000,.06,.5,0],o:[8000,.32,.45,0],c:[1200,.2,.6],t:[160,80,.3]},
 '808':{k:[150,42,.9,1],s:[180,.2,.18,2000,.6],h:[7000,.05,.4,1],o:[7000,.4,.4,1],c:[1000,.25,.55],t:[120,60,.5]},
 'Acoustique':{k:[120,52,.3,.85],s:[200,.1,.3,4500,.8],h:[6000,.05,.35,0],o:[5500,.5,.35,0],c:[2500,.08,.4],t:[130,75,.35]},
 'Elec':{k:[180,38,.38,1],s:[300,.08,.2,5000,.7],h:[10000,.03,.45,1],o:[10000,.18,.4,1],c:[1800,.15,.55],t:[240,110,.2]},
 'Lofi':{k:[130,50,.4,.9],s:[210,.16,.2,2500,.55],h:[5000,.07,.35,0],o:[5000,.3,.3,0],c:[1800,.14,.45],t:[140,70,.35]},
 'Trap 1':{k:[110,35,1.1,1],s:[240,.14,.2,3500,.8],h:[11000,.03,.4,0],o:[11000,.22,.35,0],c:[1300,.22,.65],t:[100,50,.6]},
 'Rock':{k:[130,55,.35,1],s:[190,.14,.34,3800,.9],h:[7000,.06,.45,0],o:[6500,.45,.4,0],c:[2200,.1,.5],t:[110,65,.4]}
};
let kit='909',openG=null,curC=-1;let pat=ROWS.map(()=>new Array(16).fill(0));const cells=ROWS.map(()=>[]);
function nz(t,dur,hp,vol){const s=ac.createBufferSource();s.buffer=nbuf;const f=ac.createBiquadFilter();f.type='highpass';f.frequency.value=hp;const g=ac.createGain();g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f);f.connect(g);g.connect(master);s.start(t,Math.random()*.5);s.stop(t+dur+.02)}
function choke(g,t,k){const e=Math.max(0,Math.min(1,(t-g._t0)/g._d)),v=e>=1?.0001:g._v*Math.pow(.001/g._v,e);g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(Math.max(.0001,v),t);g.gain.setTargetAtTime(.0001,t,k)}
function hat(p,t){
 const g=ac.createGain();g._t0=t;g._d=p[1];g._v=p[2]*.5;g.gain.setValueAtTime(p[2]*.5,t);g.gain.exponentialRampToValueAtTime(.001,t+p[1]);
 const f=ac.createBiquadFilter();f.type='highpass';f.frequency.value=p[0];f.connect(g);g.connect(master);
 if(p[3]){[205.3,304.4,369.6,522.7,540,800].forEach(r=>{const o=ac.createOscillator();o.type='square';o.frequency.value=r;const q=ac.createGain();q.gain.value=.16;o.connect(q);q.connect(f);o.start(t);o.stop(t+p[1]+.05)})}
 else{const s=ac.createBufferSource();s.buffer=nbuf;s.connect(f);s.start(t,Math.random()*.5);s.stop(t+p[1]+.05)}
 return g;
}
const DSB={};
const KITLB={'Acoustique':['Kick','Snare','Hat','Open','Rim','Tom'],'UK Garage':['Kick','Snare','Hat','Open','Clap','Rim'],'UK Garage 2':['Kick','Snare 1','Hat','Open','Snare 2','Snare 3']},rowName=r=>{const L=KITLB[kit];return L&&L[r]||ROWS[r][0]};let KLBK=null;function kitLabels(){if(KLBK===kit)return;KLBK=kit;try{document.querySelectorAll('#grid .row').forEach((row,r)=>{const lb=row.querySelector('.lb');if(lb){lb.textContent=rowName(r);lb.classList.toggle('lg',lb.textContent.length>5)}});document.querySelectorAll('#plv .rtr').forEach(row=>{const b=row.querySelector('.rth');if(b)b.textContent=rowName(+row.dataset.r)})}catch(e){_ce(e)}}setInterval(kitLabels,300);
function drum(r,t,v){try{lvKick(r,t)}catch(e){_ce(e)}try{const sc=RT[r]&&RT[r].find(x=>x.id==='sc');if(sc)scDuck(t,v,sc)}catch(e){_ce(e)}const m0=master;master=dry;try{const ri=rtIn(r);if(ri)master=ri}catch(e){_ce(e)}try{nbRun(t,2.5,()=>{if(DSD[kit]&&!DSL[kit])dsLoadKit(kit);const b=DSB[kit]&&DSB[kit][r];/* CR-78 : la vraie machine n'a pas de clap et l'échantillon de cette ligne était un petit coup sourd (on aurait dit un kick) ; on joue un clap synthétisé, fin et sec comme les boîtes de l'époque */if(kit==='CR-78'&&r===4)[0,.01,.021].forEach((d,n)=>nz(t+d,n<2?.018:.11,1500,.5*(v==null?1:v)));else if(b)dsPlay(r,b,t,v);else drumRaw2(r,t)})}finally{master=m0}}
const DSG={'Acoustique':[.77,1.22,.58,.64,1.38,.48],'UK Garage':[1.39,1.97,3.41,2.33,1.53,1.16],'UK Garage 2':[0.96,1.2,0.68,0.59,1.09,0.68],'MRK-2':[1,1,.3,.16,1,1],'Trap 1':[.92,.8,.36,.3,.65,2.4],'Trap 2':[.9,.8,.4,.3,.7,.8],'808':[0,0,0,0,0,.6],'Lofi':[.9,.8,.36,.32,.75,.85]};
function dsPlay(r,b,t,v){const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;g.gain.value=((DSG[kit]&&DSG[kit][r])||(r===2?.36:r===3?.32:1))*(v||1);s.connect(g);g.connect(master);if(r===2||r===3){if(openG)choke(openG,t,.006);if(r===3){g._t0=t;g._d=1e9;g._v=g.gain.value;openG=g}}s.start(t)}
function drumRaw(r,t){
 const K=KITS[kit];
 if(r===0){const p=K.k,o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(p[0],t);o.frequency.exponentialRampToValueAtTime(p[1],t+.09);g.gain.setValueAtTime(p[3]*.9,t);g.gain.exponentialRampToValueAtTime(.001,t+p[2]);o.connect(g);g.connect(master);o.start(t);o.stop(t+p[2]+.05);if(kit==='909')nz(t,.015,2000,.5)}
 else if(r===1){const p=K.s;tone('triangle',p[0],t,.55,.001,p[1],master);if(kit==='808')tone('triangle',p[0]*1.8,t,.3,.001,p[1]*.8,master);nz(t,p[2],p[3],p[4]*.7)}
 else if(r===4){const p=K.c;[0,.011,.022].forEach((d,n)=>nz(t+d,n<2?.02:p[1],p[0],p[2]))}
 else if(r===5){const p=K.t,o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(p[0],t);o.frequency.exponentialRampToValueAtTime(p[1],t+p[2]*.8);g.gain.setValueAtTime(.8,t);g.gain.exponentialRampToValueAtTime(.001,t+p[2]);o.connect(g);g.connect(master);o.start(t);o.stop(t+p[2]+.05)}
 else{const g=hat(r===2?K.h:K.o,t);if(openG)choke(openG,t,.01);if(r===3)openG=g}
}
let dsTok=0;function drumReset(){dsTok++;curC=-1;document.body.classList.add('dfade');clearTimeout(drumReset._t);drumReset._t=setTimeout(()=>document.body.classList.remove('dfade'),450);cells.forEach(r=>r.forEach(x=>x&&x.classList.remove('cur')))}
function drumStep(c,at){
 if(!ac)return;const t=at;
 let bw=0;aP.forEach((row,r)=>{if(row[c]){drum(r,t+(c%2?swing*.6*stepD():0),row[c]);bw=Math.max(bw,row[c]*[1,.85,.35,.55,.8,.5][r])}});if(bw)bobN(1,t,bw);
}
ROWS.forEach((R,r)=>{
 const row=document.createElement('div');row.className='row';const lb=document.createElement('div');lb.className='lb';lb.textContent=R[0];row.appendChild(lb);
 for(let i=0;i<16;i++){const c=document.createElement('div');c.className='c g'+((i>>2)&1)+(i&&i%4===0?' s':'');
  let lpT=0,lpD=false,vy=0,v0=1,sx=0,sy=0,wasOn=false,mv=false;const tog=on=>{initAudio();pat[r][i]=on?1:0;c.style.opacity='';c.style.background=on?R[1]:'';c.classList.remove('gh');c.classList.toggle('on',!!on);ghostGrid();if(on&&ac&&!playing)drum(r,ac.currentTime+.002)};const setV=v=>{v=Math.max(.1,Math.min(1,v));pat[r][i]=v;c.style.opacity=v>=.995?'':.3+.7*v;toast('Vélocité '+Math.round(v*100)+'%',700)};
  /* appui long : glisser à l'horizontale = peindre (allume ou éteint tous les pas survolés, toutes lignes) ; sur un pas allumé, glisser à la verticale = vélocité */
  let pnt=null,lx=0,ly=0;c._r=r;c._i=i;c._set=on=>{if(!!pat[r][i]===!!on)return;pat[r][i]=on?1:0;c.style.opacity='';c.style.background=on?R[1]:'';c.classList.remove('gh');c.classList.toggle('on',!!on)};
  const paintAt=(X,Y)=>{const el=document.elementFromPoint(X,Y),q=el&&el.closest?el.closest('#grid .c'):null;if(q&&q._set)q._set(pnt.v)},startPaint=v=>{pnt={v};c._set(v);c.classList.add('pnt');try{navigator.vibrate&&navigator.vibrate(10)}catch(_){_ce(_)}};
  c.addEventListener('pointerdown',e=>{lpD=false;mv=false;pnt=null;clearTimeout(lpT);sx=e.clientX;sy=e.clientY;wasOn=false;const pid=e.pointerId;
   if(!pat[r][i]){tog(1);lpT=setTimeout(()=>{lpT=0;try{c.setPointerCapture(pid)}catch(_){_ce(_)}startPaint(1);toast('Glisse pour allumer plusieurs pas',800)},450);return}
   wasOn=true;lpT=setTimeout(()=>{lpD=true;lpT=0;try{c.setPointerCapture(pid)}catch(_){_ce(_)}v0=pat[r][i]||1;vy=sy;lx=sx;ly=sy;setV(v0);if(navigator.vibrate)navigator.vibrate(12)},500)});
  c.addEventListener('pointermove',e=>{if(pnt){paintAt(e.clientX,e.clientY);e.preventDefault();return}
   if(lpD){const dx=e.clientX-lx,dy=e.clientY-ly;if(!c._dir&&Math.hypot(dx,dy)>10)c._dir=Math.abs(dx)>Math.abs(dy)?'h':'v';if(c._dir==='h'){lpD=false;startPaint(0);toast('Glisse pour éteindre plusieurs pas',800);paintAt(e.clientX,e.clientY)}else if(c._dir==='v')setV(v0+(vy-e.clientY)/140);e.preventDefault()}
   else if(lpT&&Math.hypot(e.clientX-sx,e.clientY-sy)>12){clearTimeout(lpT);lpT=0;mv=true}});
  ['pointerup','pointercancel'].forEach(n=>c.addEventListener(n,()=>{clearTimeout(lpT);c._dir=null;if(pnt){pnt=null;c.classList.remove('pnt');ghostGrid();wasOn=false;return}if(lpD&&ac&&!playing)drum(r,ac.currentTime+.005,pat[r][i]);else if(n==='pointerup'&&wasOn&&!lpD&&!mv)tog(0);wasOn=false;lpD=false}));
  
  cells[r][i]=c;row.appendChild(c)}
 $('grid').appendChild(row);
});
['808','909','707','Trap 1','Trap 2','Lofi','UK Garage','UK Garage 2','Linn','CR-78','MRK-2','505','Acoustique'].forEach(n=>{const b=document.createElement('button');b.className='kit'+(n===kit?' on':'');b.textContent=n;
 b.onclick=()=>{kit=n;initAudio();[...$('kits').children].forEach(x=>x.classList.toggle('on',x===b));$('kitb').textContent=kit+' ▾';if(ac&&!playing)drum(0,ac.currentTime+.005)};$('kits').appendChild(b)});
$('kitb').textContent=kit+' ▾';{/* liste des kits : une colonne, classée par familles, qui défile */const KG=[['Boîtes à rythmes',['808','909','707','505','CR-78','Linn','MRK-2']],['Hip-hop & trap',['Trap 1','Trap 2','Lofi']],['UK Garage',['UK Garage','UK Garage 2']],['Acoustique',['Acoustique']]],KB=[...$('kits').children],done=new Set();const add=n=>{const kb=KB.find(x=>x.textContent===n);if(!kb||done.has(n))return;done.add(n);const it=document.createElement('button');it.className='tab';it.textContent=n;it.onclick=()=>{kb.click();closePops()};$('pkit').appendChild(it)};KG.forEach(([g,L])=>{$('pkit').appendChild(Object.assign(document.createElement('small'),{className:'pkh',textContent:g}));L.forEach(add)});const rest=KB.map(x=>x.textContent).filter(n=>!done.has(n));if(rest.length){$('pkit').appendChild(Object.assign(document.createElement('small'),{className:'pkh',textContent:'Autres'}));rest.forEach(add)}}
let lastGridT=0;$('grid').addEventListener('pointerdown',()=>{lastGridT=performance.now()},true);
{const sb=$('solo'),up=()=>{sb.classList.toggle('on',SOLO);sb.setAttribute('aria-checked',SOLO?'true':'false');try{plMark()}catch(e){_ce(e)}};up();sb.onclick=()=>{SOLO=!SOLO;up();try{localStorage.setItem('crayon.solo',SOLO?'1':'0')}catch(e){_ce(e)}toast(SOLO?'Lecture : séquence affichée seulement':'Lecture : tout le morceau',1100);/* appuis répétés : une seule relance des notes, après le dernier appui, et seulement si ce qui joue change vraiment */if(playing){clearTimeout(sb._t);const was=sb._was===undefined?!SOLO:sb._was;if(sb._was===undefined)sb._was=was;sb._t=setTimeout(()=>{const ch=sb._was!==SOLO;sb._was=undefined;if(!ch||!playing)return;/* changement de mode = on repart du début (de la boucle ou du morceau) */try{$('pause').click();song=mode==='list'||autOpen;if(ac){nextT=ac.currentTime+.06;nextStep=0;mTick=0;hist=[];dhist=[];absN=0}barN=-1;playing=true}catch(e){_ce(e)}},120)}}}
$('kitb').onclick=()=>{if(performance.now()-lastGridT<900)return;[...$('pkit').querySelectorAll('.tab')].forEach(it=>it.classList.toggle('on',it.textContent===kit));openPop($('pkit'),$('kitb'));const on=$('pkit').querySelector('.tab.on');if(on)try{on.scrollIntoView({block:'nearest'})}catch(e){_ce(e)}};
$('dh').addEventListener('pointerdown',()=>{const b=$('dh');b.classList.remove('press');void b.offsetWidth;b.classList.add('press');clearTimeout(b._pt);b._pt=setTimeout(()=>b.classList.remove('press'),360)});
$('dh').onclick=()=>{const o=$('dp').classList.toggle('open');document.body.classList.toggle('dpo',o);$('dh').innerHTML=IC.drum+' Batterie '+(o?'▼':'▲');if(autOpen)requestAnimationFrame(()=>{try{const G=autGeo(),to=autSt==='red'?G.Hred:G.Hmax;if(Math.abs(to-autH)>1)autAnim(to,null,true);else if(Math.abs(to-autH)>.01)autSet(to)/* petit écart (≤ 1 px) : posé tout de suite, sinon le tiroir le rattrapait d'un coup au prochain changement d'onglet */}catch(e){_ce(e)}})};window.addEventListener('resize',()=>{try{if(autOpen)autFit()}catch(e){_ce(e)}});
$('rvs').oninput=e=>{rvAmt=e.target.value/100*.75;if(rv)rv.gain.value=rvAmt};
