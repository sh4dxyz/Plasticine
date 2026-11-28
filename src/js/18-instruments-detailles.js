/* ---------- v3 : instruments détaillés ---------- */
const ph=(g,geo,col,x,y,z,sh)=>{const m=new THREE.Mesh(geo,new THREE.MeshPhongMaterial({color:col,shininess:sh||30}));m.position.set(x,y,z);g.add(m);return m};
const upO=o=>{while(o&&o.userData.n===undefined)o=o.parent;return o};
const upC=o=>{while(o&&o.userData.c===undefined)o=o.parent;return o?o.userData.c:-1};
function recOnly(i,n,v){if(recOn&&playing)strokes.rec.push({p:dposF(pos%COLS),i,n,v,r:recTake})}
const SYN=[
 {name:'Juno',body:'#2b2f36',side:'#3a3f48',acc:'#e8793a',cap:'#f2cf3a',sl:true,knobs:['Cutoff','Res','Attack','Release','Chorus','Sub'],def:[.45,.2,.05,.4,.6,.3]},
 {name:'SH-101',body:'#34393f',side:'#1f2328',acc:'#e0453a',cap:'#f2a33a',sl:true,knobs:['Cutoff','Res','Env','Decay','Sub','Detune'],def:[.4,.5,.6,.3,.5,.1]},
 {name:'Mini',body:'#2a1f18',side:'#8a5a2b',acc:'#ddd',cap:'#e8d9b0',sl:false,knobs:['Cutoff','Res','Decay','Detune','Drive','Octave'],def:[.35,.4,.35,.3,.4,.5]},
 {name:'DX',body:'#9aa0a8',side:'#4b5058',acc:'#3a7bd5',cap:'#3a3a4a',sl:true,knobs:['Ratio','Index','Decay','Release','Bright','Detune'],def:[.4,.5,.5,.3,.5,.1]}
];
const SP=SYN.map(s=>s.def.slice());
function synVoice(s,midi,v,at){
 if(!ac||!vOK())return;voices++;setTimeout(()=>voices--,900);
 const p=SP[s],f=mf(midi),g=ac.createGain(),lp=ac.createBiquadFilter(),T=.45;lp.type='lowpass';
 const cut=60*Math.pow(150,p[0]);lp.Q.value=.5+p[1]*(s===2?14:9);lp.frequency.setValueAtTime(cut,at);
 const env=(a,d,r,pk)=>{const sv=Math.max(.0002,pk*v*.5);g.gain.setValueAtTime(.0001,at);g.gain.linearRampToValueAtTime(pk*v,at+a);g.gain.exponentialRampToValueAtTime(sv,at+a+d);g.gain.setValueAtTime(sv,at+T);g.gain.exponentialRampToValueAtTime(.0001,at+T+r)};
 const osc=(ty,fr,dt,gn)=>{const o=ac.createOscillator(),gg=ac.createGain();o.type=ty;o.frequency.value=fr;o.detune.value=dt;gg.gain.value=gn;o.connect(gg);gg.connect(lp);o.start(at);o.stop(at+T+1.4)};
 if(s===0){env(.005+p[2]*.5,.6,.1+p[3]*1.2,.28);const dt=p[4]*14;osc('sawtooth',f,-dt,.5);osc('sawtooth',f,dt,.5);osc('square',f,0,.25);osc('sine',f/2,0,p[5]*.8);lp.frequency.setTargetAtTime(cut*.7,at,.4)}
 else if(s===1){env(.004,.12+p[3]*.8,.08+.2*p[3],.32);osc('sawtooth',f,0,.5);osc('square',f,p[5]*20,.4);osc('square',f/2,0,p[4]*.9);lp.frequency.setValueAtTime(Math.min(15000,cut*(1+p[2]*8)),at);lp.frequency.exponentialRampToValueAtTime(cut,at+.08+p[3]*.6)}
 else if(s===2){const fb=f/(p[5]>.5?1:2);env(.004,.1+p[2]*.7,.1,.4);osc('sawtooth',fb,-p[3]*20,.45);osc('sawtooth',fb,0,.45);osc('square',fb*2,p[3]*20,.3);lp.frequency.setValueAtTime(cut*2,at);lp.frequency.exponentialRampToValueAtTime(cut,at+.1+p[2]*.5)}
 else{env(.003,.3+p[2]*1.2,.1+p[3]*1.2,.3);const mo=ac.createOscillator(),mg=ac.createGain(),c=ac.createOscillator();c.frequency.value=f;mo.frequency.value=f*(.5+Math.round(p[0]*6)*.5);mo.detune.value=p[5]*20;mg.gain.setValueAtTime(f*p[1]*6,at);mg.gain.exponentialRampToValueAtTime(Math.max(1,f*p[1]*.6*(.3+p[4])),at+.3+p[2]);mo.connect(mg);mg.connect(c.frequency);c.connect(lp);c.start(at);mo.start(at);c.stop(at+T+1.4);mo.stop(at+T+1.4);lp.frequency.value=18000;lp.Q.value=.5}
 lp.connect(g);g.connect(master);
}
function animal2(n,at,v,pm){v=.5*v+.25;const pf=[1,1.7,.6][pm],F=a=>a.map(x=>x*pf);
 if(n===0)sw('sawtooth',F([520,900,420]),.55,at,.35*v,1800);
 else if(n===1){sw('sawtooth',F([300,140]),.18,at,.5*v,900);sw('sawtooth',F([280,120]),.2,at+.24,.45*v,800)}
 else if(n===2)[0,.1,.2].forEach(d=>sw('square',F([170,260]),.07,at+d,.3*v,650));
 else if(n===3)[0,.14,.28].forEach(d=>sw('sine',F([2400,3700,2700]),.1,at+d,.28*v,6000));
 else if(n===4){sw('sawtooth',F([520,360]),.2,at,.35*v,1400);sw('sawtooth',F([500,340]),.22,at+.26,.3*v,1300)}
 else if(n===5)sw('sawtooth',F([110,190,95]),.75,at,.45*v,700);
 else if(n===6)[0,.12,.26].forEach(d=>sw('square',F([260,170]),.1,at+d,.28*v,1200));
 else{sw('sawtooth',F([600,1000,800]),.18,at,.3*v,2600);sw('sawtooth',F([700,1100,900]),.18,at+.2,.3*v,2600);sw('sawtooth',F([800,1200,500]),.5,at+.4,.3*v,2600)}}
