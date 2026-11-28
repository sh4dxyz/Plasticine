/* ---------- Lab · Visuels : plein écran, réactifs à la musique, à enregistrer en vidéo pour les réseaux ---------- */
const INKS={};function inkSpr(c){let s=INKS[c];if(s)return s;s=document.createElement('canvas');s.width=s.height=32;const x=s.getContext('2d'),gr=x.createRadialGradient(16,16,0,16,16,16);gr.addColorStop(0,c);gr.addColorStop(.35,c);gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,0,32,32);if(Object.keys(INKS).length>40)for(const k in INKS)delete INKS[k];return INKS[c]=s}
let LVPS=null,LABV='vis',LVK='orb',LVBAR=null,LKICK=-9,LSNR=-9,LSPS=null,LVR=[],LVP=[],LVLF=0,LVREC=null;try{const v=localStorage.getItem('crayon.labvis');if(v)LVK=v}catch(e){_ce(e)}
const LVST=[['orb','Orbe'],['bars','Cercle'],['wf3d','Spectre 3D'],['wave','Ondes'],['roue','Relique'],['vortex','Vortex'],['tetris','Tetris']],_lv0=0;try{if(LVK==='ridge')LVK='wf3d';if(LVK==='tunnel')LVK='orb';if(!LVST.some(x=>x[0]===LVK))LVK='orb'}catch(e){_ce(e)}
const LVN=[];function lvNote(t,c,y,x,m){if(LVN.length>240)LVN.splice(0,LVN.length-240);LVN.push({t,c,y,x,m})}
let LOTH=0;function lvKick(r,t){if(r===0)LKICK=Math.max(LKICK,t);else if(r===1||r===4)LSNR=Math.max(LSNR,t);else LOTH=Math.max(LOTH,t)}
function lvSpec(N){const sp=vSpec(N);if(!LSPS||LSPS.length!==N)LSPS=new Float32Array(N);for(let i=0;i<N;i++){const a=sp[i]>LSPS[i]?.55:.12;LSPS[i]+=(sp[i]-LSPS[i])*a}return LSPS}
let LVOFF=null;function lvOff(){const cw=Math.round(W*dpr),chh=Math.round(H*dpr);if(!LVOFF||LVOFF.width!==cw||LVOFF.height!==chh){LVOFF=document.createElement('canvas');LVOFF.width=cw;LVOFF.height=chh;const o=LVOFF.getContext('2d');o.fillStyle='#08070f';o.fillRect(0,0,cw,chh)}return LVOFF.getContext('2d')}
/* Tetris pixel art (esprit Mega Drive) : les pièces tombent au rythme, une petite IA les place pour compléter des lignes, qui clignotent et explosent avec un tremblement */
const TTP=[[[0,0],[1,0],[2,0],[3,0]],[[0,0],[1,0],[0,1],[1,1]],[[1,0],[0,1],[1,1],[2,1]],[[1,0],[2,0],[0,1],[1,1]],[[0,0],[1,0],[1,1],[2,1]],[[0,0],[0,1],[1,1],[2,1]],[[2,0],[0,1],[1,1],[2,1]]],TTC=['#20d8ff','#ffd400','#c040ff','#30e060','#ff3a3a','#3a6bff','#ff9a20'];
let TT=null;const TTS={};
function ttRot(c,r){let q=c.map(p=>p.slice());for(let k=0;k<r;k++)q=q.map(([x,y])=>[-y,x]);const mx=Math.min(...q.map(p=>p[0])),my=Math.min(...q.map(p=>p[1]));return q.map(([x,y])=>[x-mx,y-my])}
function ttFits(G,c,x,y){return c.every(([a,b])=>{const X=x+a,Y=y+b;return X>=0&&X<10&&Y<20&&(Y<0||!G[Y][X])})}
function ttPlan(G,t){let best=null,top0=20;for(let y=0;y<20&&top0===20;y++)if(G[y].some(v=>v))top0=y;/* pile haute (plus de 11 lignes) : le joueur se concentre et vise les lignes pour redescendre */const pk=top0<9;for(let r=0;r<4;r++){const c=ttRot(TTP[t],r),wd=Math.max(...c.map(p=>p[0]))+1;for(let x=0;x<=10-wd;x++){let y=-2;while(ttFits(G,c,x,y+1))y++;if(!ttFits(G,c,x,y))continue;const H2=G.map(r2=>r2.slice());c.forEach(([a,b])=>{if(y+b>=0)H2[y+b][x+a]=1});let lines=0,holes=0,agg=0,bump=0,prev=-1;H2.forEach(r2=>{if(r2.every(v=>v))lines++});for(let cx=0;cx<10;cx++){let top=20;for(let cy=0;cy<20;cy++)if(H2[cy][cx]){top=cy;break}const hh=20-top;agg+=hh;if(prev>=0)bump+=Math.abs(hh-prev);prev=hh;for(let cy=top+1;cy<20;cy++)if(!H2[cy][cx])holes++}
  /* joueur moins parfait : il ne cherche plus les lignes et hésite un peu (lignes complètes moins fréquentes) *//* joueur moins parfait : il ne cherche plus les lignes et hésite un peu (lignes complètes moins fréquentes) */const sc=pk?lines*.9-agg*.51-holes*.45-bump*.2+Math.random()*.1:lines*.15-agg*.51-holes*.38-bump*.18+Math.random()*1.1;if(!best||sc>best.sc)best={r,x,sc}}}return best||{r:0,x:3}}
function ttSprite(col){if(TTS[col])return TTS[col];const c=document.createElement('canvas');c.width=c.height=8;const x=c.getContext('2d'),sh=(hx,d)=>{const n=parseInt(hx.slice(1),16),f=v=>Math.max(0,Math.min(255,Math.round(v+d*255)));return 'rgb('+f(n>>16)+','+f((n>>8)&255)+','+f(n&255)+')'};
 x.fillStyle=sh(col,-.42);x.fillRect(0,0,8,8);x.fillStyle=col;x.fillRect(1,1,6,6);x.fillStyle=sh(col,.32);x.fillRect(1,1,6,1);x.fillRect(1,1,1,6);x.fillStyle='#fff';x.fillRect(2,2,1,1);x.fillStyle=sh(col,-.2);for(let yy=4;yy<7;yy++)for(let xx=2;xx<7;xx++)if((xx+yy)%2===0)x.fillRect(xx,yy,1,1);x.fillStyle=sh(col,-.3);x.fillRect(1,6,6,1);x.fillRect(6,1,1,6);return TTS[col]=c}
let TTBG=null;function ttBg(){if(TTBG)return TTBG;const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),B=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]];for(let yy=0;yy<64;yy++)for(let xx=0;xx<64;xx++){const v=yy/64*16;x.fillStyle=v>B[yy%4][xx%4]?'#1a1550':'#0c0a2a';x.fillRect(xx,yy,1,1)}return TTBG=c}
/* police pixel 3×5 (Tetris) */
const TTF={G:'011100101101011',A:'010101111101101',B:'110101110101110',C:'011100100100011',D:'110101101101110',E:'111100110100111',F:'111100110100100',H:'101101111101101',I:'111010010010111',L:'100100100100111',N:'110101101101101',O:'010101101101010',P:'110101110100100',R:'110101110101101',S:'011100010001110',T:'111010010010010',W:'101101101111101',X:'101101010101101',Y:'101101010010010','!':'010010010000010','0':'111101101101111','1':'010110010010111','2':'110001010100111','3':'110001010001110','4':'101101111001001','5':'111100110001110','6':'011100111101111','7':'111001010010010','8':'111101111101111','9':'111101111001110',' ':'000000000000000'};
function ttText(g,s,x,y,u,col,flat){let cx=x;for(const ch of String(s).toUpperCase()){const m=TTF[ch]||TTF[' '];for(let k=0;k<15;k++)if(m[k]==='1'){const X=cx+(k%3)*u,Y=y+Math.floor(k/3)*u;if(!flat){g.fillStyle='#000';g.fillRect(X+u,Y+u,u,u)}g.fillStyle=col;g.fillRect(X,Y,u,u)}cx+=4*u}}
/* Docteur du Tetris : sprite pixel art ombré, généré par formes + rampes de couleurs, contour sélectif */
const DW=32,DH=52,DCACHE=new Map();
const DR={k:'#120a20',hair:['#0b1f5c','#1c4fc4','#3d93ff','#9fe0ff'],skin:['#7a2f24','#c0623f','#eea06e','#ffd3a6'],skinR:['#6e1418','#b83a32','#f0705a','#ffb09a'],skinR2:['#5a0a12','#a82028','#e84a42','#ff8a78'],
 coat:['#5a6088','#9aa2c4','#dde2f2','#ffffff'],shirt:['#120e22','#241d40','#3a3060'],tie:['#7a0e2a','#d8203f','#ff5a74'],glove:['#0f3a1e','#1f7a34','#46c050','#a6f08a'],pant:['#100c26','#221c4a','#363070'],shoe:['#1a0a04','#4a2410','#7a4a24','#b07a4a'],
 lens:'#06040c',rim:['#24203a','#4a4670'],glint:'#8fe8ff',mouth:'#2a060e',teeth:['#c8b89a','#fff6e6'],gold:'#ffcc33',lip:'#8a2836',brow:'#0b1f5c',steam:['#c8d0f0','#ffffff']};
const BY=[[0,2],[3,1]];
function docSprite(o){/* o : {arm:0|1|2, face:'calm'|'oh'|'shout', red:0|1|2, hf:0|1, legA, legB, bob, hs} */
 const G=new Array(DW*DH).fill(null),M=new Array(DW*DH).fill(null),set=(x,y,c,m)=>{if(!c)return;x=Math.round(x);y=Math.round(y)+3+(m==='pant'||m==='shoe'?0:(o.bob||0));if(x<0||y<0||x>=DW||y>=DH)return;G[y*DW+x]=c;M[y*DW+x]=m||'x'},get=(x,y)=>x<0||y<0||x>=DW||y>=DH?null:G[y*DW+x],mat=(x,y)=>x<0||y<0||x>=DW||y>=DH?null:M[y*DW+x];
 const shade=(R,x,y,nx,ny,bias,dz)=>{let i=.55-.5*(nx*.55+ny*.8)+(bias||0);const r2=nx*nx+ny*ny;if(r2>.72)i-=.18;i+=(BY[y&1][x&1]-1.5)*(dz==null?.05:dz);const n=R.length;return R[Math.max(0,Math.min(n-1,Math.floor(i*n)))]};
 const SK=o.red===2?DR.skinR2:o.red?DR.skinR:DR.skin,bob=o.bob||0;
 /* jambes */const leg=(lx,l,sd)=>{const bb=o.bob||0;for(let y=40+bb;y<47;y++){const kn=bb&&y>=42&&y<=45?sd*(bb>1&&y>=43&&y<=44?2:1):0;for(let x=lx;x<lx+4;x++){const t=(x-lx)/3;set(x+kn,y-l,DR.pant[t<.34?2:t<.7?1:0],'pant')}}for(let x=lx-1;x<lx+5;x++){set(x,47-l,DR.shoe[x<lx+1?3:x<lx+3?2:1],'shoe');set(x,48-l,DR.shoe[x<lx+2?1:0],'shoe')}};const st=o.arm===3?2:0;leg(11-st,o.legA||0,-1);leg(17+st,o.legB||0,1);
 /* blouse : trapèze, éclairée à gauche, plis */for(let y=27;y<41;y++){const hw=6+Math.min(3,(y-27)*.35);for(let x=Math.ceil(16-hw);x<=Math.floor(15+hw);x++){const nx=(x-15.5)/hw,ny=(y-33)/9;let c=shade(DR.coat,x,y,nx,ny*.3,.12,0);if((x===13&&y>33)||(x===19&&y>35))c=DR.coat[1];set(x,y+bob*0,c,'coat')}}
 /* chemise sombre en V + cravate rouge */for(let y=27;y<35;y++){const w=Math.max(0,3-(y-27)*.45);for(let x=Math.round(15.5-w);x<=Math.round(15.5+w);x++)set(x,y,DR.shirt[1],'shirt')}for(let y=28;y<36;y++){const w=y<30?0:y<34?1:0;for(let x=15-w;x<=16+w;x++)set(x,y,DR.tie[x<16?2:x===16?1:0],'tie')}set(15,36,DR.tie[0],'tie');set(16,36,DR.tie[0],'tie');
 /* col blanc */set(13,27,DR.coat[3],'coat');set(14,28,DR.coat[2],'coat');set(18,27,DR.coat[2],'coat');set(17,28,DR.coat[1],'coat');/* revers de la blouse */for(let y=27;y<33;y++){set(12+Math.round((y-27)*.5),y,DR.coat[1],'coat');set(19-Math.round((y-27)*.5),y,DR.coat[0],'coat')}
 /* poche + stylos */for(let x=18;x<21;x++)set(x,31,DR.coat[1],'coat');set(19,30,'#ff5a74','coat');set(20,30,'#3d93ff','coat');
 /* bras */const arm=(sx,dir)=>{const P=[[[sx+dir*1,34],[sx+dir*1,38]],[[sx+dir*4,31],[sx+dir*7,31]],[[sx+dir*4,22],[sx+dir*6,13]],dir<0?[[sx-4,32],[sx+2,29+(o.fo||0)]]:[[sx+4,33],[sx-2,28-(o.pk||0)*2+(o.fo||0)]]][o.arm],hs=o.hs?dir:0,[el,hd]=P,hx=hd[0]+hs,hy=hd[1];
  const seg=(a,b,w)=>{const n=Math.max(Math.abs(b[0]-a[0]),Math.abs(b[1]-a[1]),1);for(let i=0;i<=n;i++){const f=i/n,x=a[0]+(b[0]-a[0])*f,y=a[1]+(b[1]-a[1])*f;for(let q=0;q<w;q++){const dx=Math.abs(b[1]-a[1])>=Math.abs(b[0]-a[0])?q-(w>>1):0,dy=dx?0:q-(w>>1);set(x+dx,y+dy,DR.coat[dir<0?(q===0?3:2):(q===w-1?0:1)],'coat')}}};
  seg([sx,28],el,3);seg(el,[hx,hy+2],3);/* gant vert brillant */for(let y=-1;y<3;y++)for(let x=-1;x<2;x++){const nx=x/1.5,ny=(y-1)/2;set(hx+x,hy+y,shade(DR.glove,hx+x,hy+y,nx,ny,.05),'glove')}set(hx-dir*1,hy-1,DR.glove[3],'glove');set(hx,hy+3,DR.glove[1],'glove');set(hx-1,hy+3,DR.glove[0],'glove');set(hx+1,hy+3,DR.glove[0],'glove')};
 arm(10,-1);arm(21,1);
 /* cou */for(let y=25;y<28;y++)for(let x=14;x<18;x++)set(x,y,SK[x<15?1:0],'skin');
 /* tête : crâne ovale, menton pointu, ombrée */const cx=16,cy=15;for(let y=6;y<27;y++)for(let x=6;x<27;x++){const up=y<cy,ry=up?8.5:10.5,rx=up?7.6:Math.max(3.2,7.6-(y-cy)*.42),nx=(x+.5-cx)/rx,ny=(y+.5-cy)/ry;if(nx*nx+ny*ny<=1)set(x,y,shade(SK,x,y,nx,ny,.16),'skin')}
 /* oreilles */[[7,-1],[24,1]].forEach(([ex,d])=>{for(let y=13;y<18;y++){set(ex,y,SK[d<0?2:1],'skin');set(ex+d,y,y>13&&y<17?SK[d<0?1:0]:null,'skin')}set(ex,15,SK[0],'skin')});
 /* pommettes creusées + nez */[10,21].forEach(x=>{set(x,18,SK[1],'skin');set(x+(x<16?1:-1),19,SK[1],'skin')});set(16,15,SK[3],'skin');set(16,16,SK[2],'skin');set(17,17,SK[1],'skin');set(16,17,SK[0],'skin');set(15,17,SK[1],'skin');
 /* cheveux en pétard : calotte + pointes, ombrées par pointe */const H=DR.hair,hf=o.hf?1:0;for(let y=4;y<11;y++)for(let x=7;x<26;x++){const nx=(x+.5-cx)/9,ny=(y+.5-9)/5;if(nx*nx+ny*ny<=1&&y<(10-Math.abs(x-16)*.12+(Math.abs(x-16)<2?1:0)))set(x,y,shade(H,x,y,nx,ny,.08),'hair')}
 const tri=(ax,ay,bx2,by2,tx,ty)=>{const x0=Math.floor(Math.min(ax,bx2,tx)),x1=Math.ceil(Math.max(ax,bx2,tx)),y0=Math.floor(Math.min(ay,by2,ty)),y1=Math.ceil(Math.max(ay,by2,ty)),mx=(ax+bx2)/2,my=(ay+by2)/2,s2=(px,py,qx,qy,rx2,ry2)=>(px-rx2)*(qy-ry2)-(qx-rx2)*(py-ry2);
   for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const px=x+.5,py=y+.5,d1=s2(px,py,ax,ay,bx2,by2),d2=s2(px,py,bx2,by2,tx,ty),d3=s2(px,py,tx,ty,ax,ay);if((d1<0||d2<0||d3<0)&&(d1>0||d2>0||d3>0))continue;const side=(tx-mx)*(py-my)-(ty-my)*(px-mx),f=Math.hypot(px-mx,py-my)/Math.hypot(tx-mx,ty-my);set(x,y,H[side>0?(f>.6?3:2):(f>.7?2:1)],'hair')}};
  const sp=[[8,12,12,8,1+hf,4],[10,9,14,7,6,-1-hf],[13,7,17,6,13-hf,-3],[16,6,20,7,21+hf,-2],[19,8,23,9,27,0+hf],[21,11,24,14,30-hf,9],[8,14,10,10,2,10+hf]];sp.forEach(q=>tri(...q));
 /* sourcils méchants (en pointe vers le nez) */for(let i=0;i<5;i++){set(9+i,10+Math.floor(i/2),DR.brow,'brow');set(22-i,10+Math.floor(i/2),DR.brow,'brow');if(i>1){set(9+i,11+Math.floor(i/2),DR.hair[1],'brow');set(22-i,11+Math.floor(i/2),DR.hair[1],'brow')}}
 if(o.face==='oh'){for(let i=0;i<5;i++){set(9+i,9,DR.brow,'brow');set(22-i,9,DR.brow,'brow')}}
 /* lunettes noires trapèze + monture + reflet */const lens=(x0,d)=>{for(let y=12;y<16;y++)for(let x=0;x<6;x++){if(y===15&&(d<0?x===0:x===5))continue;set(x0+x,y,DR.lens,'lens')}for(let x=0;x<6;x++)set(x0+x,12,DR.rim[1],'lens');set(x0+(d<0?1:4),13,DR.glint,'glint');set(x0+(d<0?2:3),14,DR.rim[0],'glint')};lens(9,-1);lens(17,1);set(15,13,DR.rim[1],'lens');set(16,13,DR.rim[1],'lens');set(8,13,DR.rim[0],'lens');set(23,13,DR.rim[0],'lens');
 /* bouche */if(o.face==='calm'){/* grand sourire en croissant, coins relevés (air méchant), dents serrées, une dent en or */const cr=[[10,18],[11,19],[12,20],[13,20],[14,21],[15,21],[16,21],[17,21],[18,20],[19,20],[20,19],[21,18]];cr.forEach(([x,y])=>{set(x,y,DR.mouth,'mouth')});for(const[x,y]of cr.slice(1,-1))set(x,y-1,x===18?DR.gold:DR.teeth[x&1],'teeth');set(13,19,DR.teeth[1],'teeth');set(18,19,DR.gold,'teeth');for(let x=12;x<20;x++)set(x,x<14||x>17?21:22,SK[1],'skin');set(9,17,SK[1],'skin');set(22,17,SK[1],'skin')}
 else if(o.face==='oh'){for(let y=19;y<23;y++)for(let x=14;x<18;x++)set(x,y,(y===19||y===22)&&(x===14||x===17)?null:DR.mouth,'mouth');set(15,19,DR.teeth[1],'teeth');set(16,19,DR.teeth[1],'teeth')}
 else{/* hurlement : grande bouche, dents du haut et du bas, langue */for(let y=19;y<24;y++){const w=y===19?4:y<23?5:3;for(let x=16-w;x<16+w;x++)set(x,y,DR.mouth,'mouth')}for(let x=12;x<20;x++){set(x,19,x===17?DR.gold:DR.teeth[x&1],'teeth');if(x>12&&x<19)set(x,23,DR.teeth[0],'teeth')}set(15,22,'#c83a4a','mouth');set(16,22,'#e85a68','mouth');
  if(o.red===2){/* veine sur le front */set(19,8,'#a01828','skin');set(20,9,'#a01828','skin');set(19,9,'#d03040','skin')}}
 /* contour sélectif : noir à l'extérieur, teinte la plus sombre entre deux matières */const out=G.slice();for(let y=0;y<DH;y++)for(let x=0;x<DW;x++){if(G[y*DW+x])continue;let nb=false;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(get(x+a,y+b)&&mat(x+a,y+b)!=='glint')nb=true;if(nb)out[y*DW+x]=DR.k}
 return out}
