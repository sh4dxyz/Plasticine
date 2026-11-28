/* ---------- planificateur audio précis ---------- */

/* ---------- Lab : roues de gammes ---------- */
const LAB=[
 {n:'Dorian',s:'Mode européen',a:[0,2,3,5,7,9,10],c:'#a47bd6',i:'harp',r:[3,2,3,2,2,2,2]},
 {n:'Degung',s:'Sundanais',a:[0,1,3,7,8],c:'#d9a05b',i:'gamelan',r:[4,2,4,2,4]},
 {n:'In',s:'Japonais · Miyako-bushi',a:[0,1,5,7,8],c:'#ef7fb8',i:'harp~1',r:[3,3,2,4,4]},
 {n:'Gong',s:'Pentatonique chinoise',a:[0,2,4,7,9],c:'#e8505f',i:'harp~2',r:[4,2,2,4,4]},
 {n:'Hijaz',s:'Maqam arabe',a:[0,1,4,5,7,8,10],c:'#3fb8af',i:'sitar',r:[4,2,2,2,2,2,2]}
];
LAB.forEach(L=>L.T=L.r.reduce((x,y)=>x+y,0));
const LNN=['C','D♭','D','E♭','E','F','G♭','G','A♭','A','B♭','B'];
let labI=0,labBuilt=false,labDn=null;const LABF=[];
function buildLab(){if(!labBuilt){labBuilt=true;LAB.forEach((L,j)=>{const b=document.createElement('button');b.className='lp';b.innerHTML='<i style="background:'+L.c+'"></i>'+L.n;b.onclick=()=>labSet(j);$('labp').appendChild(b)})}labSet(labI)}
function labSet(j){labI=(j+LAB.length)%LAB.length;const L=LAB[labI];$('labt').textContent=L.n;$('labs').textContent=L.s;[...$('labp').children].forEach((b,k)=>b.classList.toggle('on',k===labI));if(ac)sfLoadOne(L.i);LABF.length=0}
function labGeo(){const R=Math.min(W*.33,H*.25);return{cx:W/2,cy:Math.max(H*.47,150+R*1.42),R}}
function labPt(g,k,rad){const a=-Math.PI/2+k*Math.PI/6;return[g.cx+Math.cos(a)*rad,g.cy+Math.sin(a)*rad]}
function labSched(at){const L=LAB[labI],ph=labAbs%L.T;let c=0;for(let k=0;k<L.a.length;k++){if(c===ph){play({inst:L.i},mf(60+L.a[k]),k===0?.78:.6,at);LABF.push({k,t:performance.now()+(at-ac.currentTime)*1000});if(LABF.length>40)LABF.shift();return}c+=L.r[k]}}
function labDown(e){const g=labGeo(),L=LAB[labI];labDn={x:e.clientX,y:e.clientY,id:e.pointerId};let b=-1,bd=44;L.a.forEach((a,k)=>{const q=labPt(g,a,g.R),d=Math.hypot(q[0]-e.clientX,q[1]-e.clientY);if(d<bd){bd=d;b=k}});if(b>=0){labDn.hit=1;play({inst:L.i},mf(60+L.a[b]),.8);LABF.push({k:b,t:performance.now()});if(LABF.length>40)LABF.shift()}}
addEventListener('pointerup',e=>{if(!labDn||e.pointerId!==labDn.id)return;const dx=e.clientX-labDn.x;if(!labDn.hit&&Math.abs(dx)>50&&mode==='lab')labSet(labI+(dx<0?1:-1));labDn=null});
function labBall(L,abs){let ph=((abs%L.T)+L.T)%L.T,k=0;while(k<L.r.length-1&&ph>=L.r[k]){ph-=L.r[k];k++}return[k,Math.min(1,ph/L.r[k])]}
