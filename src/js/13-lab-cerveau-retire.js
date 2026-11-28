/* ---------- Lab · Cerveau 3D ----------
   rendu réaliste : cerveau rose, opaque, mouillé et brillant (circonvolutions en relief, sillons sombres, vaisseaux, film gluant) qui rebondit en rythme
   (saut au kick, écrasement à l'atterrissage, tremblement de gelée) dans une flaque de liquide laiteux veinée de glaires rouges,
   sur un plateau de dissection en inox brossé (normal map filtrée en mipmaps : pas de crénelage), sous une lampe opératoire.
   10 zones d'activité qui s'allument sous la surface au rythme de la musique (kick = tronc et moteur, caisse claire = cervelet, notes = audition et langage, spectre = vision…) ;
   quand deux zones communiquent, une impulsion électrique court sur le cortex le long d'un chemin de neurones.
   Caméra : par défaut « Opening » façon générique de série (plans lents qui s'approchent, changement d'angle au kick avec fondu au noir) ;
   aussi traveling en courbe / linéaire de zone en zone, ou caméra libre (glisser = tourner, pincer / molette = zoom, toucher une zone = plongée, double toucher = recentrer). */
const BRZ=[['Préfrontal','Décision',[0,.16,.9],[.25,.85,1]],['Moteur','Mouvement',[0,.62,.22],[1,.35,.25]],['Somatosensoriel','Toucher',[0,.62,-.16],[1,.62,.2]],['Pariétal','Espace',[0,.48,-.52],[.95,.9,.25]],['Occipital','Vision',[0,.1,-.92],[.35,1,.45]],
 ['Temporal gauche','Langage',[-.66,-.22,.12],[.75,.4,1]],['Temporal droit','Audition',[.66,-.22,.12],[1,.3,.75]],['Limbique','Émotion',[0,-.08,-.02],[1,.25,.45]],['Cervelet','Rythme',[0,-.44,-.64],[.3,.6,1]],['Tronc cérébral','Pulsation',[0,-.42,-.32],[.6,1,.9]]],
 BRCN=[[1,7,5],[8,2,0],[3,1],[4,1,0],[3,0],[0,6],[5,7,3],[0,6,9],[1,9],[8,7]],BREL=[[0,.95,1],[.35,.65,1],[1,.2,.9],[.75,1,.15],[1,.95,.35]];
let BRG=null,BRS=null,BRTY=-.58;const BRA=new Float32Array(10),BRC={yaw:.7,pitch:.3,dist:3.3,tg:[0,-.15,0],gyaw:.7,gpitch:.3,gdist:3.3,gtg:[0,-.15,0],mode:'orbit',idle:0,E:[0,0,3],T:[0,0,0],seg:null,k:0,lz:-1,M:null,sh:-1,cut:0},
 BRO={tv:3,auto:1};try{const o=JSON.parse(localStorage.getItem('crayon.brain2')||'{}');if(o.tv>=0&&o.tv<=3)BRO.tv=o.tv;if(o.auto===0)BRO.auto=0}catch(e){_ce(e)}
const v3={s:(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],a:(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],k:(a,k)=>[a[0]*k,a[1]*k,a[2]*k],d:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],x:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],
 n:a=>{const l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l]},l:(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]};
function brPer(f,a,n,fa){const t=1/Math.tan(f/2);return[t/a,0,0,0,0,t,0,0,0,0,(fa+n)/(n-fa),-1,0,0,2*fa*n/(n-fa),0]}
function brLook(e,t){const z=v3.n(v3.s(e,t)),u=Math.abs(z[1])>.985?[0,0,1]:[0,1,0],x=v3.n(v3.x(u,z)),y=v3.x(z,x);return[x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-v3.d(x,e),-v3.d(y,e),-v3.d(z,e),1]}
function brMul(a,b){const o=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+j]*b[i*4+k];o[i*4+j]=s}return o}
/* forme : hémisphères (base aplatie, lobes temporaux, scissure inter-hémisphérique), cervelet, tronc coupé ; le tissu s'affaisse un peu sur le plateau */
const brF=(x,y,z)=>Math.sin(x*11+2.2*Math.sin(z*7.3+1.1)+1.7*Math.sin(y*5.1))+Math.sin(z*10.4+2*Math.sin(y*6.1+.7)+1.4*Math.sin(x*4.3))+Math.sin(y*9.7+2.4*Math.sin(x*6.6+2)+1.2*Math.sin(z*5)),
 brSag=y=>y<-.5?-.5-(-.5-y)*.3:y;
function brCere(s,dx,dy,dz){const cx=s*.34,cy=.06;let x=cx+dx*.52,y=cy+dy*.58,z=dz*.94;
 if(y<-.12)y=-.12+(y+.12)*.5;y-=Math.max(0,z-.4)*.3*Math.max(0,dy);
 const lat=Math.max(0,s*dx);if(dy<.1){const tz=Math.exp(-(((z-.12)/.38)**2));y-=.2*tz*lat*(.1-dy);x+=s*.05*tz*lat}
 if(s*x<.02)x=s*.02;const k=1+.01*brF(x*.45,y*.45,z*.45);return[cx+(x-cx)*k,brSag(cy+(y-cy)*k),z*k]}
function brCbl(dx,dy,dz){return[dx*.46,brSag(-.44+dy*.19*(1-.25*Math.exp(-(dx*dx)/.02))),-.62+dz*.29]}
function brStem(t,a){const r=.11-.02*t;return[Math.cos(a)*r,brSag(-.26-t*.3),-.2-t*.22+Math.sin(a)*r*.9]}
function brZone(x,y,z){let bi=0,bd=1e9;for(let i=0;i<7;i++){const c=BRZ[i][2],px=i>=5?c[0]:Math.sign(x)*.42,d=(x-px)*(x-px)*(i>=5?1:.6)+(y-c[1])*(y-c[1])+(z-c[2])*(z-c[2]);if(d<bd){bd=d;bi=i}}return bi}
/* neurones à la surface du cortex (réseau des k plus proches voisins) pour les chemins électriques ; point d'étiquette de chaque zone ; recherche du sommet le plus proche par grille */
function brBuild(MS){let sd=7;const rn=()=>(sd=sd*16807%2147483647)/2147483647,V=MS.V,nv=V.length/8,GS=.05,GH=new Map(),ck=(x,y,z)=>Math.floor(x/GS)+','+Math.floor(y/GS)+','+Math.floor(z/GS);
 for(let i=0;i<nv;i++){const k=ck(V[i*8],V[i*8+1],V[i*8+2]),l=GH.get(k);if(l)l.push(i);else GH.set(k,[i])}
 const near=p=>{const cx=Math.floor(p[0]/GS),cy=Math.floor(p[1]/GS),cz=Math.floor(p[2]/GS);let b=-1,bd=1e9;for(let a=-1;a<2;a++)for(let e=-1;e<2;e++)for(let f=-1;f<2;f++){const l=GH.get((cx+a)+','+(cy+e)+','+(cz+f));if(l)for(const i of l){const d=(V[i*8]-p[0])**2+(V[i*8+1]-p[1])**2+(V[i*8+2]-p[2])**2;if(d<bd){bd=d;b=i}}}return b},
  surf=(i,o)=>[V[i*8]+V[i*8+3]*o,V[i*8+1]+V[i*8+4]*o,V[i*8+2]+V[i*8+5]*o],ok=i=>V[i*8+1]>BRTY+.1&&V[i*8+4]>-.5,zl=[[],[],[],[],[],[],[],[],[],[]];
 for(let i=0;i<nv;i++){const z=V[i*8+6];if(ok(i)&&(z!==7||V[i*8+1]>.12))zl[z].push(i)}
 const N=[],NZ=[];for(let k=0;k<300;k++){let i;do i=Math.floor(rn()*nv);while(!ok(i)||V[i*8+6]===7);N.push(surf(i,.02));NZ.push(-1)}
 for(let z=0;z<10;z++)for(let k=0;k<6;k++){const l=zl[z];if(!l.length)continue;N.push(surf(l[Math.floor(rn()*l.length)],.02));NZ.push(z)}
 const ZP=zl.map((l,z)=>{if(!l.length)return BRZ[z][2];let c=[0,0,0];l.forEach(i=>{c=v3.a(c,[V[i*8],V[i*8+1],V[i*8+2]])});c=v3.k(c,1/l.length);if(z===7)c[1]=Math.max(c[1],.3);const i=near(c);return i<0?c:surf(i,.03)});
 const adj=N.map(()=>[]);N.forEach((p,i)=>{N.map((q,j)=>[j,Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2])]).filter(x=>x[0]!==i).sort((a,b)=>a[1]-b[1]).slice(0,5).forEach(([j,w])=>{if(w>.32||adj[i].some(x=>x[0]===j))return;adj[i].push([j,w]);adj[j].push([i,w])})});
 /* relie les îlots (hémisphères, cervelet, tronc) par leurs neurones les plus proches */for(;;){const cm=new Int32Array(N.length).fill(-1);let nc=0;for(let s=0;s<N.length;s++){if(cm[s]>=0)continue;const q=[s];cm[s]=nc;while(q.length){const u=q.pop();for(const[v]of adj[u])if(cm[v]<0){cm[v]=nc;q.push(v)}}nc++}if(nc<2)break;
  let bi=-1,bj=-1,bd=1e9;for(let i=0;i<N.length;i++)if(cm[i]===0)for(let j=0;j<N.length;j++)if(cm[j]!==0){const d=Math.hypot(N[i][0]-N[j][0],N[i][1]-N[j][1],N[i][2]-N[j][2]);if(d<bd){bd=d;bi=i;bj=j}}adj[bi].push([bj,bd]);adj[bj].push([bi,bd])}
 const bot=[],side=[];for(let i=0;i<nv;i++){const y=V[i*8+1]-BRTY,ny=V[i*8+4];if(y>.01&&y<.1&&ny>-.7&&ny<.25)bot.push(i);else if(y>.08&&y<.45&&ny>-.6&&ny<.3)side.push(i)}
 return{N,NZ,adj,near,surf,ZP,V,bot,side,glow:new Float32Array(N.length)}}