function docCan(o){const key=JSON.stringify(o);let c=DCACHE.get(key);if(c)return c;const P=docSprite(o);c=document.createElement('canvas');c.width=DW;c.height=DH;const x=c.getContext('2d');for(let i=0;i<P.length;i++)if(P[i]){x.fillStyle=P[i];x.fillRect(i%DW,Math.floor(i/DW),1,1)}if(DCACHE.size>60)DCACHE.clear();DCACHE.set(key,c);return c}
/* électrocution façon dessin animé : silhouette noire du docteur, squelette blanc par-dessus */
function docSkel(o){const key='sk'+JSON.stringify(o);let c=DCACHE.get(key);if(c)return c;const P=docSprite(o),b=o.bob||0;c=document.createElement('canvas');c.width=DW;c.height=DH;const x=c.getContext('2d');x.fillStyle='#08060c';for(let i=0;i<P.length;i++)if(P[i])x.fillRect(i%DW,Math.floor(i/DW),1,1);
 x.fillStyle='#f4f2ff';const r=(a,y,w,h)=>x.fillRect(a,y+b,w,h);/* crâne */for(let y=10;y<26;y++){const k=(y-17.5)/7.5,hw=Math.round(Math.sqrt(Math.max(0,1-k*k))*6);r(16-hw,y,hw*2,1)}x.fillStyle='#08060c';r(12,16,3,3);r(18,16,3,3);r(15,20,2,2);r(13,24,6,1);x.fillStyle='#f4f2ff';
 /* colonne, côtes, bassin */r(15,27,2,16);for(let y=30;y<39;y+=2){const w=Math.max(3,7-Math.floor((y-30)/3));r(16-w,y,w*2,1)}r(12,42,8,2);
 /* bras et jambes */const bone=(a,b2,c2,d)=>{const n=Math.max(Math.abs(c2-a),Math.abs(d-b2),1);for(let i=0;i<=n;i++)r(Math.round(a+(c2-a)*i/n),Math.round(b2+(d-b2)*i/n),1,1)};const up=o.arm===2;
 if(up){bone(12,30,9,24);bone(9,24,8,16);bone(20,30,23,24);bone(23,24,24,16)}else{bone(12,30,9,36);bone(9,36,10,42);bone(20,30,23,36);bone(23,36,22,42)}
 bone(13,44,13,52);bone(19,44,19,52);r(12,52,3,1);r(18,52,3,1);
 if(DCACHE.size>60)DCACHE.clear();DCACHE.set(key,c);return c}
function ttProf(g,T,pt,X,Y,W,H,u){const ps=Math.max(1,Math.floor(Math.min((W-4*u)/DW,(H-4*u)/DH)));
 /* animation image par image (8 images/s) : poses fixes dessinées, aucun mouvement intermédiaire ; tout reste dans le cadre (découpe) */
 /* scènes : la colère n'éclate plus à chaque ligne (une fois toutes les 8 s, sauf 4 lignes) ; au calme, de temps en temps il part chercher un café
    (sort à gauche, revient par la droite, tasse fumante en main) — à la ligne suivante il rage et la tasse tombe et se brise —, ou un nuage vient
    lui pleuvoir dessus puis le foudroie (silhouette noire et squelette blanc, puis tout noirci et fumant) */
 const D=T.dv||(T.dv={m:'idle',t0:pt,nx:pt+18+Math.random()*20,cup:0,lj:-1,rgT:-99,rgN:1});
 if(T.joyT&&T.joyT!==D.lj){D.lj=T.joyT;if(D.cup&&D.m==='idle'){D.m='drop';D.t0=pt;D.cup=0;D.rgT=pt;D.rgN=2}else if(D.m==='idle'&&(T.joyN>=4||pt-D.rgT>8)){D.rgT=pt;D.rgN=T.joyN>=4?2:1}}
 if(D.m==='idle'&&pt>D.nx&&pt-D.rgT>2.5){D.m=!D.cup&&Math.random()<.55?'out':'cloud';D.t0=pt}
 {const e0=pt-D.t0;if(D.m==='out'&&e0>1.5){D.m='away';D.t0=pt}else if(D.m==='away'&&e0>3.5){D.m='in';D.t0=pt;D.cup=1}else if(D.m==='in'&&e0>1.5){D.m='idle';D.t0=pt;D.nx=pt+22+Math.random()*25}else if(D.m==='drop'&&e0>2.6){D.m='idle';D.t0=pt;D.nx=pt+18+Math.random()*25}else if(D.m==='cloud'&&e0>4){D.m='zap';D.t0=pt}else if(D.m==='zap'&&e0>3.4){D.m='idle';D.t0=pt;D.nx=pt+25+Math.random()*30}}
 const et=pt-D.t0;
 const FPS=8,fr=Math.floor(pt*FPS),jt=T.joyT?pt-T.joyT:9,want=D.m==='drop'?(et<1.8?2:0):D.m!=='idle'?0:(pt-D.rgT<1.5?D.rgN:0);if(T.svW==null){T.svW=want;T.svP=want;T.svT0=-9}if(T.svW!==want){T.svP=T.svW;T.svW=want;T.svT0=pt}
 const tf=Math.floor((pt-T.svT0)*FPS),tr=tf<2&&T.svP!==T.svW,ang=T.svW>0&&!tr,rage=T.svW>1&&!tr,ac=fr%4;let hi=20;for(let y=0;y<20;y++)if(T.G[y].some(v=>v)){hi=y;break}const worry=hi<6&&!ang;
 /* au calme : garde de combattant façon jeu de versus : cycle de 6 images (genoux qui plient, poings à contretemps), poids d'une jambe à l'autre, petit jab de temps en temps */const idle=!ang&&!tr,i6=Math.floor(pt*7)%6,ib=[0,1,2,2,1,0][i6],jab=idle&&Math.floor(pt*7/6)%4===3&&i6<3?1:0;const o={bob:idle?ib:0,fo:idle?[0,0,-1,-1,0,1][i6]:0,pk:jab,arm:tr?1:ang?2:3,face:ang?'shout':tr&&T.svW>0?'oh':'calm',red:rage?2:ang?1:0,hf:Math.floor(pt*(ang?8:2))%2,legA:ang&&ac===0?(rage?2:1):0,legB:ang&&ac===2?(rage?2:1):0,hs:rage&&fr%2?1:0},
  sh=rage?(fr%2?1:-1):ang?(ac===1?1:ac===3?-1:0):(idle&&Math.floor(pt*7/12)%2?1:0),jump=tr&&tf===0&&T.svW>0?1:0,breath=0;
 const walk=D.m==='out'||D.m==='in';if(walk){o.arm=0;o.face='calm';o.red=0;o.bob=fr%2;o.legA=fr%2;o.legB=1-fr%2;o.fo=0;o.pk=0;o.hs=0}
 else if(D.m==='idle'&&D.cup&&!ang){o.arm=0;o.pk=0;o.fo=0}else if(D.m==='cloud'){o.face='oh';o.arm=et>1?1:0;o.pk=0;o.fo=0;o.bob=et>1?fr%2:0;o.legA=0;o.legB=0}else if(D.m==='zap'){const z1=et<1;o.face='oh';o.arm=z1?(fr%2?2:1):(fr%4<2?0:1);o.red=0;o.bob=z1?fr%2:0;o.legA=z1?fr%2*2:0;o.legB=z1?(1-fr%2)*2:0;o.hs=z1?fr%2:0}
 let ox=0;if(D.m==='out')ox=-Math.round(Math.min(1,et/1.5)*(W/2+DW*ps));else if(D.m==='in')ox=Math.round((1-Math.min(1,et/1.5))*(W/2+DW*ps));
 const bx=X+Math.round((W-DW*ps)/2)+sh*ps+ox,by=Y+H-2*u-DH*ps-jump*ps+breath*ps,fy=Y+H-2*u;
 g.save();g.beginPath();g.rect(X,Y,W,H);g.clip();
 g.fillStyle='rgba(0,0,0,.35)';g.fillRect(X+Math.round((W-12*ps)/2),Y+H-2*u-2*ps,12*ps,2*ps);
 const P1=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(bx+x*ps,by+y*ps,w*ps,h*ps)};
 /* secousses façon dessin animé : grelottement sous la pluie, sursauts et étirements pendant l'électrocution, petit vacillement une fois noirci */
 let jx=0,jy=0,sy2=1;if(D.m==='cloud'&&et>1)jx=(fr%2?1:-1)*ps;else if(D.m==='zap'){if(et<1){jx=((fr*7)%5-2)*ps;jy=-((fr*3)%3)*ps*2;sy2=fr%2?1.12:.92}else if(et<2.8)jx=Math.round(Math.sin(pt*9)*1.5)*ps}
 const dh=Math.round(DH*ps*sy2),dby=by+DH*ps-dh+jy,dbx=bx+jx;
 if(D.m!=='away'){const zk=D.m==='zap'&&et>.12&&et<1.;if(zk&&fr%3!==2)g.drawImage(docSkel(o),dbx,dby,DW*ps,dh);else g.drawImage(docCan(o),dbx,dby,DW*ps,dh);
  /* noirci après la foudre, avec fumée */if(D.m==='zap'&&et>=1.&&et<2.8){const C=document.createElement('canvas');C.width=DW;C.height=DH;const cx=C.getContext('2d');cx.drawImage(docCan(o),0,0);cx.globalCompositeOperation='source-atop';cx.fillStyle='rgba(18,12,10,'+(et<2.2?.78:.78*(2.8-et)/.6)+')';cx.fillRect(0,0,DW,DH);g.drawImage(C,dbx,dby,DW*ps,dh);for(let i=0;i<3;i++){const a=(fr+i*3)%9;P1(10+i*6+(a>5?1:0),9-a,2,2,a>6?'#6a6474':'#9a94a4')}}
  /* tasse fumante dans la main droite */if(D.cup&&(D.m==='in'||D.m==='idle')){const b=o.bob||0;P1(21,41+b,4,4,'#f4f0e6');P1(22,41+b,2,1,'#5a2e14');P1(25,42+b,1,2,'#f4f0e6');P1(21,45+b,4,1,'#b8b0a0');for(let i=0;i<2;i++){const a=(fr+i*2)%4;P1(22+i+(a%2),39+b-a,1,1,a>2?'#c8d0f0':'#ffffff')}}}
 /* la tasse tombe et se brise */if(D.m==='drop'){const t0=.42,sx=bx+22*ps,sy=by+42*ps;if(et<t0){const yy=sy+(fy-sy-3*ps)*(et/t0)*(et/t0);g.fillStyle='#f4f0e6';g.fillRect(sx,yy,4*ps,3*ps);g.fillStyle='#5a2e14';g.fillRect(sx+ps,yy,2*ps,ps)}else{const k=et-t0;g.fillStyle='rgba(90,46,20,'+Math.max(0,.85-k*.35)+')';g.fillRect(sx-3*ps,fy-ps,10*ps,ps);if(k<.9)for(let i=0;i<7;i++){const a=i*.9+.3,v=(1.2+(i%3)*.5)*ps*8,x2=sx+2*ps+Math.cos(a)*v*k,y2=fy-2*ps-Math.abs(Math.sin(a))*v*k*1.2+k*k*ps*30;g.fillStyle=i%2?'#f4f0e6':'#d8d0c0';g.fillRect(x2,Math.min(fy-ps,y2),ps,ps)}}}
 /* nuage d'orage : arrive par la droite, pleut, puis foudroie */if(D.m==='cloud'||(D.m==='zap'&&et<3)){const ent=D.m==='cloud'?Math.min(1,et/1.):1,lv=D.m==='zap'&&et>2.2?(et-2.2)/.8:0,cx=bx+16*ps+Math.round((1-ent)*(W/2+20*ps))+Math.round(lv*(W/2+20*ps)),cy=Y+3*ps,dark=D.m==='zap'&&et<.3;
  const blob=[[-8,2,16,3],[-6,0,12,2],[-3,-2,7,2],[-10,3,20,2]];blob.forEach(([a,b2,w2,h2])=>{g.fillStyle=dark?'#3a3650':'#8a8aa0';g.fillRect(cx+a*ps,cy+b2*ps,w2*ps,h2*ps)});g.fillStyle=dark?'#5a5470':'#b4b4c8';g.fillRect(cx-5*ps,cy-ps,8*ps,ps);
  if(D.m==='cloud'&&et>1){for(let i=0;i<8;i++){const a=(fr*2+i*5)%12,x2=cx+(-8+i*2)*ps,y2=cy+(5+a*Math.max(1,Math.round((by-cy)/(10*ps))))*ps;if(y2<fy-2*ps){g.fillStyle='#8fd0ff';g.fillRect(x2,y2,ps,2*ps)}}/* gouttes sur le docteur */for(let i=0;i<4;i++){const a=(fr+i*2)%6;g.fillStyle='#8fd0ff';g.fillRect(bx+(9+i*5)*ps,by+(14+a+i*3)*ps,ps,ps)}}
  if(D.m==='zap'&&et<.25){g.fillStyle='rgba(255,255,240,'+(et<.12?.75:.3)+')';g.fillRect(X,Y,W,H);g.strokeStyle='#fff6a0';g.lineWidth=Math.max(2,ps*1.5);g.beginPath();let x2=cx,y2=cy+5*ps;g.moveTo(x2,y2);const ty=by+9*ps;for(let i=1;i<=5;i++){x2=cx+((i%2?1:-1)*3+(i===5?0:0))*ps;y2=cy+5*ps+(ty-cy-5*ps)*i/5;g.lineTo(i===5?bx+16*ps:x2,y2)}g.stroke()}}
 /* reflet qui saute sur les verres */{const gs=fr%24;if(gs<5){g.fillStyle='rgba(200,245,255,.9)';g.fillRect(bx+(10+gs)*ps,by+(16+o.bob)*ps,ps,ps);g.fillRect(bx+(18+gs)*ps,by+(16+o.bob)*ps,ps,ps)}}
 /* vapeur de colère : bouffées qui montent d'un pixel par image */if(ang)for(let i=0;i<(rage?4:2);i++){const a=(fr+i*3)%8,sx2=(i%2?5:25)+(a>4?(i%2?-1:1):0),sy2=8-a,sz=a<3?1:2;g.fillStyle=a>5?'#c8d0f0':'#ffffff';g.fillRect(bx+sx2*ps,by+sy2*ps,sz*ps,sz*ps)}
 /* goutte d'inquiétude */if(worry){const d=Math.floor(pt*4)%2;g.fillStyle='#9fe6ff';g.fillRect(bx+24*ps,by+(14+d)*ps,ps,2*ps)}
 /* bulle, en haut du cadre */if(ang){const txt=rage?'ARGH!':'GRR!',tw=txt.length*4*u+3*u,tx=X+Math.round((W-tw)/2),ty=Y+2*u+(tf<3?0:u)*(ac%2);g.fillStyle='#fff';g.fillRect(tx,ty,tw+2*u,7*u);g.fillStyle='#000';g.fillRect(tx,ty+7*u,tw+2*u,u);ttText(g,txt,tx+2*u,ty+u,u,'#e8304a',true)}
 g.restore()}
/* visuel « Gammes » : roue chromatique des 12 notes sur un ciel de nuit étoilé discret ; la gamme choisie est dessinée en polygone fin, chaque note jouée s'allume
   de la couleur de son trait, un fil relie les dernières notes jouées et une boule file de l'une à l'autre.
   Ne joue aucun son : il montre seulement la musique */
