/* ---------- scène 3D ---------- */
let R3,S3,C3,el3,rc,ndc,focus=-1,page=0,loop3=false,lt3=0,_pl,_pt;
const INSTS3=[],NP=6,pageYaw=p=>p*1.0472;
function M(g,geo,col,x,y,z,ud){const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color:col}));m.position.set(x,y,z);if(ud)m.userData=ud;g.add(m);return m}
function planeHit(g,y){_pl.constant=-(y*g.scale.y);const p=rc.ray.intersectPlane(_pl,_pt);return p?g.worldToLocal(p.clone()):null}
function upN(o){while(o&&o.userData.n===undefined)o=o.parent;return o?o.userData.n:-1}
const WOOD='#d9a066',DK='#b97a45';
function mkCar(){const g=new THREE.Group(),rods=[];
 M(g,new THREE.CylinderGeometry(.95,1.05,.12,32),'#c98f57',0,.06,0);M(g,new THREE.CylinderGeometry(.9,.9,.05,32),'#e6bb86',0,1.3,0);M(g,new THREE.CylinderGeometry(.07,.07,1.3,12),DK,0,.7,0);M(g,new THREE.ConeGeometry(1.02,.55,32),'#e8795f',0,1.62,0);
 for(let j=0;j<NR;j++)rods.push([M(g,new THREE.CylinderGeometry(.022,.022,1.18,8),WOOD,0,.72,0),M(g,new THREE.SphereGeometry(.07,10,8),'hsl('+j*36+',70%,62%)',0,.15,0)]);
 let th=0,om=0,prev=0,la=0,lt=0;
 const place=()=>rods.forEach((r,j)=>{const a=th+j*6.2832/NR,x=.75*Math.cos(a),z=.75*Math.sin(a);r[0].position.set(x,.72,z);r[1].position.set(x,.15,z)});place();
 const ang=()=>{const p=planeHit(g,.7);return p?Math.atan2(p.z,p.x):null};
 return{g,dist:3,h:1.3,down(){la=ang();lt=performance.now()},
  move(){const a=ang();if(a==null||la==null)return;let d=a-la;if(d>Math.PI)d-=6.2832;if(d<-Math.PI)d+=6.2832;const now=performance.now(),dp=Math.max(8,now-lt)/1000;th+=d;om=Math.max(-24,Math.min(24,om*.4+d/dp*.6));la=a;lt=now},
  upd(dt){th+=om*dt;om*=Math.exp(-dt*.9);if(Math.abs(om)<.04)om=0;const st=6.2832/NR,idx=Math.floor(th/st);if(idx!==prev){const dir=idx>prev?1:-1;let n=0;for(let q=prev;q!==idx&&n<4;q+=dir,n++)evHit('car',((q+(dir>0?1:0))%NR+NR)%NR,Math.min(1,.25+Math.abs(om)/14));prev=idx}place()}}}
function keyed(ev,name,col0,w,dist,body){const g=new THREE.Group(),K=[],t=[];let last=-1;
 body(g);for(let i=0;i<8;i++){K.push(M(g,new THREE.BoxGeometry(w[0](i),.07,w[1](i)),col0(i),(i-3.5)*.29,.7,w[2]||0,{n:i}));t.push(0)}
 const hit=()=>{const h=rc.intersectObjects(K)[0];return h?h.object.userData.n:-1};
 const pl=i=>{if(i>=0&&i!==last){last=i;t[i]=1;evHit(ev,i,.6+Math.random()*.25)}if(i<0)last=-1};
 return{g,dist,h:.8,down(){last=-1;pl(hit())},move(){pl(hit())},up(){last=-1},upd(dt){K.forEach((b,i)=>{t[i]*=Math.exp(-dt*7);b.position.y=.7-t[i]*.05})}}}
