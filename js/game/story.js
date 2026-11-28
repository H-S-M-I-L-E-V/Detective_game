/* =====================================================================
   STORY ENGINE — cutscenes for the bonus level.
   · text types out at ~13 ms/char at the bottom of the screen
   · advances ONLY via "Next" (button / Space / Enter / tap): 1st click completes the line, 2nd goes on
   · beats: {say:key,who} · {do:fn} (waits until all tweens are finished) · {wait:seconds}
   · Skip finishes the whole scene instantly (every {do} still runs, so the world ends in the right state)
   ===================================================================== */
const TYPE_MS=13;
const STORY={on:false,q:[],cur:null,t:0,len:0,lb:0,lock:0,wait:0,done:null,tx:null,n:-1};
const TWS=[];

/* ---------- tweens (blocking animations used by scripted scenes) ---------- */
function tw(dur,fn,end){const o={t:0,dur:Math.max(.001,dur),fn,end};TWS.push(o);return o}
function twUpdate(dt){
  for(let i=0;i<TWS.length;){
    const o=TWS[i];o.t+=dt;const p=Math.min(1,o.t/o.dur);o.fn(p);
    if(p>=1){TWS.splice(i,1);if(o.end)o.end()}else i++;
  }
}
function twFlush(){let n=0;while(TWS.length&&n++<200){const o=TWS.shift();o.fn(1);if(o.end)o.end()}TWS.length=0}
const ease=p=>p*p*(3-2*p);

/* walk any entity ({x,y,dir,mv,ph}) in a straight line at `sp` px/s */
function walk(e,x,y,sp,after){
  const x0=e.x,y0=e.y,d=Math.hypot(x-x0,y-y0),dur=Math.max(.05,d/(sp||60));
  if(Math.abs(x-x0)>.5)e.dir=x<x0?-1:1;
  tw(dur,p=>{e.x=x0+(x-x0)*p;e.y=y0+(y-y0)*p;e.mv=p<1;e.ph=(e.ph||0)+.22},()=>{e.x=x;e.y=y;e.mv=false;if(after)after()});
}
/* fade the screen to black, run fn at full black, fade back in, then after() */
function fadeThen(fn,after,dur){
  const d=dur||.25;
  tw(d,p=>{fadeA=p},()=>{fadeA=1;if(fn)fn();tw(d,p=>{fadeA=1-p},()=>{fadeA=0;if(after)after()})});
}
function doorAnim(d,to,dur,snd){
  const f=d.open;if(snd)AU.play(snd);
  tw(dur||.3,p=>{d.open=f+(to-f)*ease(p)},()=>{d.open=to});
}

/* ---------- playing a scene ---------- */
const sayB=(k,who,v)=>({say:k,who:who||'smith',v});
const doB=fn=>({do:fn});
const waitB=s=>({wait:s});

function storyPlay(beats,done){
  if(STORY.on)storyEnd(true);
  STORY.on=true;STORY.q=beats.slice();STORY.cur=null;STORY.done=done||null;STORY.lock=0;
  capEl.classList.remove('hidden');capEl.innerHTML='';hidePanel();prEl.classList.add('hidden');lastPrompt='';
  tgt=pend=null;PL.mv=false;
  storyAdvance();
}
function storyAdvance(){
  STORY.cur=null;
  while(STORY.q.length){
    const b=STORY.q.shift();
    if(b.say){STORY.cur=b;STORY.t=0;STORY.n=-1;STORY.lock=.12;storyBuild();return}
    if(b.wait){STORY.cur=b;STORY.wait=b.wait;capEl.innerHTML='';return}
    if(b.do){STORY.cur=b;capEl.innerHTML='';try{b.do()}catch(e){console.error(e)}return}
  }
  storyEnd(false);
}
function storyText(){const b=STORY.cur;return b&&b.say?s13t(b.say,b.v):''}
function storyBuild(){
  const b=STORY.cur,who=s13t('who_'+b.who);
  capEl.innerHTML=`<div class="st${b.who==='think'?' th':''}">${who}</div><div class="tx"></div><div class="bt"><button class="btn alt" data-act="snext">${s13t('next')}</button><button class="btn dim" data-act="sskip">${s13t('skip')}</button></div>`;
  STORY.tx=capEl.querySelector('.tx');STORY.len=storyText().length;STORY.n=-1;storyType();
}
function storyType(){
  const full=storyText(),n=Math.min(full.length,Math.floor(STORY.t/TYPE_MS));
  if(n!==STORY.n){STORY.n=n;STORY.tx.textContent=full.slice(0,n)}
}
/* Next: first press completes the line, second goes on */
function storyNext(){
  if(!STORY.on||STORY.lock>0)return;
  const b=STORY.cur;if(!b||!b.say)return;
  if(STORY.n<storyText().length){STORY.t=storyText().length*TYPE_MS;storyType();STORY.lock=.08;AU.play('tick');return}
  AU.play('tick');storyAdvance();
}
function storySkip(){
  if(!STORY.on)return;
  twFlush();
  let g=0;
  while(STORY.q.length&&g++<500){const b=STORY.q.shift();if(b.do){try{b.do()}catch(e){console.error(e)}twFlush()}}
  twFlush();storyEnd(false);
}
function storyEnd(silent){
  const d=STORY.done;STORY.on=false;STORY.q=[];STORY.cur=null;STORY.done=null;STORY.tx=null;
  capEl.classList.add('hidden');capEl.innerHTML='';
  if(!silent&&d)try{d()}catch(e){console.error(e)}
}
function storyAbort(){twFlush();STORY.on=false;STORY.q=[];STORY.cur=null;STORY.done=null;STORY.lb=0;if(capEl){capEl.classList.add('hidden');capEl.innerHTML=''}fadeA=0}
function storyRefresh(){if(STORY.on&&STORY.cur&&STORY.cur.say){const keep=STORY.t;storyBuild();STORY.t=keep;storyType()}}
function storyUpdate(dt){
  STORY.lb+=((STORY.on?1:0)-STORY.lb)*Math.min(1,dt*8);
  if(!STORY.on)return;
  if(STORY.lock>0)STORY.lock-=dt;
  const b=STORY.cur;
  if(!b){storyAdvance();return}
  if(b.say){STORY.t+=dt*1000;storyType()}
  else if(b.wait){STORY.wait-=dt;if(STORY.wait<=0&&!TWS.length)storyAdvance()}
  else if(b.do){if(!TWS.length)storyAdvance()}
}
function drawLetterbox(){
  const h=Math.round(10*STORY.lb);if(h<1)return;
  g.fillStyle='#000';g.fillRect(0,0,W,h);g.fillRect(0,H-h,W,h);
}
