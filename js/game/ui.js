/* =====================================================================
   UI — panels (menu, intro, close-up, notebook, deduction, result), actions,
   and language switching. All visible text goes through t() / level texts.
   ===================================================================== */
const CAT_ORDER=['physical','mechanics','testimony','timeline'];
const ov=$('#ov'),pn=$('#panel'),prEl=$('#prompt'),capEl=$('#caption');

function showPanel(html,kind){ov.classList.remove('hidden');pn.innerHTML=html;pn.scrollTop=0;modal=kind}
function hidePanel(){ov.classList.add('hidden');pn.innerHTML='';modal=null;lastPrompt=''}

/* In-game pause menu (Esc / "Cases" button): resume, main menu, case list. */
function showMenu(){
  showPanel(`<h1>${t('paused')}</h1><div class="sub">${t('progress',{n:SV.solved.filter(Boolean).length})}</div><div class="acts"><button class="btn" data-act="resume">${t('resume')}</button><button class="btn alt" data-act="lobby" data-s="home">${t('mainMenu')}</button><button class="btn dim" data-act="mute">${t('toggleSound')}</button></div><h2>${t('caseFiles')}</h2>${casesGrid()}`,'menu');
  paintThumbs(pn);
}
function showIntro(){
  const d=LV.det;
  showPanel(`<div class="row"><canvas id="pt" class="pix" width="32" height="40" style="width:96px;height:120px"></canvas><div style="flex:1;min-width:240px"><div class="sub">${t('caseFile',{n:LI+1})}${SV.solved[LI]?' · '+t('solvedTag'):''}</div><h1>${LV.n}</h1><div class="sub">${LV.au}</div>${LV.intro.map(p=>`<p>${p}</p>`).join('')}<div class="msg info">${LV.premise}</div><p><b>${t('detective')}:</b> ${d.n} — ${d.d}</p></div></div><div class="acts"><button class="btn" data-act="begin">${t('begin')}</button><button class="btn dim" data-act="menu">${t('caseList')}</button></div>`,'intro');
  const c=$('#pt').getContext('2d');c.imageSmoothingEnabled=false;c.fillStyle='#15101c';c.fillRect(0,0,32,40);drawDet(c,16,37,1,1,0,LV.det);
}
function showInspect(o,isNew){
  curObj=o;const dec=o.kind==='dec';
  const head=dec?`<div class="sub">${t('closeup')} · ${o.l}</div><h1 style="font-size:18px;text-transform:none">${o.l}<span class="tag">${t('decTag')}</span></h1><p>${o.d}</p><div class="msg info">${t('noClue')}</div>`
   :`<div class="sub">${t('closeup')} · ${o.l}</div><h1 style="font-size:18px;text-transform:none">${o.t}<span class="tag t-${o.k}">${t('cat')[o.k]}</span></h1><p>${o.d}</p>${isNew?`<div class="msg good">${t('newClue')}</div>`:`<div class="msg info">${t('already')}</div>`}`;
  showPanel(`<div class="row"><canvas id="cu" class="pix" width="128" height="96" style="width:384px;max-width:100%;height:auto"></canvas><div style="flex:1;min-width:230px">${head}</div></div><div class="acts"><button class="btn" data-act="close">${t('close')}</button>${dec?'':`<button class="btn alt" data-act="note">${t('notebook')}</button>`}</div>`,'inspect');
  const c=$('#cu').getContext('2d');c.imageSmoothingEnabled=false;
  c.fillStyle='#15101c';c.fillRect(0,0,128,96);
  ['#1d1628','#241a33','#2c2040','#33264a'].forEach((col,i)=>{c.fillStyle=col;c.fillRect(8+i*6,6+i*5,112-i*12,84-i*10)});
  const n=o.cu||o.p,pr=P[n],sc=Math.max(1,Math.floor(Math.min(104/pr[0],72/pr[1])));
  drawProp(c,n,Math.round(64-pr[0]*sc/2),Math.round(48-pr[1]*sc/2),sc);
  c.fillStyle='#e0b84a';[[2,2],[122,2],[2,90],[122,90]].forEach(p=>c.fillRect(p[0],p[1],4,4));
}
function showNotebook(){
  if(!LV)return;
  let html=`<h1>${t('nbTitle')}</h1><div class="sub">${LV.n} · ${t('nbClues')} ${found.size}</div>`;
  if(!found.size)html+=`<div class="msg info">${t('nbEmpty')}</div>`;
  for(const c of CAT_ORDER){
    const list=LV.obj.filter(o=>o.k===c&&found.has(o.id));
    if(list.length)html+=`<h2>${t('cat')[c]}</h2>`+list.map(o=>`<div class="clue"><b>${o.t}</b><span class="tag t-${c}">${o.l}</span><p>${o.d}</p></div>`).join('');
  }
  html+=`<div class="acts"><button class="btn" data-act="close">${t('closeShort')}</button><button class="btn red" data-act="deduce">${t('makeDed')}</button></div>`;
  showPanel(html,'notebook');
}
function showDeduce(msg){
  if(!LV)return;const q=LV.q;lastMsg=msg||'';
  const body=['who','how'].map(k=>`<h2>${k==='who'?'1 · '+t('who'):'2 · '+t('how')} — ${q[k].q}</h2>`+q[k].O.map((s,i)=>`<button class="opt${SEL[k]===i?' sel':''}" data-act="pick" data-k="${k}" data-i="${i}">${s}</button>`).join('')).join('');
  showPanel(`<h1>${t('dedTitle')}</h1><div class="sub">${t('dedSub')}</div>${lastMsg}${body}<div class="acts"><button class="btn red" data-act="accuse">${t('accuse')}</button><button class="btn dim" data-act="close">${t('keep')}</button></div>`,'deduce');
}
function accuse(){
  const q=LV.q;
  if(SEL.who<0||SEL.how<0){const st=pn.scrollTop;showDeduce(`<div class="msg info">${t('choose')}</div>`);pn.scrollTop=st;return}
  const okW=SEL.who===q.who.ok,okH=SEL.how===q.how.ok;
  if(okW&&okH){SV.solved[LI]=true;persist();AU.play('ok');startRecon(false);return}
  AU.play('bad');
  let m;
  if(!okW&&!okH)m=`<div class="msg">${t('neither')}<br>• ${t('who')} — ${q.who.h}<br>• ${t('how')} — ${q.how.h}</div>`;
  else if(!okW)m=`<div class="msg">${t('badWho')}<br>• ${t('who')} — ${q.who.h}</div>`;
  else m=`<div class="msg">${t('badHow')}<br>• ${t('how')} — ${q.how.h}</div>`;
  showDeduce(m);
}
function showResult(){
  const last=LI===LEVELS.length-1;
  showPanel(`<h1>${t('resTitle')}</h1><div class="sub">${LV.n} — ${LV.au}</div><div class="msg good"><b>${t('solution')}</b> ${LV.sum}</div>${last?`<div class="msg info">${t('final',{n:SV.solved.filter(Boolean).length})}</div>`:`<div class="msg info">${t('unlocked',{n:LI+2})}</div>`}<div class="acts">${!last?`<button class="btn" data-act="next">${t('next')}</button>`:''}<button class="btn alt" data-act="watch" data-i="${LI}">${t('again')}</button><button class="btn dim" data-act="menu">${t('caseList')}</button></div>`,'result');
}