let LVRO=null;
function lvRoue(g,w,h,now,kp,dt){if(!LVRO)LVRO={ln:now,E:new Array(12).fill(0),C:new Array(12).fill('#ffffff'),H:[],st:null};const R0=LVRO,t=performance.now()/1000;dt=Math.min(.1,dt||.016);
 for(const n of LVN){if(n.t<=R0.ln||n.t>now||n.m==null)continue;const pc=((Math.round(n.m)%12)+12)%12;R0.E[pc]=1;R0.C[pc]=n.c||'#fff';const L=R0.H[R0.H.length-1];if(!L||L.pc!==pc||n.t-L.t>.05)R0.H.push({pc,t:n.t,c:n.c||'#fff'});if(R0.H.length>9)R0.H.shift()}R0.ln=Math.max(R0.ln,now);
 for(let i=0;i<12;i++)R0.E[i]*=Math.exp(-dt*2.6);
 const cx=w/2,cy=h*.45,R=Math.min(w*.36,h*.3)*(1+kp*.035),A=pc=>-Math.PI/2+pc*Math.PI/6,P=(pc,r)=>[cx+Math.cos(A(pc))*(r||R),cy+Math.sin(A(pc))*(r||R)];
 const root=((48+(ky<=6?ky:ky-12))%12+12)%12,sc=(SCALES[si]&&SCALES[si][1]||[]).map(d=>(root+d)%12);
 /* ciel de nuit : dégradé bleu nuit, étoiles fines qui scintillent doucement, voile laiteux très léger */
 if(!R0.st||R0.st.w!==w||R0.st.h!==h){const S=[];let q=7;const r=()=>{q=(q*16807)%2147483647;return q/2147483647};for(let i=0;i<220;i++)S.push([r()*w,r()*h,r()<.07?1.6:r()<.35?1.15:.9,r()*6.28,.3+r()*.55,.3+r()*.7]);R0.st={w,h,S}}
 g.save();const bg=g.createLinearGradient(0,0,0,h);bg.addColorStop(0,'#05040b');bg.addColorStop(.55,'#07050e');bg.addColorStop(1,'#0a0612');g.fillStyle=bg;g.fillRect(0,0,w,h);
 /* fond : la fumée volumétrique mauve de l'Orbe, qui dérive lentement (assombrie pour laisser l'artefact au premier plan) */{const F=lvFogGL();if(F){const fz=R0.fz||(R0.fz={c:[0,0,0],y:0}),dt2=Math.min(.05,dt||.016);fz.y+=Math.sin(t*.05)*.04*dt2;fz.c[0]+=Math.sin(fz.y)*.05*dt2;fz.c[2]+=Math.cos(fz.y)*.05*dt2;fz.c[1]=Math.sin(t*.07)*.15;const s3=Math.min(1.5,dpr)*.3,cw3=Math.max(2,Math.round(w*s3)),ch3=Math.max(2,Math.round(h*s3)),gl3=F.gl;if(F.c.width!==cw3||F.c.height!==ch3){F.c.width=cw3;F.c.height=ch3}gl3.viewport(0,0,cw3,ch3);gl3.uniform2f(F.uR,cw3,ch3);gl3.uniform3f(F.uCP,fz.c[0],fz.c[1],fz.c[2]);gl3.uniform2f(F.uYP,fz.y,.05);gl3.uniform1f(F.uT,t%600);gl3.uniform1f(F.uH,.78+.03*Math.sin(t*.03));gl3.uniform1f(F.uK,(kp||0)*.35);const FA=R0.fzF||(R0.fzF=(()=>{const A=new Float32Array(24);for(let i=0;i<6;i++)A[i*4+2]=-999;return A})());if(playing&&LKICK>(R0.fk||0)&&LKICK<=now){R0.fk=LKICK;if(t-(R0.flt||0)>.7&&Math.random()<.55){R0.flt=t;R0.fli=((R0.fli||0)+1)%6;const j=R0.fli*4;FA[j]=(Math.random()-.5)*1.1;FA[j+1]=(Math.random()-.5)*1.5;FA[j+2]=t%600;FA[j+3]=.78+(Math.random()<.25?(Math.random()<.5?-.18:.12):(Math.random()-.5)*.08)}}gl3.uniform4fv(F.uF,FA);
  /* lumière que ces éclairs projettent sur l'artefact (direction depuis l'éclair, couleur, intensité) */{let lr=0,lg=0,lb=0,dx=0,dy=0;for(let i=0;i<6;i++){const ag=t%600-FA[i*4+2];if(ag<0||ag>3)continue;const it=Math.exp(-ag*1.6)*.9,hh=FA[i*4+3],c3=[0,4,2].map(o=>{const v=Math.min(1,Math.max(0,Math.abs(((hh*6+o)%6+6)%6-3)-1));return 1+(v-1)*.7});lr+=c3[0]*it;lg+=c3[1]*it;lb+=c3[2]*it;dx+=FA[i*4]*it;dy+=FA[i*4+1]*it}R0.amb=[lr,lg,lb,dx,dy]}gl3.drawArrays(gl3.TRIANGLE_STRIP,0,4);g.save();g.globalAlpha=.62;g.imageSmoothingEnabled=true;g.drawImage(F.c,0,0,w,h);g.restore()}}
 {const mw=g.createLinearGradient(0,h*.15,w,h*.75);mw.addColorStop(0,'rgba(120,130,255,0)');mw.addColorStop(.5,'rgba(150,160,255,.018)');mw.addColorStop(1,'rgba(120,130,255,0)');g.fillStyle=mw;g.fillRect(0,0,w,h)}
 {const ox=(R0.az||0)*w*.35,oy=(R0.el||0)*h*.25;R0.st.S.forEach(([x,y,s,ph,al,dz])=>{const xx=((x-ox*(dz||.5))%w+w)%w,yy=((y+oy*(dz||.5))%h+h)%h;g.globalAlpha=al*(.6+.4*Math.sin(t*1.3+ph));g.fillStyle='#eef0ff';g.fillRect(Math.round(xx),Math.round(yy),s,s)})}g.globalAlpha=1;
 /* version 3D (artefact en bronze et pierres) si WebGL est là, sinon la roue 2D ci-dessous */if(lvRoue3D(g,w,h,now,kp,dt,R0,sc,root)){g.restore();return}
 g.lineCap=g.lineJoin='round';
 /* pulsation du kick */if(kp>.02){g.globalAlpha=kp*.5;g.strokeStyle='#ffffff';g.lineWidth=1.5;g.beginPath();g.arc(cx,cy,R*(1.08+(1-kp)*.35),0,6.283);g.stroke()}
 g.globalAlpha=.22;g.strokeStyle='#bfb8ff';g.lineWidth=1;g.beginPath();g.arc(cx,cy,R,0,6.283);g.stroke();
 /* polygone de la gamme */if(sc.length>2){g.globalAlpha=.3;g.strokeStyle='#8f84ff';g.lineWidth=1.2;g.beginPath();sc.slice().sort((a,b)=>a-b).forEach((pc,i)=>{const[x,y]=P(pc);i?g.lineTo(x,y):g.moveTo(x,y)});g.closePath();g.stroke()}
 /* fil des dernières notes jouées (comme la première version) : chaque segment s'éteint avec l'âge de sa note, les plus anciens plus pâles ;
    amélioré : léger dégradé du segment (pâle côté ancien, vif côté récent) et trait un peu plus fin vers les anciennes notes */
 const H2=R0.H,rgba=(c,a)=>{if(/^#[0-9a-f]{6}$/i.test(c)){const n=parseInt(c.slice(1),16);return 'rgba('+(n>>16)+','+(n>>8&255)+','+(n&255)+','+a.toFixed(3)+')'}return c};
 for(let i=1;i<H2.length;i++){const a=H2[i-1],b2=H2[i],age=Math.max(0,now-b2.t),al=Math.max(0,1-age/2.4)*(i/H2.length);if(al<.02||a.pc===b2.pc)continue;const[x1,y1]=P(a.pc),[x2,y2]=P(b2.pc),gr=g.createLinearGradient(x1,y1,x2,y2);gr.addColorStop(0,rgba(b2.c,.35));gr.addColorStop(1,rgba(b2.c,1));
  g.globalAlpha=al;g.strokeStyle=gr;g.lineWidth=1.4+.9*(i/H2.length);g.shadowColor=b2.c;g.shadowBlur=10;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke()}g.shadowBlur=0;
 /* boule qui file vers la dernière note ; amélioré : petite traînée derrière elle pendant son trajet et léger rebond à l'arrivée */
 if(H2.length>1){const a=H2[H2.length-2],b2=H2[H2.length-1],f=Math.max(0,Math.min(1,(now-b2.t)/.14)),ease=u=>1-Math.pow(1-u,3),[x1,y1]=P(a.pc),[x2,y2]=P(b2.pc),at=u=>{const e=ease(u);return[x1+(x2-x1)*e,y1+(y2-y1)*e]};
  if(f<1)for(let k=4;k>=1;k--){const[tx2,ty2]=at(Math.max(0,f-k*.06));g.globalAlpha=.16*(5-k)/4;g.fillStyle=b2.c;g.beginPath();g.arc(tx2,ty2,4.5-k*.6,0,6.283);g.fill()}
  const[bx,by]=at(f),land=f>=1?Math.max(0,1-(now-b2.t-.14)/.18):0,rb=5+kp*3+Math.sin(land*Math.PI)*2.5;g.globalAlpha=1;g.fillStyle='#ffffff';g.shadowColor=b2.c;g.shadowBlur=18;g.beginPath();g.arc(bx,by,rb,0,6.283);g.fill();g.shadowBlur=0}
 /* notes qui s'allument */for(let pc=0;pc<12;pc++){const e=R0.E[pc];if(e<.03)continue;const[x,y]=P(pc),r=(sc.includes(pc)?4:2.2)+e*9;g.globalAlpha=Math.min(1,e*1.2);g.fillStyle=R0.C[pc];g.shadowColor=R0.C[pc];g.shadowBlur=16*e;g.beginPath();g.arc(x,y,r,0,6.283);g.fill();g.shadowBlur=0}
 /* les 12 notes */g.font='600 12px Inter,sans-serif';g.textAlign='center';g.textBaseline='middle';for(let pc=0;pc<12;pc++){const[x,y]=P(pc),inS=sc.includes(pc);g.globalAlpha=inS?.9:.35;g.fillStyle='#d8d4ff';g.beginPath();g.arc(x,y,inS?4:2.2,0,6.283);g.fill();
  const[lx,ly]=P(pc,R+22);g.globalAlpha=pc===root?1:inS?.75:.3;g.fillStyle=pc===root?'#ffd400':'#e9e7ff';g.fillText(NN[pc],lx,ly)}
 /* centre : dernière note jouée + nom de la gamme */const last=H2[H2.length-1];g.globalAlpha=last?Math.max(.25,1-(now-last.t)*.6):.25;g.fillStyle=last?last.c:'#e9e7ff';g.font='800 '+Math.round(R*.42)+'px Inter,sans-serif';g.fillText(last?NN[last.pc]:'♪',cx,cy-4);
 g.globalAlpha=.6;g.fillStyle='#bfb8ff';g.font='600 12px Inter,sans-serif';g.fillText(NN[root]+' · '+(SCALES[si]?tx(SCALES[si][0]):''),cx,cy+R*.3);

 g.restore()}
/* visuel « Eau caustique » : eau claire au-dessus d'un carrelage de piscine, caustiques calculées comme la vraie lumière (convergence des rayons réfractés par la surface :
   intensité = 1 / déterminant de la déformation), légère dispersion des couleurs, reflets du soleil ; le kick et les notes font des ondes à la surface */
let LWG=null,LWR=[],LWK=-9,LWN=0;const LWQ={s:.85,f:.016,n:0,b:0};
/* visuel « Vortex » : tunnel de fumée volumétrique mauve et bleue qui tourbillonne lentement autour d'un œil de lumière ; de temps en temps
   il se déforme en tourbillon (mer de nuages en spirale aspirée dans un entonnoir, vue aérienne qui orbite) ; au milieu du tourbillon la caméra
   devient un bateau emporté par le maelström : descente en spirale rapide le long des parois puis remontée, avant de reprendre la forme de vortex.
   Rendu : marche de rayons dans un champ de densité fbm 3D (bruit en texture, détail réduit au loin), ombres volumétriques vers l'œil et
   la lune, diffusion avant, éclairs d'orage dans la masse, brume, tonemapping filmique, accumulation temporelle (moins de bruit).
   Son, en douceur (pas de secousses) : basses = éclat de l'œil, volume = vitesse, notes = teinte, kick = éclair d'orage de temps en temps */
let LVG=null;const LVX={z:0,k:0,h:0,b:0,q:1,f:.016,n:0,lk:-9,ln:0,st:0,a:0,fp:0,mp:0,mg:0,mt:18,m:0,tt:0,th:0,fr:0,cl:1};
/* caméra du tourbillon : g = 0 -> vue aérienne qui orbite lentement au-dessus de la mer de nuages (celle des transitions) ;
   g -> 1 -> « bateau » qui descend en spirale rapide le long de la paroi intérieure de l'entonnoir, roulis doux. Renvoie position, point visé, haut */
function lvBoat(g,g1,th,th1,tt){const N=v=>{const l=Math.hypot(v[0],v[1],v[2])||1;return[v[0]/l,v[1]/l,v[2]/l]},
 pos=(k,a)=>{const r=5.5-4.6*k;return[r*Math.cos(a),r*Math.sin(a),-4.5+(4.3-Math.log((r+.75)/3.2)/.3)*k]},
 P=pos(g,th),P1=pos(g1,th1),v=N([P1[0]-P[0],P1[1]-P[1],P1[2]-P[2]]),aim=[0,0,Math.max(P[2]+6,3)],e=N([aim[0]-P[0],aim[1]-P[1],aim[2]-P[2]]),
 F=N([v[0]*.12*g+e[0],v[1]*.12*g+e[1],v[2]*.12*g+e[2]+.03*g*Math.sin(tt*1.1)]),dist=Math.hypot(aim[0]-P[0],aim[1]-P[1],aim[2]-P[2]),
 Tg=[P[0]+F[0]*dist,P[1]+F[1]*dist,P[2]+F[2]*dist],
 rt=N([-F[1],F[0],0]),u0=[F[1]*rt[2]-F[2]*rt[1],F[2]*rt[0]-F[0]*rt[2],F[0]*rt[1]-F[1]*rt[0]],ro=(.2+.07*Math.sin(tt*.8)+.04*Math.sin(tt*1.9))*g,c=Math.cos(ro),s=Math.sin(ro),
 Uu=N([u0[0]*c+rt[0]*s,u0[1]*c+rt[1]*s,u0[2]*c+rt[2]*s]);return{P,T:Tg,U:u0[2]>0?Uu.map(x=>-x):Uu}}
/* profil de descente pendant le tourbillon (x = fraction du temps de maintien) : descend, reste en bas, remonte à la vue aérienne */
function lvEnv(x){if(x<=0||x>=1)return 0;const a=Math.min(1,x/.35),b=Math.min(1,(1-x)/.35);return a*a*(3-2*a)*b*b*(3-2*b)}
function lvVortexGL(){if(LVG!==null)return LVG;try{const c=document.createElement('canvas'),gl=c.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:true})||c.getContext('experimental-webgl');if(!gl||!gl.createShader){LVG=false;return false}
 const vs='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}',
 fs=`precision highp float;uniform vec2 R;uniform float T,K,B,H,Z,M,A,F,LV,FR;uniform vec4 FL;uniform vec3 CB,CF,CU;uniform sampler2D N;uniform float PA,PB,PM;
float LD=1.;
float h21(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
/* bruit de valeur 3D en une lecture : R = couche z, G = couche z+1 (décalée de 37,17) */
float n3(vec3 x){vec3 p=floor(x),f=fract(x);f=f*f*(3.-2.*f);p=mod(p,256.);vec2 uv=p.xy+vec2(37.,17.)*p.z+f.xy;vec2 rg=texture2D(N,(uv+.5)/256.).xy;return mix(rg.x,rg.y,f.z);}
/* fbm 5 octaves ; les 2 plus fines s'effacent au loin (LD) : pas de scintillement quand le tourbillon est vu de loin */
float fbm5(vec3 p){float v=0.,a=.5;for(int i=0;i<5;i++){float w=i<3?1.:LD;v+=a*(w>0.?mix(.5,n3(p),w):.5);p=p*2.03+vec3(.31,.73,-F*.21);a*=.5;}return v;}
float fbm2(vec3 p){return .5*n3(p)+.25*n3(p*2.03+vec3(.31,.73,-F*.21))+.11;}
vec2 pth(float z){return vec2(sin(z*.11)*.8+sin(z*.047)*.55,cos(z*.093)*.65+sin(z*.031)*.45)*(1.-M);}
/* rayon de la paroi : tube régulier (vortex) ou entonnoir qui se resserre vers l'œil (tourbillon) */
float rad(float d){return mix(1.4+.12*sin(d*.45+T*.3),.32+3.2*exp(-max(d,0.)*.3),M);}
/* motifs de la fumée (la caméra et le tunnel ne changent pas, seule la matière se transforme) : 0 fumée, 1 typhon (bras en spirale), 2 kaléidoscope (6 secteurs en miroir),
   3 fractale (plis répétés), 4 anneaux qui défilent ; P = point déjà tourné par la spirale, q = position dans le tube, r = distance à l'axe */
float pat(float k,vec3 P,vec2 q,float r,float a,bool hq){float th=atan(q.y,q.x);
 if(k<.5){float f=hq?fbm5(P):fbm2(P);return f+sin(2.*th+2.*a)*.06;}
 if(k<1.5){float sp=sin(3.*th+5.5*log(r+.3)-A*2.+P.z*.3);float f=hq?fbm5(P*vec3(1.,1.,.5)):fbm2(P);return f*.75+.22*smoothstep(-.3,.9,sp)+.05;}
 if(k<2.5){float sg=1.0472,pr=length(P.xy),aa=mod(atan(P.y,P.x),sg);aa=abs(aa-sg*.5);vec3 Q=vec3(cos(aa)*pr,sin(aa)*pr,P.z)*1.3;float f=hq?fbm5(Q):fbm2(Q);return f+.02;}
 if(k<3.5){vec3 Q=vec3(P.xy*1.2,P.z*.5);float c=cos(.7+A*.2),s=sin(.7+A*.2);for(int j=0;j<4;j++){Q.xy=abs(Q.xy)-vec2(.55,.35);Q.xy=vec2(c*Q.x-s*Q.y,s*Q.x+c*Q.y)*1.25;}float f=hq?fbm5(Q*.8):fbm2(Q*.8);return f*.8+exp(-length(Q.xy)*.9)*.35;}
 float f=hq?fbm5(P):fbm2(P);return f*.8+.2*smoothstep(.2,1.,sin(P.z*2.6+r*3.-F*2.))+.02;}
float den(vec3 p,bool hq){vec2 q=p.xy-pth(p.z);float r=length(q),d=p.z-Z,R0=rad(d);
 float sh=smoothstep(R0-.55,R0+.8,r)*mix(1.,smoothstep(-1.4,.3,d),M);if(sh<=0.)return 0.;
 /* spirale : rotation lente + bras logarithmiques + hélice le long du tube, la fumée est aspirée vers le fond */
 float a=A+mix(.4,1.7,M)*log(r+.3)+mix(.26,.05,M)*p.z,c=cos(a),s=sin(a);
 vec3 P=vec3(c*q.x-s*q.y,s*q.x+c*q.y,p.z*.6-F)*mix(1.05,1.55,M);float f=pat(PA,P,q,r,a,hq);if(PM>.003)f=mix(f,pat(PB,P,q,r,a,hq),PM);
 return clamp((sh*1.45+f-1.2)*2.8,0.,1.);}
/* ombre dans la fumée : densité cumulée vers la lumière (3 ou 2 prises) */
float sh3(vec3 p,vec3 L){return exp(-1.6*(den(p+L*.22,false)+.9*den(p+L*.55,false)+.8*den(p+L*1.1,false)));}
float sh2(vec3 p,vec3 L){return exp(-1.8*(den(p+L*.3,false)+.9*den(p+L*.8,false)));}
void main(){vec2 fc=gl_FragCoord.xy,uv=(fc-.5*R)/R.y;
 /* caméra : dans l'axe du tube (vortex) -> embarquée sur le bateau (tourbillon, calculée en JS) */
 vec3 rv=vec3(pth(Z),Z),ro=mix(rv,vec3(CB.xy,Z+CB.z),M),ta=mix(vec3(pth(Z+14.),Z+14.),vec3(CF.xy,Z+CF.z),M),fw=normalize(ta-ro);
 float roll=sin(T*.13)*.35;vec3 up=normalize(mix(vec3(sin(roll),cos(roll),0.),CU,M)),rt=normalize(cross(up,fw)),u2=cross(fw,rt);
 vec3 rd=normalize(fw*.9+uv.x*rt+uv.y*u2);
 float ez=mix(28.,9.5,M);vec3 E=vec3(pth(Z+ez),Z+ez);
 /* lumière mauve / bleue / magenta qui glisse avec les notes ; lune lavande en tourbillon */
 float hs=sin(H*6.2832);vec3 ce=mix(mix(vec3(.62,.38,1.),vec3(.3,.55,1.),.5+.5*hs),vec3(.9,.45,.95),.3*max(0.,sin(H*6.2832+2.)));
 vec3 cs=vec3(.78,.66,1.),Ls=normalize(vec3(-.75,.35,-.45));
 vec3 amb=mix(vec3(.03,.022,.08),vec3(.06,.05,.13),M);float Ie=1.3+M*.8+B*1.4+K*.3,Is=M*1.3,jt=fract(h21(fc)+FR*.618);
 vec3 acc=vec3(0.);float tr=1.,t=.05;
 for(int i=0;i<84;i++){float ds=.045+t*.015;vec3 p=ro+rd*(t+ds*fract(jt+float(i)*.618));LD=clamp(1.8-t*.12,0.,1.);
  vec2 q=p.xy-pth(p.z);float r=length(q),d=p.z-Z,gap=rad(d)-.55-r;
  vec3 te=E-p;float dE=length(te);vec3 Le=te/dE;
  float att=Ie/(1.+dE*dE*mix(.004,.014,M));
  float dn=den(p,true);
  if(dn>.005){
   float de=sh3(p,Le),dsn=0.;if(M>.01)dsn=sh2(p,Ls);
   float fd=length(p-FL.xyz),fe=FL.w*exp(-fd*fd*.3);
   float phe=.45+1.6*pow(max(dot(rd,Le),0.),8.),phs=.6+1.4*pow(max(dot(rd,Ls),0.),5.);
   vec3 lin=amb*(1.1-dn*.8)+ce*att*de*phe+cs*Is*dsn*phs+vec3(.75,.7,1.)*fe*(2.2-dn);
   vec3 col=mix(vec3(1.),vec3(.55,.52,.8),dn)*lin;
   float ex=exp(-dn*ds*5.);acc+=tr*col*(1.-ex);tr*=ex;
  }else{acc+=tr*ce*att*ds*.012*(1.+LV*2.)*(1.-.75*M);ds*=1.5;if(gap>0.)ds=max(ds,gap*.5);if(M>.99&&d<-1.4)ds=max(ds,(-1.4-d)/max(rd.z,.12)*.9);}
  if(tr<.015||t>45.)break;t+=ds;}
 /* l'œil au bout du tunnel / au fond de l'entonnoir */
 float cg=max(0.,dot(rd,normalize(E-ro)));
 acc+=tr*(amb*.5+vec3(.1,.08,.22)*M*smoothstep(-.1,.9,-rd.z)+ce*(pow(cg,10.)*.35+pow(cg,90.)*1.5+pow(cg,900.)*(5.+B*2.5+K*.6))+vec3(.9,.9,1.)*pow(cg,2500.)*3.);
 vec2 v=fc/R-.5;acc*=1.-.9*dot(v,v);
 acc=clamp((acc*(2.51*acc+.03))/(acc*(2.43*acc+.59)+.14),0.,1.);
 gl_FragColor=vec4(pow(acc,vec3(.4545))+(h21(fc+fract(FR*.37)*71.)-.5)/255.,1.);}`;
 const mk=(ty,src)=>{const s=gl.createShader(ty);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s},pr=gl.createProgram();gl.attachShader(pr,mk(gl.VERTEX_SHADER,vs));gl.attachShader(pr,mk(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw new Error('link');gl.useProgram(pr);
 const bf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const al=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
 /* texture de bruit 256² : R aléatoire, G = R décalé de (37,17) pour lire deux couches z d'un coup */const NS=256,nd=new Uint8Array(NS*NS*4),rn=new Uint8Array(NS*NS);for(let i=0;i<rn.length;i++)rn[i]=Math.random()*256|0;
 for(let y=0;y<NS;y++)for(let x=0;x<NS;x++){const i=(y*NS+x)*4;nd[i]=rn[y*NS+x];nd[i+1]=rn[((y+17)&255)*NS+((x+37)&255)];nd[i+3]=255}
 const ntx=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,ntx);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,NS,NS,0,gl.RGBA,gl.UNSIGNED_BYTE,nd);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.REPEAT);
 /* accumulation temporelle : chaque image se mélange à la précédente (le tampon est conservé), le bruit du jitter se moyenne */gl.enable(gl.BLEND);gl.blendFunc(gl.CONSTANT_ALPHA,gl.ONE_MINUS_CONSTANT_ALPHA);
 const U=n=>gl.getUniformLocation(pr,n);gl.uniform1i(U('N'),0);LVG={c,gl,uR:U('R'),uT:U('T'),uK:U('K'),uB:U('B'),uH:U('H'),uZ:U('Z'),uM:U('M'),uA:U('A'),uFp:U('F'),uL:U('LV'),uF:U('FL'),uFR:U('FR'),uCB:U('CB'),uCF:U('CF'),uCU:U('CU'),uPA:U('PA'),uPB:U('PB'),uPM:U('PM')}}catch(e){try{console.warn('Vortex : WebGL indisponible',e)}catch(x){_ce(x)}LVG=false}return LVG}