/* liquide qui dégouline : filets tendus sous le cerveau quand il saute (ils s'étirent puis cassent en gouttes), gouttes qui glissent des flancs pendant le saut,
   éclaboussures à l'atterrissage ; quelques gouttes rouges (glaires). Rendu en petites sphères de liquide éclairées. */
const BRD=[],BRSTR=[];
function brDrip(X,dt,E){const G=BRS,V=G.V,R=Math.random,ty=BRTY,W0=[.94,.92,.87],RD=[.68,.08,.1],pt=(i,o)=>brXf([V[i*8]+V[i*8+3]*o,V[i*8+1]+V[i*8+4]*o,V[i*8+2]+V[i*8+5]*o]),
 drop=(p,v,r,red)=>{if(BRD.length<450)BRD.push({p,v,r,c:red?RD:W0})},any=l=>l[Math.floor(R()*l.length)];
 if(X.jump){const n=7+Math.floor(R()*6);for(let k=0;k<n;k++){const i=any(G.bot);BRSTR.push({i,g:[V[i*8]+V[i*8+3]*.04,ty,V[i*8+2]+V[i*8+5]*.04],br:.05+R()*.09,r:.012+R()*.01,red:R()<.15})}X.jump=0}
 if(X.land){const n=Math.round(10+X.land*14);for(let k=0;k<n;k++){const i=any(G.bot),p=pt(i,.02),s=.5+R()*1.1*X.land;drop([p[0],ty+.02,p[2]],[V[i*8+3]*s+(R()-.5)*.4,.6+R()*1.2*X.land,V[i*8+5]*s+(R()-.5)*.4],.008+R()*.014,R()<.15)}X.land=0}
 if(X.hb>.005||X.dr>.4){X.da=(X.da||0)+dt*(X.hb>.005?45:12)*X.dr;while(X.da>1){X.da--;const i=any(G.side),p=pt(i,.012);drop(p,[V[i*8+3]*.25,X.hv*.6-.2,V[i*8+5]*.25],.01+R()*.014,R()<.12)}}
 const dd=E.dd;let n=0;const S=(p,c,s)=>{if(n>=3000)return;dd.set([p[0],p[1],p[2],c[0],c[1],c[2],1,s],n*8);n++};
 for(let k=BRSTR.length-1;k>=0;k--){const Q=BRSTR[k],top=pt(Q.i,.005),L=top[1]-ty,at=t=>[Q.g[0]+(top[0]-Q.g[0])*t,ty+L*t,Q.g[2]+(top[2]-Q.g[2])*t];
  if(L>Q.br){for(let j=0;j<3;j++)drop(at(.2+j*.25),[0,-.3-R()*.5,0],Q.r*.8,Q.red);BRSTR.splice(k,1);continue}if(X.hb<=0&&L<.01){BRSTR.splice(k,1);continue}
  const K=12,th=Math.min(1,L/Q.br);for(let j=0;j<=K;j++){const t=j/K;S(at(t),Q.red?RD:W0,Q.r*(1-.72*Math.sin(Math.PI*t)*th)*(j===0?1.4:1))}}
 for(let k=BRD.length-1;k>=0;k--){const D=BRD[k];D.v[1]-=9.5*dt;for(let d=0;d<3;d++)D.p[d]+=D.v[d]*dt;
  if(D.p[1]<ty+D.r*.5){if(D.r>.012&&Math.abs(D.v[1])>1.2)for(let j=0;j<3;j++)drop([D.p[0],ty+.01,D.p[2]],[(R()-.5)*.8,.4+R()*.6,(R()-.5)*.8],D.r*.45,0);BRD.splice(k,1);continue}
  const sp=Math.hypot(D.v[0],D.v[1],D.v[2]),st=Math.min(.05,sp*.012)/Math.max(sp,1e-3);for(let j=0;j<3;j++)S([D.p[0]-D.v[0]*st*j,D.p[1]-D.v[1]*st*j,D.p[2]-D.v[2]*st*j],D.c,D.r*(1-j*.2))}
 return n}
const brZP=i=>BRS&&BRS.ZP?BRS.ZP[i]:BRZ[i][2];
/* maillages : sommet = position, normale, zone, matière (0 cortex, 1 cervelet, 2 tronc / 3 sol du plateau, 4 rebord) */
function brMesh(){const V=[],I=[],grids=[];
 const grid=(nu,nv,f,kd)=>{const b=V.length/8,i0=I.length;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const p=f(i/nu,j/nv);V.push(p[0],p[1],p[2],0,0,0,kd===0?(Math.abs(p[0])<.035?7:brZone(p[0],p[1],p[2])):kd===1?8:9,kd)}
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=b+j*(nu+1)+i,c=a+nu+1;I.push(a,c,a+1,a+1,c,c+1)}grids.push([b,V.length/8,i0,I.length])};
 const sph=(u,v)=>{const th=v*Math.PI,ph=u*6.2832;return[Math.sin(th)*Math.cos(ph),Math.cos(th),Math.sin(th)*Math.sin(ph)]};
 for(const s of[-1,1])grid(120,80,(u,v)=>{const d=sph(u,v);return brCere(s,d[0],d[1],d[2])},0);
 grid(96,56,(u,v)=>{const d=sph(u,v);return brCbl(d[0],d[1],d[2])},1);grid(32,12,(u,v)=>brStem(v,u*6.2832),2);
 const n=V.length/8,acc=new Float32Array(n*3);for(let k=0;k<I.length;k+=3){const a=I[k],b=I[k+1],c=I[k+2],pa=[V[a*8],V[a*8+1],V[a*8+2]],e1=v3.s([V[b*8],V[b*8+1],V[b*8+2]],pa),e2=v3.s([V[c*8],V[c*8+1],V[c*8+2]],pa),fn=v3.x(e1,e2);for(const q of[a,b,c])for(let d=0;d<3;d++)acc[q*3+d]+=fn[d]}
 /* sommets confondus (coutures, pôles, paroi interne) : normales mises en commun pour un ombrage lisse */const H=new Map();for(let i=0;i<n;i++){const k=Math.round(V[i*8]*2e3)+','+Math.round(V[i*8+1]*2e3)+','+Math.round(V[i*8+2]*2e3),l=H.get(k);if(l)l.push(i);else H.set(k,[i])}
 for(const l of H.values()){if(l.length<2)continue;const s=[0,0,0];l.forEach(i=>{for(let d=0;d<3;d++)s[d]+=acc[i*3+d]});l.forEach(i=>{for(let d=0;d<3;d++)acc[i*3+d]=s[d]})}
 for(let i=0;i<n;i++){const m=v3.n([acc[i*3],acc[i*3+1],acc[i*3+2]]);V[i*8+3]=m[0];V[i*8+4]=m[1];V[i*8+5]=m[2]}
 /* orientation : faces tournées vers l'extérieur */for(const[b,e,i0,i1]of grids){let c=[0,0,0];for(let i=b;i<e;i++)c=v3.a(c,[V[i*8],V[i*8+1],V[i*8+2]]);c=v3.k(c,1/(e-b));let sg=0;for(let i=b;i<e;i++)sg+=v3.d([V[i*8+3],V[i*8+4],V[i*8+5]],v3.s([V[i*8],V[i*8+1],V[i*8+2]],c));
  if(sg<0){for(let i=b;i<e;i++)for(let d=3;d<6;d++)V[i*8+d]*=-1;for(let k=i0;k<i1;k+=3){const t=I[k+1];I[k+1]=I[k+2];I[k+2]=t}}}
 let my=9;for(let i=0;i<n;i++)my=Math.min(my,V[i*8+1]);BRTY=my-.004;
 /* plateau : sol (éventail) puis rebord relevé, lèvre plate, chant extérieur (rectangle à coins arrondis) */const T=[],TI=[],ty=BRTY,A=1.3,B=1.62,RC=.22,ring=o=>{const P=[];[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]].forEach(([sx,sz,q])=>{for(let k=0;k<=10;k++){const a=(q+k/10)*Math.PI/2;P.push([sx*(A-RC)+Math.cos(a)*(RC+o),sz*(B-RC)+Math.sin(a)*(RC+o)])}});return P};
 const r0=ring(0);T.push(0,ty,0,0,1,0,0,3);r0.forEach(p=>T.push(p[0],ty,p[1],0,1,0,0,3));for(let k=0;k<r0.length;k++)TI.push(0,1+(k+1)%r0.length,1+k);
 const PR=[[0,0],[.16,.13],[.22,.15],[.27,.14],[.29,.1],[.3,-.08]],nr=r0.length,b0=T.length/8;PR.forEach(([o,h])=>ring(o).forEach(p=>T.push(p[0],ty+h,p[1],0,0,0,0,4)));
 for(let j=0;j<PR.length-1;j++)for(let k=0;k<nr;k++){const a=b0+j*nr+k,b=b0+j*nr+(k+1)%nr,c=a+nr,d=b+nr;TI.push(a,c,b,b,c,d)}
 const tn=new Float32Array(T.length/8*3);for(let k=0;k<TI.length;k+=3){const[a,b,c]=[TI[k],TI[k+1],TI[k+2]];if(a<b0)continue;const pa=[T[a*8],T[a*8+1],T[a*8+2]],fn=v3.x(v3.s([T[b*8],T[b*8+1],T[b*8+2]],pa),v3.s([T[c*8],T[c*8+1],T[c*8+2]],pa));for(const q of[a,b,c])for(let d=0;d<3;d++)tn[q*3+d]+=fn[d]}
 for(let i=b0;i<T.length/8;i++){let m=v3.n([tn[i*3],tn[i*3+1],tn[i*3+2]]);if(Math.abs(m[1])>=.3?m[1]<0:m[0]*T[i*8]+m[2]*T[i*8+2]<0)m=v3.k(m,-1);T[i*8+3]=m[0];T[i*8+4]=m[1];T[i*8+5]=m[2]}
 return{V:new Float32Array(V),I:new Uint16Array(I),T:new Float32Array(T),TI:new Uint16Array(TI)}}
