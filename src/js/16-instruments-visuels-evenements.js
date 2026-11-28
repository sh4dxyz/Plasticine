/* ---------- instruments visuels ---------- */
let omega=0,theta=0,lastAng=0,lastT=0,rodPrev=0,lastX=0,kdown=-1;const NR=10,KEYS=8,STR=9,kact=new Array(8).fill(0),sact=new Array(9).fill(0);
const pent=i=>60+12*Math.floor(i/5)+PENTA[i%5];
function rattle(i,v,at){voices++;setTimeout(()=>voices--,500);INST.marimba(mf(pent(i)+12),v,at);nz(at,.05,3500,.2*v)}
function playEv(e,at){if(!ac)return;if(EVX[e.i]){EVX[e.i](e,at);return}if(e.i==='car')rattle(e.n,e.v,at);else if(e.i==='keys')INST.marimba(mf(pent(e.n)),e.v,at);else INST.harp(mf(pent(e.n)-12),e.v,at)}
function evHit(i,n,v){if(!ac)return;playEv({i,n,v},ac.currentTime+.005);if(recOn&&playing)strokes.rec.push({p:dposF(pos%COLS),i,n,v,r:recTake})}
function ell(x,y,rx,ry,c){ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,6.283);ctx.fillStyle=c;ctx.globalAlpha=.92;ctx.fill();ctx.globalAlpha=.8;ctx.strokeStyle=TH.fg;ctx.lineWidth=2;ctx.stroke();ctx.globalAlpha=1}
const kb=i=>{const bw=(W-82)/8;return[20+i*(bw+6),H*.68-H*(.34-.13*i/7),bw,H*(.34-.13*i/7)]};
const kAt=(x,y)=>{for(let i=0;i<KEYS;i++){const r=kb(i);if(x>=r[0]&&x<=r[0]+r[2]&&y>=r[1]&&y<=r[1]+r[3]+10)return i}return -1};
function drawCar(dt){
 theta+=omega*dt;omega*=Math.exp(-dt*.9);if(Math.abs(omega)<.04)omega=0;
 const st=6.2832/NR,idx=Math.floor(theta/st);
 if(idx!==rodPrev){const dir=idx>rodPrev?1:-1;let n=0;for(let q=rodPrev;q!==idx&&n<4;q+=dir,n++)evHit('car',((q+(dir>0?1:0))%NR+NR)%NR,Math.min(1,.25+Math.abs(omega)/14));rodPrev=idx}
 const cx=W/2,cy=H*.5,R=Math.min(W*.34,150),ry=R*.3,yT=cy-70,yB=cy+60,ink=TH.fg;
 ctx.fillStyle='rgba(58,58,74,.12)';ctx.beginPath();ctx.ellipse(cx,yB+34,R+22,ry+10,0,0,6.283);ctx.fill();
 ell(cx,yB+14,R+16,ry+7,'#c98f57');ell(cx,yB+6,R+16,ry+7,'#e6bb86');
 const rods=[];for(let j=0;j<NR;j++){const a=theta+j*st;rods.push({x:cx+R*Math.cos(a),s:Math.sin(a),j})}
 rods.sort((a,b)=>a.s-b.s);
 const rod=r=>{const yt=yT+ry*r.s,yb=yB+ry*r.s,w=3+(r.s+1)*1.6;ctx.lineWidth=w+2.5;ctx.strokeStyle=ink;ctx.globalAlpha=.8;ctx.beginPath();ctx.moveTo(r.x,yt);ctx.lineTo(r.x,yb);ctx.stroke();ctx.lineWidth=w;ctx.strokeStyle='#d9a066';ctx.globalAlpha=1;ctx.stroke();ctx.fillStyle='hsl('+(r.j*36)+',70%,65%)';ctx.beginPath();ctx.arc(r.x,yb,3+(r.s+1)*1.6,0,6.283);ctx.fill()};
 rods.filter(r=>r.s<0).forEach(rod);
 ctx.lineWidth=11;ctx.strokeStyle=ink;ctx.beginPath();ctx.moveTo(cx,yT);ctx.lineTo(cx,yB);ctx.stroke();ctx.lineWidth=8;ctx.strokeStyle='#b97a45';ctx.stroke();
 ell(cx,yT,R+8,ry*.9,'#e6bb86');
 rods.filter(r=>r.s>=0).forEach(rod);
 ctx.beginPath();ctx.moveTo(cx-R-10,yT);ctx.lineTo(cx,yT-86);ctx.lineTo(cx+R+10,yT);ctx.closePath();ctx.fillStyle='#e8795f';ctx.globalAlpha=.92;ctx.fill();ctx.globalAlpha=.8;ctx.strokeStyle=ink;ctx.lineWidth=2;ctx.stroke();ctx.globalAlpha=1;
}
function drawInst(dt){
 ctx.globalAlpha=1;ctx.lineJoin=ctx.lineCap='round';const k=INSTR[cur].inst,ink=TH.fg;
 if(k==='car')drawCar(dt);
 else if(k==='marimba'){for(let i=0;i<KEYS;i++){const r=kb(i);kact[i]*=Math.exp(-dt*5);const o=kact[i]*5;ctx.beginPath();if(ctx.roundRect)ctx.roundRect(r[0],r[1]+o,r[2],r[3],10);else ctx.rect(r[0],r[1]+o,r[2],r[3]);ctx.fillStyle='hsl('+(i*40+10)+',70%,'+(72-kact[i]*20)+'%)';ctx.globalAlpha=.92;ctx.fill();ctx.strokeStyle=ink;ctx.lineWidth=2;ctx.globalAlpha=.8;ctx.stroke();ctx.fillStyle=ink;[12,r[3]-12].forEach(d=>{ctx.beginPath();ctx.arc(r[0]+r[2]/2,r[1]+o+d,3,0,6.283);ctx.fill()});ctx.globalAlpha=1}}
 else{const y0=H*.24,y1=H*.72;ctx.fillStyle='#d9a066';ctx.strokeStyle=ink;ctx.lineWidth=2;[y0-12,y1].forEach(y=>{ctx.beginPath();ctx.rect(12,y,W-24,12);ctx.fill();ctx.stroke()});
  for(let i=0;i<STR;i++){sact[i]*=Math.exp(-dt*3.5);const x0=24+i*(W-48)/8;ctx.strokeStyle='hsl('+(i*37+300)+',60%,45%)';ctx.lineWidth=2.6;ctx.beginPath();for(let y=y0;y<=y1;y+=10){const w=Math.sin((y-y0)/(y1-y0)*Math.PI)*Math.sin(performance.now()/22+i)*sact[i]*10;y===y0?ctx.moveTo(x0+w,y):ctx.lineTo(x0+w,y)}ctx.stroke()}}
 ctx.globalAlpha=1;
}
function instDown(x,y){const k=INSTR[cur].inst;if(k==='car'){lastAng=Math.atan2(y-H*.5,x-W/2);lastT=performance.now()}else if(k==='marimba'){kdown=-1;instMove(x,y)}else{lastX=x}}
function instMove(x,y){const k=INSTR[cur].inst,now=performance.now();
 if(k==='car'){const a=Math.atan2(y-H*.5,x-W/2);let d=a-lastAng;if(d>Math.PI)d-=6.2832;if(d<-Math.PI)d+=6.2832;const dtp=Math.max(8,now-lastT)/1000;theta+=d;omega=Math.max(-24,Math.min(24,omega*.4+d/dtp*.6));lastAng=a;lastT=now}
 else if(k==='marimba'){const i=kAt(x,y);if(i>=0&&i!==kdown){kdown=i;kact[i]=1;evHit('keys',i,.6+Math.random()*.25)}if(i<0)kdown=-1}
 else{for(let i=0;i<STR;i++){const s=24+i*(W-48)/8;if((lastX<s&&x>=s)||(lastX>s&&x<=s)){sact[i]=1;evHit('str',i,.5+Math.min(.4,Math.abs(x-lastX)/60))}}lastX=x}
}
$('rec').onclick=()=>{initAudio();recOn=!recOn;if(recOn)recTake++;$('rec').classList.toggle('on',recOn);if(recOn&&!playing)playing=true};
/* ---------- sustain, sons d'animaux, événements ---------- */
let recTake=0;const SUS={flute:1,pad:1,violin:1,organ:1,strings:1,choir:1,brass:1,space:1,robot:1,theremin:1,didj:1,verre:1};
function susOne(pp,fr,at,sd,s,c){const L=fr.length*sd,toEnd=!!s&&c+fr.length>=COLS,st=s&&s._ct,f0=fr[0],near=!!st&&at>st.t-.2&&at<st.t+.12,cont=near&&c===0&&Math.abs(st.f-f0)<.6,P=Object.assign({},pp,{as:1,ad:Math.max(pp.ad,L+2),gate:Math.max(.05,L+(toEnd?.15:0)),ar:toEnd?.03:Math.max(pp.ar,.25)});let G=null;
 if(cont){P.pe=0;P.aa=.03;G={lin:1,cph:st.ph0+6.28318*(st.fo*(at-st.ts)+st.ex)}}else if(toEnd)G={lin:1};
 /* la note suit la hauteur du trait colonne par colonne (glissé), au lieu de rester sur la première note */if(fr.length>1&&fr.some(x=>Math.abs(x-f0)>.5))G=Object.assign(G||{},{fr:fr,sd:sd,tau:.035});
 const r=synthPlay(P,f0,.8,at,G);
 if(near&&st.amp){try{const g=st.amp.gain;g.cancelScheduledValues(at);g.setValueAtTime(st.lv,at);g.linearRampToValueAtTime(0,at+(cont?.03:.015))}catch(e){_ce(e)}}
 if(s){if(toEnd&&r){const fo=r.fo,rr=Math.pow(2,(P.pe||0)/12),ex=(!cont&&P.pe)?((rr-1)/Math.log(rr)-1)*fo*P.pd:0;s._ct={t:at+L,ts:at,ph0:cont?G.cph:0,fo,ex,f:f0,amp:r.amp,lv:r.lv}}else s._ct=null}return true}
