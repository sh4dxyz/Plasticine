/* enregistrement vidéo du visuel avec le son (format portrait, prêt pour les stories) */
let LVDST=null;function lvRec(){const rb=$('lvrecB');if(LVREC){try{LVREC.r.stop()}catch(e){_ce(e)}return}try{initAudio();if(!window.MediaRecorder||!$('c').captureStream){toast('Enregistrement vidéo non pris en charge par ce navigateur',2000);return}if(!LVDST){LVDST=ac.createMediaStreamDestination();(scopeN||master).connect(LVDST)}
 const st=new MediaStream([...$('c').captureStream(30).getVideoTracks(),...LVDST.stream.getAudioTracks()]),mt=['video/mp4;codecs=avc1.42E01E,mp4a.40.2','video/mp4','video/webm;codecs=vp9,opus','video/webm'].find(x=>{try{return MediaRecorder.isTypeSupported(x)}catch(e){return false}})||'',r=new MediaRecorder(st,mt?{mimeType:mt,videoBitsPerSecond:6e6}:undefined),ch=[],t0=performance.now();
 r.ondataavailable=e=>{if(e.data&&e.data.size)ch.push(e.data)};r.onstop=async()=>{clearInterval(LVREC&&LVREC.iv);LVREC=null;rb.classList.remove('on');rb.removeAttribute('data-t');const ty=(r.mimeType||mt||'video/webm').split(';')[0],ext=ty.includes('mp4')?'mp4':'webm',b=new Blob(ch,{type:ty}),nm=((curName||'crayon-studio').replace(/[^\w\-]+/g,'-')||'crayon-studio')+'.'+ext,f=new File([b],nm,{type:ty});
  try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'Crayon studio'});return}}catch(e){if(e&&e.name==='AbortError')return}const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=nm;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000);toast('Vidéo enregistrée',1400)};
 r.start(500);if(!playing)try{$('play').click()}catch(e){_ce(e)}LVREC={r,iv:setInterval(()=>{const s2=Math.floor((performance.now()-t0)/1000);rb.dataset.t=Math.floor(s2/60)+':'+String(s2%60).padStart(2,'0');if(s2>=60)try{r.stop()}catch(e){_ce(e)}},250)};rb.classList.add('on');toast('Enregistrement… touche à nouveau pour arrêter',1600)}catch(e){toast('Impossible d’enregistrer la vidéo',1800)}}