const BRGLSL=`uniform vec3 CE,LP;uniform float T;
vec3 env(vec3 r,float ro){vec3 L=normalize(LP);float up=r.y;vec3 c=mix(vec3(.02,.025,.03),vec3(.2,.23,.25),smoothstep(-.3,.9,up));float l=max(0.,dot(r,L));
 c+=vec3(1.,.96,.88)*(pow(l,mix(900.,40.,ro))*mix(30.,2.5,ro)+pow(l,8.)*.22);float a=atan(r.x,r.z);c+=vec3(.55,.7,.8)*smoothstep(.9,.99,abs(sin(a*2.+.4)))*smoothstep(0.,.25,up)*(1.-smoothstep(.25,.55,up))*mix(.9,.2,ro);return c;}
vec3 tm(vec3 x){x*=.92;return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
vec3 bump(vec3 n,vec3 p,float h){
#ifdef BUMP
 vec3 dx=dFdx(p),dy=dFdy(p);float hx=dFdx(h),hy=dFdy(h);vec3 r1=cross(dy,n),r2=cross(n,dx);float det=dot(dx,r1);vec3 g=sign(det)*(hx*r1+hy*r2);return normalize(abs(det)*n-g);
#else
 return n;
#endif
}
float h21(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1.,0.)),f.x),mix(h21(i+vec2(0.,1.)),h21(i+vec2(1.,1.)),f.x),f.y);}
float fC(vec3 p){return sin(p.x*11.+2.2*sin(p.z*7.3+1.1)+1.7*sin(p.y*5.1))+sin(p.z*10.4+2.*sin(p.y*6.1+.7)+1.4*sin(p.x*4.3))+sin(p.y*9.7+2.4*sin(p.x*6.6+2.)+1.2*sin(p.z*5.));}
float aaw(float x){
#ifdef BUMP
 return fwidth(x);
#else
 return .03;
#endif
}
`;
/* texture d'inox brossé : stries fines dans le sens du brossage + quelques rayures, convertie en normal map ; mipmaps + filtrage anisotrope = pas de crénelage */
function brTex(gl){const N=512,h=new Float32Array(N*N),R=new Float32Array(N),rnd=Math.random,P=8;for(let y=0;y<N;y++)R[y]=rnd();
 const hh=(k,s)=>{const v=Math.sin((((k%P)+P)%P+s)*127.1)*43758.5453;return v-Math.floor(v)},sn=(x,s)=>{const i=Math.floor(x),f=x-i,u=f*f*(3-2*f);return hh(i,s)*(1-u)+hh(i+1,s)*u};
 for(let y=0;y<N;y++){const r=(R[(y+N-1)%N]+2*R[y]+R[(y+1)%N])/4,s=y*3.17;for(let x=0;x<N;x++)h[y*N+x]=r*.7+sn(x/64,s)*.3}
 for(let k=0;k<26;k++){let x=rnd()*N,y=rnd()*N;const a=(rnd()-.5)*.6+(rnd()<.3?1.57:0),L=20+rnd()*160,d=.3+rnd()*.5;for(let t=0;t<L;t++){const xi=((Math.round(x)%N)+N)%N,yi=((Math.round(y)%N)+N)%N;h[yi*N+xi]-=d;x+=Math.cos(a);y+=Math.sin(a)}}
 const cv=document.createElement('canvas');cv.width=cv.height=N;const im=cv.getContext('2d').createImageData(N,N),S=.9;
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const dx=(h[y*N+(x+1)%N]-h[y*N+(x+N-1)%N])*S,dy=(h[((y+1)%N)*N+x]-h[((y+N-1)%N)*N+x])*S,l=Math.hypot(dx,dy,1),o=(y*N+x)*4;im.data[o]=(-dx/l*.5+.5)*255;im.data[o+1]=(-dy/l*.5+.5)*255;im.data[o+2]=(1/l*.5+.5)*255;im.data[o+3]=255}
 const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);gl.generateMipmap(gl.TEXTURE_2D);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.REPEAT);
 const an=gl.getExtension('EXT_texture_filter_anisotropic')||gl.getExtension('WEBKIT_EXT_texture_filter_anisotropic');if(an)gl.texParameterf(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,gl.getParameter(an.MAX_TEXTURE_MAX_ANISOTROPY_EXT)||1));return t}
