/* --- moteur FM 4 opérateurs --- */
const ALG={1:{o:[1],m:[[4,3],[3,2],[2,1]]},2:{o:[1],m:[[4,3],[3,1],[2,1]]},3:{o:[1,3],m:[[2,1],[4,3]]},4:{o:[1,2],m:[[4,3],[3,2]]},5:{o:[1,2,3],m:[[4,1],[4,2],[4,3]]},6:{o:[1,2,3,4],m:[]}};
/* DX7 : 32 algorithmes (chaînes « 6543 » = 6→5→4→3 | porteuses | opérateur bouclé en feedback) */
const DX7A='21,6543|13|6;21,6543|13|2;321,654|14|6;321,654|14|6;21,43,65|135|6;21,43,65|135|6;21,43,653|13|6;21,43,653|13|4;21,43,653|13|2;321,64,54|14|3;321,64,54|14|6;21,63,53,43|13|2;21,63,53,43|13|6;21,543,643|13|6;21,543,643|13|2;21,431,651|1|6;21,431,651|1|2;21,31,6541|1|3;321,64,65|145|6;31,32,64,54|124|3;31,32,64,65|1245|3;21,63,64,65|1345|6;32,64,65|1245|6;63,64,65|12345|6;64,65|12345|6;32,64,54|124|6;32,64,54|124|3;21,543|136|5;43,65|1235|6;543|1236|5;65|12345|6;|123456|6'.split(';').map(x=>{const[a,b,c]=x.split('|'),m=[];a.split(',').filter(Boolean).forEach(ch=>{for(let i=0;i+1<ch.length;i++)m.push([+ch[i],+ch[i+1]])});return{m,o:b.split('').map(Number),fb:+c}});
function fmMat(P){const Z=()=>[0,0,0,0,0,0],M=[Z(),Z(),Z(),Z(),Z(),Z()],O=Z(),F=Z(),d=Math.max(0,Math.min(32,P.dx|0));if(d>0){const A=DX7A[d-1];A.m.forEach(([a,b])=>{M[a-1][b-1]=1});A.o.forEach(k=>{O[k-1]=1});F[A.fb-1]=+P.fbk||0}else{if(P.rt){for(let a=1;a<=4;a++){for(let b=1;b<=4;b++)if(a!==b)M[a-1][b-1]=+P['x'+a+b]||0;O[a-1]=+P['ov'+a]||0}}else{const A=ALG[P.alg|0]||ALG[1];A.m.forEach(([a,b])=>{M[a-1][b-1]=1});A.o.forEach(k=>{O[k-1]=1})}for(let i=1;i<=4;i++)F[i-1]=+P['fb'+i]||0}return{M,O,F,d,N:d>0?6:4}}
/* anciens presets 4 opérateurs → algorithme DX7 équivalent (même son, opérateurs renumérotés) */
const LMAP={1:[1,[3,4,5,6]],2:[16,[1,2,5,6]],3:[5,[1,2,3,4]],4:[30,[1,3,4,5]],5:[24,[3,4,5,6]],6:[32,[1,2,3,4]]};
function fmDX(P){if(!P||P.e!=='fm'||P.dx>0||P.rt)return P;const L=LMAP[P.alg|0]||LMAP[1],K=['r','l','w','dt','d','s'],src=[];let fbk=0;
 for(let i=1;i<=4;i++){const x=+P['fb'+i]||0;if(x>0){if(L[1][i-1]===DX7A[L[0]-1].fb)fbk=x;else return P}src[i]={};K.forEach(k=>{src[i][k]=P[k+i]})}
 for(let j=1;j<=6;j++){P['r'+j]=1;P['l'+j]=0;P['w'+j]=0;P['dt'+j]=0;P['d'+j]=.5;P['s'+j]=.2;P['fb'+j]=0}
 for(let i=1;i<=4;i++){const j=L[1][i-1];K.forEach(k=>{if(src[i][k]!==undefined)P[k+j]=src[i][k]})}P.dx=L[0];P.fbk=fbk;return P}