/* ---------- language ---------- */
function buildLangButtons(){
  const h=LANG_ORDER.map(([c,l])=>`<button class="btn dim${c===curLang?' on':''}" data-act="lang" data-c="${c}" title="${LANG[c].name}">${l}</button>`).join('');document.querySelectorAll('.langs').forEach(e=>{e.innerHTML=h});
}
function initLang(){
  let c=SV.lang;
  if(!c||!LANG[c]){const n=(navigator.language||'en').slice(0,2).toLowerCase();c=LANG[n]?n:'en'}
  setLang(c,true);
}
function setLang(c,silent){
  if(!LANG[c])return;curLang=c;SV.lang=c;persist();document.documentElement.lang=c;
  if(LV){if(is13())applyS13Text();else applyText(LV);SEL={who:-1,how:-1}}
  storyRefresh();
  buildLangButtons();refreshHUD();
  if(silent)return;
  if(lobbyOn){renderLobby();return}
  if(mode==='recon'&&LV){buildCaption(true)}
  const k=modal;
  if(is13()&&smileRefreshModal(k))return;
  if(k==='menu')showMenu();else if(k==='intro')showIntro();else if(k==='notebook')showNotebook();
  else if(k==='deduce')showDeduce();else if(k==='result')showResult();
  else if(k==='inspect'&&curObj)showInspect(curObj,false);
}

