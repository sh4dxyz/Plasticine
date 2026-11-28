/* ---------- Lab : sampleur YouTube ----------
   vidéo en haut (lecteur YouTube officiel), 9 pads façon MPC en dessous : 1er appui = repère à l'instant de la lecture, appuis suivants = la vidéo saute à ce repère
   (sans pause ni rechargement : seekTo pendant la lecture) ; appui long = efface le repère. Le rythme de l'appli continue de tourner.
   Recherche : via le serveur (API/api/yt, clé YouTube gardée côté serveur) ; un lien ou un identifiant YouTube collé marche toujours. Repères gardés par vidéo. */
const YTS={pl:null,ready:false,vid:'',m:new Array(9).fill(null),api:null,box:null,lt:{}};
function ytApi(){if(YTS.api)return YTS.api;return YTS.api=new Promise((res,rej)=>{if(window.YT&&window.YT.Player){res();return}const pv=window.onYouTubeIframeAPIReady;window.onYouTubeIframeAPIReady=()=>{try{pv&&pv()}catch(e){_ce(e)}res()};const sc=document.createElement('script');sc.src='https://www.youtube.com/iframe_api';sc.onerror=()=>{YTS.api=null;rej(new Error('yt'))};document.head.appendChild(sc)})}
function ytId(q){q=String(q||'').trim();const m=q.match(/(?:[?&]v=|youtu\.be\/|\/shorts\/|\/embed\/|\/live\/)([\w-]{11})/);if(m)return m[1];return /^[\w-]{11}$/.test(q)?q:''}
function ytFmt(t){if(t==null)return '';const m=Math.floor(t/60),s=t-m*60;return m+':'+(s<10?'0':'')+s.toFixed(1)}
function ytPads(){if(!YTS.box)return;YTS.box.querySelectorAll('.ytpad').forEach(p=>{const i=+p.dataset.i,t=YTS.m[i];p.classList.toggle('set',t!=null);p.querySelector('small').textContent=ytFmt(t)})}
function ytSaveM(){if(!YTS.vid)return;try{localStorage.setItem('crayon.ytm.'+YTS.vid,JSON.stringify(YTS.m));localStorage.setItem('crayon.yt.last',JSON.stringify({v:YTS.vid}))}catch(e){_ce(e)}}
function ytOpen(id){YTS.vid=id;let sv=null;try{sv=JSON.parse(localStorage.getItem('crayon.ytm.'+id)||'null')}catch(e){_ce(e)}YTS.m=new Array(9).fill(null);if(Array.isArray(sv))sv.slice(0,9).forEach((t,i)=>{if(typeof t==='number'&&isFinite(t))YTS.m[i]=t});ytSaveM();ytPads();ytRes(null);YTS.box.classList.add('hasv');
 ytApi().then(()=>{if(YTS.pl&&YTS.ready){YTS.pl.loadVideoById({videoId:id,suggestedQuality:'small'});return}if(YTS.pl)return;YTS.pl=new window.YT.Player('ytpl',{videoId:id,playerVars:{playsinline:1,rel:0,modestbranding:1,iv_load_policy:3,fs:0,controls:1,disablekb:1},events:{onReady:()=>{YTS.ready=true;try{YTS.pl.setPlaybackQuality('small')}catch(e){_ce(e)}}}})}).catch(()=>toast('YouTube inaccessible pour le moment',1600))}
function ytRes(list,msg){const r=YTS.box.querySelector('.ytres');r.innerHTML='';if(!list&&!msg){r.classList.remove('on');return}r.classList.add('on');if(msg){const m=document.createElement('div');m.className='ytmsg';m.textContent=msg;r.appendChild(m)}(list||[]).forEach(it=>{const d=document.createElement('div');d.className='ytr';const im=document.createElement('img');im.loading='lazy';im.alt='';im.src='https://i.ytimg.com/vi/'+it.id+'/mqdefault.jpg';const tx=document.createElement('div'),b=document.createElement('b'),sm=document.createElement('small');b.textContent=it.t||'';sm.textContent=it.c||'';tx.appendChild(b);tx.appendChild(sm);d.appendChild(im);d.appendChild(tx);d.onclick=()=>ytOpen(it.id);r.appendChild(d)})}
async function ytSearch(q){q=String(q||'').trim();if(!q)return;const id=ytId(q);if(id){ytOpen(id);return}ytRes([],'Recherche…');try{const r=await fetch(API+'/api/yt?q='+encodeURIComponent(q.slice(0,120)));if(!r.ok)throw new Error(r.status);const j=await r.json(),L=(Array.isArray(j.items)?j.items:[]).filter(x=>x&&/^[\w-]{11}$/.test(x.id)).slice(0,20).map(x=>({id:x.id,t:String(x.t||x.title||'').slice(0,140),c:String(x.c||x.channel||'').slice(0,60)}));ytRes(L,L.length?'':'Aucun résultat.')}catch(e){ytRes([],'La recherche n’est pas encore activée. En attendant, colle ici le lien d’une vidéo YouTube (Partager → Copier le lien).')}}
function ytPad(i,el){if(!YTS.pl||!YTS.ready){toast('Choisis d’abord une vidéo',1000);return}const P=YTS.pl;el.classList.add('hit');setTimeout(()=>el.classList.remove('hit'),120);
 if(YTS.m[i]==null){let t=0;try{t=P.getCurrentTime()||0}catch(e){_ce(e)}YTS.m[i]=Math.max(0,t);ytSaveM();ytPads();try{navigator.vibrate&&navigator.vibrate(8)}catch(e){_ce(e)}return}
 try{P.seekTo(YTS.m[i],true);if(P.getPlayerState()!==1)P.playVideo()}catch(e){_ce(e)}try{navigator.vibrate&&navigator.vibrate(4)}catch(e){_ce(e)}}