const KALMAP=[7,5,3,1,0,2,4,6,8];
Object.assign(EVX,{
 shk:(e,at)=>{const P=[[4500,.07],[7000,.05],[3000,.1],[9000,.04]][e.n];nz(at,P[1],P[0],.55*e.v);nz(at+.035,P[1]*.7,P[0]*1.2,.3*e.v)},
 kal:(e,at)=>INST.kalimba(mf(pent(KALMAP[e.n])+12),e.v,at),
 vio:(e,at)=>INST.violin(mf(pent(e.n)-5),e.v,at),
 syn:(e,at)=>synVoice(Math.floor(e.n/128),e.n%128,e.v,at),
 zoo:(e,at)=>animal2(e.n%8,at,e.v,Math.floor(e.n/8))
});
function mkDrm2(){const g=new THREE.Group(),P=[],a=[],shells=[];let lo=null;const CY=(r,h)=>new THREE.CylinderGeometry(r,r,h,32);
 const shell=(r,h,x,y,z,n,rx)=>{const m=ph(g,CY(r,h),'#c0392b',x,y,z,70);if(rx)m.rotation.x=rx;m.userData={n};P.push(m);a.push(0);shells.push(m);ph(m,CY(r*.97,.014),'#f7f3ea',0,h/2,0,10);[h/2,-h/2].forEach(y=>ph(m,new THREE.TorusGeometry(r,.018,8,40),'#cfd3d8',0,y,0,120).rotation.x=Math.PI/2);return m};
 const pole=(x,y,z,h)=>ph(g,new THREE.CylinderGeometry(.014,.014,h,8),'#9aa0a6',x,y,z,100);
 const cym=(x,y,z,n,r,tl)=>{const m=ph(g,new THREE.CylinderGeometry(r,r*1.02,.015,36),'#d9b13b',x,y,z,120);m.rotation.z=tl;m.userData={n};P.push(m);a.push(0)};
 const kick=shell(.52,.5,0,.52,0,0,Math.PI/2);for(let i=0;i<8;i++){const an=i*.785;ph(kick,new THREE.BoxGeometry(.035,.34,.035),'#cfd3d8',Math.cos(an)*.54,0,Math.sin(an)*.54,120)}
 [-1,1].forEach(s=>{const l=ph(g,new THREE.CylinderGeometry(.015,.015,.5,6),'#9aa0a6',s*.5,.2,.35,100);l.rotation.z=s*.5});
 shell(.3,.2,-.85,.85,.4,1);pole(-.85,.4,.4,.8);shell(.22,.2,-.22,1.1,0,5);shell(.26,.22,.3,1.12,0,5);shell(.34,.38,1.05,.62,.15,5);[0,2.1,4.2].forEach(an=>pole(1.05+Math.cos(an)*.27,.2,.15+Math.sin(an)*.27,.42));
 pole(-1.5,.55,0,1.1);ph(g,new THREE.CylinderGeometry(.3,.3,.015,36),'#c9a232',-1.5,1.1,0,120);cym(-1.5,1.14,0,2,.3,.05);pole(.95,.95,-.45,1.9);cym(.95,1.9,-.45,3,.4,.18);
 const setK=(k,c)=>{kit=k;shells.forEach(m=>m.material.color.set(c))};
 const hit=()=>{const h=rc.intersectObjects(P,true)[0],o=h?upO(h.object):null;if(o&&o!==lo){a[P.indexOf(o)]=1;evHit('drm',o.userData.n,.8)}lo=o};
 return{g,sc:.8,dist:4.6,h:1.2,camH:2.8,lookH:.7,opts:[{c:'#c0392b',on:()=>setK('Rock','#c0392b')},{c:'#c8a26a',on:()=>setK('Acoustique','#c8a26a')},{c:'#2b6fb3',on:()=>setK('Lofi','#2b6fb3')}],
  down(){lo=null;hit()},move:hit,up(){lo=null},upd(dt){P.forEach((m,i)=>{m.scale.setScalar(1-a[i]*.06);a[i]*=Math.exp(-dt*10)})}}}