function brGL(){if(BRG!==null)return BRG;try{const c=document.createElement('canvas'),gl=c.getContext('webgl',{alpha:false,antialias:true,preserveDrawingBuffer:true})||c.getContext('experimental-webgl');if(!gl||!gl.createShader){BRG=false;return false}
 const dv=gl.getExtension('OES_standard_derivatives'),FH=(dv?'#extension GL_OES_standard_derivatives : enable\n#define BUMP\n':'')+'#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif\n'+BRGLSL;
 const mk=(ty,src)=>{const s=gl.createShader(ty);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s},prog=(v,f)=>{const p=gl.createProgram();gl.attachShader(p,mk(gl.VERTEX_SHADER,v));gl.attachShader(p,mk(gl.FRAGMENT_SHADER,f));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error('link');return p};
 /* rebond : écrasement / étirement à volume constant depuis la base (J>0 écrase, J<0 étire), saut HB ; RF<0 = reflet sous le plateau */
 const XF='uniform float J,TY,HB;vec3 xf(vec3 p){float sy=1.-J*.18,sx=inversesqrt(max(sy,.5));p.y=TY+(p.y-TY)*sy+HB;p.xz*=sx;return p;}';
 /* cerveau : tissu rose opaque, circonvolutions en relief (gradient du motif calculé dans l'objet, atténué au loin), sillons sombres, vaisseaux, film gluant très brillant,
    liquide laiteux qui remonte sur la base, zones allumées sous la surface */
 const bp=prog(`attribute vec3 p,n;attribute vec2 z;uniform mat4 M;uniform float RF,TW;uniform vec3 ZC[10];uniform float ZA[10];varying vec3 vp,vn,vzc,vo;varying float va,vk,vw;${XF}
void main(){int i=int(z.x+.5);va=ZA[i];vzc=ZC[i];vk=z.y;vo=p;vw=1.-smoothstep(0.,.07,p.y-TY);float sy=1.-J*.18,sx=inversesqrt(max(sy,.5));vec3 q=xf(p);
 q+=n*sin(dot(p,vec3(9.,7.,5.))-TW*11.)*.006*min(1.,abs(J)*2.);vn=normalize(vec3(n.x/sx,n.y/sy,n.z/sx));if(RF<0.){q.y=2.*TY-q.y;vn.y=-vn.y;}vp=q;gl_Position=M*vec4(q,1.);}`,
 FH+`uniform float DR;varying vec3 vp,vn,vzc,vo;varying float va,vk,vw;
float gyr(vec3 p){if(vk<.5){float f=fC(p)+.4*fC(p*1.9+vec3(3.1,1.7,.4)),s=sin(f*1.7);return 1.-pow(1.-abs(s),3.);}if(vk<1.5){float s=sin(p.y*62.+sin(p.x*9.)*2.2+p.z*8.);return 1.-pow(1.-abs(s),3.);}return .75+.06*sin(p.y*40.+p.x*12.);}
void main(){vec3 V=normalize(CE-vp),n0=normalize(vn);float det=1.;
#ifdef BUMP
 det=1.-smoothstep(.003,.012,length(fwidth(vo)));
#endif
 float e=.005,h=gyr(vo);vec3 g=vec3(gyr(vo+vec3(e,0.,0.))-h,gyr(vo+vec3(0.,e,0.))-h,gyr(vo+vec3(0.,0.,e))-h)/e;vec3 n=normalize(n0-(g-dot(g,n0)*n0)*.009*det);float cav=1.-h;
 float mo=n2(vo.xz*7.+vo.y*3.)*.6+n2(vo.zy*15.)*.4;vec3 alb=mix(vec3(.96,.62,.64),vec3(.86,.48,.53),mo);alb=mix(alb,vec3(.5,.14,.18),smoothstep(.35,1.,cav));
 float vf=fC(vo*1.6+vec3(7.,2.,5.)),ves=(1.-smoothstep(.1,.1+aaw(vf)*1.5,abs(vf)))*(.35+.65*cav),vf2=fC(vo*3.2+vec3(1.,9.,4.)),ves2=(1.-smoothstep(.07,.07+aaw(vf2)*1.5,abs(vf2)))*cav;
 alb=mix(alb,vec3(.52,.05,.12),max(ves*.85,ves2*.6));
 vec3 L=normalize(LP-vp),H=normalize(L+V),L2=normalize(vec3(-1.3,.5,-.7));float nl=dot(n,L),ao=mix(.35,1.,h),dif=max(0.,nl)*.8+max(0.,(nl+.6)/1.6)*.3,d2=max(0.,dot(n,L2));
 vec3 col=alb*(dif*vec3(1.,.95,.9)*1.25*ao+d2*vec3(.5,.6,.75)*.35*ao+.07)+alb*vec3(1.,.3,.25)*pow(clamp(1.-abs(nl),0.,1.),4.)*.3;
 vec3 nw=normalize(mix(n0,n,.6)+.03*vec3(sin(vo.y*31.+T*1.3),sin(vo.z*27.-T*1.1),sin(vo.x*29.+T*.9)));
 float fr=.04+.96*pow(1.-max(0.,dot(nw,V)),5.),sp=pow(max(0.,dot(nw,H)),280.)*3.2+pow(max(0.,dot(n,H)),50.)*.3;
 col+=vec3(1.,.97,.93)*sp*(.4+.6*h)+env(reflect(-V,nw),.03)*(fr*.9+.05);
 col=mix(col,vec3(.93,.9,.85)*(dif*.9+.25)+vec3(1.)*sp*.5,vw*.75);
 float a9=atan(vo.x,vo.z)*9.,cl=floor(a9),rn=h21(vec2(cl,3.)),xc=abs(fract(a9)-.5)/(.1+.14*rn),y0=.28-rn*.55,yy=vo.y*5.+T*(.5+rn)*(.4+DR)+rn*9.,
  dm=step(.5-DR*.45,rn)*(1.-smoothstep(.75,1.,xc))*(1.-smoothstep(y0-.04,y0,vo.y))*(.55+.45*sin(yy*6.283))*step(vk,.5);
 col=mix(col,vec3(.95,.93,.88)*(dif*.85+.3)+vec3(1.)*pow(max(0.,dot(n0,H)),120.)*2.,dm*.9);
 col+=vzc*va*(.18+cav*.45)+vzc*va*va*.22;gl_FragColor=vec4(tm(col),1.);}`),
 /* plateau : inox brossé (normal map filtrée), reflets étirés en travers du brossage ; flaque de liquide laiteux (bord net anti-crénelé, ménisque, gouttes autour,
    vaguelettes à chaque atterrissage) veinée de glaires rouges par endroits ; ombre de contact et ombre de la lampe qui s'étale quand le cerveau saute */
 tp=prog(`attribute vec3 p,n;attribute vec2 z;uniform mat4 M;varying vec3 vp,vn;varying float vr;void main(){vp=p;vn=n;vr=z.y;gl_Position=M*vec4(p,1.);}`,
 FH+`uniform sampler2D NM;uniform vec2 SH;uniform vec3 RP;varying vec3 vp,vn;varying float vr;
void main(){vec3 V=normalize(CE-vp),n0=normalize(vn),L=normalize(LP-vp),H=normalize(L+V),tx=texture2D(NM,vp.xz*.75).xyz*2.-1.;
 vec3 n=vr>3.5?normalize(n0+vec3(tx.x,0.,tx.y)*.25):normalize(vec3(tx.x,tx.z,tx.y));float wear=n2(vp.xz*1.7)*.6+n2(vp.xz*4.3)*.4;
 vec3 Tg=normalize(vec3(1.,0.,0.)-n*n.x);float th=dot(Tg,H),ani=pow(max(0.,1.-th*th),40.)*.8,spec=pow(max(0.,dot(n,H)),70.)*.35;
 vec3 R=reflect(-V,n),ref=(env(R,.4)+env(normalize(R+Tg*.18),.4)+env(normalize(R-Tg*.18),.4))/3.,met=vec3(.6,.62,.64)*(.85+.2*wear)*(ref*.9+vec3(1.,.97,.92)*(ani+spec)*1.3+.03);
 vec2 q=vp.xz-vec2(0.,-.05);float sd=length(vec2(q.x,q.y/1.08))-(1.08+(n2(vp.xz*2.6)-.5)*.3+(n2(vp.xz*6.)-.5)*.08);
 for(int i=0;i<6;i++){float fi=float(i),a=fi*1.13+h21(vec2(fi,2.))*.8,r=1.22+h21(vec2(fi,4.))*.28;sd=min(sd,length(vp.xz-vec2(cos(a),sin(a)*1.1)*r)-(.03+h21(vec2(fi,6.))*.06));}
 float aw=aaw(sd)+.002,pud=(1.-smoothstep(-aw,aw,sd))*step(vr,3.5),thk=clamp(-sd*5.,0.,1.),men=exp(min(sd,0.)*30.)*pud;vec2 rd=normalize(q+vec2(1e-4));
 float d=length(vp.xz),rr=d-RP.x*.8,rip=RP.y*sin(rr*50.)*exp(-RP.x*1.6)*exp(-rr*rr*30.);vec3 ln=normalize(vec3(0.,1.,0.)+vec3(rd.x,0.,rd.y)*(men*.7+rip*.35));
 vec2 w2=vp.xz*2.2;w2+=vec2(n2(w2*1.7+3.),n2(w2*1.7+9.))*1.6;float st=n2(w2*vec2(1.,4.)),msk=smoothstep(.5,.72,n2(vp.xz*1.4+17.)),gl=smoothstep(.56,.7,st)*msk*thk,core=smoothstep(.68,.8,st)*msk*thk,ld=max(0.,dot(ln,L));
 vec3 lc=vec3(.94,.92,.87)*(ld*.75+.3);lc=mix(lc,vec3(.98,.8,.78)*(ld*.75+.3),(1.-smoothstep(-.3,.25,length(q)-1.))*.3);
 lc=mix(lc,vec3(.62,.05,.07)*(ld*.7+.3),gl*.85);lc=mix(lc,vec3(.32,0.,.02),core*.7);lc=mix(met*.7,lc,smoothstep(0.,.45,thk)*.92+.08);
 float lfr=.03+.97*pow(1.-max(0.,dot(ln,V)),5.);lc+=vec3(1.)*(pow(max(0.,dot(ln,H)),500.)*5.+pow(max(0.,dot(ln,H)),60.)*.25)+env(reflect(-V,ln),.02)*(lfr*.9+.03);
 vec3 col=mix(met,lc,pud);float e=length(vec2(q.x,q.y/1.07)),ao=mix(.25,1.,smoothstep(.55,1.1,e));vec2 so=vp.xz-SH;float es=length(vec2(so.x/.95,so.y/1.02)),shd=mix(min(.9,.3+RP.z*2.),1.,smoothstep(.5-RP.z,1.25+RP.z*2.,es));
 col*=mix(ao,1.,.3*pud)*shd*mix(.55,1.,1.-smoothstep(.8,3.,length(vp.xz)));gl_FragColor=vec4(tm(col),vr>3.5?1.:mix(.88,.82,pud));}`),
 /* impulsions électriques à la surface du cortex : points lumineux et traits, déplacés avec le rebond */
 pp=prog(`attribute vec3 p;attribute vec4 c;attribute vec2 z;uniform mat4 M;uniform float PX,D;varying vec3 vc;${XF}
void main(){vec4 q=M*vec4(xf(p),1.);gl_Position=q;float df=clamp((D+1.2-q.w)/2.4,0.,1.),nf=smoothstep(.05,.28,q.w);vc=c.rgb*c.a*(.3+.7*df)*nf;gl_PointSize=clamp(z.x*PX/max(q.w,.05),1.,64.);}`,
 `precision mediump float;varying vec3 vc;void main(){vec2 d=gl_PointCoord-.5;float r=dot(d,d)*4.;if(r>1.)discard;gl_FragColor=vec4(vc*(exp(-r*3.2)-.04),1.);}`),
 lp=prog(`attribute vec3 p;attribute vec4 c;uniform mat4 M;uniform float D;varying vec3 vc;${XF}void main(){vec4 q=M*vec4(xf(p),1.);gl_Position=q;vc=c.rgb*c.a*(.3+.7*clamp((D+1.2-q.w)/2.4,0.,1.))*smoothstep(.05,.28,q.w);}`,
 `precision mediump float;varying vec3 vc;void main(){gl_FragColor=vec4(vc,1.);}`);
 dp=prog(`attribute vec3 p;attribute vec4 c;attribute float s;uniform mat4 M;uniform float PX;varying vec4 vc;void main(){vec4 q=M*vec4(p,1.);gl_Position=q;vc=c;gl_PointSize=clamp(s*2.*PX/max(q.w,.05),1.,96.);}`,
 `precision mediump float;varying vec4 vc;void main(){vec2 d=gl_PointCoord*2.-1.;float r=dot(d,d);if(r>1.)discard;vec3 n=vec3(d.x,-d.y,sqrt(1.-r)),L=normalize(vec3(.3,.85,.45));float df=max(0.,dot(n,L))*.75+.3,sp=pow(max(0.,dot(reflect(-L,n),vec3(0.,0.,1.))),50.)*1.3;vec3 c=vc.rgb*df+sp;c=c/(1.+c*.15);gl_FragColor=vec4(c,vc.a*(1.-smoothstep(.8,1.,r)));}`);
 const MS=brMesh(),buf=(t,d)=>{const b=gl.createBuffer();gl.bindBuffer(t,b);gl.bufferData(t,d,gl.STATIC_DRAW);return b};BRS=brBuild(MS);
 const U=(p,n)=>gl.getUniformLocation(p,n),A=(p,n)=>gl.getAttribLocation(p,n),X3=p=>({J:U(p,'J'),TY:U(p,'TY'),HB:U(p,'HB')});
 BRG={c,gl,bp,tp,pp,lp,dp,dd:new Float32Array(3000*8),ddb:gl.createBuffer(),ad:{p:A(dp,'p'),c:A(dp,'c'),s:A(dp,'s')},udM:U(dp,'M'),udP:U(dp,'PX'),tex:brTex(gl),vb:buf(gl.ARRAY_BUFFER,MS.V),ib:buf(gl.ELEMENT_ARRAY_BUFFER,MS.I),ni:MS.I.length,tb:buf(gl.ARRAY_BUFFER,MS.T),tib:buf(gl.ELEMENT_ARRAY_BUFFER,MS.TI),nti:MS.TI.length,
  db:gl.createBuffer(),lb:gl.createBuffer(),pd:new Float32Array(6000*9),ld:new Float32Array(9000*7),
  ab:{p:A(bp,'p'),n:A(bp,'n'),z:A(bp,'z')},at:{p:A(tp,'p'),n:A(tp,'n'),z:A(tp,'z')},ap:{p:A(pp,'p'),c:A(pp,'c'),z:A(pp,'z')},al:{p:A(lp,'p'),c:A(lp,'c')},
  ub:Object.assign({DR:U(bp,'DR'),M:U(bp,'M'),RF:U(bp,'RF'),T:U(bp,'T'),TW:U(bp,'TW'),ZC:U(bp,'ZC'),ZA:U(bp,'ZA'),CE:U(bp,'CE'),LP:U(bp,'LP')},X3(bp)),
  ut:{M:U(tp,'M'),CE:U(tp,'CE'),LP:U(tp,'LP'),T:U(tp,'T'),SH:U(tp,'SH'),NM:U(tp,'NM'),RP:U(tp,'RP')},up:Object.assign({M:U(pp,'M'),PX:U(pp,'PX'),D:U(pp,'D')},X3(pp)),ul:Object.assign({M:U(lp,'M'),D:U(lp,'D')},X3(lp))};
 gl.useProgram(bp);const zc=new Float32Array(30);BRZ.forEach((z,i)=>zc.set(z[3],i*3));gl.uniform3fv(BRG.ub.ZC,zc)}catch(e){try{console.warn('Cerveau 3D : WebGL indisponible',e)}catch(x){_ce(x)}BRG=false}return BRG}
