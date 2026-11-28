/* ---------- level loading ----------
   A level has one or more ROOMS (LV.rooms[i] = {bg, room:[x0,y0,x1,y1]}). Every wall is a full solid
   wall: the ONLY way from one room to another is a DOOR (LV.doors). Items carry r = room index. */
function loadLevel(i){
  storyAbort();toastHide();
  LI=i;LV=LEVELS[i];found=new Set(SV.found[i]||[]);
  resetWorld();buildItems();
  applyText(LV);
  refreshHUD();
}
function resetWorld(){
  RM=LV.spawnRoom||0;TR=null;fadeA=0;SHK.t=0;TWS.length=0;
  PL.x=LV.spawn[0];PL.y=LV.spawn[1];PL.dir=1;PL.mv=false;PL.hide=false;tgt=pend=hover=near=null;SEL={who:-1,how:-1};lastMsg='';
}
/* visibility rule of scripted things (level 13): o.sh names a rule in SHOW (city.js) */
const vis=o=>!o.sh||typeof SHOW==='undefined'||!SHOW[o.sh]||SHOW[o.sh](o);
function buildItems(){
  if(!LV.rooms)LV.rooms=[{bg:LV.bg,room:LV.room}];
  LV.items=[];LV.solids=(LV.ob||[]).map(s=>[s[0],s[1],s[2],s[3],s[4]|0]);
  const add=(p,x,y,o,obj)=>{
    const pr=P[p];if(!pr)throw new Error('Unknown prop '+p);
    const it=Object.assign({p,x,y,w:pr[0],h:pr[1],obj},o||{});
    it.r=it.r|0;
    it.sy=it.z!==undefined?it.z:(it.wall?-100:it.flat?-50:y+it.h);
    LV.items.push(it);
    if(it.sol)LV.solids.push([x+1,y+(it.h>>1),it.w-2,it.h-(it.h>>1),it.r]);
    return it;
  };
  for(const d of LV.decor)add(d[0],d[1],d[2],d[3]);
  for(const o of LV.obj){o.kind='clue';o.r=o.r|0;const it=add(o.p,o.x,o.y,{wall:o.wall,sol:o.sol,z:o.z,flat:o.flat,r:o.r},o);o.w=it.w;o.h=it.h}
  LV.dec=(LV.dec||[]).map((d,n)=>{const o=Object.assign({id:'dc'+n,kind:'dec'},d);o.r=o.r|0;const it=add(o.p,o.x,o.y,{wall:o.wall,sol:o.sol,r:o.r},o);o.w=it.w;o.h=it.h;return o});
  LV.doors=(LV.doors||[]).map((d,n)=>Object.assign({id:'door'+n,kind:'door',p:'doorN',w:22,h:36,y:28,wall:1,open:0},d,{r:d.r|0}));
  LV.acts=(LV.acts||[]).map(d=>{
    const o=Object.assign({kind:'act'},d);o.r=o.r|0;
    if(o.invisible){o.w=o.w||10;o.h=o.h||10}
    else{const it=add(o.p,o.x,o.y,{wall:o.wall,sol:o.sol,z:o.z,flat:o.flat,r:o.r},o);o.w=o.w||it.w;o.h=o.h||it.h}
    return o});
  LV.npcs=(LV.npcs||[]).map(n=>{const o=Object.assign({kind:'npc',mv:false,ph:0,r:0},n);o.r=o.r|0;if(o.solid)LV.solids.push([o.x-5,o.y-3,10,4,o.r]);return o});
}
/* Interactable things in the current room (clues, decoys, doors). */
function inters(){
  const a=[];
  for(const o of LV.obj)if(o.r===RM)a.push(o);
  for(const o of LV.dec)if(o.r===RM)a.push(o);
  for(const o of LV.doors)if(o.r===RM)a.push(o);
  for(const o of(LV.acts||[]))if(o.r===RM&&vis(o))a.push(o);
  return a;
}
/* Copy the current language's story text onto the level structure. */
function applyText(L){
  const x=levelText(L.id),idx=LEVELS.indexOf(L);
  L.n=x.n;L.au=x.au;L.intro=x.intro;L.premise=x.premise;L.sum=x.sum;L.det.n=x.dn;L.det.d=x.dd;
  for(const o of L.obj){const y=x.obj[o.id];o.l=y.l;o.t=y.t;o.d=y.d}
  const dc=t('decoy');
  for(const o of(L.dec||[])){const y=dc[o.p]||['?','?'];o.l=y[0];o.d=y[1]}
  for(const o of(L.doors||[]))o.l=t('door');
  L.rec.forEach((s,i)=>{s.t=x.rec[i]});
  for(const k of['who','how']){const q=L.q[k],y=x.q[k];q.q=y.q;q.h=y.h;q.o=y.o;q.O=shuffle(y.o,rng(idx*37+(k==='who'?5:9)));q.ok=q.O.indexOf(y.o[0])}
}
function refreshHUD(){
  $('#lvl').textContent=LV?t('level')+' '+(LI+1)+'/12':t('level')+' —';
  $('#ttl').textContent=LV?LV.n:t('title');
  $('#clues').textContent=t('clues')+' '+(LV?found.size:0);
  $('#bMute').textContent=SV.muted?t('soundOff'):t('soundOn');
  $('#bNote').textContent=t('notebook');$('#bDed').textContent=t('deduce');$('#bRestart').textContent=t('restart');$('#bMenu').textContent=t('cases');
  $('#foot').innerHTML=t('foot');
  const l13=is13();
  for(const id of['bNote','bDed'])$('#'+id).classList.toggle('hidden',l13);
  $('#bMap').classList.toggle('hidden',!l13);
  if(l13&&S13)hud13();else $('#clues').classList.remove('hidden');
}