function mkShk2(){const g=new THREE.Group(),e=new THREE.Group(),cols=['#e8505f','#f2cf3a','#3fa7e0','#4fc77a'];let n0=0,held=false,tx=0,ty=.3,vx=0,lx=0,ly=0,acc=0;
 const egg=ph(e,new THREE.SphereGeometry(.3,28,20),cols[0],0,0,0,90);egg.scale.set(.82,1.25,.82);ph(e,new THREE.TorusGeometry(.245,.015,8,32),'#fffef8',0,0,0,40).rotation.x=Math.PI/2;
 e.position.set(0,.3,.25);e.rotation.z=1.3;g.add(e);ph(g,new THREE.CylinderGeometry(1.1,1.1,.04,40),'#f4b7a0',0,0,0,10);
 return{g,sc:1,dist:2.6,h:.8,camH:1.9,lookH:.6,opts:cols.map((c,i)=>({c,on:()=>{n0=i;egg.material.color.set(c)}})),
  down(ev){if(!rc.intersectObject(egg)[0])return;held=true;lx=ev.clientX;ly=ev.clientY;acc=0;ty=.9},
  move(ev){if(!held)return;const dx=ev.clientX-lx,dy=ev.clientY-ly;lx=ev.clientX;ly=ev.clientY;tx=Math.max(-1.2,Math.min(1.2,tx+dx*.007));ty=Math.max(.35,Math.min(1.7,ty-dy*.007));vx=dx;acc+=Math.hypot(dx,dy);if(acc>26){acc=0;evHit('shk',n0,Math.min(1,.4+Math.hypot(dx,dy)/40))}},
  up(){held=false;tx=0;ty=.3},
  upd(dt){const k=1-Math.exp(-dt*(held?18:7));e.position.x+=(tx-e.position.x)*k;e.position.y+=(ty-e.position.y)*k;const tr=held?Math.max(-.7,Math.min(.7,vx*.05))+Math.sin(performance.now()/40)*.15*Math.min(1,Math.abs(vx)/10):1.3;e.rotation.z+=(tr-e.rotation.z)*k;vx*=.8}}}