/* ---------- actions ---------- */
function inspect(o){
  if(TR||!o||busy13())return;
  tgt=null;pend=null;
  if(o.kind==='act'){actRun(o);return}
  if(o.kind==='door'){useDoor(o);return}
  const isNew=o.kind==='clue'&&!found.has(o.id);
  if(o.kind==='dec'){AU.play('page');showInspect(o,false);return}
  if(isNew){found.add(o.id);SV.found[LI]=[...found];persist();refreshHUD();AU.play('clue')}else AU.play('page');
  showInspect(o,isNew);
}
function act(a,d){
  d=d||{};
  if(STORY.on&&!['snext','sskip','mute','lang','lobby','noop'].includes(a))return;
  if(mode==='recon'&&!['rnext','rskip','mute','menu','noop','start','watch','resume','reset','lang','lobby'].includes(a))return;
  switch(a){
    case'noop':break;
    case'lobby':showLobby(d.s);AU.play('ui');break;
    case'cont':continueGame();AU.play('ui');break;
    case'inspectNear':if(mode==='play'&&!modal&&near)inspect(near);break;
    case'lang':setLang(d.c);AU.play('ui');break;
    case'start':{const i=+d.i;if(i===12){if(!smileUnlocked())break;startSmile();AU.play('ui');break}if(!isUnlocked(i))break;hideLobby();hidePanel();loadLevel(i);mode='play';SV.last=i;persist();showIntro();AU.play('ui');break}
    case'watch':{const i=+d.i;hideLobby();loadLevel(i);hidePanel();SV.last=i;startRecon(true);break}
    case'begin':hidePanel();AU.play('ui');break;
    case'close':hidePanel();break;
    case'resume':hidePanel();break;
    case'menu':showMenu();AU.play('ui');break;
    case'note':if(LV&&!is13()){showNotebook();AU.play('page')}break;
    case'deduce':if(LV&&mode==='play'&&!is13()){showDeduce();AU.play('page')}break;
    case'pick':{const st=pn.scrollTop;SEL[d.k]=+d.i;showDeduce(lastMsg);pn.scrollTop=st;AU.play('tick');break}
    case'accuse':accuse();break;
    case'next':if(LI<LEVELS.length-1){loadLevel(LI+1);mode='play';SV.last=LI;persist();showIntro()}break;
    case'restart':if(is13()&&mode==='play'){if(confirm(s13t('restartStage')))restartStage13();break}
    if(LV&&mode==='play'&&confirm(t('restartConfirm'))){found.clear();SV.found[LI]=[];persist();loadLevel(LI);hidePanel()}break;
    case'mute':SV.muted=!SV.muted;persist();refreshHUD();if(!SV.muted)AU.play('ui');if(lobbyOn)renderLobby();break;
    case'reset':if(confirm(t('confirmErase'))){SV={solved:[],found:{},muted:SV.muted,lang:SV.lang};persist();LV=null;LI=-1;mode='title';refreshHUD();showLobby('home')}break;
    case'rnext':reconNext();break;
    case'rskip':endRecon();break;
    default:smileAct(a,d);
  }
}