function lvVortex(g,w,h,now,kp,dt){const E=lvVortexGL(),X=LVX;dt=Math.min(.05,dt||.016);
 if(!E){g.fillStyle='#0b0b2a';g.fillRect(0,0,w,h);g.fillStyle='#cfd8ff';g.font='600 14px Inter,sans-serif';g.textAlign='center';g.fillText(tx('Ce visuel a besoin de WebGL'),w/2,h/2);return}
 /* son lissé lentement : aucune secousse au rythme */let bs=0,lv=0;try{const sp=vSpec(24);bs=Math.max(sp[1],sp[2],sp[3]);for(let i=0;i<24;i++)lv+=sp[i];lv/=24}catch(e){_ce(e)}X.b+=(bs-X.b)*(bs>X.b?.06:.025);X.l=(X.l||0)+(lv-(X.l||0))*.04;
 if(playing&&LKICK>X.lk&&LKICK<=now){X.lk=LKICK;X.k=1}X.k=Math.max(X.k*Math.exp(-dt*6),kp?Math.min(1,kp*.6):0);
 /* teinte : chaque note pousse une cible, la couleur la rejoint lentement (aucun changement brusque) */for(const n of LVN){if(n.t<=X.ln||n.t>now)continue;X.ht=(X.ht||0)+.005}X.ln=Math.max(X.ln,now);X.ht=Math.min(X.ht||0,X.h+.08);X.h+=((X.ht||0)-X.h)*(1-Math.exp(-dt*.3));
 /* forme : toujours le vortex (le passage en typhon / tourbillon a été retiré le 2026-11-28 : cadrages décentrés, rendu pas assez pro) */X.mg=0;
 /* motifs de la fumée qui se transforment : 12 à 18 s sur un motif, puis fondu de 5 s vers le suivant (fumée, typhon, anneaux, kaléidoscope, fractale, puis on recommence) */if(X.pa==null){X.pa=0;X.pb=1;X.pm=0;X.pi=0;X.ph=14+Math.random()*6}if(X.pm>0||(X.ph-=dt)<=0){X.pm=Math.min(1,X.pm+dt/5);if(X.pm>=1){X.pa=X.pb;X.pi=(X.pi+1)%5;X.pb=[0,1,4,2,3][(X.pi+1)%5];X.pm=0;X.ph=12+Math.random()*6}}
 X.mp=Math.max(0,Math.min(1,X.mp+(X.mg?1:-1)*dt/3.5));X.m=X.mp*X.mp*(3-2*X.mp);
 /* lent : avance douce dans le tube (presque à l'arrêt en tourbillon) ; le bateau suit le courant et descend en spirale */
 X.z+=dt*(1.3+X.b*1.6+X.l*2)*(1-X.m*.94);X.a+=dt*(.13+.22*X.m+X.b*.15);X.fp+=dt*(.1+.3*X.m+X.l*.3);
 /* tourbillon : 3,5 s de transition en vue aérienne, puis le bateau descend vite en spirale, tourne le long des parois et remonte avant la sortie */
 const L=X.L||14,gx=u=>lvEnv((u-3.5)/(L-3.5)),gb=gx(X.tt),rr=.9+4.6*(1-gb);if(X.mp>0){X.tt+=dt;X.th-=dt*(.05+gb*(.55+1.5/rr))}
 const bo=lvBoat(gb,gx(X.tt+.4),X.th,X.th-.4*(.05+gb*(.55+1.5/rr)),X.tt);
 /* le son passe avant l'image : rendu WebGL plafonné à 60 images/s (au toucher l'iPhone passe à 120 Hz et le rendu doublait : une image sur deux à 120 Hz, toutes à 60 Hz), sauté quand
    la file des notes planifiées devient trop courte ; la qualité suit le temps réellement passé à attendre la carte graphique */
 const pn=performance.now(),mg=playing&&ac?nextT-ac.currentTime:1;if(mg<.14&&X.q>.3){X.q=Math.max(.3,X.q-.1);X.n=0}
 const rend=(!X.rt||pn-X.rt>=12||pn<X.rt)&&mg>.07,Zs=X.z%4000,gl=E.gl;
 /* éclairs d'orage dans la masse de fumée : rares et doux (parfois au kick, sinon toutes les 3 à 7 s) */const m=X.m,PZ=z=>[(Math.sin(z*.11)*.8+Math.sin(z*.047)*.55)*(1-m),(Math.cos(z*.093)*.65+Math.sin(z*.031)*.45)*(1-m)];
 X.ft=(X.ft||0)-dt;const kick=X.k>.95&&!X.kd;X.kd=X.k>.95;if((kick&&Math.random()<.25)||X.ft<=0){const d=m>.5?.5+Math.random()*6:5+Math.random()*14,z=Zs+d,a=Math.random()*6.283,R0=m>.5?.32+3.2*Math.exp(-d*.3):1.4,r=R0+.2+Math.random()*.4,c=PZ(z);X.fl=[c[0]+Math.cos(a)*r,c[1]+Math.sin(a)*r,z,.45+Math.random()*.4];X.ft=3+Math.random()*4}
 if(X.fl)X.fl[3]*=Math.exp(-dt*2.2);
 if(rend){X.rt=pn;const s=Math.min(2,dpr)*X.q*.42,cw=Math.max(2,Math.round(w*s)),chh=Math.max(2,Math.round(h*s));if(E.c.width!==cw||E.c.height!==chh){E.c.width=cw;E.c.height=chh;X.cl=1}
  X.fr=(X.fr+1)%1000;gl.viewport(0,0,cw,chh);gl.uniform2f(E.uR,cw,chh);gl.uniform1f(E.uT,(pn/1000)%1000);gl.uniform1f(E.uK,X.k);gl.uniform1f(E.uB,X.b);gl.uniform1f(E.uH,X.h%1);gl.uniform1f(E.uZ,Zs);gl.uniform1f(E.uM,X.m);gl.uniform1f(E.uA,X.a%6283.2);gl.uniform1f(E.uFp,X.fp%1000);gl.uniform1f(E.uL,X.l);gl.uniform1f(E.uFR,X.fr);gl.uniform1f(E.uPA,X.pa);gl.uniform1f(E.uPB,X.pb);gl.uniform1f(E.uPM,X.pm*X.pm*(3-2*X.pm));
  gl.uniform3f(E.uCB,bo.P[0],bo.P[1],bo.P[2]);gl.uniform3f(E.uCF,bo.T[0],bo.T[1],bo.T[2]);gl.uniform3f(E.uCU,bo.U[0],bo.U[1],bo.U[2]);
  if(X.fl)gl.uniform4f(E.uF,X.fl[0],X.fl[1],X.fl[2],X.fl[3]);else gl.uniform4f(E.uF,0,0,-99,0);
  gl.blendColor(0,0,0,X.cl?1:.45+.3*gb);X.cl=0;gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
 g.save();g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(E.c,0,0,w,h);g.restore();
 /* coût mesuré (calcul + attente de la carte graphique) : au-delà de 13 ms la résolution baisse, sous 7 ms elle remonte */
 if(rend){const c=performance.now()-pn;X.c=X.c==null?c:X.c*.85+c*.15;if(++X.n>20){X.n=0;if(X.c>13&&X.q>.3)X.q=Math.max(.3,X.q-.06);else if(X.c<7&&X.q<1)X.q=Math.min(1,X.q+.03)}}}

function lvEauGL(){if(LWG!==null)return LWG;try{const c=document.createElement('canvas'),gl=c.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:true})||c.getContext('experimental-webgl');if(!gl||!gl.createShader){LWG=false;return false}
 const vs='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}',
 fs=`precision highp float;uniform vec2 R;uniform float T,K,B;uniform vec4 RP[8];
float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
vec3 tile(vec2 q){vec2 u=q/.55,f=fract(u),t=floor(u);float gr=min(min(f.x,1.-f.x),min(f.y,1.-f.y)),n=hs(t)*.06;vec3 c=vec3(.78+n,.9+n,.93+n*.5),gc=vec3(.52,.66,.72);c=gr<.035?gc:mix(gc,c,clamp((gr-.035)/.035,0.,1.));return c-hs(floor(q*40.))*.03;}
void main(){vec2 p=(gl_FragCoord.xy-.5*R)/R.y*6.;p.y=-p.y;float hxx=0.,hxy=0.,hyy=0.;vec2 g=vec2(0.);float D=1.3,am=1.+K*.15;
 for(int i=0;i<8;i++){float fi=float(i),an=.3+fi*.95,l=1.7*pow(.815,fi),wt=1.-.085*fi,k=6.2832/l;vec2 kv=vec2(cos(an),sin(an))*k;float w=sqrt(9.8*k)*.32,a=.85*wt/(k*k*D)*am,ph=dot(kv,p)-w*T+an*7.,s=sin(ph),c=cos(ph);g+=a*c*kv;hxx-=a*s*kv.x*kv.x;hxy-=a*s*kv.x*kv.y;hyy-=a*s*kv.y*kv.y;}
 if(B>.01){float kc=6.2832/.95,ac=.5*B/(kc*kc*D),ct=cos(T*5.);for(int j=0;j<6;j++){float an=float(j)*.5236;vec2 dv=vec2(cos(an),sin(an))*kc;float ph=dot(dv,p),s=cos(ph)*ct,c=-sin(ph)*ct;g+=ac*c*dv;hxx-=ac*s*dv.x*dv.x;hxy-=ac*s*dv.x*dv.y;hyy-=ac*s*dv.y*dv.y;}}
 for(int i=0;i<8;i++){vec4 r=RP[i];float age=T-r.z;if(age<0.||age>4.||r.w<=0.)continue;vec2 dv=p-r.xy;float d=length(dv)+1e-4,f0=age*1.1,env=exp(-age*.9)*exp(-((d-f0)*3.)*((d-f0)*3.))*r.w,k=14.,ph=(d-f0)*k,a=.0035*env;vec2 u=dv/d;g+=a*k*cos(ph)*u;float s2=-a*k*k*sin(ph);hxx+=s2*u.x*u.x;hxy+=s2*u.x*u.y;hyy+=s2*u.y*u.y;}
 vec3 I;for(int c=0;c<3;c++){float d=D*(1.+.025*float(c));float det=(1.+d*hxx)*(1.+d*hyy)-d*d*hxy*hxy,v=1./max(.035,abs(det));if(c==0)I.r=v;else if(c==1)I.g=v;else I.b=v;}
 vec3 fl=tile(p+g*.9),ca=pow(min(I,16.)/16.,vec3(2.1))*1.9+pow(min(I,2.)/2.,vec3(1.5))*.2,col=fl*(.64+ca);col=col*vec3(.74,.93,1.)*.92+vec3(.015,.05,.08);
 vec3 n=normalize(vec3(-g*2.2,1.)),L=normalize(vec3(.35,-.55,.76));col+=pow(max(0.,dot(n,L)),220.)*1.2;
 vec2 v2=gl_FragCoord.xy/R-.5;col*=1.-.7*dot(v2,v2);gl_FragColor=vec4(pow(max(col,0.),vec3(1./1.1)),1.);}`;
 const mk=(ty,src)=>{const s=gl.createShader(ty);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s},pr=gl.createProgram();gl.attachShader(pr,mk(gl.VERTEX_SHADER,vs));gl.attachShader(pr,mk(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw new Error('link');gl.useProgram(pr);
 const bf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const al=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
 LWG={c,gl,uR:gl.getUniformLocation(pr,'R'),uT:gl.getUniformLocation(pr,'T'),uK:gl.getUniformLocation(pr,'K'),uB:gl.getUniformLocation(pr,'B'),uP:gl.getUniformLocation(pr,'RP')}}catch(e){try{console.warn('Eau : WebGL indisponible',e)}catch(x){_ce(x)}LWG=false}return LWG}
function lvEau(g,w,h,now,kp,dt){const E=lvEauGL(),t=(performance.now()/1000)%600;
 if(!E){g.fillStyle='#0b2a3a';g.fillRect(0,0,w,h);g.fillStyle='#bfe8ff';g.font='600 14px Inter,sans-serif';g.textAlign='center';g.fillText(tx('Ce visuel a besoin de WebGL'),w/2,h/2);return}
 /* ondes : une au kick (au hasard), une par note jouée (à l'endroit du trait) */const add=(x,y,a)=>{LWR.push([x,y,t,a]);if(LWR.length>8)LWR.shift()};
 if(playing&&LKICK>LWK&&LKICK<=now){LWK=LKICK;add((Math.random()-.5)*6*w/h*.8,(Math.random()-.5)*4.5,.5)}
 for(const n of LVN){if(n.t<=LWN||n.t>now)continue;add(((n.x||.5)-.5)*6*w/h,((n.y||.5)-.5)*6,.28)}LWN=Math.max(LWN,now);
 LWQ.f=LWQ.f*.95+(dt||.016)*.05;if(++LWQ.n>45){LWQ.n=0;if(LWQ.f>.024&&LWQ.s>.45)LWQ.s-=.08;else if(LWQ.f<.0185&&LWQ.s<1)LWQ.s=Math.min(1,LWQ.s+.04)}let bs2=0;try{const sp=vSpec(24);bs2=Math.max(sp[1],sp[2],sp[3])}catch(e){_ce(e)}LWQ.b+=(bs2-LWQ.b)*(bs2>LWQ.b?.35:.06);
 const s=Math.min(2,dpr)*LWQ.s,cw=Math.max(2,Math.round(w*s)),chh=Math.max(2,Math.round(h*s)),gl=E.gl;if(E.c.width!==cw||E.c.height!==chh){E.c.width=cw;E.c.height=chh}
 gl.viewport(0,0,cw,chh);gl.uniform2f(E.uR,cw,chh);gl.uniform1f(E.uT,t);gl.uniform1f(E.uK,kp||0);gl.uniform1f(E.uB,Math.max(0,(LWQ.b-.35)/.65));const A=new Float32Array(32);LWR.forEach((r,i)=>{A[i*4]=r[0];A[i*4+1]=r[1];A[i*4+2]=r[2];A[i*4+3]=r[3]});gl.uniform4fv(E.uP,A);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
 g.save();g.imageSmoothingEnabled=true;g.drawImage(E.c,0,0,w,h);g.restore()}
/* visuel « Cercle » en 3D, plan-séquence en boucle : vue de face à plat (le halo de spectre autour du globe) → la caméra descend comme une grue
   en tournant autour du globe et en s'en approchant → elle s'en détourne en pivotant et accélère → course d'étoile filante dans les étoiles → fondu et retour */
let LVC=null;
function lvCercle(g,w,h,t,dt,kp,raw,sp,c1,c2,M,cx,cy){dt=Math.min(.05,dt||.016);if(!LVC||t-LVC.last>1.5){LVC={t0:t,last:t,S:[],C:null,D:null,rl:0,v:0}}LVC.last=t;const Q=LVC;
 /* couleurs : une seule couleur pour la planète, son contour et les billes ; elle glisse doucement vers celle des dernières notes (plus de changement d'un coup) */
 {const rgb=c=>{g.fillStyle='#000';g.fillStyle=c;const s=String(g.fillStyle);if(s[0]==='#')return[parseInt(s.slice(1,3),16),parseInt(s.slice(3,5),16),parseInt(s.slice(5,7),16)];const m=s.match(/[\d.]+/g)||[0,0,0];return[+m[0],+m[1],+m[2]]},k=1-Math.exp(-dt*.7),a1=rgb(c1),a2=rgb(c2);if(!Q.k1){Q.k1=a1;Q.k2=a2}for(let i=0;i<3;i++){Q.k1[i]+=(a1[i]-Q.k1[i])*k;Q.k2[i]+=(a2[i]-Q.k2[i])*k}c1='rgb('+Q.k1.map(Math.round).join(',')+')';c2='rgb('+Q.k2.map(Math.round).join(',')+')'}
 /* chronologie : vue de face 10 s → grue 16 s → recul en gardant le globe dans l'axe 9 s → pivot vers l'espace et accélération 6 s → course d'étoile filante 32 s → fondu 2 s */
 const T0=10,T1=T0+16,T2=T1+9,T3=T2+6,T4=T3+32,T5=T4+2;let tc=t-Q.t0;if(tc>T5){Q.t0=t;tc=0;Q.C=null;Q.D=null;Q.v=0;Q.rl=0}
 const ss=u=>{u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)},V=(x,y,z)=>[x,y,z],add=(a,b2)=>[a[0]+b2[0],a[1]+b2[1],a[2]+b2[2]],sub=(a,b2)=>[a[0]-b2[0],a[1]-b2[1],a[2]-b2[2]],mul=(a,k)=>[a[0]*k,a[1]*k,a[2]*k],dot=(a,b2)=>a[0]*b2[0]+a[1]*b2[1]+a[2]*b2[2],crs=(a,b2)=>[a[1]*b2[2]-a[2]*b2[1],a[2]*b2[0]-a[0]*b2[2],a[0]*b2[1]-a[1]*b2[0]],nrm=a=>{const l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l]},lerp=(a,b2,k)=>a+(b2-a)*k,lv=(a,b2,k)=>[lerp(a[0],b2[0],k),lerp(a[1],b2[1],k),lerp(a[2],b2[2],k)];
 const orb=(e,d,ph)=>V(d*Math.cos(e)*Math.cos(ph),d*Math.cos(e)*Math.sin(ph),d*Math.sin(e)),upOf=(e,ph)=>V(-Math.sin(e)*Math.cos(ph),-Math.sin(e)*Math.sin(ph),Math.cos(e));
 /* orbite continue (grue puis recul) : élévation, distance et azimut suivent des courbes douces, sans cassure entre les étapes */
 const orbAt=u=>{const s1=ss((u-T0)/(T1-T0)),u2=Math.max(0,Math.min(1,(u-T1)/(T2-T1))),s2=u2*u2*(2-u2)*.5+u2*u2*.5,e=lerp(lerp(Math.PI/2-.0005,.22,s1),.55,s2),d=lerp(lerp(5,2.6,s1),4.6,s2*s2),ph=-Math.PI/2+2.3*s1+1.5*s2+Math.max(0,u-T0)*.02;return{e,d,ph}};
 let C,F0,Uh;
 if(tc<T2){const o=orbAt(tc);C=orb(o.e,o.d,o.ph);F0=nrm(sub(V(0,0,0),C));Uh=upOf(o.e,o.ph);Q.v=0}
 else{/* pivot : la caméra se détourne du globe en douceur et accélère vers l'espace, puis file à toute allure */
  if(!Q.C){const o=orbAt(T2),o0=orbAt(T2-.05),C1=orb(o.e,o.d,o.ph),C0=orb(o0.e,o0.d,o0.ph),V1=mul(sub(C1,C0),20);Q.C=C1;Q.Up=upOf(o.e,o.ph);Q.D=nrm(add(mul(nrm(V1),.7),add(mul(nrm(C1),.55),V(0,0,.2))));Q.VV=V1;Q.v0=Math.hypot(V1[0],V1[1],V1[2])}
  const sp2=Math.min(1,(tc-T2)/(T3-T2)),s2=ss(sp2),cru=tc>T3?Math.min(1,(tc-T3)/6):0;Q.v=lerp(Q.v0||.6,46,Math.pow(sp2,2.4))+ss(cru)*34+Math.sin(tc*.7)*3*cru+kp*12*cru;{const tgV=mul(Q.D,Q.v),k=1-Math.exp(-dt*(1.2+3*sp2));Q.VV=add(Q.VV,mul(sub(tgV,Q.VV),k))}Q.C=add(Q.C,mul(Q.VV,dt));C=Q.C;
  F0=nrm(lv(nrm(sub(V(0,0,0),C)),Q.D,s2));Q.rl+=dt*(.05+.1*s2+.06*cru);Uh=nrm(add(mul(Q.Up,Math.cos(Q.rl)),mul(crs(Q.D,Q.Up),Math.sin(Q.rl))))}
 const Tg=add(C,F0);
 const F=F0,R=nrm(crs(F,Uh)),U=crs(R,F),f=M,pj=p=>{const q=sub(p,C),z=dot(q,F);if(z<.05)return null;return[cx+f*dot(q,R)/z,cy-f*dot(q,U)/z,z]};
 /* étoiles : points fixes dans l'espace ; celles qui passent derrière la caméra renaissent loin devant */
 if(!Q.S.length)for(let i=0;i<420;i++){const a=Math.random()*6.283,b2=Math.acos(2*Math.random()-1),r=8+Math.random()*40;Q.S.push({p:V(r*Math.sin(b2)*Math.cos(a),r*Math.sin(b2)*Math.sin(a),r*Math.cos(b2)),s:Math.random()})}
 const BS=Math.max(sp[1]||0,sp[2]||0,sp[3]||0),SR=Math.min(1,kp*.9+BS*.5)*(tc>=T2?1:.45);g.save();g.lineCap='round';const vel=Q.VV&&tc>=T2?Q.VV:null;
 for(const st of Q.S){let q=pj(st.p);if(!q||q[2]>140){if(tc>=T2){const far=30+Math.random()*110;st.p=add(add(C,mul(F,far)),add(mul(R,(Math.random()-.5)*far*1.1),mul(U,(Math.random()-.5)*far*1.1)));st.b=t;q=pj(st.p)}if(!q)continue}
  /* étoiles fines : naissent en fondu (plus d'apparition d'un coup), petites, à peine plus grosses de tout près */const fin=st.b!=null?Math.min(1,(t-st.b)/.9):1,al=Math.min(1,(.2+.6*st.s)*(1.5-q[2]/(tc>=T2?120:60))*(1+SR*.7))*fin*fin,sz=(.35+st.s*.8+(q[2]<8?(8-q[2])*.07:0))*(1+SR*.35);if(vel&&Q.v>1.2){const p2=pj(sub(st.p,mul(vel,.05*(1+BS*1.4+kp*.8))));if(p2){g.globalAlpha=al;g.strokeStyle=st.s>.8?c1:'#dfe4ff';g.lineWidth=sz;g.beginPath();g.moveTo(p2[0],p2[1]);g.lineTo(q[0],q[1]);g.stroke();continue}}g.globalAlpha=al*(.7+.3*Math.sin(t*1.7+st.s*20));g.fillStyle=st.s>.85?c1:'#dfe4ff';g.fillRect(q[0]-sz/2,q[1]-sz/2,sz,sz)}
 /* globe et halo dans le plan (z = 0) */const N=sp.length,rot=t*.05,ring=(sc,amp,phs)=>{const P2=[];for(let i=0;i<N*2;i++){const j=i<N?i:2*N-1-i,v=sp[j],a=rot+phs+i/(N*2)*6.2832-1.5708,r=sc+v*amp;P2.push(pj(V(Math.cos(a)*r,Math.sin(a)*r,0)))}return P2},
  path=P2=>{if(P2.some(q=>!q))return false;g.beginPath();const n=P2.length;for(let i=0;i<=n;i++){const q=P2[i%n],nx=P2[(i+1)%n],mx=(q[0]+nx[0])/2,my=(q[1]+nx[1])/2;i?g.quadraticCurveTo(q[0],q[1],mx,my):g.moveTo(mx,my)}g.closePath();return true};
 const gc=pj(V(0,0,0));if(gc){/* rayon apparent exact d'une sphère vue de près (tangentes depuis la caméra) : avant, f/z le sous-estimait et le contour passait à l'intérieur des points */const gr=f/Math.sqrt(Math.max(.05,gc[2]*gc[2]-.9216)),A2=M*.2/f*5;/* (A2 : échelle pour garder la taille de la vue de face) */
  if(kp>.02){const sw=[];for(let i=0;i<48;i++){const a=i/48*6.283,r=1.15+(1-kp)*1.1;sw.push(pj(V(Math.cos(a)*r,Math.sin(a)*r,0)))}if(path(sw)){g.globalAlpha=kp*.55;g.strokeStyle=c1;g.lineWidth=2;g.stroke()}}
  g.globalCompositeOperation='lighter';[[1.02,1.7,0,c2,.22],[1,1.3,.06,c1,.35]].forEach(([sc,amp,phs,c,al])=>{if(path(ring(sc,amp,phs))){const gd=g.createRadialGradient(gc[0],gc[1],gr*.9,gc[0],gc[1],gr*(sc+amp));gd.addColorStop(0,'rgba(0,0,0,0)');gd.addColorStop(.35,c);gd.addColorStop(1,'rgba(0,0,0,0)');g.globalAlpha=al+.25*kp;g.fillStyle=gd;g.fill();g.globalAlpha=.9;g.strokeStyle=c;g.lineWidth=1.4;g.stroke()}});
  const P3=ring(1,1.3,.06);if(path(P3)){g.globalAlpha=.75;g.strokeStyle='#ffffff';g.lineWidth=.8;g.stroke()}g.globalCompositeOperation='source-over';
  for(let i=0;i<96;i++){const a=-rot*2+i/96*6.2832,v=raw[Math.floor(N*.55+(i%48)/48*N*.45)%N]||0,r=1.75+v*.25,q=pj(V(Math.cos(a)*r,Math.sin(a)*r,0));if(!q)continue;g.globalAlpha=.25+.6*v;g.fillStyle=c1;g.beginPath();g.arc(q[0],q[1],Math.max(.5,(.9+v*1.8)*5/q[2]),0,6.283);g.fill()}
  /* globe : disque sombre, sphère de points lumineux répartis régulièrement (réseau de Fibonacci) qui tourne lentement, plus vifs face à nous,
     atmosphère colorée sur le pourtour ; seul l'hémisphère visible est dessiné */g.globalAlpha=1;const gd=g.createRadialGradient(gc[0]-gr*.3,gc[1]-gr*.35,gr*.1,gc[0],gc[1],gr);gd.addColorStop(0,'#1a1730');gd.addColorStop(1,'#06050c');g.fillStyle=gd;g.beginPath();g.arc(gc[0],gc[1],gr*.96,0,6.283);g.fill();
  {/* les points ne vibrent qu'en s'approchant de la boule : rien de loin, puis de plus en plus jusqu'au maximum quand on est tout près */const dC=Math.hypot(C[0],C[1],C[2]),PRX=ss((4.3-dC)/1.5);const NP=460,ga2=Math.PI*(3-Math.sqrt(5)),cr=Math.cos(rot*1.5),sr=Math.sin(rot*1.5);for(let i=0;i<NP;i++){const yy=1-2*(i+.5)/NP,rr=Math.sqrt(1-yy*yy),a=i*ga2,x0=Math.cos(a)*rr,y0=Math.sin(a)*rr,bv=sp[(i*7)%N]||0,vib=.96*(1-PRX*(bv*.014*(.55+.45*Math.sin(t*38+i*1.7))+kp*.006)),p=V(vib*(x0*cr-y0*sr),vib*(x0*sr+y0*cr),vib*yy),vc=sub(C,p),fc=dot(nrm(p),nrm(vc));if(fc<=0)continue;const q=pj(p);if(!q)continue;const lat=Math.abs(yy),hl=i%23===0;g.globalAlpha=Math.min(1,(.18+.62*fc)*(1+kp*.6))*(hl?1:.85);g.fillStyle=hl?c1:(lat>.7?'#cfd6ff':'#ffffff');const s3=Math.max(.6,(hl?2.2:1.15)*f*.011/q[2]*(.6+.4*fc));g.fillRect(q[0]-s3/2,q[1]-s3/2,s3,s3)}}
  {const at=g.createRadialGradient(gc[0],gc[1],gr*.82,gc[0],gc[1],gr*1.22);at.addColorStop(0,'rgba(0,0,0,0)');at.addColorStop(.45,c1);at.addColorStop(1,'rgba(0,0,0,0)');g.globalCompositeOperation='lighter';g.globalAlpha=.32+.25*kp;g.fillStyle=at;g.beginPath();g.arc(gc[0],gc[1],gr*1.22,0,6.283);g.fill();g.globalCompositeOperation='source-over'}
  
  g.globalAlpha=.9;g.strokeStyle=c1;g.lineWidth=1.6;g.beginPath();g.arc(gc[0],gc[1],gr*.96,0,6.283);g.stroke();
  /* moitié avant du halo redessinée par-dessus le globe (profondeur) */if(tc>T0){const P4=ring(1,1.3,.06);if(!P4.some(q=>!q)){g.globalAlpha=.8;g.strokeStyle=c1;g.lineWidth=1.4;g.beginPath();let op=false;P4.forEach(q=>{if(q[2]<gc[2]){op?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]);op=true}else op=false});g.stroke()}}}
 /* fondu de retour à la vue de départ */if(tc>T4){g.globalAlpha=Math.min(1,(tc-T4)/(T5-T4));g.fillStyle='#06050d';g.fillRect(0,0,w,h)}else if(tc<.8&&Q.t0>0){g.globalAlpha=1-tc/.8;g.fillStyle='#06050d';g.fillRect(0,0,w,h)}
 g.restore()}