/* impulsions : plus court chemin (poids un peu aléatoires pour varier) entre un neurone d'ancrage de chaque zone, lissé en courbe */
const BRP=[];let BRPC={};
function brPath(a,b,col,depth){const G=BRS;if(!G||a===b||BRP.length>=30)return;const key=a+'-'+b,nw=performance.now();if(BRPC[key]&&nw-BRPC[key]<140)return;BRPC[key]=nw;
 const pick=z=>{const l=[];G.NZ.forEach((q,i)=>{if(q===z)l.push(i)});return l[Math.floor(Math.random()*l.length)]},s=pick(a),t=pick(b),n=G.N.length,dist=new Float32Array(n).fill(1e9),prev=new Int32Array(n).fill(-1),done=new Uint8Array(n);dist[s]=0;
 for(let it=0;it<n;it++){let u=-1,bd=1e9;for(let i=0;i<n;i++)if(!done[i]&&dist[i]<bd){bd=dist[i];u=i}if(u<0||u===t)break;done[u]=1;for(const[v,w]of G.adj[u]){const nd=dist[u]+w*(.7+Math.random()*.6);if(nd<dist[v]){dist[v]=nd;prev[v]=u}}}
 const ids=[];if(prev[t]<0)ids.push(s,t);else for(let v=t;v>=0;v=prev[v])ids.unshift(v);const K=ids.map(i=>G.N[i]),S=7,pts=[],ni=[];
 for(let i=0;i<K.length-1;i++){const p0=K[Math.max(0,i-1)],p1=K[i],p2=K[i+1],p3=K[Math.min(K.length-1,i+2)];ni.push([pts.length/3,ids[i]]);for(let j=0;j<S;j++){const u=j/S,u2=u*u,u3=u2*u;for(let d=0;d<3;d++)pts.push(.5*(2*p1[d]+(-p0[d]+p2[d])*u+(2*p0[d]-5*p1[d]+4*p2[d]-p3[d])*u2+(-p0[d]+3*p1[d]-3*p2[d]+p3[d])*u3))}}
 const L=K[K.length-1];ni.push([pts.length/3,ids[ids.length-1]]);pts.push(L[0],L[1],L[2]);
 for(let i=0;i<pts.length;i+=3){const v=G.near([pts[i],pts[i+1],pts[i+2]]);if(v>=0){const q=G.surf(v,.018);pts[i]=q[0];pts[i+1]=q[1];pts[i+2]=q[2]}}
 BRP.push({p:new Float32Array(pts),ni,c:col||BREL[(a+b)%BREL.length],t:0,dur:.35+pts.length/3*.012,a,b,depth:depth||0,hit:0})}
function brFire(z,v){BRA[z]=Math.min(1,Math.max(BRA[z],v))}
function brLink(a,col,depth){const l=BRCN[a];brPath(a,l[Math.floor(Math.random()*l.length)],col,depth)}
/* caméra */
function brNrm(z){return z===7?v3.n([.9,.35,.5]):z===9?v3.n([.8,.2,-.6]):v3.n(v3.s(BRZ[z][2],[0,-.1,0]))}
function brOrbitFrom(E,T){const d=v3.s(E,T),r=Math.hypot(d[0],d[1],d[2])||1;BRC.tg=T.slice();BRC.gtg=T.slice();BRC.dist=BRC.gdist=r;BRC.yaw=BRC.gyaw=Math.atan2(d[0],d[2]);BRC.pitch=BRC.gpitch=Math.asin(Math.max(-1,Math.min(1,d[1]/r)));BRC.mode='orbit';BRC.seg=null}
function brSave(){try{localStorage.setItem('crayon.brain2',JSON.stringify(BRO))}catch(e){_ce(e)}brUI()}
function brManual(){BRC.idle=0;if(BRC.mode==='travel'){brOrbitFrom(BRC.E,BRC.T);BRO.tv=0;brSave();toast(tx('Traveling arrêté'),900)}}
function brDive(z){brManual();const n=brNrm(z),C=BRC;C.gtg=brZP(z).slice();let y=Math.atan2(n[0],n[2]);while(y-C.yaw>Math.PI)y-=6.283;while(y-C.yaw<-Math.PI)y+=6.283;C.gyaw=y;C.gpitch=Math.max(-.2,Math.min(1.2,Math.asin(n[1])+.15));C.gdist=z===7?.75:.95;C.idle=-6}
function brHome(){brManual();Object.assign(BRC,{gtg:[0,-.15,0],gdist:3.3,gpitch:.3})}
/* plans « Opening » : lents, la caméra s'approche ; [œil départ, œil arrivée, visée départ, visée arrivée] */
function brShot(k){const ty=BRTY,r=(a,b)=>a+Math.random()*(b-a),sg=Math.random()<.5?-1:1,sp=(a,p,d)=>[Math.sin(a)*Math.cos(p)*d,Math.sin(p)*d-.15,Math.cos(a)*Math.cos(p)*d],a=r(-.7,.7);
 return[()=>[sp(a,.55,3.7),sp(a+.12*sg,.42,2.45),[0,-.15,0],[0,-.08,0]],
  ()=>[[sg*2.3,ty+.13,r(.8,1.6)],[sg*1.35,ty+.1,r(1.2,1.7)],[0,-.25,0],[0,-.18,-.1]],
  ()=>[[r(-.3,.3),.95,1.2],[r(-.2,.2),.82,-.55],[0,.42,.35],[0,.38,-.9]],
  ()=>{const b=r(0,6.28);return[[Math.sin(b)*.35,2.7,Math.cos(b)*.35],[Math.sin(b+.7*sg)*.3,2.05,Math.cos(b+.7*sg)*.3],[0,-.1,0],[0,-.1,0]]},
  ()=>[[sg*2.2,-.05,r(.3,.9)],[sg*1.25,-.12,r(.2,.5)],[sg*.6,-.22,.12],[sg*.6,-.24,.1]],
  ()=>[[sg*1.3,-.28,-2.05],[-sg*.8,-.32,-1.85],[0,-.4,-.6],[0,-.38,-.6]],
  ()=>[[r(.3,.6)*sg,.32,2.25],[r(.1,.25)*sg,.24,1.5],[0,.08,.8],[0,.12,.85]],
  ()=>[[sg*1.7,.55,1.5],[sg*1.05,.32,.95],[0,0,0],[sg*.2,.05,.3]]][k]()}