function mkMar2(){const o=keyed('keys','',i=>'hsl('+(18+i*7)+',55%,'+(42+i*3)+'%)',[()=>.25,i=>.98-i*.07],3.6,g=>{[-.46,.46].forEach(z=>ph(g,new THREE.BoxGeometry(2.5,.07,.08),'#6b4a2e',0,.6,z,20));for(let i=0;i<8;i++)ph(g,new THREE.CylinderGeometry(.065,.065,.55-i*.04,12),'#b8bec6',(i-3.5)*.29,.32,0,110);[[-1.15,-.5],[1.15,-.5],[-1.15,.5],[1.15,.5]].forEach(p=>ph(g,new THREE.CylinderGeometry(.045,.045,.62,8),'#6b4a2e',p[0],.31,p[1],20))});o.camH=2.6;o.lookH=.5;return o}
function mkKal(){const g=new THREE.Group(),T=[],t=[];let last=-1;
 ph(g,new THREE.BoxGeometry(1.6,.28,1.5),'#b07a45',0,.14,0,15);ph(g,new THREE.CylinderGeometry(.22,.22,.02,24),'#2a1d12',0,.29,.35,5);ph(g,new THREE.BoxGeometry(1.55,.06,.08),'#d6dbe0',0,.31,-.2,120);
 for(let i=0;i<9;i++){const L=.78-Math.abs(i-4)*.07,m=ph(g,new THREE.BoxGeometry(.075,.04,L),'#cfd5dc',(i-4)*.16,.33,-.2+L/2,120);m.userData={n:i};T.push(m);t.push(0)}
 const hit=()=>{const h=rc.intersectObjects(T)[0];return h?h.object.userData.n:-1},pl=i=>{if(i>=0&&i!==last){last=i;t[i]=1;evHit('kal',i,.6+Math.random()*.25)}if(i<0)last=-1};
 return{g,sc:.9,dist:2.6,h:.8,camH:2.3,lookH:.2,down(){last=-1;pl(hit())},move(){pl(hit())},up(){last=-1},upd(dt){T.forEach((b,i)=>{t[i]*=Math.exp(-dt*6);b.rotation.z=Math.sin(performance.now()/18+i)*.04*t[i]})}}}