/* feedback d'un opérateur : forme exacte de sin(φ+β·sortie) (série de Bessel), du sinus pur à la dent de scie */
const FBW={};function fbWave(x){const q=Math.max(1,Math.min(40,Math.round(x*40)));if(FBW[q]&&FBW[q].c===ac)return FBW[q].w;const b=q/40*.97,H=64,re=new Float32Array(H+1),im=new Float32Array(H+1),S=96;for(let n=1;n<=H;n++){const z=n*b;let J=0;for(let k=0;k<S;k++){const u=(k+.5)*Math.PI/S;J+=Math.cos(n*u-z*Math.sin(u))}J/=S;im[n]=2*J/z}const w=ac.createPeriodicWave(re,im,{disableNormalization:true});FBW[q]={c:ac,w};return w}
const WF4=['sine','triangle','sawtooth','square'];
function fmPlay(P,f,v,t){
 const{M,O,F,d,N}=fmMat(P),gate=P.gate,end=t+gate+P.rel*1.3+.15,out=ac.createGain(),vs=.6+.4*v,on=i=>(+P['l'+i]||0)>0||(d===0&&i<=4&&P['l'+i]===undefined);let nC=0;for(let i=1;i<=N;i++)if(O[i-1]>0&&on(i))nC++;const ops=[null];out.gain.value=.34*P.vol*v/Math.sqrt(Math.max(1,nC));out.connect(master);
 let lfo=null;if(P.vib>0){lfo=ac.createOscillator();lfo.frequency.value=5.5;lfo.start(t);lfo.stop(end)}
 for(let i=1;i<=N;i++){if(!on(i)){ops[i]=null;continue}const o=ac.createOscillator(),wi=P['w'+i]|0,fbv=F[i-1];if(fbv>0&&wi===0)o.setPeriodicWave(fbWave(fbv));else o.type=WF4[wi]||'sine';const fr=f*(RATIOS[P['r'+i]|0]||1);o.frequency.value=fr;o.detune.value=+P['dt'+i]||0;if(lfo){const lg=ac.createGain();lg.gain.value=P.vib*35;lfo.connect(lg);lg.connect(o.detune)}
  const isMod=M[i-1].some(x=>x>0),isCar=O[i-1]>0,e=ac.createGain(),fl=(isMod&&!isCar)?.002:.0005,su=Math.max(.0001,Math.max(+P['s'+i]||0,fl)),tD=t+P.att+Math.max(.02,+P['d'+i]||.5),tR=Math.max(t+gate,tD);
  e.gain.setValueAtTime(.0001,t);e.gain.linearRampToValueAtTime(1,t+Math.max(.001,P.att));e.gain.exponentialRampToValueAtTime(su,tD);e.gain.setValueAtTime(su,tR);e.gain.exponentialRampToValueAtTime(.0001,tR+P.rel);
  o.connect(e);o.start(t);o.stop(end);ops[i]={o,e,fr,L:+P['l'+i]||0,fb:fbv>0&&wi!==0?fbv:0}}
 for(let i=1;i<=N;i++){const q=ops[i];if(!q)continue;const idx=Math.min(q.L*6*P.bright,4)*q.fr*vs;
  if(O[i-1]>0){const g=ac.createGain();g.gain.value=q.L*O[i-1];q.e.connect(g);g.connect(out)}
  for(let k=1;k<=N;k++)if(M[i-1][k-1]>0&&ops[k]){const g=ac.createGain();g.gain.value=M[i-1][k-1]*idx;q.e.connect(g);g.connect(ops[k].o.frequency)}
  if(q.fb>0){const g=ac.createGain(),dl=ac.createDelay(.01);g.gain.value=q.fb*idx*.5;dl.delayTime.value=.0027;q.e.connect(g);g.connect(dl);dl.connect(q.o.frequency)}}}
/* macros Couleur / Mouvement (0,5 = son du preset) : règlent plusieurs paramètres d'un coup selon le moteur */
function macroApply(P){const a=P.mc1==null?.5:+P.mc1,b=P.mc2==null?.5:+P.mc2;if(Math.abs(a-.5)<.005&&Math.abs(b-.5)<.005)return P;const c=(a-.5)*2,m=(b-.5)*2,Q=Object.assign({},P,{mc1:.5,mc2:.5}),cl=(x,lo,hi)=>Math.max(lo,Math.min(hi,+x||0));
 if(Q.e==='fm'){Q.bright=cl((Q.bright||1)*Math.pow(2,c*.9),.2,2);Q.fbk=cl((Q.fbk||0)+c*.25,0,1);Q.vib=m>0?cl((Q.vib||0)+m*.35,0,1):(Q.vib||0)*(1+m)}
 else{Q.cut=cl(Q.cut+c*.25,0,1);Q.res=cl(Q.res+c*.08,0,1.1);if(Q.dcw>0)Q.dcw=cl(Q.dcw+c*.35,.02,1);if(Q.e==='wt')Q.wp=cl((Q.wp||0)+c*.35,0,1);if(Q.e==='west')Q.wf=cl((Q.wf||0)+c*.4,0,1);if(Q.e==='ks')Q.kb=cl((Q.kb||0)+c*.35,0,1);if((Q.ft|0)===6)Q.obm=cl((Q.obm||0)+Math.max(0,c)*.3,0,1);
  if(m>0){if(!((P.lf||0)>.01))Q.lr=Math.min(Q.lr||5,.8);Q.lf=cl((Q.lf||0)+m*.3,0,1);Q.ch=cl((Q.ch||0)+m*.45,0,1);if(Q.vec>0)'bcde'.split('').forEach(k=>{if(Q['vt'+k]!=null)Q['vt'+k]=cl(Q['vt'+k]*Math.pow(2,-m*1.5),.02,8)})}
  else{Q.lf=(Q.lf||0)*(1+m);Q.lp=(Q.lp||0)*(1+m);Q.ch=(Q.ch||0)*(1+m*.7)}}
 if(Q.L2)Q.L2=macroApply(Object.assign({},Q.L2,{mc1:a,mc2:b}));return Q}
