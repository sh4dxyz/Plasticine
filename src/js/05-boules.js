/* ---------- boules ---------- */
const PENTA=[0,2,4,7,9],bodies=[],G=1900;
function ballFreq(R){const t=(R-13)/31,i=Math.round((1-t)*14);return mf(48+12*Math.floor(i/5)+PENTA[i%5])}
function spawn(x,y){
  const k=KINDS[cur],R=13+Math.random()*31,sp=sprite(k,R);
  bodies.push({x,y,vx:(Math.random()-.5)*80,vy:60+Math.random()*120,a:Math.random()*6.28,w:(Math.random()-.5)*5,
    R,r:R*k.cr,k,spr:sp.s,S:sp.S,f:ballFreq(R),m:R*R*k.cr*k.cr,sounded:false,last:0});
  if(bodies.length>150)bodies.shift();
}
function step(h){
  const now=performance.now();
  for(const b of bodies){
    b.vy+=G*h;b.x+=b.vx*h;b.y+=b.vy*h;b.a+=b.w*h;b.w*=.998;
    if(b.x<b.r){b.x=b.r;b.vx=Math.abs(b.vx)*.3}else if(b.x>W-b.r){b.x=W-b.r;b.vx=-Math.abs(b.vx)*.3}
    if(b.y>H-b.r){
      b.y=H-b.r;const imp=b.vy;
      if(imp>0){b.vy=imp<90?0:-imp*.28;
        if(!b.sounded){b.sounded=true;b.last=now;play(b.k,b.f,Math.max(.3,Math.min(1,imp/900)))}
        else if(imp>380&&now-b.last>120){b.last=now;play(b.k,b.f,imp/1500)}}
      b.vx*=.992;b.w+=(b.vx/b.r-b.w)*.12;
    }
  }
  for(let it=0;it<2;it++)for(let i=0;i<bodies.length;i++){
    const a=bodies[i];
    for(let j=i+1;j<bodies.length;j++){
      const c=bodies[j],dx=a.x-c.x,dy=a.y-c.y,md=a.r+c.r;
      if(Math.abs(dx)>md||Math.abs(dy)>md)continue;
      const d2=dx*dx+dy*dy;if(d2>=md*md||d2===0)continue;
      const d=Math.sqrt(d2),nx=dx/d,ny=dy/d,ov=md-d,ia=1/a.m,ic=1/c.m,is=ia+ic;
      a.x+=nx*ov*(ia/is)*.8;a.y+=ny*ov*(ia/is)*.8;c.x-=nx*ov*(ic/is)*.8;c.y-=ny*ov*(ic/is)*.8;
      const vn=(a.vx-c.vx)*nx+(a.vy-c.vy)*ny;
      if(vn<0){
        const e=-vn<60?0:.3,jn=-(1+e)*vn/is;
        a.vx+=nx*jn*ia;a.vy+=ny*jn*ia;c.vx-=nx*jn*ic;c.vy-=ny*jn*ic;
        const tx=-ny,ty=nx,vt=(a.vx-c.vx)*tx+(a.vy-c.vy)*ty-a.w*a.r-c.w*c.r,jt=-vt*.12/(is*1.5);
        a.vx+=tx*jt*ia;a.vy+=ty*jt*ia;c.vx-=tx*jt*ic;c.vy-=ty*jt*ic;a.w-=2*jt/(a.m*a.r);c.w-=2*jt/(c.m*c.r);
        if(it===0&&-vn>100){const v=-vn/900*.8;
          if(now-a.last>110){a.last=now;play(a.k,a.f,v)}if(now-c.last>110){c.last=now;play(c.k,c.f,v)}}
      }
    }
  }
}
$('shake').onclick=()=>{initAudio();for(const b of bodies){b.vy-=650+Math.random()*650;b.vx+=(Math.random()-.5)*380;b.w+=(Math.random()-.5)*10;b.sounded=false}};
$('clrB').onclick=()=>{bodies.length=0};

