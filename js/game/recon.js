/* ---------- reconstruction cutscene ---------- */
const stepDur=s=>Math.max(5200,s.t.length*22+2600);
function startRecon(replay){
  mode='recon';RC.i=0;RC.t=0;RC.replay=replay;
  hidePanel();capEl.classList.remove('hidden');prEl.classList.add('hidden');AU.play('page');buildCaption();
}
function buildCaption(keepT){
  const s=LV.rec[RC.i],c=LV.obj.find(o=>o.id===s.k);
  capEl.innerHTML=`<div class="st">${t('recStep',{a:RC.i+1,b:LV.rec.length})}</div><div class="tx"></div><div class="ck">${c?t('recClue')+' '+c.t:''}</div><div class="bar"><i></i></div><div class="bt"><button class="btn alt" data-act="rnext">${t('recNext')}</button><button class="btn dim" data-act="rskip">${t('recSkip')}</button></div>`;
  RC.tx=capEl.querySelector('.tx');RC.bar=capEl.querySelector('.bar i');RC.n=-1;if(!keepT)RC.t=0;
}
function reconUpdate(dt){
  const s=LV.rec[RC.i];RC.t+=dt*1000;
  const n=Math.min(s.t.length,Math.floor(RC.t/22));
  if(n!==RC.n){RC.n=n;RC.tx.textContent=s.t.slice(0,n)}
  RC.bar.style.width=Math.min(100,RC.t/stepDur(s)*100)+'%';
  if(RC.t>stepDur(s)+1400)reconAdvance();
}
function reconNext(){const s=LV.rec[RC.i];if(RC.t<s.t.length*22)RC.t=s.t.length*22;else reconAdvance()}
function reconAdvance(){RC.i++;if(RC.i>=LV.rec.length)endRecon();else{AU.play('page');buildCaption()}}
function endRecon(){capEl.classList.add('hidden');mode='play';showResult()}
/* Door animation inside a reconstruction step: s.dr = [[doorIndex, from, to], ...] (progress 0..1). */
function reconDoor(s,i,prog){
  const w=(s.dr||[]).find(q=>q[0]===i);if(!w)return 0;
  const a=w[1],b=w[2],r=.12;
  if(prog<a||prog>b+r)return 0;
  return clamp(Math.min((prog-a)/r,1,(b+r-prog)/r),0,1);
}
function drawRecon(){
  const s=LV.rec[RC.i],prog=clamp(RC.t/stepDur(s),0,1),tt=RC.t/1000;
  g.save();
  if(s.fx==='flash'&&prog>.45&&prog<.58)g.translate((Math.random()*3-1.5)|0,(Math.random()*3-1.5)|0);
  drawScene(s.sc||null,{player:false,rm:s.rm|0,dopen:i=>reconDoor(s,i,prog),actors:()=>{for(const a of s.a)drawActor(a,prog,tt,LV.det)}});
  g.restore();
  const pv=LV.rec[RC.i-1];
  if(pv&&(pv.rm|0)!==(s.rm|0)&&RC.t<420){g.fillStyle='rgba(0,0,0,'+(1-RC.t/420).toFixed(2)+')';g.fillRect(0,0,W,H)}
  if(s.fx==='flash'&&prog>.4&&prog<.65){g.fillStyle='rgba(255,255,255,'+(.85*(1-(prog-.4)/.25)).toFixed(2)+')';g.fillRect(0,0,W,H)}
  g.fillStyle='#000';g.fillRect(0,0,W,10);g.fillRect(0,H-10,W,10);
}