/* séquences intégrées aux presets « Seq » : P.sq = pas séparés par des espaces
   « 0 » demi-tons depuis la note jouée, « . » silence, « - » prolonge la note, suffixe « ! » accent, « ~ » glisse vers la note suivante.
   P.sqd = division (0 : 1/16, 1 : 1/8, 2 : 1/32, 3 : triolets de 1/16), P.sqg = durée de chaque note (fraction du pas). La hauteur suit le trait. */
const SQC=new Map();function sqParse(q){let r=SQC.get(q);if(r)return r;r=String(q).trim().split(/\s+/).slice(0,64).map(t=>{if(t==='.')return{n:null};if(t==='-')return{tie:1};const n=parseInt(t,10);return Number.isFinite(n)?{n:Math.max(-36,Math.min(36,n)),a:t.includes('!'),s:t.includes('~')}:{n:null}});if(!r.length)r=[{n:0}];SQC.set(q,r);return r}
function seqPlay(P,fr,at,sd,v){const T=sqParse(P.sq),st=60/bpm/[4,2,8,6][Math.max(0,Math.min(3,P.sqd|0))],L=fr.length*sd,N=Math.max(1,Math.floor(L/st+1e-6)),gf=Math.max(.05,Math.min(1,P.sqg||.5)),base=Object.assign({},P),fAt=x=>fr[Math.max(0,Math.min(fr.length-1,Math.floor((x-at)/sd+1e-6)))],tk=i=>T[i%T.length];delete base.sq;
 let i=0,r=null;while(i<N){const t0=tk(i);if(t0.n==null||t0.tie){i++;continue}const f2=[fAt(at+i*st)*Math.pow(2,t0.n/12)];let j=i;
  while(j+1<N){const nt=tk(j+1);if(nt.tie){f2.push(f2[f2.length-1]);j++;continue}if(tk(j).s&&nt.n!=null){f2.push(fAt(at+(j+1)*st)*Math.pow(2,nt.n/12));j++;continue}break}
  const len=j-i+1,P2=Object.assign({},base,{gate:Math.max(.03,(len-1)*st+st*gf)});if(t0.a){if(P2.e==='tb')P2.acc=Math.max(P2.acc||0,.85);else P2.cut=Math.min(1,(P2.cut||.5)+.1)}
  const G=f2.length>1&&f2.some(x=>x!==f2[0])?{fr:f2,sd:st,tau:P2.e==='tb'?.045:.03}:null,x=synthPlay(P2,f2[0],Math.min(1,(v||.8)*(t0.a?1.22:.92)),at+i*st,G);if(!r)r=x;i=j+1}return r}
const seqK=k=>{try{const pp=k&&(k.cust||presetParams(k));return !!(pp&&pp.sq)}catch(e){return false}};
function synthPlay(P,f,v,t,G){P=macroApply(P);if(P.sq)return seqPlay(P,[f],t,Math.max(P.gate||0,120/bpm),v);if(P.e&&ENGX[P.e])return ENGX[P.e](P,f,v,t,G);if(P.e==='fm'){fmPlay(P,f,v,t);return}if(P.L2){const r=subPlay(P,f,v*.72,t,G);subPlay(Object.assign({},P.L2,{gate:P.gate}),f*Math.pow(2,(P.L2.dt||0)/1200),v*.72,t,G);return r}return subPlay(P,f,v,t,G)}