function mkVio(){const g=new THREE.Group(),wd='#a8521f',dk='#2a1d12';let held=false,vc=null,lx=0,tbx=0,lr=0;
 const lo=ph(g,new THREE.SphereGeometry(.5,28,18),wd,0,.12,.55,60);lo.scale.set(1,.28,1.1);const up=ph(g,new THREE.SphereGeometry(.38,28,18),wd,0,.12,-.05,60);up.scale.set(1,.28,1);ph(g,new THREE.BoxGeometry(.2,.12,.6),wd,0,.12,.25,40);
 ph(g,new THREE.BoxGeometry(.13,.09,1.35),dk,0,.2,-.95,20);ph(g,new THREE.SphereGeometry(.09,12,10),'#6b3a18',0,.2,-1.7,40);[-.05,-.017,.017,.05].forEach(x=>ph(g,new THREE.BoxGeometry(.006,.006,1.9),'#e8e2cc',x,.29,-.6,80));
 ph(g,new THREE.BoxGeometry(.2,.1,.03),'#d9c9a0',0,.31,.5,20);[-.22,.22].forEach(x=>ph(g,new THREE.BoxGeometry(.04,.01,.2),dk,x,.27,.45,5));
 const bow=new THREE.Group();ph(bow,new THREE.CylinderGeometry(.012,.012,1.9,8),'#3a2a1c',0,0,0,40).rotation.z=Math.PI/2;ph(bow,new THREE.BoxGeometry(1.8,.006,.03),'#fffef8',0,-.03,0,5);bow.position.set(0,.4,.52);g.add(bow);
 const start=()=>{if(!ac||vc)return;const o=ac.createOscillator(),o2=ac.createOscillator(),lp=ac.createBiquadFilter(),gn=ac.createGain(),lf=ac.createOscillator(),lg=ac.createGain();o.type=o2.type='sawtooth';o2.detune.value=8;lp.type='lowpass';lp.frequency.value=2400;lf.frequency.value=5.3;lg.gain.value=4;lf.connect(lg);lg.connect(o.frequency);lg.connect(o2.frequency);gn.gain.value=0;o.connect(lp);o2.connect(lp);lp.connect(gn);gn.connect(master);o.start();o2.start();lf.start();vc={o,o2,gn,lf}};
 const stop=()=>{if(!vc)return;const t=ac.currentTime;vc.gn.gain.setTargetAtTime(0,t,.06);[vc.o,vc.o2,vc.lf].forEach(x=>x.stop(t+.4));vc=null};
 const upd2=ev=>{const p=planeHit(g,.3),b=planeHit(g,.4);if(b)tbx=Math.max(-.6,Math.min(.6,b.x));if(!p||!vc)return;const u=Math.max(0,Math.min(1,(p.z+1.6)/1.5)),idx=Math.round(u*9),t=ac.currentTime,dx=Math.abs(ev.clientX-lx),sp=Math.min(1,dx/18);lx=ev.clientX;
  vc.o.frequency.setTargetAtTime(mf(pent(idx)-5),t,.05);vc.o2.frequency.setTargetAtTime(mf(pent(idx)-5),t,.05);vc.gn.gain.setTargetAtTime(.03+.26*sp,t,.04);const n=performance.now();if(sp>.15&&n-lr>130){lr=n;recOnly('vio',idx,.4+.4*sp)}};
 return{g,sc:.85,dist:2.8,h:.8,camH:2.7,lookH:.2,down(ev){held=true;lx=ev.clientX;start();upd2(ev)},move:upd2,up(){held=false;tbx=0;stop()},upd(dt){bow.position.x+=(tbx-bow.position.x)*Math.min(1,dt*14)}}}
function mkSyn(si){const C=SYN[si],g=new THREE.Group(),KM=[],ctl=[],nk=C.knobs.length,base=[60,48,36,60][si],press=new Array(13).fill(0);let dragC=-1,ly=0,lastK=-1;
 ph(g,new THREE.BoxGeometry(3.0,.3,1.9),C.body,0,.15,0,60);[-1,1].forEach(s=>ph(g,new THREE.BoxGeometry(.16,.4,1.95),C.side,s*1.55,.2,0,25));ph(g,new THREE.BoxGeometry(3.0,.02,.05),C.acc,0,.31,-.38,10);
 C.knobs.forEach((nm,i)=>{const x=(i-(nk-1)/2)*.42,z=-.68;
  if(C.sl){ph(g,new THREE.BoxGeometry(.05,.012,.5),'#0e1013',x,.32,z,5);const cp=ph(g,new THREE.BoxGeometry(.14,.07,.09),C.cap,x,.35,z,60);cp.userData={c:i};ctl.push(cp)}
  else{const b=ph(g,new THREE.CylinderGeometry(.13,.15,.1,20),'#16181b',x,.36,z,80),cp=ph(b,new THREE.CylinderGeometry(.1,.1,.06,20),C.cap,0,.07,0,90);ph(cp,new THREE.BoxGeometry(.02,.012,.1),'#222',0,.036,-.05,5);b.userData={c:i};ctl.push(b)}});
 const WK=[0,2,4,5,7,9,11,12],BK=[[1,0],[3,1],[6,3],[8,4],[10,5]];
 WK.forEach((m,i)=>{const k=ph(g,new THREE.BoxGeometry(.3,.06,.8),'#f6f1e4',(i-3.5)*.34,.34,.5,40);k.userData={m};KM.push(k)});
 BK.forEach(b=>{const k=ph(g,new THREE.BoxGeometry(.19,.1,.5),'#15171a',(b[1]+.5-3.5)*.34,.4,.28,60);k.userData={m:b[0]};KM.push(k)});
 const pos=i=>{const c=ctl[i],v=SP[si][i];if(C.sl)c.position.z=-.48-v*.4;else c.rotation.y=-(-2.3+v*4.6)};ctl.forEach((c,i)=>pos(i));
 const key=()=>{const h=rc.intersectObjects(KM)[0],m=h?h.object.userData.m:-1;if(m>=0&&m!==lastK){lastK=m;press[KM.indexOf(h.object)]=1;evHit('syn',si*128+base+m,.7)}if(m<0)lastK=-1};
 return{g,sc:.62,dist:2.0,h:.8,camH:3.4,lookH:.1,
  down(ev){const h=rc.intersectObjects(ctl,true)[0];if(h){dragC=upC(h.object);ly=ev.clientY;return}dragC=-1;lastK=-1;key()},
  move(ev){if(dragC>=0){const d=ly-ev.clientY;ly=ev.clientY;SP[si][dragC]=Math.max(0,Math.min(1,SP[si][dragC]+d*.006));pos(dragC);$('lab3').textContent=C.name+' · '+C.knobs[dragC]+' '+Math.round(SP[si][dragC]*100);return}key()},
  up(){dragC=-1;lastK=-1;$('lab3').textContent=C.name},
  upd(dt){KM.forEach((k,i)=>{press[i]*=Math.exp(-dt*8);k.position.y=(i<8?.34:.4)-press[i]*.03})}}}