/* visuel « Orbe », plan-séquence en boucle (~95 s) : l'orbe telle qu'elle est (14 s) → la caméra s'enfonce dans son nuage lumineux, tout ralentit (16 s)
   → on entre dans une fumée volumétrique épaisse (8 s) → on erre dans la brume (52 s) : éclairs de couleur diffus au rythme du son, teinte qui glisse lentement,
   dérive tantôt vers la gauche tantôt vers la droite, léger roulis → on ressort vers l'orbe (4 s). La fumée est calculée en WebGL (bruit 3D en couches) */
let LVOB=null,LFG=null;
function orbDraw(g,t,dt,kp,L,hu,cx,cy,M,ns){const N=96,sp=lvSpec(N),R=M*.19*(1+.22*kp+.12*L),pts=[];for(let i=0;i<N;i++){const j=i<N/2?i:N-1-i,v=sp[Math.floor(j*1.6)%N]||0,a=i/N*6.2832-1.5708+t*.15,r=R*(1+.6*v+.04*Math.sin(t*2+i*.4));pts.push([cx+Math.cos(a)*r,cy+Math.sin(a)*r])}
  for(let k=3;k>=1;k--){g.beginPath();pts.forEach((q,i)=>{const n=pts[(i+1)%N],mx=(q[0]+n[0])/2,my=(q[1]+n[1])/2;const sx=cx+(mx-cx)*(1+k*.09),sy=cy+(my-cy)*(1+k*.09);i?g.quadraticCurveTo(cx+(q[0]-cx)*(1+k*.09),cy+(q[1]-cy)*(1+k*.09),sx,sy):g.moveTo(sx,sy)});g.closePath();g.strokeStyle='hsla('+((hu+k*40)%360)+',90%,65%,'+(.18/k+.1*kp)+')';g.lineWidth=2;g.stroke()}
  const gr=g.createRadialGradient(cx,cy,R*.1,cx,cy,R*1.6);gr.addColorStop(0,'hsla('+((hu+60)%360)+',100%,'+(70+20*kp)+'%,1)');gr.addColorStop(.55,'hsla('+hu+',90%,55%,.9)');gr.addColorStop(1,'hsla('+((hu+300)%360)+',90%,40%,.15)');g.fillStyle=gr;g.shadowColor='hsl('+hu+',100%,60%)';g.shadowBlur=(30+40*kp)*(ns==null||ns===false?1:ns===true?0:ns);g.beginPath();pts.forEach((q,i)=>{const n=pts[(i+1)%N],mx=(q[0]+n[0])/2,my=(q[1]+n[1])/2;i?g.quadraticCurveTo(q[0],q[1],mx,my):g.moveTo(mx,my)});g.closePath();g.fill();g.shadowBlur=0;
  if(!LVP.length)for(let i=0;i<70;i++)LVP.push({a:Math.random()*6.283,r:.3+Math.random()*.7,s:.2+Math.random()*.8,z:Math.random()});LVP.forEach(q=>{q.a+=dt/1000*(.05+q.s*.15)*(1+kp*2);const rr=M*(.32+q.r*.45)*(1+.08*kp),x=cx+Math.cos(q.a)*rr,y=cy+Math.sin(q.a)*rr*.85;g.fillStyle='hsla('+((hu+q.z*120)%360)+',90%,75%,'+(.25+.5*q.z)+')';g.beginPath();g.arc(x,y,.8+q.z*1.8+kp*1.2,0,6.283);g.fill()})}
function lvFogGL(){if(LFG!==null)return LFG;try{const c=document.createElement('canvas'),gl=c.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:true})||c.getContext('experimental-webgl');if(!gl||!gl.createShader){LFG=false;return false}
 const vs='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}',fs=`precision highp float;uniform vec2 R,YP;uniform vec3 CP;uniform float T,H,K;uniform vec4 FL[6];
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1.,0.,0.)),f.x),mix(h3(i+vec3(0.,1.,0.)),h3(i+vec3(1.,1.,0.)),f.x),f.y),mix(mix(h3(i+vec3(0.,0.,1.)),h3(i+vec3(1.,0.,1.)),f.x),mix(h3(i+vec3(0.,1.,1.)),h3(i+vec3(1.,1.,1.)),f.x),f.y),f.z);}
float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n3(p);p=p*2.03+vec3(1.7,9.2,3.1);a*=.5;}return s;}
vec3 hsv(float h,float s,float v){vec3 c=clamp(abs(mod(h*6.+vec3(0.,4.,2.),6.)-3.)-1.,0.,1.);return v*mix(vec3(1.),c,s);}
void main(){vec2 uv=(gl_FragCoord.xy-.5*R)/R.y;vec3 rd=normalize(vec3(uv*1.15,1.));float cy=cos(YP.x),sy=sin(YP.x);rd=vec3(rd.x*cy+rd.z*sy,rd.y,-rd.x*sy+rd.z*cy);float cp=cos(YP.y),sp2=sin(YP.y);rd=vec3(rd.x,rd.y*cp-rd.z*sp2,rd.y*sp2+rd.z*cp);
 vec3 acc=vec3(0.);float tr=1.;vec3 base=hsv(H,.5,.95),deep=hsv(H+.1,.75,.32);
 for(int i=0;i<11;i++){float tt=.22+float(i)*.33;vec3 p=CP+rd*tt;vec3 q=p*1.05+vec3(0.,T*.02,T*.012);float f0=fbm(q),d=smoothstep(.42,.78,f0);float lit=clamp(.5+(f0-fbm(q+vec3(.25,.35,0.)))*4.,0.,1.);d*=.42*(1.-float(i)/18.);
  vec3 col=mix(deep,base,lit*.9+.1);
  for(int j=0;j<6;j++){vec4 f=FL[j];float age=T-f.z;if(age<0.||age>3.5)continue;float gl2=exp(-length(uv-f.xy)*(2.6/(1.+age*.6)))*exp(-age*1.4);col+=hsv(f.w,.75,1.)*gl2*(.5+d*2.)*1.4;}
  acc+=tr*col*d;tr*=1.-d;}
 acc+=tr*deep*.7;acc*=1.+K*.22;float vg=1.-.45*dot(uv,uv);gl_FragColor=vec4(pow(max(acc*vg,0.),vec3(.9)),1.);}`;
 const mk=(ty,src)=>{const s=gl.createShader(ty);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s},pr=gl.createProgram();gl.attachShader(pr,mk(gl.VERTEX_SHADER,vs));gl.attachShader(pr,mk(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw new Error('link');gl.useProgram(pr);
 const bf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const al=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
 const U=n=>gl.getUniformLocation(pr,n);LFG={c,gl,uR:U('R'),uCP:U('CP'),uYP:U('YP'),uT:U('T'),uH:U('H'),uK:U('K'),uF:U('FL')}}catch(e){try{console.warn('Orbe : brume WebGL indisponible',e)}catch(x){_ce(x)}LFG=false}return LFG}
function lvOrbe(g,w,h,t,dt,kp,L,hu,cx,cy,M){dt=Math.min(.05,dt||.016);if(!LVOB||t-LVOB.last>1.5)LVOB={t0:t,last:t,tv:t,D:[0,0],vx:0,vt:0,tvx:0,Z:0,H:hu/360,Ht:hu/360,hn:t+10,F:[],fk:-9,fn:0};const Q=LVOB;Q.last=t;
 const T0=14,T1=T0+16,T2=T1+8,T3=T2+52,T4=T3+4,E=lvFogGL();let tc=t-Q.t0;if(!E&&tc>T0){Q.t0=t;tc=0}if(tc>T4){Q.t0=t;tc=0}
 const ss=u=>{u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)},sA=ss((tc-T0)/(T2-T0)),out=tc>T3?ss((tc-T3)/(T4-T3)):0;
 /* temps de l'orbe : ralentit à mesure qu'on s'enfonce dans le nuage */const ts=tc<T3?1-.85*sA:lerp1(.15,1,out);Q.tv+=dt*ts;
 /* zoom vers un point du nuage lumineux (en haut à droite de l'orbe) */const zA=tc<T3?Math.exp(sA*Math.log(14)):1,R=M*.19,tx=cx+Math.cos(-.65)*R*.95,ty=cy+Math.sin(-.65)*R*.95,fk=Math.pow(sA,3)*.35,fx=cx+(tx-cx)*fk,fy=cy+(ty-cy)*fk;
 const fogA=tc<T3?Math.pow(ss((tc-(T0+8))/(T2-(T0+8))),1.8):1-out;if(E&&!Q.warm){Q.warm=1;try{E.c.width=E.c.height=8;E.gl.viewport(0,0,8,8);E.gl.uniform2f(E.uR,8,8);E.gl.drawArrays(E.gl.TRIANGLE_STRIP,0,4);E.gl.finish&&E.gl.finish()}catch(e){_ce(e)}}
 if(fogA<.999){g.save();if(zA>1.001){g.translate(cx,cy);g.scale(zA,zA);g.translate(-fx,-fy)}orbDraw(g,Q.tv,dt*1000*ts,kp*(1-sA*.6),L,hu,cx,cy,M,Math.max(0,Math.min(1,(3.4-zA)/1.6)));g.restore()}
 if(E&&fogA>.001){/* teinte : glisse lentement, change de temps en temps */if(Q.Hb==null)Q.Hb=Q.H;if(t>Q.hn){Q.Hb+=(Math.random()-.5)*.08;Q.hn=t+12+Math.random()*10}if(!Q.C3){Q.C3=[0,0,0];Q.yaw=0;Q.pit=0}{const C3=Q.C3,rg=.17*Math.sin(C3[0]*.45)+.1*Math.sin(C3[2]*.17+1.3)+.05*Math.sin(C3[1]*1.3),Ht=Q.Hb+rg;Q.H+=(Ht-Q.H)*(1-Math.exp(-dt*.3))}
  /* dérive : tantôt à gauche, tantôt à droite, on avance doucement */if(t>Q.vt){Q.tvx=(Q.vx>0?-1:1)*(Math.random()<.25?-1:1)*(.12+Math.random()*.2);Q.vt=t+7+Math.random()*7}Q.vx+=(Q.tvx-Q.vx)*(1-Math.exp(-dt*.35));Q.yaw+=Q.vx*.9*dt;Q.pit=Math.sin(t*.07)*.12;{const sp=(.16+.12*fogA)*(1+kp*.25);Q.C3[0]+=Math.sin(Q.yaw)*sp*dt;Q.C3[2]+=Math.cos(Q.yaw)*sp*dt;Q.C3[1]+=Math.sin(t*.13)*.05*dt}
  /* éclairs diffus : au kick, et aux notes (couleur proche de la teinte, parfois complémentaire) */const addF=(x,y,hh)=>{Q.F.push([x,y,t%600,hh]);if(Q.F.length>6)Q.F.shift()};if(playing&&LKICK>Q.fk&&LKICK<=(ac?ac.currentTime:0)){Q.fk=LKICK;/* éclairs plus rares : un kick sur trois environ, et jamais deux à moins de 1,2 s */if(t-(Q.lf||0)>1.2&&Math.random()<.35){Q.lf=t;addF((Math.random()-.5)*1.1,(Math.random()-.5)*1.4,Q.H+(Math.random()<.3?.5:(Math.random()-.5)*.25))}}
  const now=ac?ac.currentTime:0;for(const n of LVN){if(n.t<=Q.fn||n.t>now)continue;if(Math.random()<.08&&t-(Q.lf||0)>1.2){Q.lf=t;addF(((n.x||.5)-.5)*1.2,((n.y||.5)-.5)*-1.6,Q.H+(Math.random()-.5)*.35)}}Q.fn=Math.max(Q.fn,now);
  const s=Math.min(1.5,dpr)*.42,cw=Math.max(2,Math.round(w*s)),chh=Math.max(2,Math.round(h*s)),gl=E.gl;if(E.c.width!==cw||E.c.height!==chh){E.c.width=cw;E.c.height=chh}gl.viewport(0,0,cw,chh);gl.uniform2f(E.uR,cw,chh);gl.uniform3f(E.uCP,Q.C3[0],Q.C3[1],Q.C3[2]);gl.uniform2f(E.uYP,Q.yaw,Q.pit);gl.uniform1f(E.uT,t%600);gl.uniform1f(E.uH,((Q.H%1)+1)%1);gl.uniform1f(E.uK,kp||0);const A=new Float32Array(24);Q.F.forEach((f,i)=>{A[i*4]=f[0];A[i*4+1]=f[1];A[i*4+2]=f[2];A[i*4+3]=((f[3]%1)+1)%1});gl.uniform4fv(E.uF,A);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
  /* posé avec un léger roulis (pov qui flotte) */g.save();g.globalAlpha=fogA;g.imageSmoothingEnabled=true;const rl=Math.sin(t*.09)*.03+Q.vx*.3;g.translate(w/2,h/2);g.rotate(rl);g.scale(1.12,1.12);g.drawImage(E.c,-w/2,-h/2,w,h);g.restore()}}
function lerp1(a,b2,k){return a+(b2-a)*k}
/* Gammes en 3D : artefact ancien rendu comme un bijou (WebGL, lancer de rayons sur formes) — anneau et barres de la gamme en bronze patiné brillant,
   pierres précieuses serties sur les 12 notes (une teinte par degré de la gamme), fil d'énergie qui se trace de note en note ; caméra de face puis lent travelling autour */
