'use strict';
/* ---------- backgrounds (pre-rendered, cached) ---------- */
const bgCache={};
function makeBG(d,key){
  if(bgCache[key])return bgCache[key];
  const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');const r=rng(11);
  const R=(col,a,b,w,h)=>{x.fillStyle=col;x.fillRect(a,b,w,h)};
  const wh=d.wallH||64;
  if(d.sky){
    const n=6;for(let i=0;i<n;i++)R(mix(d.sky[0],d.sky[1],i/(n-1)),0,Math.floor(i*wh/n),W,Math.ceil(wh/n)+1);
    if(d.stars)for(let i=0;i<40;i++)R('#f2e8c0',(r()*W)|0,(r()*wh*.7)|0,1,1);
    if(d.bld)for(let bx=0;bx<W;bx+=28){const bh=18+((r()*26)|0);R(d.bld,bx,wh-bh,26,bh);for(let wy=wh-bh+4;wy<wh-4;wy+=7)for(let wx=bx+3;wx<bx+22;wx+=7)if(r()>.55)R('#f2d27a',wx,wy,3,3)}
    if(d.sea){R('#2f6fa8',0,wh-28,W,28);R('#5a9ad0',0,wh-28,W,2);R('#25598a',0,wh-8,W,8)}
  }else{
    const w=d.wall;R(w.c,0,0,W,wh);
    if(w.pat==='stripe')for(let i=0;i<W;i+=8)R(w.c2,i,0,4,wh);
    else if(w.pat==='brick'){for(let yy=0;yy<wh;yy+=8){R(w.c2,0,yy,W,1);for(let xx=(yy/8%2)*8;xx<W;xx+=16)R(w.c2,xx,yy,1,8)}}
    else if(w.pat==='plank')for(let i=0;i<W;i+=10)R(w.c2,i,0,1,wh);
    else if(w.pat==='panel'){R(w.c2,0,34,W,2);for(let i=6;i<W;i+=40){R(w.c2,i,40,28,1);R(w.c2,i,40,1,20);R(w.c2,i+27,40,1,20);R(w.c2,i,59,28,1)}}
    R('rgba(0,0,0,.18)',0,0,W,3);
  }
  R('rgba(0,0,0,.35)',0,wh-4,W,4);
  const f=d.floor;R(f.c,0,wh,W,H-wh);
  const fp=f.pat;
  if(fp==='planks'){for(let yy=wh,row=0;yy<H;yy+=12,row++){R(f.c2,0,yy,W,1);for(let xx=(row*13)%40;xx<W;xx+=40)R(f.c2,xx,yy,1,12)}}
  else if(fp==='check'){for(let yy=wh;yy<H;yy+=16)for(let xx=0;xx<W;xx+=16)if(((xx+yy)/16)%2===0)R(f.c2,xx,yy,16,16)}
  else if(fp==='stone'){for(let yy=wh,row=0;yy<H;yy+=12,row++){R(f.c2,0,yy,W,1);for(let xx=(row%2)*10;xx<W;xx+=20)R(f.c2,xx,yy,1,12)}}
  else if(fp==='sand'||fp==='snow'){for(let i=0;i<420;i++)R(f.c2,(r()*W)|0,wh+((r()*(H-wh))|0),r()>.7?2:1,1)}
  else if(fp==='grass'){for(let i=0;i<220;i++){const gx2=(r()*W)|0,gy=wh+((r()*(H-wh))|0);R(f.c2,gx2,gy,1,3);R(f.c2,gx2+2,gy+1,1,2)}}
  else if(fp==='carpet'){for(let yy=wh;yy<H;yy+=8)for(let xx=0;xx<W;xx+=8)R(f.c2,xx+3,yy+3,2,2)}
  R('rgba(0,0,0,.25)',0,wh,W,2);
  return bgCache[key]=c;
}