function brNext(){const C=BRC,E0=C.E.slice(),T0=C.T.slice(),bt=60/Math.max(40,bpm||120);C.k++;
 if(BRO.tv===3){let k;if(C.sh<0)k=0;else do k=Math.floor(Math.random()*8);while(k===C.sh);C.sh=k;const[E1a,E1b,T1a,T1b]=brShot(k);C.seg={op:1,E0:E1a,E1:E1b,T0:T1a,T1:T1b,t:0,dur:Math.max(5,Math.min(10,bt*16))};if(C.k>1)C.cut=1;return}
 let z=-1,bv=-1;for(let i=0;i<10;i++){if(i===C.lz)continue;const v=BRA[i]+Math.random()*.4;if(v>bv){bv=v;z=i}}
 const wide=C.k%4===0;let T1,E1,n;if(wide){T1=[0,-.15,0];const a=Math.random()*6.283,p=.15+Math.random()*.5,d=2.6+Math.random()*.9;n=[Math.sin(a)*Math.cos(p),Math.sin(p),Math.cos(a)*Math.cos(p)];E1=v3.a(T1,v3.k(n,d))}
 else{C.lz=z;T1=brZP(z).slice();const b=brNrm(z);n=v3.n([b[0]+(Math.random()-.5)*.7,b[1]+(Math.random()-.5)*.4+.12,b[2]+(Math.random()-.5)*.7]);E1=v3.a(T1,v3.k(n,z===7?.6:.7+Math.random()*.4))}
 E1[1]=Math.max(E1[1],BRTY+.1);const curve=BRO.tv===1,dv=v3.s(E1,E0),len=Math.hypot(dv[0],dv[1],dv[2])||1;let P1,P2;
 if(curve){const sd=v3.k(v3.n(v3.x([0,1,0],dv)),Math.random()<.5?-1:1);P1=v3.a(E0,v3.a(v3.k(v3.n(E0),len*.25),v3.k(sd,len*.6)));P2=v3.a(E1,v3.a(v3.k(n,len*.65),[0,len*.15,0]))}
 else{const pr=v3.k(v3.n(v3.x(dv,[0,1,0])),len*.07);P1=v3.a(v3.l(E0,E1,1/3),pr);P2=v3.a(v3.l(E0,E1,2/3),pr)}
 C.seg={E0,T0,P1,P2,E1,T1,t:0,dur:Math.max(2.6,Math.min(8,bt*(curve?8:6))),hold:Math.max(1.5,Math.min(4,bt*4)),curve}}
function brCam(dt,now){const C=BRC;
 if(BRO.tv&&C.mode!=='travel'){C.mode='travel';C.seg=null;C.sh=-1}if(!BRO.tv&&C.mode==='travel')brOrbitFrom(C.E,C.T);
 if(C.mode==='travel'){if(!C.seg||(BRO.tv===3)!==!!C.seg.op)brNext();const S=C.seg;S.t+=dt;
  if(S.op){/* travelling lent, à peine accéléré, léger flottement de caméra portée ; on coupe au kick suivant une fois le plan fini */const u=Math.min(1.15,S.t/S.dur),e=u*.75+(u<1?u*u*(3-2*u):1)*.25,tt=performance.now()/1000,hh=[Math.sin(tt*.71)*.012,Math.sin(tt*.53+1)*.009,Math.sin(tt*.6+2)*.012];
   C.E=v3.a(v3.l(S.E0,S.E1,e),hh);C.T=v3.l(S.T0,S.T1,Math.min(1,e));if(S.t>S.dur&&(!playing||LKICK>(S.lk==null?(S.lk=LKICK):S.lk)||S.t>S.dur*1.15))brNext()}
  else if(S.t<=S.dur){const u=S.t/S.dur,e=S.curve?u*u*u*(u*(u*6-15)+10):u*.55+u*u*(3-2*u)*.45,m=1-e,
   E=[0,1,2].map(d=>m*m*m*S.E0[d]+3*m*m*e*S.P1[d]+3*m*e*e*S.P2[d]+e*e*e*S.E1[d]),ut=S.curve?Math.min(1,e*1.25):e;C.E=E;C.T=v3.l(S.T0,S.T1,ut*ut*(3-2*ut))}
  else{const a=(S.t-S.dur)*.16,r=v3.s(S.E1,S.T1),ca=Math.cos(a),sa=Math.sin(a);C.E=v3.a(S.T1,[r[0]*ca+r[2]*sa,r[1],-r[0]*sa+r[2]*ca]);C.T=S.T1.slice();if(S.t>S.dur+S.hold)brNext()}}
 else{C.idle+=dt;if(BRO.auto&&C.idle>4)C.gyaw+=dt*.14;const f=1-Math.exp(-dt*6),f2=1-Math.exp(-dt*2.6);C.yaw+=(C.gyaw-C.yaw)*f;C.pitch+=(C.gpitch-C.pitch)*f;C.dist+=(C.gdist-C.dist)*f2;C.tg=v3.l(C.tg,C.gtg,f2);
  const cp=Math.cos(C.pitch);C.T=C.tg.slice();C.E=v3.a(C.tg,v3.k([cp*Math.sin(C.yaw),Math.sin(C.pitch),cp*Math.cos(C.yaw)],C.dist))}
 C.E[1]=Math.max(C.E[1],BRTY+.05)}
/* gestes sur l'écran (seulement dans Lab › Visuels › Cerveau 3D) */
const BRT=new Map();let BRPD=0,BRLT=0;function brOn(){return mode==='lab'&&LABV==='vis'&&LVK==='brain'}
c.addEventListener('pointerdown',e=>{if(!brOn())return;BRT.set(e.pointerId,{x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,t:performance.now(),mv:0});if(BRT.size===2){const[a,b]=[...BRT.values()];BRPD=Math.hypot(a.x-b.x,a.y-b.y)}});
addEventListener('pointermove',e=>{const q=BRT.get(e.pointerId);if(!q||!brOn())return;const dx=e.clientX-q.x,dy=e.clientY-q.y;q.x=e.clientX;q.y=e.clientY;
 if(BRT.size===1){if(q.mv||Math.hypot(q.x-q.x0,q.y-q.y0)>7){q.mv=1;brManual();BRC.gyaw-=dx*.0085;BRC.gpitch=Math.max(-.15,Math.min(1.4,BRC.gpitch+dy*.0065))}}
 else if(BRT.size===2){q.mv=1;const[a,b]=[...BRT.values()],d=Math.hypot(a.x-b.x,a.y-b.y);if(BRPD>0&&d>0){brManual();BRC.gdist=Math.max(.3,Math.min(7,BRC.gdist*BRPD/d))}BRPD=d}});
const brUp=e=>{const q=BRT.get(e.pointerId);if(!q)return;BRT.delete(e.pointerId);if(BRT.size<2)BRPD=0;if(!brOn()||q.mv||BRT.size||performance.now()-q.t>320)return;
 let bz=-1,bd=48;if(BRC.M)BRZ.forEach((z,i)=>{const s=brProj(brZP(i));if(!s)return;const d=Math.hypot(s[0]-q.x,s[1]-q.y);if(d<bd){bd=d;bz=i}});
 if(bz>=0){brDive(bz);brFire(bz,1);brLink(bz);toast(tx(BRZ[bz][0])+' · '+tx(BRZ[bz][1]),900);BRLT=0}else{const nw=performance.now();if(nw-BRLT<380){brHome();BRLT=0}else BRLT=nw}};
addEventListener('pointerup',brUp);addEventListener('pointercancel',e=>{BRT.delete(e.pointerId);BRPD=0});
c.addEventListener('wheel',e=>{if(!brOn())return;e.preventDefault();brManual();BRC.gdist=Math.max(.3,Math.min(7,BRC.gdist*Math.exp(e.deltaY*.0012)))},{passive:false});
const brXf=p=>{const J=Math.max(-1,Math.min(1,BRC.j||0)),sy=1-J*.18,sx=1/Math.sqrt(Math.max(sy,.5));return[p[0]*sx,BRTY+(p[1]-BRTY)*sy+(BRC.hb||0),p[2]*sx]};
function brProj(p){const M=BRC.M;if(!M)return null;p=brXf(p);const x=M[0]*p[0]+M[4]*p[1]+M[8]*p[2]+M[12],y=M[1]*p[0]+M[5]*p[1]+M[9]*p[2]+M[13],w=M[3]*p[0]+M[7]*p[1]+M[11]*p[2]+M[15];if(w<.1)return null;return[(x/w*.5+.5)*W,(.5-y/w*.5)*H,w]}
/* barre caméra : orbite auto, mode caméra (libre / courbe / linéaire / opening), recentrer */
const BRTV=['Traveling arrêté','Traveling en courbe','Traveling linéaire','Opening série'];
function brUI(){let b=$('brbar');if(!b){b=document.createElement('div');b.id='brbar';[['auto',''],['tv',''],['home','⌂ '+tx('Recentrer')]].forEach(([k,n])=>{const x=document.createElement('button');x.dataset.k=k;x.textContent=n;x.onclick=()=>{if(k==='auto'){BRO.auto=BRO.auto?0:1;BRC.idle=5}else if(k==='tv'){BRO.tv=(BRO.tv+1)%4;if(!BRO.tv&&BRC.mode==='travel')brOrbitFrom(BRC.E,BRC.T);else if(BRO.tv){BRC.mode='orbit';BRC.seg=null}toast(tx(BRTV[BRO.tv]),900)}else brHome();brSave()};b.appendChild(x)});document.body.appendChild(b)}
 const[a,t]=b.children;a.textContent='⟲ '+tx('Orbite auto');a.classList.toggle('on',!!BRO.auto);t.textContent='🎥 '+(BRO.tv===3?tx('Opening série'):tx('Traveling')+(BRO.tv?' · '+tx(BRO.tv===1?'Courbe':'Linéaire'):''));t.classList.toggle('on',!!BRO.tv);return b}