let LRG=null;
const GEMS=[[.85,.06,.12],[.08,.25,.85],[.05,.62,.32],[.55,.18,.78],[.95,.62,.08],[.12,.7,.78],[.95,.35,.55],[.85,.82,.2],[.3,.85,.45],[.25,.35,.95],[.9,.45,.15],[.7,.1,.6]];
function lvRoueGL(){if(LRG!==null)return LRG;try{const c=document.createElement('canvas'),gl=c.getContext('webgl',{alpha:true,premultipliedAlpha:false,antialias:false,preserveDrawingBuffer:true})||c.getContext('experimental-webgl');if(!gl||!gl.createShader){LRG=false;return false}
 const vs='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}',fs=`precision highp float;uniform vec2 R;uniform float T,K,FO;uniform vec3 CP,CF,CR,CU;uniform vec4 GC[12];uniform float GG[12];uniform vec4 BR[12];uniform vec4 TR[8];uniform vec3 AL,AD;uniform float VG,VS,VO;
const float PI=3.14159265;
vec3 np(float pc){float a=pc*PI/6.;return vec3(sin(a),cos(a),0.);}
float tz(vec3 p,float r,float t){vec2 q=vec2(length(p.xy)-r,p.z);return length(q)-t;}
float cap(vec3 p,vec3 a,vec3 b,float r){vec3 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h)-r;}
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1.,0.,0.)),f.x),mix(h3(i+vec3(0.,1.,0.)),h3(i+vec3(1.,1.,0.)),f.x),f.y),mix(mix(h3(i+vec3(0.,0.,1.)),h3(i+vec3(1.,0.,1.)),f.x),mix(h3(i+vec3(0.,1.,1.)),h3(i+vec3(1.,1.,1.)),f.x),f.y),f.z);}
float fbm(vec3 p){return .55*n3(p)+.3*n3(p*2.1+3.1)+.15*n3(p*4.3+7.7);}
/* pierres : taille octogonale allongée (pointes aux extrémités), couchées le long de l'anneau ; couronne à facettes (table + étoiles + facettes de bord) ; logement de bronze qui épouse la silhouette, 2 griffes */
/* végétation : veines organiques qui serpentent sur l'anneau, masque de croissance autour du point de départ */
float vein(float a,float f){a+=VO;f+=VO*1.7;float a1=abs(sin(a*13.+f*1.7+sin(a*31.)*.7)),a2=abs(sin(f*2.3+a*28.+sin(a*5.)*1.6)),a3=abs(sin(a*24.+f*3.1+sin(a*13.)*.9)),a4=abs(sin(a*18.-f*3.3+sin(a*7.)*1.2));return max(max(1.-smoothstep(.0,.42,a1),(1.-smoothstep(.0,.36,a2))*.85),max((1.-smoothstep(.0,.3,a3))*.3,(1.-smoothstep(.0,.38,a4))*.75));}
float vgm1(float a,float f,float c){float o=VO,h1=fract(sin(c*12.9898+o*78.233)*43758.5453),h2=fract(sin(c*39.346+o*11.135)*24634.634);float ca=(c+.5+(h1-.5)*.5)*PI*.25,cf=(mod(c,2.)<.5?-PI*.5:PI*.5)+(h2-.5)*.9;float da=mod(a-ca+PI,2.*PI)-PI,df=mod(f-cf+PI,2.*PI)-PI;vec2 q=vec2(da/.42,df/2.5);float r=length(q),th=atan(q.y,q.x);float ry=.5+.5*pow(abs(cos(th*3.5+h1*6.283)),2.)+.12*sin(th*11.+h2*9.+T*.5);float g=VG*1.2-h2*.16+.02*sin(T*.7+c);return 1.-smoothstep(g*ry-.06,g*ry,r);}
float vgm(float a,float f){if(VG<.001)return 0.;float c=floor(mod(a,2.*PI)/(PI*.25));return max(vgm1(a,f,c),max(vgm1(a,f,mod(c+1.,8.)),vgm1(a,f,mod(c+7.,8.))));}
float oct2(vec2 q,float L,float w){q=abs(q);return max(max(q.x-L,q.y-w),dot(q,vec2(.63,.776))-(.63*L+.18*w));}
float setting(vec3 p,vec3 c,float s){vec3 ay=normalize(c),ax=vec3(ay.y,-ay.x,0.);vec3 l=p-c-vec3(0.,0.,.062);vec2 q=vec2(dot(l,ax),dot(l,ay))/s;float h=oct2(q,1.1,.6);float rim=max(abs(h)-.075,abs(l.z/s+.05)-.17);float claw=length(vec3(abs(q.x)-1.02,q.y,l.z/s-.2))-.085;return min(rim,claw)*s;}
float gem(vec3 p,vec3 c,float s){vec3 ay=normalize(c),ax=vec3(ay.y,-ay.x,0.);vec3 l=p-c-vec3(0.,0.,.062);vec3 q=vec3(abs(dot(l,ax)),abs(dot(l,ay)),l.z)/s;float d=oct2(q.xy,1.,.5);
 d=max(d,q.z-.3);d=max(d,dot(q,vec3(.29,0.,.957))-.47);d=max(d,dot(q,vec3(0.,.45,.893))-.46);d=max(d,dot(q,vec3(.34,.38,.86))-.52);d=max(d,dot(q,vec3(.62,.2,.76))-.72);d=max(d,dot(q,vec3(.15,.66,.74))-.5);d=max(d,-q.z-.16);return d*s*.85;}
vec3 map(vec3 p){float rr=length(p.xy),ang=atan(p.x,p.y),phi=atan(p.z,rr-1.);float d=tz(p,1.,.055)-.0055*sin(ang*44.+phi*2.)-.002*sin(ang*190.),m=1.,id=-1.;{float gm=vgm(ang,phi);if(gm>0.)d-=.022*gm*vein(ang,phi)*(1.+.18*sin(T*2.6+ang*3.));}
  /* anneaux intérieur (bandeau aplati) et extérieur (fine bague), reliés à l'anneau principal par de petits ponts de bronze entre les pierres */{float gv=vgm(ang+2.3,atan(p.z,rr-.845)),gw=vgm(ang+4.1,atan(p.z,rr-1.135));vec2 qi=vec2(rr-.845,p.z);float di=length(qi*vec2(1.,1.7))/1.7-.014,dq=tz(p,1.135,.012);if(gv>0.)di-=.012*gv*vein(ang*1.3+2.,atan(p.z,rr-.845));if(gw>0.)dq-=.011*gw*vein(ang*1.2+4.,atan(p.z,rr-1.135));d=min(d,di);d=min(d,dq);float ab=(floor(ang/(PI/6.))+.5)*PI/6.;vec3 dir=vec3(sin(ab),cos(ab),0.);d=min(d,cap(p,dir*.858,dir*.955,.0095));d=min(d,cap(p,dir*1.05,dir*1.125,.0085));}
 float fi=mod(floor(ang/(PI/6.)+.5)+12.,12.);/* seule la pierre la plus proche compte (12 fois moins de calcul) */for(int i=0;i<12;i++){if(abs(float(i)-fi)>.5)continue;vec3 c=np(float(i));float sz=GC[i].w>.5?.13:.085;float bz=setting(p,c,sz);if(bz<d){d=bz;m=1.;}float gd=gem(p,c,sz);if(gd<d){d=gd;m=2.;id=float(i);}}
 return vec3(d,m,id);}
vec3 nrm(vec3 p){vec2 e=vec2(.0015,-.0015);return normalize(e.xyy*map(p+e.xyy).x+e.yyx*map(p+e.yyx).x+e.yxy*map(p+e.yxy).x+e.xxx*map(p+e.xxx).x);}
vec3 hsv(float h,float s,float v){vec3 c=clamp(abs(mod(h*6.+vec3(0.,4.,2.),6.)-3.)-1.,0.,1.);return v*mix(vec3(1.),c,s);}
float segd(vec3 ro,vec3 rd,vec3 a,vec3 b,out float u){vec3 ba=b-a,oa=ro-a;float bb=dot(ba,ba),br=dot(ba,rd),bo=dot(ba,oa),ro2=dot(rd,oa);float den=bb-br*br;float s=clamp((bo-br*ro2)/max(den,1e-4),0.,1.);u=s;vec3 q=a+ba*s;float tt=max(dot(q-ro,rd),0.);return length(ro+rd*tt-q);}
/* studio photo vu depuis l'intérieur des pierres : fond sombre, deux grandes boîtes à lumière, un spot, lumière d'appoint côté caméra */
vec3 genv(vec3 r){vec3 e=vec3(.018,.016,.024)+vec3(.3,.27,.26)*smoothstep(-.3,1.,r.y)*.5;e+=vec3(1.,.95,.88)*3.2*smoothstep(.84,.95,dot(r,normalize(vec3(.55,.7,.45))));e+=vec3(.8,.87,1.)*2.2*smoothstep(.87,.97,dot(r,normalize(vec3(-.7,.15,.65))));e+=vec3(1.)*2.*smoothstep(.95,.99,dot(r,normalize(vec3(.15,-.45,.88))));e+=vec3(.85,.85,1.)*.55*smoothstep(.55,.98,r.z);return e;}
void main(){vec2 uv=(gl_FragCoord.xy-.5*R)/R.y;vec3 ro=CP,rd=normalize(uv.x*CR+uv.y*CU+FO*CF);vec4 o=vec4(0.);
 /* fil d'énergie des notes (lueur le long des segments récents, tête plus vive) */vec3 glw=vec3(0.);
 /* tracé façon serpent : droit de note en note, la tête file en 0,1 s ; la queue suit exactement le même chemin avec 0,3 s de retard et s'efface en dégradé
    (chaque point du tracé vit 0,3 s après le passage de la tête) : entre deux notes le serpent se rétracte jusqu'à disparaître */
 for(int i=0;i<8;i++){vec4 s=TR[i];if(s.z>20.)continue;vec3 A=np(s.x)*.93+vec3(0.,0.,.05),B=np(s.y)*.93+vec3(0.,0.,.05);bool lst=s.z<9.;float ag=lst?s.z:s.z-10.;
  float dr=clamp(ag/.1,0.,1.),tu=clamp((ag-.3)/.1,0.,1.);if(tu>=dr)continue;float u;vec3 Ta=mix(A,B,tu),Bh=mix(A,B,dr);float dd=segd(ro,rd,Ta,Bh,u);float gu=tu+u*(dr-tu),fa=clamp(1.-(ag-gu*.1)/.3,0.,1.);fa=fa*fa*(3.-2.*fa);
  vec3 hc=hsv(fract(s.w),.62,1.);glw+=(mix(hc,vec3(1.),.75)*exp(-dd*300.)*1.1+hc*exp(-dd*80.)*.6+hc*exp(-dd*18.)*.12)*fa;
  if(lst&&dr>tu){float u2;float dp=segd(ro,rd,Bh,Bh+vec3(.0001,0.,0.),u2);float bl=(1.+.2*sin(T*9.))*clamp(1.-(ag-.1)/.3,0.,1.);glw+=mix(hc,vec3(1.),.65)*(exp(-dp*70.)*1.4+exp(-dp*18.)*.2)*bl;}
  if(lst){
   /* impact sur la pierre : éclat bref en étoile (comme un reflet d'objectif) */float im=ag>.1?exp(-(ag-.1)*5.5):0.;if(im>.01){vec3 qB=B-ro;float zB=dot(qB,CF);vec2 uB=vec2(dot(qB,CR),dot(qB,CU))/zB*FO,du=uv-uB;float st=exp(-abs(du.y)*900.)*exp(-abs(du.x)*30.)+exp(-abs(du.x)*900.)*exp(-abs(du.y)*30.)*.7;float rr2=length(du);glw+=mix(hc,vec3(1.),.7)*im*(st*1.4+exp(-rr2*160.)*1.6+exp(-rr2*40.)*.25);}}}
 float b=dot(ro,rd),c=dot(ro,ro)-1.24*1.24,h=b*b-c;if(h>0.){float t=max(0.,-b-sqrt(h)),tmax=-b+sqrt(h);vec3 hit=vec3(0.);bool got=false;
  float mn=9.;for(int i=0;i<52;i++){vec3 p=ro+rd*t;vec3 r=map(p);mn=min(mn,r.x);if(r.x<.0012*t){hit=r;got=true;break;}t+=r.x*.9;if(t>tmax)break;}
  /* aura d'énergie autour de l'anneau */glw+=vec3(.55,.35,1.)*exp(-mn*38.)*.22*(1.+K*.8);
  if(got){vec3 p=ro+rd*t,n=nrm(p),L=normalize(vec3(.5,.75,.55)),L2=normalize(vec3(-.6,-.2,.5));float dif=max(dot(n,L),0.),dif2=max(dot(n,L2),0.)*.35;vec3 hv=normalize(L-rd);float ao=clamp(map(p+n*.05).x/.05,0.,1.)*.45+.55;vec3 col;
   if(hit.y<1.5){/* bronze poli fait main : torsade et martelage (relief), oxydation sombre seulement dans les creux, reflets d'un studio photo (boîtes à lumière) avec effet Fresnel métallique */vec3 q2=p*22.;float f0=n3(q2);vec3 bn=normalize(n+(vec3(n3(q2+vec3(.02,0.,0.)),n3(q2+vec3(0.,.02,0.)),n3(q2+vec3(0.,0.,.02)))-f0)*3.2);vec3 q3=p*58.;float g0=n3(q3);bn=normalize(bn+(vec3(n3(q3+vec3(.03,0.,0.)),n3(q3+vec3(0.,.03,0.)),n3(q3+vec3(0.,0.,.03)))-g0)*2.);
    float ox=clamp((1.-ao)*1.2+smoothstep(.55,.8,n3(p*6.))*.25,0.,1.);float tv=n3(p*3.+5.);vec3 F0=mix(mix(vec3(1.,.76,.4),vec3(.93,.6,.33),tv),vec3(.32,.2,.1),ox);float rough=mix(.08,.45,ox);vec3 r=reflect(rd,bn);float cv=max(dot(bn,-rd),0.);vec3 F=F0+(1.-F0)*pow(1.-cv,5.);
    vec3 env=vec3(.015,.012,.014)+vec3(.55,.42,.3)*(smoothstep(-.4,.9,r.y)*1.1+.15);env+=vec3(1.,.93,.82)*2.4*smoothstep(.86,.97,dot(r,normalize(vec3(.55,.7,.45))));env+=vec3(.75,.82,1.)*1.3*smoothstep(.9,.98,dot(r,normalize(vec3(-.7,.15,.65))));env+=vec3(1.,.8,.55)*.7*smoothstep(.5,1.,-r.y)*.15;
    float sp=pow(max(dot(bn,hv),0.),mix(220.,30.,rough));col=F*env*(1.-rough*.5)+F*sp*1.8+F0*.35*dif;/* éclairs de la fumée : liseré coloré et reflet sur le bronze */col+=F*AL*(pow(max(dot(bn,AD),0.),2.)*.7+pow(max(dot(reflect(rd,bn),AD),0.),18.)*1.6);col+=K*.08*vec3(1.,.75,.45);col*=mix(1.,ao,.7);
    {float rr4=length(p.xy),an4=atan(p.x,p.y),ph4=atan(p.z,rr4-1.),gq=vgm(an4,ph4),vm=gq*vein(an4,ph4)*(1.-smoothstep(.07,.095,abs(rr4-1.)));if(abs(rr4-.845)<.045){gq=vgm(an4+2.3,atan(p.z,rr4-.845));vm=gq*vein(an4*1.3+2.,atan(p.z,rr4-.845));}else if(abs(rr4-1.135)<.04){gq=vgm(an4+4.1,atan(p.z,rr4-1.135));vm=gq*vein(an4*1.2+4.,atan(p.z,rr4-1.135));}if(vm>.02){vec3 vc=mix(vec3(.02,.16,.04),vec3(.25,.72,.2),smoothstep(.2,1.,vm))*(.35+.75*max(dot(bn,L),0.));float wsp=pow(max(dot(bn,hv),0.),26.)*.45;vec3 vcol=vc+vec3(.6,1.,.6)*wsp+vec3(.1,.5,.15)*.12*(1.+K)+vec3(.35,1.,.75)*gq*(1.-gq)*1.4*(.6+.4*sin(T*1.7+an4*6.));col=mix(col,vcol,smoothstep(.02,.6,vm));}}
    {float rr3=length(p.xy);if(abs(rr3-1.)<.07&&p.z>.0){float an=atan(p.x,p.y),cl=an*15.2789,ci=floor(cl);vec2 lc=vec2(fract(cl),(rr3-1.)/.07*.5+.5);float hh=h3(vec3(ci,7.,3.)),hb=h3(vec3(ci,1.,9.));float gl=0.;gl+=step(.5,hh)*(1.-smoothstep(.06,.1,abs(lc.x-.5)))*step(.25,lc.y)*step(lc.y,.75);gl+=step(.3,hb)*(1.-smoothstep(.06,.1,abs(lc.y-.5)))*step(.2,lc.x)*step(lc.x,.8);gl+=step(.6,fract(hh*7.))*(1.-smoothstep(.05,.09,abs(lc.x-lc.y)))*step(.2,lc.x)*step(lc.x,.8);gl+=step(.7,fract(hb*5.))*(1.-smoothstep(.07,.11,abs(length(lc-.5)-.22)));gl=clamp(gl,0.,1.)*step(.08,fract(cl*.25+.04))*(.65+.35*step(.2,h3(vec3(ci,4.,4.))));float wv=.5+.5*sin(an*2.-T*.9);vec3 gcl=mix(vec3(.45,.8,1.),vec3(.8,.5,1.),.5+.5*sin(an*3.+T*.2));col=mix(col,col*.55,gl*.6);col+=gcl*gl*(.12+.55*pow(wv,6.)+K*.25);}}}
   else{/* pierre précieuse taillée, rendu physique simplifié : reflet de surface (Fresnel), lumière qui entre, rebondit sur une facette du pavillon et ressort
     (chaque facette renvoie une autre zone du studio : mosaïque de facettes claires et sombres), absorption dans la masse (Beer-Lambert : plus le trajet est long,
     plus la couleur est profonde), dispersion (3 indices de réfraction : le « feu »), scintillement des arêtes ; la pierre s'allume quand sa note joue */vec3 gc=vec3(.3);float gg=0.,ins=0.;for(int i=0;i<12;i++){if(abs(float(i)-hit.z)<.5){gc=GC[i].rgb;gg=GG[i];ins=GC[i].w;}}
    float cs=max(dot(n,-rd),0.);vec3 fq=floor(n*7.+.5);float q1=h3(fq*1.7+3.),q2=h3(fq*2.3+11.),q3=h3(fq*3.1+5.);vec3 rs=reflect(rd,n);float Fr=.07+.93*pow(1.-cs,5.);vec3 refl=genv(rs);
    vec3 pv=normalize(vec3(q1-.5,q2-.5,-.9-q3*.6)),ex=vec3(0.,0.,1.2);vec3 bR=genv(normalize(reflect(refract(rd,n,.565),pv)+ex)),bG=genv(normalize(reflect(refract(rd,n,.556),pv)+ex)),bB=genv(normalize(reflect(refract(rd,n,.547),pv)+ex));
    vec3 body=vec3(bR.r,bG.g,bB.b);vec3 sat=normalize(gc+.02)*length(gc);float path=.5+1.6*q3+(1.-cs)*.9;vec3 tra=exp(-(1.-sat)*path*2.6);float on=ins>.5?1.:.55;
    col=(body*tra*1.15+sat*sat*.05)*on*(1.-Fr)+refl*Fr*1.1;col+=vec3(1.)*pow(max(dot(rs,L),0.),260.)*2.6+vec3(1.)*pow(max(dot(rs,L2),0.),300.)*1.2;
    col+=sat*AL*.35*on;float core=pow(cs,2.2);col+=sat*gg*(.25+1.1*core)*tra*1.6+mix(sat,vec3(1.),.45)*gg*core*core*.45;}
   col+=glw;o=vec4(pow(col,vec3(.88)),1.);}
 }
 if(o.a<.5){float a=clamp(max(glw.r,max(glw.g,glw.b)),0.,1.);o=vec4(glw/max(a,.001),a);}
 gl_FragColor=o;}`;
 const mk=(ty,src)=>{const s=gl.createShader(ty);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s},pr=gl.createProgram();gl.attachShader(pr,mk(gl.VERTEX_SHADER,vs));gl.attachShader(pr,mk(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw new Error('link');gl.useProgram(pr);
 const bf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const al=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
 const U=n=>gl.getUniformLocation(pr,n);LRG={c,gl,u:{R:U('R'),T:U('T'),K:U('K'),FO:U('FO'),CP:U('CP'),CF:U('CF'),CR:U('CR'),CU:U('CU'),GC:U('GC'),GG:U('GG'),BR:U('BR'),TR:U('TR'),AL:U('AL'),AD:U('AD'),VG:U('VG'),VS:U('VS'),VO:U('VO')},q:.9,f:.016,n:0}}catch(e){try{console.warn('Gammes 3D indisponible',e)}catch(x){_ce(x)}LRG=false}return LRG}
const hexHue=c=>{if(!/^#[0-9a-f]{6}$/i.test(c||''))return .75;const n=parseInt(c.slice(1),16),r=(n>>16)/255,g=(n>>8&255)/255,b=(n&255)/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;if(!d)return 0;let h=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4;return((h/6)%1+1)%1};
/* dessine l'artefact ; renvoie false si WebGL est indisponible (on garde alors la roue 2D) */
function lvRoue3D(g,w,h,now,kp,dt,R0,sc,root){const E=lvRoueGL();if(!E)return false;/* horloge lissée : l'heure de l'audio avance par paquets sur iPhone (le laser s'effaçait par saccades) ; on la prolonge image par image avec l'horloge de l'écran */{const pn=performance.now(),ck=R0.ck||(R0.ck={a:now,p:pn});if(now!==ck.a){ck.a=now;ck.p=pn}now=ck.a+Math.min(.3,(pn-ck.p)/1000);if(R0.lnow!=null&&now<R0.lnow)now=R0.lnow;R0.lnow=now}const t=performance.now()/1000;if(R0.t3==null)R0.t3=t;const tc=t-R0.t3;
 const ss=u=>{u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)},FO=2,kx=Math.min(w/h,1)*.5*.86,d0=FO*1.3/kx,s1=ss((tc-12)/20),e=(.12+Math.sin(tc*.043)*.05)*s1,az=Math.sin(Math.max(0,tc-12)*.06)*.36*s1,dd=d0*(1-.08*s1);
 if(R0.spN==null)R0.spN=t+18+Math.random()*10;let spA=0,spG=0;if(t>=R0.spN){const u=(t-R0.spN)/3.4;if(u>=1){R0.spN=t+20+Math.random()*15;R0.spS=null}else{if(R0.spS==null)R0.spS=Math.random()<.5?1:-1;/* accélération puis freinage réguliers (plus de recul au départ ni de rebond à l'arrivée, qui donnaient l'impression d'un saut) */const eb=u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;spA=eb*6.2832*R0.spS;spG=Math.sin(Math.PI*Math.min(1,u*1.15))}}R0.spG=spG;
 {const V=R0.veg||(R0.veg={st:'w',n:t+3.5+Math.random()*1.5,G:0,s:0,j:0,jt:0,pk:0}),dtv=Math.min(.05,dt||.016);V.pk*=Math.exp(-dtv*6);if(V.st==='w'){if(t>V.n){V.st='g';/* nouveau point de départ (loin du précédent) et nouveau tracé des veines à chaque cycle */const old=V.s||0;V.s=V.c?(old+1.6+Math.random()*3.1)%6.283:Math.random()*6.283;V.o=Math.random()*40;V.c=(V.c||0)+1;V.jt=t+1+Math.random()*2}}else if(V.st==='g'){/* pousse continue dont la vitesse varie doucement ; à-coups irréguliers : parfois rapprochés, souvent espacés, et parfois aucun (elle pousse juste) */V.G+=dtv*.016*(.6+.8*(.5+.5*Math.sin(t*.37+(V.o||0))));if(t>V.jt){if(Math.random()<.55)V.j=.025+Math.random()*.05;V.jt=t+(Math.random()<.3?.7+Math.random()*1.3:2.5+Math.random()*6.5)}if(V.j>.0005){const st=V.j*(1-Math.exp(-dtv*3.5));V.G+=st;V.j-=st;V.pk=Math.max(V.pk,Math.min(.8,V.j*14))}if(V.G>=1.02){V.G=1.02;V.st='h';V.n=t+7+Math.random()*2}}else if(V.st==='h'){if(t>V.n){V.st='r';V.r0=t;V.rj=0;V.rt=t}}else if(V.st==='r'){/* recul irrégulier : la végétation se rétracte par à-coups rapides (comme tirée en arrière), avec un léger glissement entre deux, en ~2,5 s */V.G-=dtv*.08;if(t>=V.rt){V.rj+=.09+Math.random()*.08;V.rt=t+.4+Math.random()*.4}if(V.rj>.0005){const st=V.rj*(1-Math.exp(-dtv*3.8));V.G-=st;V.rj-=st}if(V.G<=0){V.G=0;V.rj=0;V.st='w';V.n=t+16+Math.random()*12}}R0.vgv=V}
 R0.az=az;R0.el=e;const CP0=[dd*Math.cos(e)*Math.sin(az+spA),dd*Math.sin(e),dd*Math.cos(e)*Math.cos(az+spA)],nm=v=>{const l=Math.hypot(v[0],v[1],v[2])||1;return v.map(x=>x/l)},cr=(a,b2)=>[a[1]*b2[2]-a[2]*b2[1],a[2]*b2[0]-a[0]*b2[2],a[0]*b2[1]-a[1]*b2[0]];const CF=nm(CP0.map(v=>-v)),CR0=nm(cr(CF,[0,1,0])),CU0=cr(CR0,CF);
 /* objet céleste qui flotte : monte et descend doucement, avec un très léger roulis */const bob=Math.sin(t*.55)*.05+Math.sin(t*.23)*.025,rl=Math.sin(t*.31)*.03,CR=CR0.map((v,i)=>v*Math.cos(rl)+CU0[i]*Math.sin(rl)),CU=CU0.map((v,i)=>v*Math.cos(rl)-CR0[i]*Math.sin(rl)),CP=CP0.map((v,i)=>v-CU0[i]*bob);
 /* résolution adaptative */E.f=E.f*.92+(dt||.016)*.08;if(++E.n>24&&!(R0.spG>0)){E.n=0;if(E.f>.022&&E.q>.6)E.q=Math.max(.6,E.q-.06);else if(E.f<.0178&&E.q<1)E.q=Math.min(1,E.q+.03)}
 const sM=Math.min(2,dpr),s=sM*E.q,MW=Math.max(2,Math.round(w*sM)),MH=Math.max(2,Math.round(h*sM)),cw=Math.max(2,Math.round(w*s)),chh=Math.max(2,Math.round(h*s)),gl=E.gl,u=E.u;if(E.c.width!==MW||E.c.height!==MH){E.c.width=MW;E.c.height=MH}
 gl.viewport(0,0,cw,chh);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform2f(u.R,cw,chh);gl.uniform1f(u.T,t%600);gl.uniform1f(u.K,Math.max(kp||0,(R0.spG||0)*.7,(R0.vgv?R0.vgv.pk*.6:0)));gl.uniform1f(u.VG,R0.vgv?Math.min(1.1,R0.vgv.G):0);gl.uniform1f(u.VS,R0.vgv?R0.vgv.s:0);gl.uniform1f(u.VO,R0.vgv?R0.vgv.o||0:0);gl.uniform1f(u.FO,FO);gl.uniform3f(u.CP,...CP);gl.uniform3f(u.CF,...CF);gl.uniform3f(u.CR,...CR);gl.uniform3f(u.CU,...CU);
 /* petites pierres (hors gamme) : elles s'allument légèrement au rythme de la batterie — toutes sur le kick, une sur deux sur la caisse claire, les autres sur les charleys */const sn=ac&&now>=LSNR?Math.exp(-(now-LSNR)/.16):0,ht=ac&&now>=LOTH?Math.exp(-(now-LOTH)/.12):0;const GCa=E.gc||(E.gc=new Float32Array(48)),GGa=E.gg||(E.gg=new Float32Array(12)),deg=pc=>sc.indexOf(pc);for(let pc=0;pc<12;pc++){const k=deg(pc),col=k>=0?GEMS[(k)%GEMS.length]:[.3,.02,.08]/* bordeaux sombre */;GCa.set([...col,k>=0?1:0],pc*4);let gw=Math.min(1.5,R0.E[pc]*1.4);if(k<0&&playing)gw=Math.max(gw,(kp||0)*.4+(pc%2?sn*.34:ht*.24));GGa[pc]=gw}gl.uniform4fv(u.GC,GCa);gl.uniform1fv(u.GG,GGa);
 const BRa=E.br||(E.br=new Float32Array(48)),ssc=sc.slice().sort((a,b2)=>a-b2);gl.uniform4fv(u.BR,BRa);/* (barres entre les notes retirées) */
 /* fil des dernières notes, comme la première version de Gammes : segments de note en note, chacun s'éteint avec l'âge et les plus anciens sont plus pâles ; le plus récent porte la boule */const TRa=E.tr||(E.tr=new Float32Array(32));TRa.fill(0);for(let i=0;i<8;i++)TRa[i*4+2]=99;const H2=R0.H;let k=0;for(let i=H2.length-1;i>=1&&k<8;i--){const a=H2[i-1],b2=H2[i];if(a.pc===b2.pc)continue;const ag=Math.max(0,now-b2.t);if(ag>.45)break;TRa.set([a.pc,b2.pc,ag+(k===0?0:10),hexHue(b2.c)],k*4);k++}gl.uniform4fv(u.TR,TRa);{const A=R0.amb||[0,0,0,0,0],L=nm([CR[0]*A[3]+CU[0]*A[4]-CF[0]*.8,CR[1]*A[3]+CU[1]*A[4]-CF[1]*.8,CR[2]*A[3]+CU[2]*A[4]-CF[2]*.8]);gl.uniform3f(u.AL,A[0],A[1],A[2]);gl.uniform3f(u.AD,L[0],L[1],L[2])}
 gl.drawArrays(gl.TRIANGLE_STRIP,0,4);g.save();g.globalAlpha=1;g.drawImage(E.c,0,MH-chh,cw,chh,0,0,w,h);
 /* vapeur au premier plan : la fumée du fond, agrandie et très transparente, glisse lentement devant l'objet (mode éclaircir : seules les volutes claires passent devant) */if(LFG&&LFG.c&&LFG.c.width>2){const vx=R0.vx=((R0.vx||0)+(dt||.016)*w*.018)%(w*1.8),S=1.8;g.save();g.globalCompositeOperation='screen';g.globalAlpha=.16+.04*Math.sin(t*.21);g.imageSmoothingEnabled=true;for(const k of [0,1])g.drawImage(LFG.c,-vx+k*w*S,-h*.35+Math.sin(t*.05)*h*.06,w*S,h*S);g.restore()}
 /* noms des notes, placés en 3D autour de l'anneau (les notes de la gamme plus marquées, la tonique dorée) */const pj=P=>{const q=[P[0]-CP[0],P[1]-CP[1],P[2]-CP[2]],z=q[0]*CF[0]+q[1]*CF[1]+q[2]*CF[2];if(z<.1)return null;return[w/2+(q[0]*CR[0]+q[1]*CR[1]+q[2]*CR[2])/z*FO*h,h/2-(q[0]*CU[0]+q[1]*CU[1]+q[2]*CU[2])/z*FO*h,z]};
 /* poussières en orbite, rendues comme en photo : réparties en volume autour de l'objet, nettes près du plan de mise au point (petit cœur brillant au halo doux),
    floues et pâles devant ou derrière (bokeh), atténuées quand elles passent derrière l'anneau, quelques-unes scintillent */
 {const MO=R0.mo2||(R0.mo2=Array.from({length:70},()=>{const a=Math.random()*6.283,r=1.05+Math.random()*.75,el=(Math.random()-.5)*1.3;return{a,r,el,s:.12+Math.random()*.35,b:Math.random(),c:Math.random()<.3?1:0}}));const SPR=R0.dsp||(R0.dsp=[['255,236,205'],['205,185,255']].map(([c])=>{const s=document.createElement('canvas');s.width=s.height=64;const x=s.getContext('2d'),gr=x.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba('+c+',1)');gr.addColorStop(.12,'rgba('+c+',.85)');gr.addColorStop(.35,'rgba('+c+',.22)');gr.addColorStop(1,'rgba('+c+',0)');x.fillStyle=gr;x.fillRect(0,0,64,64);return s}));
  const cz=Math.hypot(CP[0],CP[1],CP[2]);g.save();g.globalCompositeOperation='lighter';for(const m of MO){m.a+=(dt||.016)*m.s*(.12+(R0.spG||0)*2.2)*(R0.spS||1);const yy=Math.sin(m.el)*m.r*.45+Math.sin(t*.35+m.b*9)*.04,rr2=Math.cos(m.el)*m.r,P=pj([Math.sin(m.a)*rr2,Math.cos(m.a)*rr2,yy]);if(!P)continue;
   const coc=Math.abs(P[2]-cz)/cz*FO*h*.045,core=Math.max(.6,1.1*FO*h/P[2]*.004*h/400),sz=core*3.2+coc*.9,behind=P[2]>cz+.05&&Math.hypot(P[0]-w/2,P[1]-h/2)<FO*h/cz*1.15?.35:1,tw=.65+.35*Math.sin(t*1.9+m.b*30),al=Math.min(1,(.55*tw)*(core*3.2*core*3.2)/(sz*sz)*1.6)*behind*(1+(kp||0)*.5);
   if(al<.01)continue;g.globalAlpha=al;g.drawImage(SPR[m.c],P[0]-sz,P[1]-sz,sz*2,sz*2);if(m.b>.9&&coc<2){g.globalAlpha=al*.5*tw;g.fillStyle=m.c?'#d9ccff':'#fff1d6';g.fillRect(P[0]-sz*1.6,P[1]-.4,sz*3.2,.8);g.fillRect(P[0]-.4,P[1]-sz*1.6,.8,sz*3.2)}}g.restore()}
 g.textAlign='center';g.textBaseline='middle';for(let pc=0;pc<12;pc++){const a=pc*Math.PI/6,P=pj([Math.sin(a)*1.27,Math.cos(a)*1.27,0]);if(!P)continue;const inS=sc.includes(pc);g.font=(pc===root?'700 ':'600 ')+Math.round(Math.max(9,Math.min(14,h*.016)))+'px Inter,sans-serif';g.globalAlpha=pc===root?1:inS?.8:.32;g.fillStyle=pc===root?'#f2c76e':'#e9e2d0';g.fillText(NN[pc],P[0],P[1])}
 const last=H2[H2.length-1];g.globalAlpha=.65;g.fillStyle='#d9cfb8';g.font='600 12px Inter,sans-serif';g.fillText(NN[root]+' · '+(SCALES[si]?tx(SCALES[si][0]):'')+(last?'  ·  '+NN[last.pc]:''),w/2,h*.86);g.restore();return true}
function lvTetris(g,w,h,now,kp,dt){const pt=performance.now()/1000,beat=playing?stepD()*4:.5;
 if(!TT)TT={G:Array.from({length:20},()=>new Array(10).fill(0)),p:null,nx:Math.floor(Math.random()*7),clr:null,lines:0,score:0,shk:0,fx:[],tr:[],imp:null,lk:LKICK,ls:LSNR,lo:LOTH,lb:Math.floor(pt/beat),mv:0};const T=TT;
 /* partie perdue (la pile touche le haut) : toutes les cases explosent et une nouvelle partie commence */
 const over=()=>{T.G.forEach((r,y2)=>r.forEach((v,x2)=>{if(v&&Math.random()<.6)T.fx.push({x:x2+.5,y:y2+.5,vx:(Math.random()-.5)*.7,vy:-Math.random()*.5-.05,l:1,c:TTC[v-1],s:.42})}));T.G=Array.from({length:20},()=>new Array(10).fill(0));T.lines=0;T.score=0;T.shk=13;T.clr=null;T.p=null};
 const spawn=()=>{const t=T.nx;T.nx=Math.floor(Math.random()*7);if(T.G[0].some(v=>v)||T.G[1].some(v=>v))over();const pl=ttPlan(T.G,t);T.p={t,r:0,x:3,y:-2,tr:pl.r,tx:pl.x}};
 /* la pièce tombe d'un coup (« hard drop ») sur chaque kick ; sans batterie, sur chaque temps */
 const slam=soft=>{const P=T.p;if(!P||T.clr)return;if(P.r!==P.tr&&ttFits(T.G,ttRot(TTP[P.t],P.tr),P.x,P.y))P.r=P.tr;const c=ttRot(TTP[P.t],P.r);if(ttFits(T.G,c,P.tx,P.y))P.x=P.tx;let y=P.y;while(ttFits(T.G,c,P.x,y+1))y++;
  if(!soft)T.tr.push({cells:c.map(([a2,b2])=>[P.x+a2,P.y+b2,y+b2]),col:TTC[P.t],t0:pt});const land=c.map(([a2,b2])=>[P.x+a2,y+b2]);if(land.some(([,y2])=>y2<0)){T.p=null;over();return}land.forEach(([x2,y2])=>{T.G[y2][x2]=P.t+1});T.imp={cells:land,t0:pt};T.bumpT=pt;T.shk=Math.max(T.shk,soft?.8:3.2);T.p=null;
  const bot={};land.forEach(([x2,y2])=>{bot[x2]=Math.max(bot[x2]==null?-1:bot[x2],y2)});Object.keys(bot).forEach(x2=>{for(let i=0;i<5;i++)T.fx.push({x:+x2+.5,y:bot[x2]+1,vx:(Math.random()-.5)*.25,vy:-.05-Math.random()*.18,l:.8,c:'#d8d4ff',s:.18})});
  const rows=[];T.G.forEach((r,y2)=>{if(r.every(v=>v))rows.push(y2)});if(rows.length){T.clr={rows,t0:pt};T.joyT=pt;T.joyN=rows.length;T.score+=[0,100,300,500,800][rows.length];T.shk=rows.length>=4?13:8}else T.score+=10;if(!T.clr)spawn()};
 /* kick et caisse claire / clap : chute d'un coup ; charleys et percussions : la pièce descend d'une case */const kickMode=playing&&now-Math.max(LKICK,LSNR)<beat*2.2;T.km=kickMode;if(T.ls==null)T.ls=LSNR;if(T.lo==null)T.lo=LOTH;const hitK=LKICK>T.lk&&LKICK<=now,hitS=LSNR>T.ls&&LSNR<=now;if(playing&&(hitK||hitS)){if(hitK)T.lk=LKICK;if(hitS)T.ls=LSNR;if(!T.p&&!T.clr)spawn();slam()}else if(playing&&LOTH>T.lo&&LOTH<=now){T.lo=LOTH;const P=T.p;if(P&&!T.clr){const c=ttRot(TTP[P.t],P.r);if(ttFits(T.G,c,P.x,P.y+1)){P.y++;T.shk=Math.max(T.shk,.5)}}}else if(!kickMode&&T.p&&!T.clr&&pt-(T.gv||0)>.26){T.gv=pt;const P=T.p,c=ttRot(TTP[P.t],P.r);if(ttFits(T.G,c,P.x,P.y+1))P.y++;else slam(true)}
 if(T.clr&&pt-T.clr.t0>.2){const rows=T.clr.rows;rows.forEach(y2=>{for(let x2=0;x2<10;x2++){const v=T.G[y2][x2];for(let i=0;i<2;i++)T.fx.push({x:x2+.5,y:y2+.5,vx:(Math.random()-.5)*.6,vy:-Math.random()*.45-.05,l:1,c:TTC[(v||1)-1],s:.42})}});T.G=T.G.filter((_,y2)=>!rows.includes(y2));while(T.G.length<20)T.G.unshift(new Array(10).fill(0));T.lines+=rows.length;T.clr=null;spawn()}
 if(!T.p&&!T.clr)spawn();
 /* mélodie : chaque nouvelle note fait briller la pièce et jaillir un pixel de sa couleur (colonne = moment, hauteur = note) ; une note tenue ne compte qu'une fois */
 if(T.ln==null){T.ln=now;T.lny={}}if(playing){const st=stepD()*1.6;for(const n of LVN){if(n.t<=T.ln||n.t>now)continue;const k=n.c,ly=T.lny[k];const fresh=!ly||Math.abs(ly.y-n.y)>.012||n.t-ly.t>st;T.lny[k]={y:n.y,t:n.t};if(!fresh)continue;T.mg=1;T.mc=n.c;
  /* la mélodie ne bouge plus la pièce (ça la faisait zigzaguer) : elle la fait seulement briller */const cx=Math.max(0,Math.min(9,Math.floor(n.x*10))),cy=Math.max(0,Math.min(19,Math.round(Math.max(0,Math.min(1,(n.y-.08)/.84))*19)));T.fx.push({x:cx+.5,y:cy+.5,vx:(Math.random()-.5)*.08,vy:-.12-Math.random()*.08,l:.9,c:n.c,s:.34})}T.ln=now}
 /* entre deux coups, la pièce file vers sa place en haut du plateau (très vite) */
 if(T.p&&pt-T.mv>.06&&pt-(T.p.hold||0)>.16){T.mv=pt;const P=T.p;if(P.r!==P.tr){/* rotation par le plus court chemin (pas de toupie) */const nr=((P.tr-P.r+4)%4===3)?(P.r+3)%4:(P.r+1)%4;if(ttFits(T.G,ttRot(TTP[P.t],nr),P.x,P.y))P.r=nr}else if(P.x!==P.tx){const nx=P.x+Math.sign(P.tx-P.x);if(ttFits(T.G,ttRot(TTP[P.t],P.r),nx,P.y))P.x=nx}else if(T.km&&P.y<1&&ttFits(T.G,ttRot(TTP[P.t],P.r),P.x,P.y+1))P.y++}
 /* dessin */
 g.imageSmoothingEnabled=false;
 /* fond Mega Drive : barres de couleur qui défilent (effet raster) et étoiles en parallaxe sur 3 plans, pulsées par le kick */
 const kp2=playing?Math.max(0,1-(now-LKICK)/(stepD()*2)):0,BAR=['#0b0826','#130b35','#1d1048','#28175e','#352076','#43298e','#352076','#28175e','#1d1048','#130b35'],bh2=Math.max(4,Math.round(h/40)),off=pt*16;
 for(let k=0;k*bh2<h+bh2;k++){const yy=k*bh2-(off%bh2),i=(Math.floor(k+off/bh2))%BAR.length;g.fillStyle=BAR[i];g.fillRect(0,Math.round(yy),w,bh2)}
 if(kp2>0){g.fillStyle='rgba(140,100,255,'+(kp2*.1)+')';g.fillRect(0,0,w,h)}
 for(let L=0;L<3;L++){const sp=[10,24,55][L],sz=[1,2,2][L],al=[.35,.6,.95][L];for(let i=0;i<16;i++){const r1=Math.sin(i*12.9+L*7.7)*.5+.5,r2=Math.sin(i*78.2+L*3.1)*.5+.5,x=((r1*w-pt*sp)%w+w)%w,y=r2*h,ln=Math.round(sz*(1+kp2*5*(L+1)/3));g.fillStyle=L===2?'rgba(255,255,255,'+al+')':'rgba(170,160,255,'+al+')';g.fillRect(Math.round(x),Math.round(y),ln,sz)}}
 const cs=Math.max(8,Math.floor(Math.min(h*.8/20,w*.92/16.4))),bw=cs*10,bh=cs*20,pw=Math.round(cs*5.4),ox=Math.round((w-bw-pw-cs)/2),oy=Math.round((h-bh)/2+h*.02);T.shk*=.84;const S=T.shk>.3?T.shk:0,sx=Math.round((Math.random()-.5)*S),sy=Math.round((Math.random()-.5)*S*.6+(T.imp&&pt-T.imp.t0<.08?2:0));g.save();g.translate(sx,sy);
 const frame=(x,y,ww,hh)=>{g.fillStyle='#000';g.fillRect(x-7,y-7,ww+14,hh+14);g.fillStyle='#8f84ff';g.fillRect(x-5,y-5,ww+10,2);g.fillRect(x-5,y-5,2,hh+10);g.fillStyle='#3b2fae';g.fillRect(x-5,y+hh+3,ww+10,2);g.fillRect(x+ww+3,y-5,2,hh+10);g.fillStyle='#1d1660';g.fillRect(x-3,y-3,ww+6,hh+6);g.fillStyle='rgba(6,5,22,.94)';g.fillRect(x,y,ww,hh)};
 frame(ox,oy,bw,bh);T.mg=(T.mg||0)*.9;if(T.mg>.03&&T.mc){g.globalAlpha=T.mg*.55;g.fillStyle=T.mc;g.fillRect(ox-5,oy-5,bw+10,2);g.fillRect(ox-5,oy-5,2,bh+10);g.fillRect(ox-5,oy+bh+3,bw+10,2);g.fillRect(ox+bw+3,oy-5,2,bh+10);g.globalAlpha=1}g.fillStyle='rgba(120,110,255,.07)';for(let x2=1;x2<10;x2++)g.fillRect(ox+x2*cs,oy,1,bh);for(let y2=1;y2<20;y2++)g.fillRect(ox,oy+y2*cs,bw,1);
 const fl=T.clr?Math.floor((pt-T.clr.t0)/.05)%2===0:false;
 T.G.forEach((r,y2)=>r.forEach((v,x2)=>{if(!v)return;if(T.clr&&T.clr.rows.includes(y2)){g.fillStyle=fl?'#ffffff':'#ff4fd8';g.fillRect(ox+x2*cs,oy+y2*cs,cs,cs);return}g.drawImage(ttSprite(TTC[v-1]),ox+x2*cs,oy+y2*cs,cs,cs)}));if(T.clr){const e=pt-T.clr.t0;g.globalCompositeOperation='lighter';g.globalAlpha=Math.max(0,.7-e*2.5);g.fillStyle='#ff4fd8';T.clr.rows.forEach(y2=>g.fillRect(ox-Math.round(cs*.4),oy+y2*cs-Math.round(cs*.2),bw+Math.round(cs*.8),Math.round(cs*1.4)));g.globalCompositeOperation='source-over';g.globalAlpha=1}
 /* traînée de chute et éclair d'impact */
 T.tr=T.tr.filter(q=>pt-q.t0<.2);T.tr.forEach(q=>{const a=Math.max(0,Math.min(1,1-(pt-q.t0)/.2)),e=a*a,top={},bot={};q.cells.forEach(([x2,y0,y1])=>{top[x2]=Math.min(top[x2]==null?99:top[x2],y0);bot[x2]=Math.max(bot[x2]==null?-99:bot[x2],y1)});
  Object.keys(top).forEach(k=>{const x2=+k,t2=Math.max(0,top[x2]),b2=bot[x2];if(b2<=t2)return;const y0p=oy+t2*cs,y1p=oy+b2*cs,gr=g.createLinearGradient(0,y0p,0,y1p),hx=parseInt(q.col.slice(1),16),rgb=(hx>>16)+','+(hx>>8&255)+','+(hx&255);gr.addColorStop(0,'rgba('+rgb+',0)');gr.addColorStop(.7,'rgba('+rgb+',.35)');gr.addColorStop(1,'rgba('+rgb+',.75)');g.globalAlpha=e;g.fillStyle=gr;g.fillRect(ox+x2*cs+Math.round(cs*.22),y0p,Math.round(cs*.56),y1p-y0p)});
  g.globalAlpha=1});
 if(T.imp){const e=pt-T.imp.t0,a=1-e/.14;if(e<.26){const L=T.imp.cells,lo=Math.min(...L.map(q=>q[0])),hi2=Math.max(...L.map(q=>q[0]))+1,ly=Math.max(...L.map(q=>q[1]))+1,sp=Math.min(1,e/.22),x0=ox+(lo-(lo)*sp)*cs,x1=ox+(hi2+(10-hi2)*sp)*cs;
  /* onde de choc le long de la ligne d'impact */g.globalAlpha=Math.max(0,1-e/.26);g.fillStyle='#ffffff';g.fillRect(x0,oy+ly*cs-Math.max(1,cs*.08),x1-x0,Math.max(2,Math.round(cs*.14)));g.fillStyle='#8f84ff';g.fillRect(x0,oy+ly*cs+Math.round(cs*.1),x1-x0,Math.max(1,Math.round(cs*.08)));g.globalAlpha=1}
  if(a>0){/* flash blanc sur les cases posées (2 paliers, sans déformer la grille) */const fa=a>.5?.7:.35;T.imp.cells.forEach(([x2,y2])=>{if(y2<0)return;g.fillStyle='rgba(255,255,255,'+fa+')';g.fillRect(ox+x2*cs,oy+y2*cs,cs,cs)})}else if(e>=.26)T.imp=null}
 if(T.p){const P=T.p,c=ttRot(TTP[P.t],P.r);let gy=P.y;while(ttFits(T.G,c,P.x,gy+1))gy++;g.strokeStyle='rgba(255,255,255,.28)';g.lineWidth=1;c.forEach(([a2,b2])=>{if(gy+b2>=0)g.strokeRect(ox+(P.x+a2)*cs+1.5,oy+(gy+b2)*cs+1.5,cs-3,cs-3)});/* la pièce saute de case en case (pas de glissement entre deux cases), comme le vrai jeu */c.forEach(([a2,b2])=>{if(P.y+b2>=0)g.drawImage(ttSprite(TTC[P.t]),ox+(P.x+a2)*cs,oy+(P.y+b2)*cs,cs,cs)});if(T.mg>.05&&T.mc){g.globalAlpha=T.mg*.45;g.fillStyle=T.mc;c.forEach(([a2,b2])=>{if(P.y+b2>=0)g.fillRect(ox+(P.x+a2)*cs,oy+(P.y+b2)*cs,cs,cs)});g.globalAlpha=1}}
 T.fx=T.fx.filter(q=>q.l>0);T.fx.forEach(q=>{q.x+=q.vx;q.y+=q.vy;q.vy+=.025;q.l-=.03;g.globalAlpha=Math.max(0,q.l);g.fillStyle=q.c;const s3=Math.max(2,Math.round(cs*q.s*(.5+q.l*.5)));g.fillRect(Math.round(ox+q.x*cs-s3/2),Math.round(oy+q.y*cs-s3/2),s3,s3)});g.globalAlpha=1;
 /* panneau latéral compact : NEXT, SCORE, LINES en police pixel, puis le Professeur Pixel qui réagit au jeu */
 const px=ox+bw+cs,u=Math.max(1,Math.round(cs/8)),fh=5*u,pc=Math.round(cs*.62);
 frame(px,oy,pw,fh+6*u+pc*2+4*u);ttText(g,'NEXT',px+3*u,oy+3*u,u,'#8f84ff');const nc=ttRot(TTP[T.nx],0),nw=Math.max(...nc.map(q=>q[0]))+1,nh=Math.max(...nc.map(q=>q[1]))+1;nc.forEach(([a2,b2])=>g.drawImage(ttSprite(TTC[T.nx]),px+Math.round((pw-nw*pc)/2)+a2*pc,oy+fh+6*u+Math.round((2-nh)*pc/2)+b2*pc,pc,pc));
 const y2b=oy+fh+6*u+pc*2+4*u+cs*.6,sh=fh*4+11*u;frame(px,y2b,pw,sh);ttText(g,'SCORE',px+3*u,y2b+3*u,u,'#ffd400');ttText(g,String(T.score).padStart(6,'0'),px+3*u,y2b+fh+5*u,u,'#ffffff');ttText(g,'LINES',px+3*u,y2b+fh*2+8*u,u,'#30e060');ttText(g,String(T.lines).padStart(3,'0'),px+3*u,y2b+fh*3+10*u,u,'#ffffff');
 const yc=y2b+sh+cs*.6,ch=oy+bh-yc;if(ch>cs*3){frame(px,yc,pw,ch);ttProf(g,T,pt,px,yc,pw,ch,u)}
 g.restore();g.fillStyle='rgba(0,0,0,.14)';for(let y=0;y<h;y+=3)g.fillRect(0,y,w,1);g.imageSmoothingEnabled=true}
/* visuel « Particules » : peinture qui se mélange dans l'eau. Des milliers de grains colorés remplissent l'écran, posés au départ en grandes taches de couleur ;
   un courant lent et sans compression (tourbillons qui dérivent + courant doux) les étire en filaments et en spirales, comme de l'encre dans un verre d'eau.
   Chaque grain laisse une traînée nette qui s'efface vers la queue (pas d'accumulation à l'écran, donc pas de flou) ; les notes déposent une goutte de leur couleur, le kick relance un tourbillon */
let LVI=null,LIG=null,LIS=null;
/* visuel « Particules » façon surface de Jupiter : simulation de teinture sur le GPU. Des bandes horizontales (zones claires, ceintures brunes) sont emportées
   par des courants alternés d'est en ouest ; sur les bords des bandes, là où les courants se cisaillent, naissent des tourbillons ovales qui enroulent les couleurs
   en spirales ; une grande tache rouge tourne en permanence. La couleur est transportée à chaque image (méthode MacCormack, filaments nets), l'écran boucle de gauche à droite.
   Le kick et les notes donnent de l'élan aux tourbillons ; de temps en temps des ovales blancs ou des taches brunes apparaissent */
function lvInkGL(){if(LIG!==null)return LIG;try{const c=document.createElement('canvas'),gl=c.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:true})||c.getContext('experimental-webgl');if(!gl||!gl.createShader){LIG=false;return false}
 const vs='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}',
 VEL=`uniform vec2 R;uniform float A,DT,T,K;uniform vec4 V[6];uniform vec4 S[6];uniform vec3 SC[6];
float jet(float y){return .024*(sin(y*40.84+.6)*.65+sin(y*20.1+1.7)*.35);}
vec2 vel(vec2 q){float tt=T*.05,y=q.y,k1=12.566/A,k2=31.416/A,w1=cos(q.x*k1+y*13.+tt),w2=cos(q.x*k2-y*21.-tt*1.3);vec2 u=vec2(jet(y),0.);
 u.x+=.00012*13.*w1-.00005*21.*w2;u.y-=.00012*k1*w1+.00005*k2*w2;
 for(int i=0;i<6;i++){vec4 v=V[i];if(v.z==0.)continue;vec2 d=q-v.xy;d.x-=A*floor(d.x/A+.5);vec2 e=vec2(d.x/1.5,d.y);float d2=dot(e,e),r2=v.w*v.w,f=v.z*.018*1.35*v.w/(d2+.35*r2)*exp(-d2/(9.*r2));u+=vec2(-d.y*f,d.x*f/2.25);}return u*K;}
vec2 bt(vec2 q,float sg){vec2 p0=q-sg*vel(q)*DT*.5;return q-sg*vel(p0)*DT;}
vec2 tuv(vec2 p){return vec2(fract(p.x/A),p.y);}
vec3 spl(vec3 c,vec2 q){for(int i=0;i<6;i++){vec4 s=S[i];if(s.z<=0.)continue;vec2 e=q-s.xy;e.x-=A*floor(e.x/A+.5);e.x/=1.5;c=mix(c,SC[i],clamp(exp(-dot(e,e)/(s.z*s.z))*s.w,0.,1.));}return c;}
`,
 fa=`precision highp float;uniform sampler2D D;`+VEL+`void main(){vec2 uv=gl_FragCoord.xy/R,q=vec2(uv.x*A,uv.y);gl_FragColor=vec4(texture2D(D,tuv(bt(q,1.))).rgb,1.);}`,
 fm=`precision highp float;uniform sampler2D D,Hh;`+VEL+`void main(){vec2 uv=gl_FragCoord.xy/R,q=vec2(uv.x*A,uv.y),pb=bt(q,1.),pf=bt(q,-1.),px=1./R;vec3 h=texture2D(Hh,uv).rgb,hf=texture2D(Hh,tuv(pf)).rgb,d=texture2D(D,uv).rgb,c=h+clamp(.4*(d-hf),-.035,.035);
 vec2 b0=(floor(tuv(pb)*R-.5)+.5)*px;vec3 a1=texture2D(D,b0).rgb,a2=texture2D(D,b0+vec2(px.x,0.)).rgb,a3=texture2D(D,b0+vec2(0.,px.y)).rgb,a4=texture2D(D,b0+px).rgb;/* si la correction sort des valeurs voisines, on garde la valeur simple (pas de teintes parasites) */vec3 mn=min(min(a1,a2),min(a3,a4))-.004,mx=max(max(a1,a2),max(a3,a4))+.004;if(any(greaterThan(c,mx))||any(lessThan(c,mn)))c=h;
 c=spl(c,q);c+=(fract(sin(dot(gl_FragCoord.xy+fract(T*7.31)*91.7,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;gl_FragColor=vec4(c,1.);}`,
 fi=`precision highp float;uniform vec2 R;uniform float A,O;uniform vec3 P[10],G;
void main(){vec2 uv=gl_FragCoord.xy/R;float x=uv.x*A,y=uv.y,k=6.2832/A;/* bandes de latitude, bords festonnés */float yy=y+.014*sin(x*k*2.+O)+.007*sin(x*k*5.+O*2.3)+.003*sin(x*k*9.+O*.7),t=yy*11.+.35*sin(yy*23.+O),fi=floor(t),f=smoothstep(.8,1.,fract(t));
 float i=mod(fi,10.),j=mod(fi+1.,10.);vec3 a=P[0],b=P[0];for(int n=0;n<10;n++){if(float(n)==i)a=P[n];if(float(n)==j)b=P[n];}vec3 c=mix(a,b,f);
 c*=1.+.02*sin(y*170.+1.5*sin(x*k*3.+O))+.015*sin(y*90.+x*k*2.+O);/* grande tache rouge avec son collier clair */vec2 e=vec2(x-G.x,y-G.y);e.x-=A*floor(e.x/A+.5);float r=length(vec2(e.x/1.5,e.y))/G.z;c=mix(c,vec3(.93,.86,.74),smoothstep(1.45,1.1,r)*.8);c=mix(c,vec3(.74,.34,.21),smoothstep(1.,.75,r));c=mix(c,vec3(.82,.45,.28),smoothstep(.45,.1,r)*.6);gl_FragColor=vec4(c,1.);}`,
 fd=`precision highp float;uniform sampler2D D;uniform vec2 R;
void main(){vec2 uv=gl_FragCoord.xy/R;vec3 c=texture2D(D,uv).rgb;vec2 v=uv-.5;c=pow(c,vec3(1.08))*.9;c*=1.-.45*dot(v,v);c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)*(1.5/255.);gl_FragColor=vec4(c,1.);}`;
 const mk=(ty,src)=>{const s=gl.createShader(ty);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s},prog=f=>{const p=gl.createProgram();gl.attachShader(p,mk(gl.VERTEX_SHADER,vs));gl.attachShader(p,mk(gl.FRAGMENT_SHADER,f));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error('link');return p};
 const PA=prog(fa),PM=prog(fm),PI=prog(fi),PD=prog(fd),bf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
 const U=(p,ns)=>{const o={};ns.forEach(n=>o[n]=gl.getUniformLocation(p,n));return o},UN=['R','A','DT','T','K','V','S','SC'];
 LIG={c,gl,bf,PA,PM,PI,PD,uA:U(PA,['D',...UN]),uM:U(PM,['D','Hh',...UN]),uI:U(PI,['R','A','O','P','G']),uD:U(PD,['D','R']),T:[],F:[],w:0,h:0}}catch(e){LIG=false}return LIG}
function lvInkRun(g,w,h,t,dt,kp,L,now){const E=lvInkGL();if(!E)return false;const gl=E.gl,R=Math.random,sw=Math.max(2,Math.round(w*.62)),sh=Math.max(2,Math.round(h*.62)),A=w/h;
 const jet=y=>.024*(Math.sin(y*40.84+.6)*.65+Math.sin(y*20.1+1.7)*.35),shear=y=>.024*(40.84*Math.cos(y*40.84+.6)*.65+20.1*Math.cos(y*20.1+1.7)*.35);
 const S=LIS||(LIS={V:[],SP:[],lv:0,ls:0,lr:0,lk:-9,JP:[[.95,.92,.85],[.46,.31,.23],[.8,.56,.36],[.63,.44,.31],[.9,.82,.68],[.6,.62,.65]]});
 const draw=p=>{gl.useProgram(p);const al=gl.getAttribLocation(p,'a');gl.bindBuffer(gl.ARRAY_BUFFER,E.bf);gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)};
 if(E.w!==sw||E.h!==sh){E.w=sw;E.h=sh;E.c.width=sw;E.c.height=sh;E.T.forEach(x=>gl.deleteTexture(x));E.F.forEach(x=>gl.deleteFramebuffer(x));E.T=[];E.F=[];for(let k=0;k<3;k++){const tx=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tx);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,sw,sh,0,gl.RGBA,gl.UNSIGNED_BYTE,null);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);const fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tx,0);E.T.push(tx);E.F.push(fb)}E.cur=0;
  /* grande tache rouge : un tourbillon ovale permanent dans l'hémisphère sud, tournant dans le sens imposé par le cisaillement */S.V=[];const gy=.3+R()*.06,gx=R()*A;S.V.push({x:gx,y:gy,s:-Math.sign(shear(gy)||1)*1.5,r:.075,l:1,up:0,p:1});S.grs=S.V[0];
  gl.bindFramebuffer(gl.FRAMEBUFFER,E.F[0]);gl.viewport(0,0,sw,sh);gl.useProgram(E.PI);gl.uniform2f(E.uI.R,sw,sh);gl.uniform1f(E.uI.A,A);gl.uniform1f(E.uI.O,R()*20);gl.uniform3f(E.uI.G,gx,gy,.075);
  gl.uniform3fv(E.uI.P,new Float32Array([[.93,.88,.78],[.84,.7,.52],[.62,.43,.3],[.9,.84,.72],[.45,.3,.22],[.8,.55,.35],[.95,.9,.82],[.78,.62,.46],[.55,.38,.28],[.62,.64,.66]].flat()));draw(E.PI)}
 dt=Math.min(.05,dt||.016);
 /* tourbillons : naissent là où les courants se cisaillent (bords de bandes), tournent dans le sens du cisaillement, dérivent avec le courant de leur latitude */
 const addV=()=>{let y=R();for(let k=0;k<8;k++){const y2=.04+R()*.92;if(Math.abs(shear(y2))>Math.abs(shear(y)))y=y2}S.V.push({x:R()*A,y,s:-Math.sign(shear(y)||1)*(.5+R()*.6),r:.035+R()*.05,l:0,up:1,d:.02+R()*.03});const np=S.V.filter(v=>!v.p);if(np.length>5)S.V.splice(S.V.indexOf(np[0]),1)};
 if(S.V.length<4)addV();if(t-S.lv>5+R()*5){S.lv=t;addV()}
 if(playing&&kp>.9&&S.lk!==LKICK){S.lk=LKICK;const v=S.V[Math.floor(R()*S.V.length)];if(v&&!v.p)v.l=Math.min(1.35,v.l+.2)}
 for(const f of LVN){if(f._ik||f.t>now||f.t<now-.3)continue;f._ik=1;const v=S.V[Math.floor(R()*S.V.length)];if(v&&!v.p)v.l=Math.min(1.25,v.l+.04)}
 const Kv=1+L*.5+kp*.15;for(const v of S.V){if(!v.p){if(v.up){v.l+=dt*.2;if(v.l>=1){v.l=1;v.up=0}}else v.l-=v.d*dt}v.x=((v.x+jet(v.y)*Kv*dt*(v.p?.25:.85))%A+A)%A}S.V=S.V.filter(v=>v.l>0);
 /* apports : ovales blancs, taches brunes, et la tache rouge ravivée de temps en temps */const addS=(x,y,r,c,dur)=>{S.SP.push({x,y,r,c,a:0,d:dur});if(S.SP.length>6)S.SP.shift()};
 if(t-S.ls>3+R()*4){S.ls=t;const y=.06+R()*.88;addS(R()*A,y,.018+R()*.03,S.JP[Math.floor(R()*S.JP.length)],1.6)}
 if(S.grs&&t-S.lr>4){S.lr=t;addS(S.grs.x,S.grs.y,.035,[.74,.34,.21],2.2)}
 const Va=new Float32Array(24),Sa=new Float32Array(24),SCa=new Float32Array(18);S.V.slice(0,6).forEach((v,i)=>Va.set([v.x,v.y,v.s*Math.min(1,v.l),v.r],i*4));S.SP.forEach((s,i)=>{s.a+=dt;const k=Math.max(0,1-s.a/s.d);Sa.set([s.x,s.y,s.r*(.7+.5*(s.a/s.d)),k*.06],i*4);SCa.set(s.c,i*3)});S.SP=S.SP.filter(s=>s.a<s.d);
 const set=u=>{gl.uniform2f(u.R,sw,sh);gl.uniform1f(u.A,A);gl.uniform1f(u.DT,dt);gl.uniform1f(u.T,t%600);gl.uniform1f(u.K,Kv);gl.uniform4fv(u.V,Va);gl.uniform4fv(u.S,Sa);gl.uniform3fv(u.SC,SCa)};
 /* transport (MacCormack) */const src=E.cur,hat=(src+1)%3,dst=(src+2)%3;
 gl.bindFramebuffer(gl.FRAMEBUFFER,E.F[hat]);gl.viewport(0,0,sw,sh);gl.useProgram(E.PA);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,E.T[src]);gl.uniform1i(E.uA.D,0);set(E.uA);draw(E.PA);
 gl.bindFramebuffer(gl.FRAMEBUFFER,E.F[dst]);gl.useProgram(E.PM);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,E.T[src]);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,E.T[hat]);gl.uniform1i(E.uM.D,0);gl.uniform1i(E.uM.Hh,1);set(E.uM);draw(E.PM);gl.activeTexture(gl.TEXTURE0);E.cur=dst;
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,sw,sh);gl.useProgram(E.PD);gl.bindTexture(gl.TEXTURE_2D,E.T[dst]);gl.uniform1i(E.uD.D,0);gl.uniform2f(E.uD.R,sw,sh);draw(E.PD);
 g.save();g.globalAlpha=1;g.globalCompositeOperation='source-over';g.imageSmoothingEnabled=true;g.drawImage(E.c,0,0,w,h);g.restore();return true}