/* ---------- movement & interaction ---------- */
const roomBox=()=>LV.rooms[RM].room;
function free(x,y){
  const b=roomBox();if(x-4<b[0]||x+4>b[2]||y<b[1]||y>b[3])return false;
  for(const s of LV.solids)if(s[4]===RM&&x+4>s[0]&&x-4<s[0]+s[2]&&y>s[1]&&y-4<s[1]+s[3])return false;
  return true;
}
function reach(o){
  const dx=Math.max(o.x-PL.x,0,PL.x-(o.x+o.w)),dy=Math.max(o.y-PL.y,0,PL.y-(o.y+o.h));
  const mx=o.wall?18:16,my=o.wall?46:24;
  return(dx<=mx&&dy<=my)?dx*dx+dy*dy:-1;
}
function findNear(){let b=null,bd=1e9;for(const o of inters()){const d=reach(o);if(d>=0&&d<bd){bd=d;b=o}}return b}
function objAt(x,y){let b=null;for(const o of inters())if(x>=o.x-3&&x<=o.x+o.w+3&&y>=o.y-3&&y<=o.y+o.h+3&&(!b||o.y+o.h>b.y+b.h))b=o;return b}
function standPoint(o){const r=roomBox();return{x:clamp(o.x+o.w/2,r[0]+4,r[2]-4),y:clamp(o.y+o.h+10,r[1],r[3])}}
function stepMove(dx,dy){const nx=PL.x+dx,ny=PL.y+dy;if(free(nx,ny)){PL.x=nx;PL.y=ny}}