function mkMar(){return keyed('keys','',i=>'hsl('+(i*40+10)+',70%,62%)',[()=>.24,i=>.95-i*.06],3.6,g=>{[-.45,.45].forEach(z=>M(g,new THREE.BoxGeometry(2.4,.06,.07),DK,0,.62,z));[[-1.1,-.4],[1.1,-.4],[-1.1,.4],[1.1,.4]].forEach(p=>M(g,new THREE.CylinderGeometry(.04,.04,.6,8),DK,p[0],.3,p[1]))})}
function mkJun(){return keyed('jun','',i=>'#fffef8',[()=>.26,()=>.62,.28],3.6,g=>{M(g,new THREE.BoxGeometry(2.4,.25,1.3),'#4fa3a5',0,.2,-.05);M(g,new THREE.BoxGeometry(2.4,.06,.4),'#2f6f71',0,.4,-.45);for(let k=0;k<8;k++)M(g,new THREE.CylinderGeometry(.05,.05,.07,10),['#f2cf3a','#e8505f','#fff'][k%3],(k-3.5)*.28,.46,-.45);[-1,1].forEach(s=>M(g,new THREE.BoxGeometry(.1,.4,.9),DK,s*1.1,.0,-.05))})}
function mkShk(){const g=new THREE.Group(),eggs=[],a=[0,0,0],cols=['#e8505f','#f2cf3a','#52a7e0'];let lh=0,lx=0,ly=0,cur=-1;
 for(let n=0;n<3;n++){const e=new THREE.Group();e.position.set((n-1)*.75,.04,0);e.userData.n=n;M(e,new THREE.CylinderGeometry(.08,.1,.5,12),WOOD,0,.25,0);const egg=M(e,new THREE.SphereGeometry(.3,20,16),cols[n],0,.75,0);egg.scale.set(.85,1.3,.85);M(e,new THREE.TorusGeometry(.26,.02,6,24),'#3a3a4a',0,.75,0).rotation.x=Math.PI/2;g.add(e);eggs.push(e)}
 M(g,new THREE.BoxGeometry(2.6,.08,.7),'#e6bb86',0,0,0);
 const hit=()=>{const h=rc.intersectObjects(eggs,true)[0];return h?upN(h.object):-1};
 const sh=n=>{a[n]=1;evHit('shk',n,.55+Math.random()*.3)};
 return{g,dist:3.4,h:.9,down(e){const n=hit();cur=n;lx=e.clientX;ly=e.clientY;lh=performance.now();if(n>=0)sh(n)},
  move(e){const n=hit(),now=performance.now();if(n>=0&&(n!==cur||Math.hypot(e.clientX-lx,e.clientY-ly)>22)&&now-lh>60){sh(n);cur=n;lx=e.clientX;ly=e.clientY;lh=now}},
  upd(dt){const t=performance.now()/1000;eggs.forEach((e,n)=>{e.rotation.z=Math.sin(t*45)*.5*a[n];e.position.y=.04+Math.abs(Math.sin(t*45))*.05*a[n];a[n]*=Math.exp(-dt*6)})}}}
function mkDrm(){const g=new THREE.Group(),P=[],a=[];let lo=null;
 const pc=(geo,col,x,y,z,n,rot)=>{const m=M(g,geo,col,x,y,z,{n});if(rot)m.rotation.set(rot[0],rot[1],rot[2]);P.push(m);a.push(0)};
 pc(new THREE.CylinderGeometry(.5,.5,.45,28),'#e8505f',0,.5,0,0,[Math.PI/2,0,0]);pc(new THREE.CylinderGeometry(.28,.28,.16,24),'#f4f1ea',-.75,.75,.35,1);pc(new THREE.CylinderGeometry(.24,.24,.04,24),'#f2cf3a',-1.25,1.15,.1,2);pc(new THREE.CylinderGeometry(.22,.22,.22,20),'#52a7e0',.45,.95,.1,5);pc(new THREE.CylinderGeometry(.34,.34,.03,24),'#f2cf3a',1.15,1.35,-.05,3,[.15,0,.15]);
 [[-.75,.35,.75],[-1.25,.1,1.15],[.45,.1,.95],[1.15,-.05,1.35]].forEach(s=>M(g,new THREE.CylinderGeometry(.02,.02,s[2],6),'#888',s[0],s[2]/2,s[1]));
 const hit=()=>{const h=rc.intersectObjects(P)[0];if(h&&h.object!==lo){a[P.indexOf(h.object)]=1;evHit('drm',h.object.userData.n,.8)}lo=h?h.object:null};
 return{g,dist:4.2,h:.9,down(){lo=null;hit()},move:hit,up(){lo=null},upd(dt){P.forEach((m,i)=>{m.scale.setScalar(1-a[i]*.08);a[i]*=Math.exp(-dt*10)})}}}