function lvInk(g,w,h,t,dt,kp,L,now){if(lvInkRun(g,w,h,t,dt,kp,L,now))return;dt=Math.min(.05,dt||.016);const R=Math.random;
 if(!LVI||LVI.w!==w||LVI.h!==h){const N=Math.round(Math.min(1300,Math.max(500,w*h/180))),M=11,P={x:new Float32Array(N),y:new Float32Array(N),c:new Uint8Array(N),HX:new Float32Array(N*M),HY:new Float32Array(N*M)};
  const o1=R()*9,o2=R()*9;for(let i=0;i<N;i++){const x=R()*w,y=R()*h;P.x[i]=x;P.y[i]=y;const u=x/w,v=y/h,n=Math.sin(u*4.1+o1)*Math.cos(v*3.3+o2)+.6*Math.sin((u+v)*5.7+o2)+.35*Math.sin(u*9.3-v*7.1+o1);P.c[i]=Math.max(0,Math.min(4,Math.floor((n+1.6)/3.2*5)));for(let k=0;k<M;k++){P.HX[i*M+k]=x;P.HY[i*M+k]=y}}
  LVI={w,h,N,M,P,hd:0,sk:0,V:[],lv:t,lk:-9,PAL:null,pi:0}}
 const S=LVI,P=S.P,N=S.N,M=S.M;
 /* palette : couleurs des dernières notes, sinon une palette « trippy » douce ; les couleurs changent en fondu d'une goutte à l'autre */
 if(!S.PAL)S.PAL=['#c2417a','#3f8fd1','#d9a43a','#7a4fc9','#2fa59a'];
 /* tourbillons : 3 à 6, de tailles variées, qui naissent et meurent en douceur et dérivent lentement */
 const addV=(x,y,s,r)=>{S.V.push({x,y,s,r,l:0,up:1,d:.025+R()*.03,vx:(R()-.5)*8,vy:(R()-.5)*8});if(S.V.length>6)S.V.shift()};
 if(!S.V.length)for(let i=0;i<4;i++){addV(R()*w,R()*h,(R()<.5?-1:1)*(.5+R()*.6),Math.min(w,h)*(.12+R()*.16));S.V[i].l=.7;S.V[i].up=0}
 if(t-S.lv>6+R()*5){S.lv=t;addV(R()*w,R()*h,(R()<.5?-1:1)*(.45+R()*.6),Math.min(w,h)*(.1+R()*.18))}
 if(playing&&kp>.9&&S.lk!==LKICK){S.lk=LKICK;const v=S.V[Math.floor(R()*S.V.length)];if(v)v.l=Math.min(1.3,v.l+.25)}
 /* une note = une goutte de sa couleur qui se répand là où on a dessiné (remplace la couleur la plus ancienne de la palette) */
 for(const f of LVN){if(f._ik||f.t>now||f.t<now-.3||!f.c)continue;f._ik=1;let ci=S.PAL.indexOf(f.c);if(ci<0){ci=S.pi;S.pi=(S.pi+1)%5;S.PAL[ci]=f.c}const nx=(f.x||.5)*w,ny=Math.max(.06,Math.min(.94,f.y||.5))*h,rr=Math.min(w,h)*.09,r2=rr*rr;for(let i=0;i<N;i++){const dx=P.x[i]-nx,dy=P.y[i]-ny;if(dx*dx+dy*dy<r2*(.4+R()*.6))P.c[i]=ci}if(R()<.3)addV(nx,ny,(R()<.5?-1:1)*(.4+R()*.4),rr*1.6)}
 for(const v of S.V){if(v.up){v.l+=dt*.25;if(v.l>=1){v.l=1;v.up=0}}else v.l-=v.d*dt;v.x+=v.vx*dt;v.y+=v.vy*dt}S.V=S.V.filter(v=>v.l>0);
 /* courant : somme de tourbillons (rotation pure) + courant doux issu d'une fonction de flux (sans divergence : la peinture ne s'agglutine pas, l'écran reste plein) */
 const tt=t*.05,sp=(1+L*.8+kp*.25),Vs=S.V;
 for(let i=0;i<N;i++){let x=P.x[i],y=P.y[i];let ux=0,uy=0;
  for(let k=0;k<Vs.length;k++){const v=Vs[k],dx=x-v.x,dy=y-v.y,d2=dx*dx+dy*dy,r2=v.r*v.r,f=v.s*v.l*v.r*70/(d2+r2*.35)*Math.exp(-d2/(r2*9));ux+=-dy*f;uy+=dx*f}
  const a=x*.0042,b2=y*.0047;/* ψ = sin(a+tt)·cos(b−tt·.8) + .5·sin(.6(a+b)+tt·1.3) ; u = ∂ψ/∂y, v = −∂ψ/∂x */const s1=Math.sin(a+tt),c1=Math.cos(a+tt),s2=Math.sin(b2-tt*.8),c2=Math.cos(b2-tt*.8),c3=Math.cos(.6*(a+b2)+tt*1.3);
  ux+=(-s1*s2*.0047+.5*.6*.0047*c3)*2600;uy+=-(c1*c2*.0042+.5*.6*.0042*c3)*2600;
  x+=ux*sp*dt;y+=uy*sp*dt;let wr=false;if(x<0){x+=w;wr=true}else if(x>=w){x-=w;wr=true}if(y<0){y+=h;wr=true}else if(y>=h){y-=h;wr=true}P.x[i]=x;P.y[i]=y;
  if(wr)for(let k=0;k<M;k++){P.HX[i*M+k]=x;P.HY[i*M+k]=y}}
 /* historique des positions (une case toutes les 2 images) pour dessiner les traînées */if(++S.sk>=2){S.sk=0;S.hd=(S.hd+1)%M;const hd=S.hd;for(let i=0;i<N;i++){P.HX[i*M+hd]=P.x[i];P.HY[i*M+hd]=P.y[i]}}
 /* fond : eau sombre légèrement teintée */g.globalCompositeOperation='source-over';g.globalAlpha=1;g.fillStyle='#07060d';g.fillRect(0,0,w,h);
 /* traînées : regroupées par couleur et par âge (quelques dizaines de tracés par image), opaques près du grain, transparentes vers la queue */
 g.lineCap='round';g.lineJoin='round';const hd=S.hd;
 for(let ci=0;ci<5;ci++){g.strokeStyle=S.PAL[ci];for(let k=0;k<M-1;k++){const i1=(hd-k+M)%M,i0=(hd-k-1+M)%M;g.globalAlpha=.5*Math.pow(1-k/(M-1),1.3);g.lineWidth=1.9-k*.08;g.beginPath();
   for(let i=0;i<N;i++){if(P.c[i]!==ci)continue;const o=i*M,xa=k===0?P.x[i]:P.HX[o+i1],ya=k===0?P.y[i]:P.HY[o+i1],xb=P.HX[o+i0],yb=P.HY[o+i0];const dx=xa-xb,dy=ya-yb;if(dx*dx+dy*dy>2500)continue;g.moveTo(xa,ya);g.lineTo(xb,yb)}g.stroke()}}
 g.globalAlpha=1}