function mkToy(){const g=new THREE.Group(),B=[],a=new Array(8).fill(0),cols=['#f5a23c','#a9805a','#5fbf7a','#52a7e0','#f2cf3a','#f4f1ea','#ff9eb8','#e8505f'],MB=[];let pm=0,last=-1;
 ph(g,new THREE.BoxGeometry(3.0,.35,1.9),'#ff8fb0',0,.17,0,60);ph(g,new THREE.BoxGeometry(2.8,.02,1.7),'#ffd6e3',0,.36,0,20);
 for(let n=0;n<8;n++){const b=new THREE.Group();b.position.set(((n%4)-1.5)*.62-.1,.38,(Math.floor(n/4)-.5)*.62+.15);b.userData.n=n;ph(b,new THREE.CylinderGeometry(.26,.28,.1,24),cols[n],0,.05,0,80);
  [-.08,.08].forEach(x=>{ph(b,new THREE.SphereGeometry(.045,10,8),'#fff',x,.12,-.02,60);ph(b,new THREE.SphereGeometry(.022,8,6),'#111',x,.14,-.04,60)});ph(b,new THREE.SphereGeometry(.04,8,6),'#e8505f',0,.11,.07,40);
  const F=[()=>[-.14,.14].forEach(x=>ph(b,new THREE.ConeGeometry(.06,.12,6),'#c47a1e',x,.15,-.16,30)),()=>[-.2,.2].forEach(x=>ph(b,new THREE.BoxGeometry(.07,.05,.16),'#6b4423',x,.1,-.02,30)),()=>[-.12,.12].forEach(x=>ph(b,new THREE.SphereGeometry(.07,10,8),'#6fcf8a',x,.15,-.14,60)),()=>ph(b,new THREE.ConeGeometry(.04,.1,6),'#f5a23c',0,.1,.12,30).rotation.x=Math.PI/2,()=>ph(b,new THREE.BoxGeometry(.14,.025,.1),'#f5a23c',0,.09,.13,30),()=>{[-.1,.1].forEach(x=>ph(b,new THREE.ConeGeometry(.03,.08,6),'#ddd',x,.16,-.15,30));ph(b,new THREE.SphereGeometry(.05,8,6),'#222',.1,.1,.0,10)},()=>ph(b,new THREE.CylinderGeometry(.07,.07,.04,14),'#ff6f91',0,.1,.1,40),()=>ph(b,new THREE.BoxGeometry(.05,.1,.14),'#e8505f',0,.17,-.1,30)];F[n]();g.add(b);B.push(b)}
 [['#3fa7e0'],['#f2cf3a'],['#e8505f']].forEach((c,m)=>{const k=ph(g,new THREE.CylinderGeometry(.11,.11,.06,18),c[0],1.28,.4,-.5+m*.45,60);k.userData={mode:m};MB.push(k)});
 for(let i=0;i<5;i++)ph(g,new THREE.BoxGeometry(.5,.015,.04),'#d96a8a',-1.0,.37,-.85+i*.07,10);
 const hit=()=>{const h=rc.intersectObjects(g.children,true)[0];if(!h)return;let o=h.object;while(o&&o.userData.n===undefined&&o.userData.mode===undefined)o=o.parent;if(!o)return;if(o.userData.mode!==undefined){pm=o.userData.mode;MB.forEach((k,i)=>k.scale.y=i===pm?2:1);return}const n=o.userData.n;if(n!==last){last=n;a[n]=1;evHit('zoo',pm*8+n,.8)}};
 return{g,sc:.62,dist:2.0,h:.8,camH:3.4,lookH:.1,down(){last=-1;hit()},move:hit,up(){last=-1},upd(dt){const t=performance.now()/1000;B.forEach((b,n)=>{b.position.y=.38+Math.abs(Math.sin(t*20))*.1*a[n];b.scale.set(1+a[n]*.15,1-a[n]*.2,1+a[n]*.15);a[n]*=Math.exp(-dt*6)})}}}