/* ---------- doors: open → walk through → fade → other room → walk out → door closes ---------- */
const TR_DUR=[.32,.42,.24,.36,.32];
function useDoor(d){
  if(TR||mode!=='play'||modal||d.kind!=='door')return;
  if(d.lock&&typeof LOCKS!=='undefined'&&LOCKS[d.lock]&&LOCKS[d.lock](d)){AU.play('locked');toastKey(LOCKMSG[d.lock]);return}
  const pr=LV.doors[d.pair];if(!pr)return;
  tgt=pend=null;PL.mv=false;
  TR={d,pr,ph:0,t:0,sx:PL.x,sy:PL.y};AU.play('door');
}
function trEnter(ph){
  const d=TR.d,pr=TR.pr;TR.ph=ph;TR.t=0;
  if(ph===3){
    d.open=0;RM=pr.r;pr.open=1;
    const r=roomBox();
    PL.x=pr.x+pr.w/2;PL.y=pr.y+pr.h-2;PL.dir=1;
    TR.sx=PL.x;TR.sy=PL.y;TR.ex=clamp(PL.x,r[0]+4,r[2]-4);TR.ey=clamp(pr.y+pr.h+8,r[1]+1,r[3]);
  }
  if(ph===4)AU.play('doorClose');
}
function trFinish(){
  if(TR){TR.d.open=0;TR.pr.open=0}
  TR=null;fadeA=0;tgt=pend=null;stuck=0;lastPrompt='';
}
function stepTR(dt){
  const d=TR.d,pr=TR.pr;TR.t+=dt;
  const k=Math.min(1,TR.t/TR_DUR[TR.ph]),e=k*k*(3-2*k);
  if(TR.ph===0){d.open=e;PL.dir=1}
  else if(TR.ph===1){
    PL.x=TR.sx+(d.x+d.w/2-TR.sx)*e;PL.y=TR.sy+(d.y+d.h-2-TR.sy)*e;PL.mv=true;PL.ph+=dt*8;
    stepT+=dt;if(stepT>.28){stepT=0;AU.play('step')}
  }
  else if(TR.ph===2){fadeA=e;PL.mv=false}
  else if(TR.ph===3){
    fadeA=1-e;PL.x=TR.sx+(TR.ex-TR.sx)*e;PL.y=TR.sy+(TR.ey-TR.sy)*e;PL.mv=true;PL.ph+=dt*8;
  }
  else if(TR.ph===4){pr.open=1-e;PL.mv=false}
  if(TR.t>=TR_DUR[TR.ph]){if(TR.ph>=4){trFinish();onRoom13()}else trEnter(TR.ph+1)}
}

const busy13=()=>TWS.length>0||STORY.on;
function update(dt){
  if(mode!=='play'||!LV){if(TR||fadeA)trFinish();if(STORY.on||TWS.length)storyAbort()}
  if(mode==='play'&&LV&&!modal){
    if(is13()){twUpdate(Math.min(dt,.05));storyUpdate(Math.min(dt,.05))}
    if(SHK.t>0)SHK.t=Math.max(0,SHK.t-dt);
    if(TR){stepTR(Math.min(dt,.05))}
    else if(is13()&&busy13()){PL.mv=PL.mv&&TWS.length>0}
    else{
    let vx=(keys.has('ArrowRight')||keys.has('d')?1:0)-(keys.has('ArrowLeft')||keys.has('a')?1:0);
    let vy=(keys.has('ArrowDown')||keys.has('s')?1:0)-(keys.has('ArrowUp')||keys.has('w')?1:0);
    if(vx||vy){tgt=null;pend=null;const l=Math.hypot(vx,vy);vx/=l;vy/=l}
    else if(tgt){const dx=tgt.x-PL.x,dy=tgt.y-PL.y,d=Math.hypot(dx,dy);if(d<2)tgt=null;else{vx=dx/d;vy=dy/d}}
    PL.mv=false;
    if(vx||vy){
      const sp=66*dt,ox=PL.x,oy=PL.y;stepMove(vx*sp,0);stepMove(0,vy*sp);
      const moved=Math.hypot(PL.x-ox,PL.y-oy);PL.mv=moved>0.01;
      if(vx)PL.dir=vx>0?1:-1;
      if(PL.mv){PL.ph+=dt*8;stepT+=dt;if(stepT>.28){stepT=0;AU.play('step')}}
      if(tgt&&moved<sp*.25){stuck+=dt;if(stuck>.35){tgt=null;pend=null;stuck=0}}else stuck=0;
      if(is13()&&vx)checkExits(vx);
    }
    if(!(is13()&&busy13())){
      near=findNear();
      if(pend){if(near===pend){const o=pend;pend=null;tgt=null;inspect(o)}else if(!tgt)pend=null}
    }
    }
  }
  if(mode==='recon'&&!modal)reconUpdate(dt);
  updatePrompt();
}
let lastPrompt='';
function updatePrompt(){
  let o=null;
  if(mode==='play'&&!modal&&LV&&!TR&&!(is13()&&busy13()))o=(hover&&reach(hover)>=0)?hover:near;
  if(!o){if(lastPrompt!==''){prEl.classList.add('hidden');lastPrompt=''}return}
  const txt=t('keyE')+' '+o.l+(o.kind==='clue'&&found.has(o.id)?' ✓':'');
  const below=o.y<22,key=txt+o.x+o.y;
  if(key===lastPrompt)return;lastPrompt=key;
  prEl.classList.remove('hidden');prEl.textContent=txt;
  prEl.style.left=clamp((o.x+o.w/2)/W*100,14,86)+'%';
  prEl.style.top=((below?o.y+o.h+14:o.y-1)/H*100)+'%';
  prEl.style.transform=below?'translate(-50%,0)':'translate(-50%,-100%)';
}