function susParam(inst,fr,at,sd,cu,s,c){const pp=cu||presetParams({inst});if(!pp)return false;if(pp.sq){seqPlay(macroApply(pp),fr,at,sd,.8);return true}if(pp.one)return susOne(pp,fr,at,sd,s,c);if(bs(inst)!=='chip'&&pp.e!=='fm'&&pp.e!=='west'&&pp.e!=='ks'&&!(pp.rm>0||pp.fm>0||pp.sy>0)&&(fr.length>1||s)){const L=fr.length*sd,te=!!s&&c+fr.length>=COLS;synthPlay(Object.assign({},pp,{gate:Math.max(.1,te?L-.02:L-.03),as:pp.as>=.5?pp.as:.85,ad:Math.max(.05,L-.05)},te?{ar:.03}:null),fr[0],.8,at,{fr:fr,sd:sd,tau:Math.min(.14,Math.max(.05,sd*.7))});return true}let q=0;while(q<fr.length){let e=q;while(e+1<fr.length&&Math.abs(fr[e+1]-fr[q])<.01)e++;synthPlay(Object.assign({},pp,{gate:Math.max(.08,(e-q+1)*sd-.03),as:Math.max(pp.as,.5)}),fr[q],.8,at+q*sd);q=e+1}return true}
function susVoice(inst,fr,at,sd,cu,sk,sc){if(vOwn)try{const q=arSeqOf(vOwn);if(q>=0){arHit(q,at,1);for(let z=1;z<fr.length;z++)if(fr[z]!==fr[z-1])arHit(q,at+z*sd,.7)}}catch(e){_ce(e)}const lo=Math.min(TCC,TCC+(fr.length-1)*DIR),hi=Math.max(TCC,TCC+(fr.length-1)*DIR),T=vOwn&&ac?tAt(vOwn,lo,hi):null;if(!T){if(vOwn&&ac&&!vOwn.px){const m0=master,mi=tIn(m0,{});vOwn._lv={mi,at,sd,c0:TCC,n:fr.length,dir:DIR,end:at+fr.length*sd};tFree(mi,at+fr.length*sd);try{master=mi;return susVoice0(inst,fr,at,sd,cu,sk,sc)}finally{master=m0}}return susVoice0(inst,fr,at,sd,cu,sk,sc)}const m0=master,own=vOwn,cc=q=>Math.max(0,Math.min(COLS-1,TCC+q*DIR)),TQ=fr.map((_,q)=>tAt(own,cc(q)));
 try{const mi=tIn(m0,T);tSched(mi,TQ,at,sd);own._lv={mi,at,sd,c0:TCC,n:fr.length,dir:DIR,end:at+fr.length*sd};tFree(mi,at+fr.length*sd);let gin=mi;if(TQ.some(t=>t&&t.x>.05)){gin=ac.createGain();gin._shared=mi._shared;gin.connect(mi);TQ.forEach((t,q)=>tGate(gin,at+q*sd,sd,t?t.x:0,cc(q),grAt(own,cc(q))))}master=gin;TQ.forEach((t,q)=>{if(t&&t.g>.05)tChop(mi,at+q*sd,sd,t.g,fr[q]+q)});fr=fr.map((x,q)=>{const t=TQ[q];if(!t||t.g<.25)return x;let h=Math.sin((x+q*3.3)*12.9898)*43758.5453;h-=Math.floor(h);return h<.3*t.g?x*2:x});fr.forEach((x,q)=>{const t=TQ[q];if(!t)return;if(t.p>.05){const ck=ALL.find(z=>z.inst==='chip');if(ck)play0(ck,x,Math.max(.15,.45+.45*t.p),at+q*sd,sd*.92)}if(t.s>.05)tSparkle(gin,x,at+q*sd,t.s,.6)});
  if(!(T.h>.04))return susVoice0(inst,fr,at,sd,cu,sk,sc);
  /* teinte : l'instrument d'origine se fond progressivement dans deux sons voisins, colonne par colonne */
  const ch=tHueChain(own.k,own),W=TQ.map(t=>tHueLay(ch,t?t.h:0)),mxw=ch.map((_,L)=>Math.max(...W.map(w=>w[L]))),keep=mxw.map((m,L)=>[m,L]).filter(a=>a[0]>=.05).sort((a,b)=>b[0]-a[0]).slice(0,4).map(a=>a[1]);ch.map((c,L)=>L?[c.inst,c.cust]:[inst,cu]).forEach(([ins,cuL],L)=>{if(!keep.includes(L))return;const g=ac.createGain();g._shared=gin._shared;g.connect(gin);g.gain.setValueAtTime(W[0][L],at);for(let q=1;q<W.length;q++)g.gain.linearRampToValueAtTime(W[q][L],at+q*sd);master=g;susVoice0(ins,fr,at,sd,cuL,sk,sc)})}finally{master=m0}}
