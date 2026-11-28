'use strict';
/* ---------- sprites ---------- */
function drawDet(gx,x,y,sc,dir,ph,d){
  const r=(a,b,w,h,c)=>{gx.fillStyle=c;gx.fillRect(Math.round(x+a*sc),Math.round(y+b*sc),w*sc,h*sc)};
  const sk=d.skin||'#e7b98f',w=ph?(Math.floor(ph)%2):0,hc=d.hc||'#222';
  r(-5,-1,10,2,'rgba(0,0,0,.3)');
  r(-3,-6,3,6-(w?1:0),'#1c1c2a');r(0,-6,3,6-(w?0:1),'#1c1c2a');
  r(-5,-16,10,11,d.coat);r(-5,-10,10,1,'rgba(0,0,0,.35)');r(-1,-16,2,6,'rgba(255,255,255,.14)');
  r(-7,-15,2,8,d.coat);r(5,-15,2,8,d.coat);r(-7,-7,2,2,sk);r(5,-7,2,2,sk);
  r(-3,-21,6,5,sk);
  const ex=dir>0?0:-3;r(ex,-19,1,1,'#222');r(ex+2,-19,1,1,'#222');
  if(d.mus)r(-2,-17,4,1,'#222');
  if(d.gl)r(-3,-20,6,1,'#cfd8dc');
  switch(d.hat){
    case'top':r(-3,-28,6,7,hc);r(-5,-22,10,1,hc);r(-3,-23,6,1,'#c43b3b');break;
    case'deer':r(-3,-24,6,3,hc);r(-5,-21,3,1,hc);r(2,-21,3,1,hc);break;
    case'fedora':r(-5,-22,10,1,hc);r(-3,-25,6,3,hc);r(-3,-23,6,1,'#c9a44a');break;
    case'bowler':r(-5,-22,10,1,hc);r(-3,-25,6,3,hc);break;
    case'cap':r(-3,-24,6,3,hc);r(dir>0?1:-6,-22,5,1,hc);break;
    case'priest':r(-6,-22,12,1,hc);r(-3,-25,6,3,hc);break;
    default:r(-3,-23,6,3,d.hair||'#555');
  }
}
const HK={man:{coat:'#4a4f6a',hat:'fedora',hc:'#2a2a3a'},woman:{coat:'#a24a6a',hair:'#4a2a1a'},old:{coat:'#5a3a5a',hair:'#d0d0d0'},girl:{coat:'#4a8aa0',hair:'#d9b04a'},
  sailor:{coat:'#2a4a8a',hat:'cap',hc:'#f0f0f0'},cop:{coat:'#1f2f70',hat:'bowler',hc:'#1f2f70'},postman:{coat:'#2a4aa0',hat:'cap',hc:'#c43b3b'},
  doc:{coat:'#2a2a2a',hair:'#666'},prof:{coat:'#3a3a4a',hair:'#eee',gl:1},judge:{coat:'#7a1a1a',hair:'#ddd'},soldier:{coat:'#5a5a3a',hat:'cap',hc:'#4a4a2a'},
  officer:{coat:'#2a3a7a',hat:'bowler',hc:'#2a3a7a'},guest:{coat:'#6a4a8a',hair:'#3a2a1a'},maid:{coat:'#3a3a3a',hair:'#6a4a2a'},thug:{coat:'#4a2a2a',hat:'cap',hc:'#222'}};