function ytBuild(){if(YTS.box)return;const b=document.createElement('div');b.id='ytp';YTS.box=b;
 b.innerHTML='<form class="yts"><input type="search" enterkeyhint="search" placeholder="Rechercher une vidéo ou coller un lien" autocomplete="off"><button type="submit">Chercher</button></form><div class="ytv"><div class="ytph">Cherche une vidéo, puis pose tes repères sur les pads pendant la lecture</div><div id="ytpl"></div></div><div class="ytres"></div><div class="ytpads"></div><div class="ythint">Appui = repère, puis saut au repère · appui long = effacer (puis glisser pour en effacer d’autres) · clavier 1 à 9</div>';
 const f=b.querySelector('form'),inp=f.querySelector('input');f.onsubmit=e=>{e.preventDefault();inp.blur();ytSearch(inp.value)};inp.addEventListener('pointerdown',e=>e.stopPropagation());
 const G=b.querySelector('.ytpads'),HUE=[350,20,45,140,180,210,260,290,320];[7,8,9,4,5,6,1,2,3].forEach(n=>{const i=n-1,p=document.createElement('button');p.className='ytpad';p.dataset.i=i;p.style.setProperty('--pc','hsl('+HUE[i]+',75%,58%)');p.innerHTML='<b>'+n+'</b><small></small>';let lt=0;
  p.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();ytPad(i,p);clearTimeout(lt);const pid=e.pointerId;lt=setTimeout(()=>{if(YTS.m[i]!=null){YTS.m[i]=null;ytSaveM();ytPads()}/* mode gomme : doigt toujours appuyé, glisser sur d'autres pads efface aussi leurs repères */YTS.er={id:pid};try{navigator.vibrate&&navigator.vibrate(12)}catch(x){_ce(x)}toast('Glisse sur d’autres pads pour les effacer',900)},650)});
  ['pointerup','pointercancel'].forEach(t=>p.addEventListener(t,()=>clearTimeout(lt)));/* le doigt bouge avant l'appui long : pas d'effacement */let sx=0,sy=0;p.addEventListener('pointerdown',e=>{sx=e.clientX;sy=e.clientY});p.addEventListener('pointermove',e=>{if(Math.hypot(e.clientX-sx,e.clientY-sy)>14)clearTimeout(lt)});G.appendChild(p)});
 addEventListener('pointermove',e=>{if(!YTS.er||e.pointerId!==YTS.er.id)return;const t=document.elementFromPoint(e.clientX,e.clientY),p=t&&t.closest&&t.closest('.ytpad');if(!p)return;const k=+p.dataset.i;if(YTS.m[k]==null)return;YTS.m[k]=null;ytSaveM();ytPads();p.classList.add('hit');setTimeout(()=>p.classList.remove('hit'),120);try{navigator.vibrate&&navigator.vibrate(6)}catch(x){_ce(x)}},true);
 ['pointerup','pointercancel'].forEach(t=>addEventListener(t,e=>{if(YTS.er&&e.pointerId===YTS.er.id)YTS.er=null},true));
 b.addEventListener('pointerdown',e=>e.stopPropagation());document.body.appendChild(b);ytPads();
 addEventListener('keydown',e=>{if(mode!=='lab'||LABV!=='yt'||e.target&&(e.target.tagName==='INPUT'||e.target.tagName==='TEXTAREA'))return;const n=+e.key;if(n>=1&&n<=9&&!e.repeat){e.preventDefault();const p=b.querySelector('.ytpad[data-i="'+(n-1)+'"]');if(p)ytPad(n-1,p)}});
 try{const L=JSON.parse(localStorage.getItem('crayon.yt.last')||'null');if(L&&/^[\w-]{11}$/.test(L.v))YTS.pend=L.v}catch(e){_ce(e)}}
function ytSync(){const on=mode==='lab'&&LABV==='yt';if(on)ytBuild();if(YTS.box)YTS.box.style.display=on?'flex':'none';if(on&&YTS.pend&&!YTS.vid){const v=YTS.pend;YTS.pend=null;ytOpen(v)}if(!on&&YTS.pl&&YTS.ready){try{if(YTS.pl.getPlayerState()===1)YTS.pl.pauseVideo()}catch(e){_ce(e)}}}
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