/* ---------- world rendering ---------- */
function drawScene(altName,opt){
  const rm=opt.rm!==undefined?opt.rm:RM;
  const bd=altName?LV.alt[altName]:LV.rooms[rm].bg,key=LV.id+(altName||('#'+rm));
  g.drawImage(makeBG(bd,key),0,0);
  const wh=bd.wallH||64;
  if(bd.sea){g.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<14;i++)g.fillRect(((i*29+T*14)%W)|0,wh-24+((i*7)%20),8,1)}
  const list=[];
  if(altName){for(const p of(bd.props||[]))list.push({p:p[0],x:p[1],y:p[2],w:P[p[0]][0],h:P[p[0]][1],sy:p[2]+P[p[0]][1]})}
  else{
    for(const it of LV.items)if(it.r===rm&&vis(it.obj||it))list.push(it);
    LV.doors.forEach((d,i)=>{if(d.r===rm)list.push({door:d,i,sy:-99})});
    for(const n of(LV.npcs||[]))if(n.r===rm&&!n.hide&&vis(n))list.push({npc:n,sy:n.y});
  }
  if(opt.player&&!PL.hide)list.push({pl:1,sy:PL.y});
  list.sort((a,b)=>a.sy-b.sy);
  for(const it of list){
    if(it.pl){drawDet(g,Math.round(PL.x),Math.round(PL.y),1,PL.dir,PL.mv?PL.ph:0,LV.det);continue}
    if(it.door){const o=opt.dopen?opt.dopen(it.i):it.door.open;drawDoorN(g,it.door.x,it.door.y,o,it.door.st);continue}
    if(it.npc){const n=it.npc;drawDet(g,Math.round(n.x),Math.round(n.y),1,n.dir,n.mv?n.ph:0,n.look);continue}
    if(!it.wall&&!it.flat){g.fillStyle='rgba(0,0,0,.25)';g.fillRect(it.x+1,it.y+it.h-2,it.w-2,3)}
    drawProp(g,it.p,it.x,it.y,1);
  }
  if(opt.actors)opt.actors();
  if(!altName&&is13())drawCity13(rm);
  if(bd.fx)drawFX(bd.fx);
  if(LV.box&&!altName){g.fillStyle='#05050a';g.fillRect(0,0,LV.box[0],H);g.fillRect(LV.box[1],0,W-LV.box[1],H)}
  if(LV.tint){g.fillStyle=LV.tint;g.fillRect(0,0,W,H)}
  g.fillStyle='rgba(0,0,0,.2)';g.fillRect(0,0,W,3);g.fillRect(0,H-3,W,3);g.fillRect(0,0,3,H);g.fillRect(W-3,0,3,H);
}
function drawTitle(){
  const d={sky:['#0a0a1c','#2a2040'],stars:1,bld:'#120f24',floor:{c:'#1c1a2a',c2:'#15131f',pat:'stone'}};
  g.drawImage(makeBG(d,'title'),0,0);drawFX('rain');
  drawDet(g,160+Math.round(Math.sin(T*.5)*40),150,2,Math.cos(T*.5)>0?1:-1,T*6,{coat:'#7a6a52',hat:'fedora',hc:'#3a2e24'});
  g.fillStyle='rgba(0,0,0,.2)';g.fillRect(0,0,W,H);
}
function render(){
  g.setTransform(1,0,0,1,0,0);
  if(lobbyOn){drawLobby();return}
  if(!LV||mode==='title'){drawTitle();return}
  if(mode==='recon'){drawRecon();return}
  g.save();
  if(SHK.t>0){const a=SHK.a*Math.min(1,SHK.t*4);g.translate(Math.round((Math.random()*2-1)*a),Math.round((Math.random()*2-1)*a))}
  drawScene(null,{player:true});
  g.restore();
  if(fadeA>0.001){g.fillStyle='rgba(0,0,0,'+Math.min(1,fadeA).toFixed(3)+')';g.fillRect(0,0,W,H)}
  if(is13())drawLetterbox();
}