function mkEng(){const g=new THREE.Group(),D=[],R=[1,.78,.56],Y=[.35,.75,1.15],th=[0,0,0],om=[0,0,0],pv=[0,0,0],cols=['#e8505f','#52a7e0','#5fbf7a'];let cd=-1,la=0,lt=0;
 M(g,new THREE.CylinderGeometry(.09,.09,1.6,12),DK,0,.8,0);M(g,new THREE.CylinderGeometry(1.1,1.2,.14,32),'#c98f57',0,.07,0);M(g,new THREE.SphereGeometry(.14,16,12),'#e8505f',0,1.7,0);
 for(let d=0;d<3;d++){const m=M(g,new THREE.CylinderGeometry(R[d],R[d],.1,32),cols[d],0,Y[d],0,{n:d});D.push(m);for(let k=0;k<6;k++)M(m,new THREE.SphereGeometry(.07,8,6),'#fffef8',Math.cos(k*1.0472)*(R[d]-.1),.07,Math.sin(k*1.0472)*(R[d]-.1))}
 const ang=()=>{const p=planeHit(g,Y[cd]);return p?Math.atan2(p.z,p.x):null};
 return{g,dist:3.2,h:1,down(){const h=rc.intersectObjects(D)[0];cd=h?h.object.userData.n:-1;if(cd>=0){la=ang();lt=performance.now()}},up(){cd=-1},
  move(){if(cd<0)return;const a=ang();if(a==null)return;let d=a-la;if(d>Math.PI)d-=6.2832;if(d<-Math.PI)d+=6.2832;const now=performance.now(),dp=Math.max(8,now-lt)/1000;th[cd]+=d;om[cd]=Math.max(-20,Math.min(20,om[cd]*.4+d/dp*.6));la=a;lt=now},
  upd(dt){for(let d=0;d<3;d++){th[d]+=om[d]*dt;om[d]*=Math.exp(-dt*.8);if(Math.abs(om[d])<.04)om[d]=0;D[d].rotation.y=-th[d];const idx=Math.floor(th[d]/1.0472);if(idx!==pv[d]){pv[d]=idx;evHit('eng',d*8+((idx%6)+6)%6,Math.min(1,.3+Math.abs(om[d])/12))}}}}}
function mkZoo(){const g=new THREE.Group(),A=[],a=[0,0,0,0,0],cols=['#f5a23c','#a9805a','#5fbf7a','#52a7e0','#f2cf3a'];let last=-1;
 M(g,new THREE.BoxGeometry(3.2,.1,1),'#e6bb86',0,0,0);
 for(let n=0;n<5;n++){const b=new THREE.Group();b.position.set((n-2)*.62,.45,0);b.userData.n=n;M(b,new THREE.SphereGeometry(.27,18,14),cols[n],0,0,0);[-.1,.1].forEach(x=>{M(b,new THREE.SphereGeometry(.07,10,8),'#fff',x,.07,.22);M(b,new THREE.SphereGeometry(.035,8,6),'#222',x,.07,.28)});M(b,new THREE.SphereGeometry(.05,8,6),'#e8505f',0,-.06,.26);[-.15,.15].forEach(x=>M(b,new THREE.ConeGeometry(.07,.15,6),cols[n],x,.27,0));g.add(b);A.push(b)}
 const hit=()=>{const h=rc.intersectObjects(A,true)[0];const n=h?upN(h.object):-1;if(n>=0&&n!==last)a[n]=1,evHit('zoo',n,.8);last=n};
 return{g,dist:3.4,h:.6,down(){last=-1;hit()},move:hit,up(){last=-1},upd(dt){const t=performance.now()/1000;A.forEach((b,n)=>{b.position.y=.45+Math.abs(Math.sin(t*20))*.15*a[n];b.scale.set(1+a[n]*.2,1-a[n]*.15,1+a[n]*.2);a[n]*=Math.exp(-dt*6)})}}}
