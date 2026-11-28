function drawLabVis(dt){const w=W,h=H,trailK=false,g=trailK?lvOff():ctx,t=performance.now()/1000,now=ac?ac.currentTime:0,L=vLevel(),kp=now>=LKICK?Math.exp(-(now-LKICK)/.13):0,sp2=now>=LSNR?Math.exp(-(now-LSNR)/.1):0,K=LVK,hu=(t*9)%360,trail=false;
 /* fond sombre avec halo coloré (en traînée pour Particules et Ondes) */
 g.save();g.setTransform(dpr,0,0,dpr,0,0);if(trail){g.fillStyle='rgba(8,7,18,.07)';g.fillRect(0,0,w,h)}else{const bg=g.createRadialGradient(w/2,h*.45,0,w/2,h*.45,Math.max(w,h)*.8);bg.addColorStop(0,'hsl('+hu+',45%,'+(10+kp*6)+'%)');bg.addColorStop(1,'#06050d');g.fillStyle=bg;g.fillRect(0,0,w,h)}
 const cx=w/2,cy=h*.46,M=Math.min(w,h);
 if(K==='orb'){lvOrbe(g,w,h,t,dt,kp,L,hu,cx,cy,M)}
 else if(K==='bars'){/* halo : spectre lissé en miroir (gauche = droite) qui forme une fleur de lumière autour d'un disque sombre ; couleurs des dernières notes */
  const cols=[];for(let i=LVN.length-1;i>=0&&cols.length<3;i--)if(LVN[i].c&&!cols.includes(LVN[i].c))cols.push(LVN[i].c);const c1=cols[0]||'hsl('+hu+',90%,65%)',c2=cols[1]||'hsl('+((hu+70)%360)+',90%,62%)';
  const N=64,raw=lvSpec(N),sp=new Float32Array(N);for(let i=0;i<N;i++){let a=0,n=0;for(let k=-2;k<=2;k++){const j=i+k;if(j<0||j>=N)continue;a+=raw[j]*(3-Math.abs(k));n+=3-Math.abs(k)}sp[i]=a/n}
  lvCercle(g,w,h,t,dt,kp,raw,sp,c1,c2,M,cx,cy)} else if(K==='wf3d'&&LV3===2){lvNeon(g,w,h,t,kp,hu)}
 else if(K==='wf3d'||K==='ridge'){const KK=LV3===1?'ridge':'wf3d',N=KK==='wf3d'?56:72,Rn=KK==='wf3d'?34:28,sp=vSpec(N);VH.unshift(sp);if(VH.length>Rn)VH.length=Rn;const hh=h*.62,top=h*.18;
  for(let j=VH.length-1;j>=0;j--){const s2=VH[j],z=j/Rn,sc=1-z*.55,ox=w*(1-sc)/2,yb=top+hh-z*hh*.62,amp=hh*.45*sc*(1+kp*.15);g.beginPath();g.moveTo(ox,yb);for(let i=0;i<N;i++)g.lineTo(ox+i/(N-1)*w*sc,yb-s2[i]*amp);g.lineTo(ox+w*sc,yb);g.closePath();
   if(KK==='wf3d'){let mx=0;for(let i=0;i<N;i++)mx=Math.max(mx,s2[i]);const gr=g.createLinearGradient(0,yb-amp,0,yb);gr.addColorStop(0,VCOL(Math.min(1,mx*1.1),.95-z*.6));gr.addColorStop(1,VCOL(0,.12));g.fillStyle=gr;g.fill();g.strokeStyle='rgba(255,255,255,'+(.35-z*.3)+')';g.lineWidth=.9;g.stroke()}else{g.fillStyle='#08070f';g.fill();g.strokeStyle='hsla('+hu+',80%,'+(80-z*30)+'%,'+(0.95-z*.7)+')';g.lineWidth=1.3;g.stroke()}}}
 else if(K==='tetris'){lvTetris(g,w,h,now,kp,dt)}
 else if(K==='roue'){lvRoue(g,w,h,now,kp,dt)}
 else if(K==='eau'){lvEau(g,w,h,now,kp,dt)}
 
 else if(K==='vortex'||K==='portal'){LVX.st=K==='portal'?1:0;lvVortex(g,w,h,now,kp,dt)}
 
 else{const td=new Uint8Array(1024);if(scopeN&&playing)scopeN.getByteTimeDomainData(td);else for(let i=0;i<1024;i++)td[i]=128+Math.round(Math.sin(i*.03+t*2)*6);const amp=h*.28*(1+kp*.3);
  [[6,.12],[2.6,.38],[1.3,1]].forEach(([lw,a])=>{for(const sg of [1,-1]){g.strokeStyle='hsla('+((hu+(sg<0?60:0))%360)+',95%,'+(lw<2?78:65)+'%,'+a+')';g.lineWidth=lw;g.lineJoin=g.lineCap='round';g.beginPath();for(let i=0;i<td.length;i+=2){const x=i/(td.length-1)*w,y=cy+sg*(td[i]-128)/128*amp;i?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}})}



 g.restore();if(trailK&&LVOFF){ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(LVOFF,0,0);ctx.restore()}}
/* barre des visuels (styles + enregistrement vidéo) et sélecteur Visuels / Gammes / Boules */
function lvUI(){let sg=$('labseg');if(!sg){sg=document.createElement('div');sg.id='labseg';[['vis','Visuels'],['roue','Gammes']].forEach(([k,n])=>{const b=document.createElement('button');b.dataset.k=k;b.textContent=n;b.onclick=()=>{if(k==='balls'){if(mode!=='balls')setMode('balls')}else{LABV=k;if(mode!=='lab')setMode('lab');else lvMode()}};sg.appendChild(b)});document.body.appendChild(sg)}
 if(!LVBAR){LVBAR=document.createElement('div');LVBAR.id='lvbar';const ch=document.createElement('div');ch.className='lvch';LVST.forEach(([k,n])=>{const b=document.createElement('button');b.dataset.k=k;b.textContent=n;b.onclick=()=>{if(LABV==='yt'){LABV='vis';if(k===LVK){lvMode();return}}if(k==='wf3d'&&LVK==='wf3d'){LV3=(LV3+1)%3;toast(LV3N[LV3],700)}else if(k===LVK)return;LVK=k;VH=[];LVP=[];LVR=[];try{localStorage.setItem('crayon.labvis',k);localStorage.setItem('crayon.labvis3',LV3)}catch(e){_ce(e)}lvMode()};ch.appendChild(b)});{const yb=document.createElement('button');yb.dataset.k='yt';yb.className='lvyt';yb.textContent='▶ YouTube';yb.onclick=()=>{LABV='yt';lvMode()};ch.appendChild(yb)}$('lvrecB').onclick=()=>lvRec();LVBAR.appendChild(ch);document.body.appendChild(LVBAR)}}
function lvMode(){lvUI();try{pageSave()}catch(e){_ce(e)}const inLab=mode==='lab'||mode==='balls',v=mode==='lab'&&(LABV==='vis'||LABV==='yt');try{ytSync()}catch(e){_ce(e)}$('labseg').style.display='none';[...$('labseg').children].forEach(b=>b.classList.toggle('on',mode==='balls'?b.dataset.k==='balls':b.dataset.k===LABV));LVBAR.style.display=v?'flex':'none';[...LVBAR.querySelector('.lvch').children].forEach(b=>{b.classList.toggle('on',LABV==='yt'?b.dataset.k==='yt':b.dataset.k===LVK);if(b.dataset.k==='wf3d')b.textContent=LV3N[LV3]+(LVK==='wf3d'?' ↻':'')});document.body.classList.toggle('labvis',v);document.body.classList.toggle('inlab',mode==='lab');$('lvrecB').style.display=v&&LABV!=='yt'?'':'none';document.body.classList.toggle('labm',inLab);if(mode==='lab'){$('labv').style.display=v?'none':'block';$('labp').style.display=v?'none':'flex'}}