const LAY=[[[0,-5.6,.25]],[[-1.25,-5.2,.5],[1.2,-6.3,-.45]]],RUG=['#f7c6c0','#f6dfa8','#bfe3d0','#c3d3f2','#e1c8ef','#fbd5b0'];
const PAGES=[[['Batterie',mkDrm2],['Shaker',mkShk2]],[['Marimba',mkMar2],['Kalimba',mkKal]],[['Violon',mkVio],['Énigme',mkEng]],[['Juno',()=>mkSyn(0)],['SH-101',()=>mkSyn(1)]],[['Mini',()=>mkSyn(2)],['DX',()=>mkSyn(3)]],[['Animaux',mkToy]]];
let tP,tL,camP,camL;
function setView(){const ob=$('opt3');ob.innerHTML='';const fo=focus>=0?INSTS3[focus]:null;if(fo&&fo.opts)fo.opts.forEach((p,k)=>{const b=document.createElement('button');b.className='dot'+(k===0?' on':'');b.style.background=p.c;b.onclick=()=>{p.on();[...ob.children].forEach((x,m)=>x.classList.toggle('on',m===k))};ob.appendChild(b)});ob.style.display=fo&&fo.opts?'flex':'none';$('nav3').style.display=loop3&&focus<0?'flex':'none';$('back3').style.display=loop3&&focus>=0?'block':'none';$('lab3').textContent=focus>=0?INSTS3[focus].name:''}
function overview(){focus=-1;const y=pageYaw(page);tP.set(0,2,0);tL.set(Math.sin(y)*6,.5,-Math.cos(y)*6);setView()}
function goFocus(i){focus=i;const o=INSTS3[i],P=new THREE.Vector3();o.g.getWorldPosition(P);const u=new THREE.Vector3(-P.x,0,-P.z).normalize();tP.copy(P).addScaledVector(u,o.dist).add(new THREE.Vector3(0,o.camH||o.h+.8,0));tL.copy(P).add(new THREE.Vector3(0,o.lookH!==undefined?o.lookH:o.h*.55,0));setView()}
function resize3(){if(!R3)return;R3.setSize(W,H);C3.aspect=W/H;C3.fov=W/H<1?75:55;C3.updateProjectionMatrix()}
function initThree(){
 if(R3||!window.THREE)return;
 R3=new THREE.WebGLRenderer({antialias:true});R3.setPixelRatio(Math.min(dpr,2));el3=R3.domElement;el3.style.cssText='position:fixed;inset:0;z-index:1;touch-action:none;display:none';document.body.appendChild(el3);
 S3=new THREE.Scene();S3.background=new THREE.Color('#ffffff');S3.fog=new THREE.Fog('#ffffff',9,24);C3=new THREE.PerspectiveCamera(55,W/H,.1,60);
 S3.add(new THREE.HemisphereLight('#ffffff','#cfd6e6',.95));const dl=new THREE.DirectionalLight('#ffffff',.6);dl.position.set(3,6,4);S3.add(dl);
 const fl=new THREE.Mesh(new THREE.CircleGeometry(40,48),new THREE.MeshLambertMaterial({color:'#e4e1f0'}));fl.rotation.x=-Math.PI/2;S3.add(fl);
 rc=new THREE.Raycaster();ndc=new THREE.Vector2();_pl=new THREE.Plane(new THREE.Vector3(0,1,0),0);_pt=new THREE.Vector3();tP=new THREE.Vector3();tL=new THREE.Vector3();camP=new THREE.Vector3();camL=new THREE.Vector3();
 PAGES.forEach((pg,p)=>{const pgG=new THREE.Group();pgG.rotation.y=-pageYaw(p);S3.add(pgG);const rg=new THREE.Mesh(new THREE.CircleGeometry(3.4,48),new THREE.MeshLambertMaterial({color:RUG[p]}));rg.rotation.x=-Math.PI/2;rg.position.set(0,.005,-5.8);pgG.add(rg);
  pg.forEach((d,i)=>{const o=d[1]();o.name=d[0];o.g.scale.setScalar(o.sc||.8);const L=LAY[pg.length-1][i];o.g.position.set(L[0],0,L[1]);o.g.rotation.y=L[2];
   const sh=new THREE.Mesh(new THREE.CircleGeometry(1.4,24),new THREE.MeshBasicMaterial({color:'#000',transparent:true,opacity:.1}));sh.rotation.x=-Math.PI/2;sh.position.y=.01;o.g.add(sh);pgG.add(o.g);INSTS3.push(o)})});
 overview();camP.copy(tP);camL.copy(tL);resize3();
 addEventListener('resize',resize3);
 const setRay=e=>{const r=el3.getBoundingClientRect();ndc.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1);rc.setFromCamera(ndc,C3)};
 let drag=false;
 el3.addEventListener('pointerdown',e=>{e.preventDefault();initAudio();el3.setPointerCapture(e.pointerId);setRay(e);
  if(focus<0){let bi=-1,bd=1e9;INSTS3.forEach((o,i)=>{const h=rc.intersectObject(o.g,true)[0];if(h&&h.distance<bd){bd=h.distance;bi=i}});if(bi>=0)goFocus(bi)}
  else{drag=true;const o=INSTS3[focus];o.down&&o.down(e)}});
 el3.addEventListener('pointermove',e=>{if(!drag)return;setRay(e);const o=INSTS3[focus];o.move&&o.move(e)});
 ['pointerup','pointercancel'].forEach(n=>el3.addEventListener(n,()=>{drag=false;const o=INSTS3[focus];o&&o.up&&o.up()}));
 $('navL').onclick=()=>{page=(page+NP-1)%NP;overview()};$('navR').onclick=()=>{page=(page+1)%NP;overview()};$('back3').onclick=overview;
}
function loopF(){
 if(!loop3)return;requestAnimationFrame(loopF);
 const now=performance.now(),dt=Math.min(.05,(now-lt3)/1000);lt3=now;const k=1-Math.exp(-dt*6);
 camP.lerp(tP,k);camL.lerp(tL,k);C3.position.copy(camP);C3.lookAt(camL);
 INSTS3.forEach(o=>o.upd&&o.upd(dt));R3.render(S3,C3);
}
function show3(on){
 if(on)initThree();
 if(!R3)return;el3.style.display=on?'block':'none';$('lab3').style.display=on?'block':'none';
 const was=loop3;loop3=on;setView();if(on&&!was){lt3=performance.now();resize3();loopF()}
}