function drawApe(x,y,tt,mv){
  const r=(a,b,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x+a),Math.round(y+b),w,h)},o=mv?(Math.floor(tt*9)%2):0;
  r(-7,-1,14,2,'rgba(0,0,0,.3)');r(-5,-6,4,6-o,'#a8501a');r(1,-6,4,6-(1-o),'#a8501a');
  r(-6,-16,12,10,'#c4651a');r(-4,-16,8,3,'#d9822b');r(-10,-16,4,14+o,'#c4651a');r(6,-16,4,14+(1-o),'#c4651a');
  r(-4,-23,8,7,'#d9822b');r(-3,-21,6,4,'#6b3a12');r(-2,-20,1,1,'#fff');r(1,-20,1,1,'#fff');r(-5,-24,10,2,'#c4651a');
}
function drawSnake(x,y,tt,vert,dirn){
  g.fillStyle='#4a6a2a';
  for(let i=0;i<16;i++){const s=Math.sin(tt*7+i*.7)*2.5,a=i*2.6*dirn;
    const px=vert?x+s:x+a,py=vert?y+a:y+s;g.fillStyle=i%3===0?'#c9a44a':(i%2?'#6a8a3a':'#4a6a2a');g.fillRect(Math.round(px),Math.round(py),3,3)}
  const hx=vert?x:x+16*2.6*dirn,hy=vert?y+16*2.6*dirn:y;g.fillStyle='#8a2a2a';g.fillRect(Math.round(hx),Math.round(hy),4,4);g.fillStyle='#ffe27a';g.fillRect(Math.round(hx+1),Math.round(hy+1),1,1);
}
function drawRat(x,y,tt){g.fillStyle='rgba(0,0,0,.3)';g.fillRect(x-4,y-1,8,1);g.fillStyle='#8a8a92';g.fillRect(x-4,y-4,8,3);g.fillRect(x+3,y-5,3,3);g.fillStyle='#d88';g.fillRect(x-8,y-3+((tt*10|0)%2),5,1);g.fillStyle='#111';g.fillRect(x+5,y-4,1,1)}
function drawBlade(x,y,tt){const f=(tt*12|0)%4;g.fillStyle='#cfd8dc';if(f===0)g.fillRect(x-9,y-1,18,2);else if(f===2)g.fillRect(x-1,y-9,2,18);else for(let i=-4;i<=4;i++)g.fillRect(x+(f===1?i:-i)*2,y+i*2,2,2);g.fillStyle='#fff';g.fillRect(x-1,y-1,2,2)}
function drawShot(x,y,tt){g.fillStyle='#ffe27a';g.fillRect(Math.round(x),Math.round(y),3,2);g.fillStyle='#e08a2a';g.fillRect(Math.round(x)-5,Math.round(y),5,1)}
function drawActor(a,prog,tt,det){
  const k=a[0],x0=a[1],y0=a[2],x1=a[3],y1=a[4],o=a[5]||{};
  const show=o.show||[0,1];if(prog<show[0]||prog>show[1])return;
  const d0=o.d||0,e0=o.e||.8;let p=clamp((prog-d0)/(e0-d0),0,1);p=p*p*(3-2*p);
  let x=x0+(x1-x0)*p,y=y0+(y1-y0)*p;const mv=p>0&&p<1&&(x0!==x1||y0!==y1),dir=o.f||(x1<x0?-1:1);
  if(k==='blade'){y-=Math.sin(p*Math.PI)*22}
  if(HK[k]||k==='det'){const h=k==='det'?det:Object.assign({},HK[k],o.c?{coat:o.c}:{},o.hc?{hc:o.hc,hat:o.hat||HK[k].hat||'fedora'}:{});drawDet(g,Math.round(x),Math.round(y),1,dir,mv?tt*9:0,h)}
  else if(k==='ape')drawApe(Math.round(x),Math.round(y),tt,mv);
  else if(k==='snake'){const vert=Math.abs(y1-y0)>Math.abs(x1-x0);drawSnake(Math.round(x),Math.round(y),tt,vert,(vert?y1>=y0:x1>=x0)?1:-1)}
  else if(k==='rat')drawRat(Math.round(x),Math.round(y),tt);
  else if(k==='blade')drawBlade(Math.round(x),Math.round(y),tt);
  else if(k==='shot')drawShot(x,y,tt);
  else if(P[k]){drawProp(g,k,Math.round(x-P[k][0]/2),Math.round(y-P[k][1]),1)}
  if(o.fx==='ex'&&p>=0&&(tt*4|0)%2===0){g.fillStyle='#e04a4a';g.fillRect(Math.round(x)-1,Math.round(y)-36,2,6);g.fillRect(Math.round(x)-1,Math.round(y)-28,2,2)}
}
function drawFX(kind){
  if(kind==='rain'){g.fillStyle='rgba(170,190,230,.5)';const r=rng(5);for(let i=0;i<70;i++){const x=(r()*W+T*30)%W,y=(r()*H+T*160)%H;g.fillRect(x|0,y|0,1,4)}}
  else if(kind==='snow'){g.fillStyle='rgba(255,255,255,.85)';const r=rng(9);for(let i=0;i<60;i++){const x=(r()*W+Math.sin(T+i)*6)%W,y=(r()*H+T*22)%H;g.fillRect(x|0,y|0,1,1)}}
}