let BRGR=null;function brGrain(){if(BRGR)return BRGR;const s=document.createElement('canvas');s.width=s.height=128;const x=s.getContext('2d'),d=x.createImageData(128,128);for(let i=0;i<d.data.length;i+=4){const v=Math.random()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}x.putImageData(d,0,0);return BRGR=s}
function lvBrain(g,w,h,now,kp,dt){const E=brGL(),X=BRC;dt=Math.min(.05,dt||.016);
 if(!E){g.fillStyle='#0b0b2a';g.fillRect(0,0,w,h);g.fillStyle='#cfd8ff';g.font='600 14px Inter,sans-serif';g.textAlign='center';g.fillText(tx('Ce visuel a besoin de WebGL'),w/2,h/2);return}
 const G=BRS,gl=E.gl,T=performance.now()/1000;
 /* activité : le spectre nourrit chaque zone en continu ; batterie et notes = impulsions + communications entre zones */
 let sp=new Float32Array(16),lv=0;try{sp=vSpec(16);for(let i=0;i<16;i++)lv+=sp[i];lv/=16}catch(e){_ce(e)}const av=(a,b)=>{let s=0;for(let i=a;i<=b;i++)s+=sp[i];return s/(b-a+1)};
 X.lv=(X.lv||0)+(lv-(X.lv||0))*Math.min(1,dt*.8);const tg=[lv*1.25,av(1,2)*.6,av(4,5)*.7,av(6,7)*.8,av(10,13)*1.2,av(3,4)*.75,lv*1.1,X.lv*1.6,0,.12+.08*Math.sin(T*2.2)],dk=Math.exp(-dt*3);
 for(let i=0;i<10;i++){BRA[i]=Math.max(BRA[i]*dk,tg[i]*.85);if(!playing)BRA[i]=Math.max(BRA[i],.06+.05*Math.sin(T*.8+i*1.7))}
 /* rebond en rythme : saut au kick, gravité, écrasement à l'atterrissage puis tremblement de gelée (ressort amorti), vaguelettes dans la flaque */
 X.jv=(X.jv||0)+(-(X.j||0)*240-(X.jv||0)*7)*dt;X.j=(X.j||0)+X.jv*dt;X.hv=(X.hv||0)-9.5*dt;X.hb=(X.hb||0)+X.hv*dt;if(X.hb<=0){if(X.hv<-.3){X.jv+=-X.hv*5;X.land=Math.min(1.5,-X.hv);X.rt=0;X.rs=Math.min(1,-X.hv*.8)}X.hb=0;X.hv=0}X.rt=(X.rt==null?9:X.rt)+dt;
 const hop=v=>{if(X.hb<.015){X.hv=v;X.jv-=v*4;X.jump=1;X.dr=Math.min(1,(X.dr||0)+.35)}};X.dr=Math.max(playing?.3:.15,(X.dr||0)*Math.exp(-dt*.35));if(!playing&&(X.ib=(X.ib||0)-dt)<=0){X.ib=1.6;hop(.5)}
 if(playing){if(LKICK>(X.lk||-9)&&LKICK<=now){X.lk=LKICK;hop(1.05+lv*.6);brFire(9,1);brFire(1,.8);brPath(9,X.kk=(X.kk|0)%2?1:8,[.55,.8,1])}
  if(LSNR>(X.ls||-9)&&LSNR<=now){X.ls=LSNR;X.jv+=2.2;brFire(8,1);brFire(2,.65);brLink(8,[0,.95,1])}
  if(LOTH>(X.lo||-9)&&LOTH<=now){X.lo=LOTH;brFire(3,.5);brFire(4,.45);if(Math.random()<.35)brPath(4,3,[.75,1,.15])}
  for(const n of LVN){if(n.t<=(X.ln||0)||n.t>now)continue;brFire(6,.95);brFire(5,.6);if(n.m!=null&&n.m>72)brFire(4,.5);const r=Math.random();brPath(r<.4?6:r<.7?5:7,r<.4?5:r<.7?0:6,r<.5?[1,.2,.9]:[0,.95,1])}X.ln=Math.max(X.ln||0,now)}
 else{X.it=(X.it||0)-dt;if(X.it<=0){X.it=.9+Math.random()*1.6;const z=Math.floor(Math.random()*10);brFire(z,.6);brLink(z)}}
 brCam(dt,now);
 /* résolution adaptée si l'appareil peine */X.f=(X.f||.016)*.95+dt*.05;X.q=X.q||.85;if(++X.fn>45||!X.fn){X.fn=1;if(X.f>.024&&X.q>.45)X.q-=.08;else if(X.f<.0185&&X.q<1)X.q=Math.min(1,X.q+.04)}
 const s=Math.min(2,dpr)*X.q,cw=Math.max(2,Math.round(w*s)),chh=Math.max(2,Math.round(h*s));if(E.c.width!==cw||E.c.height!==chh){E.c.width=cw;E.c.height=chh}
 const fov=w<h?.95:.8,M=brMul(brPer(fov,cw/chh,.04,30),brLook(X.E,X.T)),D=Math.hypot(X.E[0]-X.T[0],X.E[1]-X.T[1],X.E[2]-X.T[2]),PX=chh/(2*Math.tan(fov/2));X.M=M;
 const LP=[.7,3,1.3],Ln0=v3.n(LP),HB=X.hb||0,J=Math.max(-1,Math.min(1,X.j||0)),SH=[-Ln0[0]/Ln0[1]*(.38+HB),-Ln0[2]/Ln0[1]*(.38+HB)];
 gl.viewport(0,0,cw,chh);gl.clearColor(.018,.02,.024,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.disable(gl.BLEND);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.depthMask(true);
 const mesh=(vb,ib,at,cnt)=>{gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.enableVertexAttribArray(at.p);gl.vertexAttribPointer(at.p,3,gl.FLOAT,false,32,0);gl.enableVertexAttribArray(at.n);gl.vertexAttribPointer(at.n,3,gl.FLOAT,false,32,12);gl.enableVertexAttribArray(at.z);gl.vertexAttribPointer(at.z,2,gl.FLOAT,false,32,24);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.drawElements(gl.TRIANGLES,cnt,gl.UNSIGNED_SHORT,0);gl.disableVertexAttribArray(at.p);gl.disableVertexAttribArray(at.n);gl.disableVertexAttribArray(at.z)},
  xfU=u=>{gl.uniform1f(u.J,J);gl.uniform1f(u.TY,BRTY);gl.uniform1f(u.HB,HB)};
 const ub=E.ub;gl.useProgram(E.bp);gl.uniformMatrix4fv(ub.M,false,M);gl.uniform3fv(ub.CE,X.E);gl.uniform3fv(ub.LP,LP);gl.uniform1f(ub.T,T%1000);gl.uniform1f(ub.TW,T%1000);xfU(ub);gl.uniform1fv(ub.ZA,BRA);gl.uniform1f(ub.DR,X.dr||0);
 /* 1. reflet du cerveau sous le plateau ; 2. plateau + flaque (laissent passer un peu le reflet) ; 3. cerveau opaque */
 gl.enable(gl.CULL_FACE);gl.cullFace(gl.BACK);gl.frontFace(gl.CW);gl.uniform1f(ub.RF,-1);mesh(E.vb,E.ib,E.ab,E.ni);gl.frontFace(gl.CCW);gl.clear(gl.DEPTH_BUFFER_BIT);gl.disable(gl.CULL_FACE);
 const ut=E.ut;gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.useProgram(E.tp);gl.uniformMatrix4fv(ut.M,false,M);gl.uniform3fv(ut.CE,X.E);gl.uniform3fv(ut.LP,LP);gl.uniform1f(ut.T,T%1000);gl.uniform2f(ut.SH,SH[0],SH[1]);
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,E.tex);gl.uniform1i(ut.NM,0);gl.uniform3f(ut.RP,X.rt==null?9:X.rt,X.rs||0,HB);mesh(E.tb,E.tib,E.at,E.nti);
 gl.disable(gl.BLEND);gl.useProgram(E.bp);gl.uniform1f(ub.RF,1);gl.enable(gl.CULL_FACE);mesh(E.vb,E.ib,E.ab,E.ni);gl.disable(gl.CULL_FACE);
 {const nd=brDrip(X,dt,E);if(nd){const a=E.ad;gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.useProgram(E.dp);gl.uniformMatrix4fv(E.udM,false,M);gl.uniform1f(E.udP,PX);gl.bindBuffer(gl.ARRAY_BUFFER,E.ddb);gl.bufferData(gl.ARRAY_BUFFER,E.dd.subarray(0,nd*8),gl.DYNAMIC_DRAW);
  gl.enableVertexAttribArray(a.p);gl.vertexAttribPointer(a.p,3,gl.FLOAT,false,32,0);gl.enableVertexAttribArray(a.c);gl.vertexAttribPointer(a.c,4,gl.FLOAT,false,32,12);gl.enableVertexAttribArray(a.s);gl.vertexAttribPointer(a.s,1,gl.FLOAT,false,32,28);gl.drawArrays(gl.POINTS,0,nd);gl.disableVertexAttribArray(a.p);gl.disableVertexAttribArray(a.c);gl.disableVertexAttribArray(a.s);gl.disable(gl.BLEND)}}
 /* 4. impulsions électriques qui courent sur le cortex (tête qui avance, traînée qui crépite) et neurones traversés */
 const pd=E.pd,ld=E.ld;let np=0,nl=0;const P=(x,y,z,r,g2,b,a,sz)=>{if(np>=6000)return;pd.set([x,y,z,r,g2,b,a,sz,-1],np*9);np++},Ln=(a,b,r,g2,bb,al)=>{if(nl>=8998)return;ld.set([a[0],a[1],a[2],r,g2,bb,al,b[0],b[1],b[2],r,g2,bb,al],nl*7);nl+=2};
 for(let i=0;i<G.glow.length;i++)G.glow[i]*=Math.exp(-dt*2.5);
 for(let k=BRP.length-1;k>=0;k--){const Q=BRP[k];Q.t+=dt;const n=Q.p.length/3,hd=Q.t/Q.dur*(n-1),fade=Q.t>Q.dur?Math.max(0,1-(Q.t-Q.dur)/1.1):1;if(fade<=0){BRP.splice(k,1);continue}
  for(const[si,nid]of Q.ni)if(si<=hd)G.glow[nid]=Math.max(G.glow[nid],fade);
  if(!Q.hit&&hd>=n-1){Q.hit=1;brFire(Q.b,.75);if(Q.depth<2&&Math.random()<.4)brLink(Q.b,Q.c,Q.depth+1)}
  const[cr,cg,cb]=Q.c;let pv=null;for(let i=0;i<n;i++){const dd=hd-i,I=dd<0?0:Math.exp(-dd*.22)*.9*fade+.18*fade;if(I<=.01){pv=null;continue}
   const j=dd<6?.007:0,x=Q.p[i*3]+(Math.random()-.5)*j,y=Q.p[i*3+1]+(Math.random()-.5)*j,z=Q.p[i*3+2]+(Math.random()-.5)*j,wt=Math.pow(Math.min(1,I),3);
   P(x,y,z,cr+(1-cr)*wt,cg+(1-cg)*wt,cb+(1-cb)*wt,Math.min(1,I*1.1),.022+.02*I);const cur=[x,y,z];if(pv)Ln(pv,cur,cr+(1-cr)*wt*.6,cg+(1-cg)*wt*.6,cb+(1-cb)*wt*.6,Math.min(1,I*1.4));pv=cur}
  if(Q.t<Q.dur){const i=Math.min(n-1,Math.floor(hd)),x=Q.p[i*3],y=Q.p[i*3+1],z=Q.p[i*3+2];P(x,y,z,cr*.7+.3,cg*.7+.3,cb*.7+.3,1,.13);P(x,y,z,1,1,1,1,.045)}}
 G.N.forEach((p,i)=>{const gw=G.glow[i];if(gw>.03)P(p[0],p[1],p[2],.4+.6*gw,.6+.4*gw,1,gw*.9,.016*(1+gw*1.6))});
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.depthMask(false);
 const al=E.al;if(nl){gl.useProgram(E.lp);gl.uniformMatrix4fv(E.ul.M,false,M);gl.uniform1f(E.ul.D,D);xfU(E.ul);gl.bindBuffer(gl.ARRAY_BUFFER,E.lb);gl.bufferData(gl.ARRAY_BUFFER,ld.subarray(0,nl*7),gl.DYNAMIC_DRAW);
  gl.enableVertexAttribArray(al.p);gl.vertexAttribPointer(al.p,3,gl.FLOAT,false,28,0);gl.enableVertexAttribArray(al.c);gl.vertexAttribPointer(al.c,4,gl.FLOAT,false,28,12);gl.drawArrays(gl.LINES,0,nl);gl.disableVertexAttribArray(al.p);gl.disableVertexAttribArray(al.c)}
 if(np){const ap=E.ap;gl.useProgram(E.pp);gl.uniformMatrix4fv(E.up.M,false,M);gl.uniform1f(E.up.PX,PX);gl.uniform1f(E.up.D,D);xfU(E.up);gl.bindBuffer(gl.ARRAY_BUFFER,E.db);gl.bufferData(gl.ARRAY_BUFFER,pd.subarray(0,np*9),gl.DYNAMIC_DRAW);
  gl.enableVertexAttribArray(ap.p);gl.vertexAttribPointer(ap.p,3,gl.FLOAT,false,36,0);gl.enableVertexAttribArray(ap.c);gl.vertexAttribPointer(ap.c,4,gl.FLOAT,false,36,12);gl.enableVertexAttribArray(ap.z);gl.vertexAttribPointer(ap.z,2,gl.FLOAT,false,36,28);gl.drawArrays(gl.POINTS,0,np);
  gl.disableVertexAttribArray(ap.p);gl.disableVertexAttribArray(ap.c);gl.disableVertexAttribArray(ap.z)}
 gl.depthMask(true);
 g.save();g.imageSmoothingEnabled=true;g.drawImage(E.c,0,0,w,h);
 /* étiquettes : seulement les zones allumées (et toutes, discrètes, en caméra libre) */g.textAlign='center';g.textBaseline='middle';const lb0=X.mode==='orbit'?.3:0;
 BRZ.forEach((z,i)=>{const q=brProj(brZP(i));if(!q||q[0]<-40||q[0]>w+40||q[1]<-20||q[1]>h+20)return;const a=BRA[i],al2=Math.min(1,Math.max(lb0,(a-.3)*1.8))*Math.min(1,Math.max(0,(q[2]-.25)/.4)),sc=Math.max(.8,Math.min(1.4,2.4/q[2])),col='rgb('+z[3].map(v=>Math.round(v*255)).join(',')+')';if(al2<=.02)return;
  g.globalAlpha=al2;g.fillStyle=col;g.shadowColor=col;g.shadowBlur=8*a;g.beginPath();g.arc(q[0],q[1],2+a*2.5,0,6.283);g.fill();g.shadowBlur=0;
  g.font='700 '+Math.round(10*sc)+'px Inter,sans-serif';g.fillStyle='#fff';g.fillText(tx(z[0]),q[0],q[1]-11*sc);g.font='500 '+Math.round(9*sc)+'px Inter,sans-serif';g.fillStyle=col;g.fillText(tx(z[1]),q[0],q[1]+11*sc)});
 /* image de cinéma : grain, vignettage, fondu au noir entre deux plans */g.globalAlpha=.05;g.globalCompositeOperation='overlay';const gp=g.createPattern(brGrain(),'repeat');g.translate(Math.random()*128,Math.random()*128);g.fillStyle=gp;g.fillRect(-128,-128,w+256,h+256);g.setTransform(dpr,0,0,dpr,0,0);g.globalCompositeOperation='source-over';
 g.globalAlpha=1;const vg=g.createRadialGradient(w/2,h/2,Math.min(w,h)*.3,w/2,h/2,Math.max(w,h)*.75);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.6)');g.fillStyle=vg;g.fillRect(0,0,w,h);
 if(X.cut>0){g.fillStyle='rgba(0,0,0,'+Math.min(1,X.cut*1.4)+')';g.fillRect(0,0,w,h);X.cut=Math.max(0,X.cut-dt*3.2)}g.restore()}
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
function lvMode(){lvUI();try{pageSave()}catch(e){_ce(e)}const inLab=mode==='lab'||mode==='balls',v=mode==='lab'&&(LABV==='vis'||LABV==='yt');try{ytSync()}catch(e){_ce(e)}$('labseg').style.display='none';[...$('labseg').children].forEach(b=>b.classList.toggle('on',mode==='balls'?b.dataset.k==='balls':b.dataset.k===LABV));LVBAR.style.display=v?'flex':'none';[...LVBAR.querySelector('.lvch').children].forEach(b=>{b.classList.toggle('on',LABV==='yt'?b.dataset.k==='yt':b.dataset.k===LVK);if(b.dataset.k==='wf3d')b.textContent=LV3N[LV3]+(LVK==='wf3d'?' ↻':'')});document.body.classList.toggle('labvis',v);document.body.classList.toggle('inlab',mode==='lab');$('lvrecB').style.display=v&&LABV!=='yt'?'':'none';brUI().style.display=v&&LABV!=='yt'&&LVK==='brain'?'flex':'none';document.body.classList.toggle('labm',inLab);if(mode==='lab'){$('labv').style.display=v?'none':'block';$('labp').style.display=v?'none':'flex'}}