function drawLab(dt){const g=labGeo(),{cx,cy,R}=g,L=LAB[labI],t=performance.now(),INK=TH.fg,GR=TH.fgm;
 ctx.lineCap=ctx.lineJoin='round';
 // anneaux
 ctx.strokeStyle=INK;ctx.globalAlpha=.9;ctx.lineWidth=2.6;ctx.beginPath();ctx.arc(cx,cy,R*1.2,0,6.2832);ctx.stroke();
 ctx.strokeStyle=GR;ctx.globalAlpha=.8;ctx.lineWidth=1.4;ctx.beginPath();ctx.arc(cx,cy,R*1.1,0,6.2832);ctx.stroke();
 for(let k=0;k<12;k++){const a=labPt(g,k,R*1.1),b=labPt(g,k,R*1.2);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke()}
 // ondes du centre
 ctx.strokeStyle=GR;ctx.lineWidth=1;ctx.globalAlpha=.28;for(let r=.2;r<1;r+=.16){ctx.beginPath();ctx.arc(cx,cy,R*r,0,6.2832);ctx.stroke()}
 ctx.setLineDash([6,10]);ctx.lineDashOffset=-t/60;ctx.globalAlpha=.4;ctx.beginPath();ctx.arc(cx,cy,R*.62,0,6.2832);ctx.stroke();ctx.setLineDash([]);
 // autres gammes en fantôme
 ctx.strokeStyle=GR;ctx.lineWidth=1;ctx.globalAlpha=.22;LAB.forEach((M,j)=>{if(j===labI)return;ctx.beginPath();M.a.forEach((a,k)=>{const q=labPt(g,a,R);k?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1])});ctx.closePath();ctx.stroke()});
 // fil de fer de la gamme
 const P=L.a.map(a=>labPt(g,a,R));
 ctx.strokeStyle=GR;ctx.lineWidth=5;ctx.globalAlpha=.3;ctx.beginPath();P.forEach((q,k)=>k?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.closePath();ctx.stroke();
 ctx.strokeStyle=INK;ctx.lineWidth=2.2;ctx.globalAlpha=.95;ctx.stroke();
 // hub
 ctx.fillStyle=TH.bgc;ctx.strokeStyle=INK;ctx.lineWidth=2.2;ctx.globalAlpha=1;ctx.beginPath();ctx.arc(cx,cy,R*.13,0,6.2832);ctx.fill();ctx.stroke();
 ctx.lineWidth=1.4;ctx.strokeStyle=GR;ctx.beginPath();ctx.ellipse(cx,cy,R*.13,R*.045,-.35,0,6.2832);ctx.stroke();
 // lettres + noeuds
 const on={};for(const f of LABF){const age=t-f.t;if(age>=0&&age<260)on[L.a[f.k]]=1-age/260}
 ctx.textAlign='center';ctx.textBaseline='middle';
 for(let k=0;k<12;k++){const q=labPt(g,k,R*1.34),sc=L.a.includes(k);ctx.fillStyle=sc?INK:GR;ctx.globalAlpha=sc?(.85+(on[k]||0)*.15):.7;ctx.font=(sc?'700 ':'500 ')+Math.round(R*(.115+(on[k]||0)*.03))+'px Inter,sans-serif';ctx.fillText(LNN[k],q[0],q[1]);
  if(!sc){const d=labPt(g,k,R);ctx.fillStyle=GR;ctx.globalAlpha=.7;ctx.beginPath();ctx.arc(d[0],d[1],2.6,0,6.2832);ctx.fill()}}
 P.forEach((q,k)=>{const f=on[L.a[k]]||0,z=7+f*4;ctx.save();ctx.translate(q[0],q[1]);ctx.rotate(Math.PI/4);ctx.fillStyle=f>0?L.c:INK;ctx.strokeStyle=INK;ctx.lineWidth=2;ctx.globalAlpha=1;ctx.fillRect(-z/2,-z/2,z,z);ctx.strokeRect(-z/2,-z/2,z,z);ctx.restore()});
 // ondes d'impact
 for(let i=LABF.length-1;i>=0;i--){const f=LABF[i],a=(t-f.t)/750;if(a>=1){LABF.splice(i,1);continue}if(a<0)continue;const q=P[f.k];ctx.strokeStyle=L.c;ctx.globalAlpha=(1-a)*.8;ctx.lineWidth=2.2;ctx.beginPath();ctx.arc(q[0],q[1],8+a*34,0,6.2832);ctx.stroke()}
 // boule
 const ab=playing?absF:0,seg=(ab0)=>{const[k,f]=labBall(L,ab0),A=P[k],B=P[(k+1)%P.length];return[A[0]+(B[0]-A[0])*f,A[1]+(B[1]-A[1])*f]};
 for(let j=7;j>=1;j--){const q=seg(ab-j*.22);ctx.fillStyle=L.c;ctx.globalAlpha=.07+(7-j)*.035;ctx.beginPath();ctx.arc(q[0],q[1],R*.05*(1-j*.06),0,6.2832);ctx.fill()}
 const q=seg(ab),br=R*.062;ctx.globalAlpha=.25;ctx.fillStyle=L.c;ctx.beginPath();ctx.arc(q[0],q[1],br*1.8,0,6.2832);ctx.fill();
 ctx.globalAlpha=1;ctx.fillStyle=L.c;ctx.strokeStyle=INK;ctx.lineWidth=2.4;ctx.beginPath();ctx.arc(q[0],q[1],br,0,6.2832);ctx.fill();ctx.stroke();
 ctx.fillStyle=TH.bgc;ctx.globalAlpha=.85;ctx.beginPath();ctx.arc(q[0]-br*.3,q[1]-br*.3,br*.28,0,6.2832);ctx.fill();
 if(!playing){ctx.fillStyle=TH.fgm;ctx.globalAlpha=.9;ctx.font='500 13px Inter,sans-serif';ctx.fillText('appuie sur ▶ — touche une note pour la jouer',cx,cy+R*1.34+30)}
 ctx.globalAlpha=1;ctx.textAlign='start';ctx.textBaseline='alphabetic'}
let absN=0,labAbs=0,absF=0,song=false,mTick=0;