function susVoice0(inst,fr,at,sd,cu,sk,sc){if(pvHold)return susVoice0b(inst,fr,at,sd,cu,sk,sc);return nbRun(at,fr.length*sd,()=>susVoice0b(inst,fr,at,sd,cu,sk,sc))}
function susVoice0b(inst,fr,at,sd,cu,sk,sc){
 if(!ac||!(pvHold||vOK()))return;const hc=pvHold;const L=fr.length*sd,end=at+L;if(!hc)vAdd(L*1000+300);if(bs(inst)==='acid'){acidSus(inst,fr,at,sd,end);return}if(susParam(inst,fr,at,sd,cu,sk,sc))return;if(sfSus(inst,fr,at,sd,end))return;if(!(inst in SD)&&INST[inst]){INST[inst](fr[0],.8,at);return}
 const lp=ac.createBiquadFilter(),g=ac.createGain();lp.type='lowpass';lp.frequency.value=SL[inst]||1700;
 g.gain.setValueAtTime(.0001,at);g.gain.linearRampToValueAtTime(.2,at+(liveAtk?.02:.07));g.gain.setValueAtTime(.2,Math.max(at+.08,end-.04));g.gain.exponentialRampToValueAtTime(.0001,end+.18);lp.connect(g);g.connect(master);if(inst==='choir'){lp.disconnect();formant(lp,g)}
 const ty=SD[inst]||['triangle'];
 const os=ty.map((t,n)=>{const o=ac.createOscillator(),m=inst==='organ'&&n?2:1;o.type=t;o.frequency.setValueAtTime(fr[0]*m,at);fr.forEach((f,q)=>{if(q)o.frequency.setTargetAtTime(f*m,at+q*sd,.03)});if(ty.length>1&&inst!=='organ')o.detune.value=n?7:-7;o.connect(lp);o.start(at);o.stop(end+.25);return o});
 if(VIB[inst]){const lf=ac.createOscillator(),lg=ac.createGain();lf.frequency.value=5.5;lg.gain.setValueAtTime(0,at);lg.gain.linearRampToValueAtTime(fr[0]*.012,at+.4);lf.connect(lg);os.forEach(o=>lg.connect(o.frequency));lf.start(at);lf.stop(end+.25)}
}
function sw(type,fs,dur,at,vol,lp){const o=ac.createOscillator(),g=ac.createGain(),f=ac.createBiquadFilter();o.type=type;f.type='lowpass';f.frequency.value=lp;o.frequency.setValueAtTime(fs[0],at);o.frequency.linearRampToValueAtTime(fs[1],at+dur*.45);if(fs[2])o.frequency.linearRampToValueAtTime(fs[2],at+dur);g.gain.setValueAtTime(.0001,at);g.gain.linearRampToValueAtTime(vol,at+.015);g.gain.exponentialRampToValueAtTime(.0001,at+dur);o.connect(f);f.connect(g);g.connect(master);o.start(at);o.stop(at+dur+.03)}
function animal(n,at,v){v=.5*v+.25;
 if(n===0)sw('sawtooth',[520,900,420],.55,at,.35*v,1800);
 else if(n===1){sw('sawtooth',[300,140],.18,at,.5*v,900);sw('sawtooth',[280,120],.2,at+.24,.45*v,800)}
 else if(n===2)[0,.1,.2].forEach(d=>sw('square',[170,260],.07,at+d,.3*v,650));
 else if(n===3)[0,.14,.28].forEach(d=>sw('sine',[2400,3700,2700],.1,at+d,.28*v,6000));
 else{sw('sawtooth',[520,360],.2,at,.35*v,1400);sw('sawtooth',[500,340],.22,at+.26,.3*v,1300)}}
const EVX={
 shk:(e,at)=>{const P=[[4500,.07],[7000,.05],[3000,.1]][e.n];nz(at,P[1],P[0],.55*e.v);nz(at+.035,P[1]*.7,P[0]*1.2,.3*e.v)},
 drm:(e,at)=>drum(e.n,at),
 eng:(e,at)=>{const d=Math.floor(e.n/8),k=e.n%8;[INST.bell,INST.vibes,INST.pluck][d](mf(pent(k+d*2)+(d===2?-12:12)),e.v,at)},
 zoo:(e,at)=>animal(e.n,at,e.v),
 jun:(e,at)=>INST.juno(mf(pent(e.n)),e.v,at)
};
$('dls').oninput=e=>{if(wetG)wetG.gain.setTargetAtTime(e.target.value/100*.8,ac.currentTime,.02)};
