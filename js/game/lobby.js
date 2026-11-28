/* =====================================================================
   LOBBY — animated main screen, case files with scene previews, help,
   settings. Also shared helpers for case cards (used by the pause menu).
   ===================================================================== */
const lob=$('#lobby'),lui=$('#lobbyUI'),lcv=$('#lcv'),lg=lcv.getContext('2d');
let lobbyOn=false,lobbyScreen='home',LW=0,LH=0;

function sizeLobby(){LW=Math.max(160,Math.ceil(innerWidth/4));LH=Math.max(100,Math.ceil(innerHeight/4));lcv.width=LW;lcv.height=LH;lg.imageSmoothingEnabled=false}
addEventListener('resize',()=>{if(lobbyOn)sizeLobby()});
const lr=(c,x,y,w,h)=>{lg.fillStyle=c;lg.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};

/* animated rainy-city backdrop */
function drawLobby(){
  if(!LW)sizeLobby();
  const hz=Math.round(LH*.78),ph=(T+5)%9,flash=ph<.12?1:(ph>.3&&ph<.38?.6:0);
  for(let i=0;i<10;i++)lr(mix('#0a0a1c','#3a2a58',i/9),0,i*hz/10,LW,hz/10+1);
  const rs=rng(3);
  for(let i=0;i<60;i++){const x=rs()*LW,y=rs()*hz*.6;lr((T*2+i)%3<2.6?'#f2e8c0':'#7a7a98',x,y,1,1)}
  const mx=LW*.78,my=LH*.2;
  for(let dy=-9;dy<=9;dy++){const w=Math.floor(Math.sqrt(81-dy*dy));lr('#e8e0c0',mx-w,my+dy,2*w,1)}
  lr('#cfc7a4',mx-4,my-3,3,3);lr('#cfc7a4',mx+2,my+2,2,2);
  const cols=['#1a1536','#130f2a','#0c0a1c'];
  for(let L=0;L<3;L++){
    const r2=rng(10+L);let x=-4;
    while(x<LW){
      const bw=12+((r2()*20)|0),bh=(14+L*10+r2()*(30+L*8))|0;
      lr(cols[L],x,hz-bh,bw,bh+1);
      if(L===0&&r2()>.6)lr(cols[L],x+bw/2,hz-bh-6,1,6);
      if(L>0)for(let wy=hz-bh+3;wy<hz-3;wy+=5)for(let wx=x+2;wx<x+bw-2;wx+=4){
        const h=Math.sin(wx*12.9+wy*78.2+L)*43758.5;const v=h-Math.floor(h);
        if(v>.62&&((T*.4+v*9)%7)<6.2)lr(v>.9?'#ffe9a0':'#d9a84a',wx,wy,2,2);
      }
      x+=bw+((r2()*3)|0);
    }
  }
  lr('#14111f',0,hz,LW,LH-hz);
  for(let y=hz+3;y<LH;y+=6)lr('#1c1830',0,y,LW,1);
  for(const lx of[LW*.16,LW*.62]){
    lr('#2a2a3a',lx,hz-34,2,34);lr('#f2d27a',lx-3,hz-38,8,4);lr('#fff2b0',lx-1,hz-37,4,2);
    for(let i=0;i<22;i++)lr('rgba(255,226,140,.045)',lx+1-i*.9-3,hz-34+i*1.5,i*1.8+8,2);
    lr('rgba(255,226,140,.12)',lx-14,hz+2,30,3);lr('rgba(255,226,140,.07)',lx-22,hz+5,46,4);
  }
  const dx=((T*16)%(LW+80))-40,dy=hz+Math.round((LH-hz)*.5);
  lr('rgba(0,0,0,.35)',dx-12,dy,28,3);
  drawDet(lg,Math.round(dx),dy,3,1,T*8,{coat:'#7a6a52',hat:'fedora',hc:'#3a2e24'});
  for(let i=0;i<3;i++)lr('rgba(130,120,180,.07)',((T*3+i*90)%(LW+120))-120,hz-8+i*4,120,6);
  const rr=rng(21);lg.fillStyle='rgba(175,195,235,.5)';
  for(let i=0;i<150;i++){const x=(rr()*LW+T*18)%LW,y=(rr()*LH+T*130)%LH;lg.fillRect(x|0,y|0,1,3)}
  if(flash)lr('rgba(220,230,255,'+(.3*flash).toFixed(2)+')',0,0,LW,LH);
  lr('rgba(0,0,0,.25)',0,0,LW,4);lr('rgba(0,0,0,.25)',0,LH-4,LW,4);
}

/* ---------- case thumbnails (scene previews) ---------- */
const thumbCache={};
function thumb(i){
  if(thumbCache[i])return thumbCache[i];
  const L=i===12?{id:'smile13',bg:SMILE.rooms[2].bg,tint:'rgba(30,0,50,.25)',decor:SMILE.decor.filter(d=>d[3]&&d[3].r===2).map(d=>[d[0],d[1],d[2],{wall:d[3].wall,sol:d[3].sol}]),obj:[]}:LEVELS[i],c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.imageSmoothingEnabled=false;
  x.drawImage(makeBG(L.bg,L.id),0,0);
  const items=[].concat(L.decor.filter(d=>!(d[3]&&d[3].r)).map(d=>({p:d[0],x:d[1],y:d[2],o:d[3]||{}})),L.obj.filter(o=>!o.r).map(o=>({p:o.p,x:o.x,y:o.y,o})));
  items.forEach(it=>{it.sy=it.o.wall?-100:it.o.flat?-50:it.y+P[it.p][1]});
  items.sort((a,b)=>a.sy-b.sy);for(const it of items)drawProp(x,it.p,it.x,it.y,1);
  if(L.box){x.fillStyle='#05050a';x.fillRect(0,0,L.box[0],H);x.fillRect(L.box[1],0,W-L.box[1],H)}
  if(L.tint){x.fillStyle=L.tint;x.fillRect(0,0,W,H)}
  if(i===12){x.fillStyle='rgba(255,226,122,.92)';x.beginPath();x.arc(160,100,34,0,7);x.fill();x.fillStyle='#1a1423';x.fillRect(148,88,6,10);x.fillRect(166,88,6,10);x.fillRect(142,108,4,4);x.fillRect(146,112,4,4);x.fillRect(150,116,20,4);x.fillRect(170,112,4,4);x.fillRect(174,108,4,4)}
  const s=document.createElement('canvas');s.width=160;s.height=96;const sx=s.getContext('2d');sx.imageSmoothingEnabled=false;sx.drawImage(c,0,0,160,96);
  return thumbCache[i]=s;
}
function paintThumbs(root){
  root.querySelectorAll('canvas[data-th]').forEach(cn=>{
    const i=+cn.dataset.th,x=cn.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(thumb(i),0,0);
    if(cn.dataset.lock){x.fillStyle='rgba(8,6,16,.82)';x.fillRect(0,0,160,96);
      x.fillStyle='#e0b84a';x.fillRect(70,46,20,16);x.fillRect(74,34,4,14);x.fillRect(82,34,4,14);x.fillRect(74,32,12,4);x.fillStyle='#1a1423';x.fillRect(78,52,4,6)}
  });
}
const smileUnlocked=()=>SV.solved.slice(0,12).filter(Boolean).length>=12;
function bonusCard(){
  const un=smileUnlocked(),done=!!(SV.smile&&SV.smile.done),st=done?'done':un?'open':'locked';
  const lab={done:t('stSolved'),open:s13t('bonus'),locked:t('stLocked')}[st];
  return`<div class="card bonus ${st}" data-act="${un?'start':'noop'}" data-i="12"><canvas class="thumb" width="160" height="96" data-th="12"${un?'':' data-lock="1"'}></canvas><span class="stt">${lab}</span><div class="no">${s13t('bonus')} · 13</div><div class="nm">${un?s13t('cardName'):'? ? ?'}</div><div class="au">${un?s13t('cardAu'):s13t('unlockHint')}</div></div>`;
}
function casesGrid(){
  return'<div class="grid">'+LEVELS.map((L,i)=>{
    const st=SV.solved[i]?'done':isUnlocked(i)?'open':'locked',x=levelText(L.id);
    const lab={done:t('stSolved'),open:t('stOpen'),locked:t('stLocked')}[st];
    const prog=(SV.found[i]||[]).length;
    return`<div class="card ${st}" data-act="${st==='locked'?'noop':'start'}" data-i="${i}"><canvas class="thumb" width="160" height="96" data-th="${i}"${st==='locked'?' data-lock="1"':''}></canvas><span class="stt">${lab}</span><div class="no">${t('caseNo')} ${i+1}${st==='open'&&prog?` · ✎ ${prog}`:''}</div><div class="nm">${st==='locked'?'? ? ?':x.n}</div><div class="au">${st==='locked'?t('unlockHint',{n:i}):x.au}</div>${st==='done'?`<div style="margin-top:6px"><button class="btn alt" style="padding:2px 6px;font-size:10px" data-act="watch" data-i="${i}">${t('replay')}</button></div>`:''}</div>`}).join('')+bonusCard()+'</div>';
}

/* ---------- lobby screens ---------- */
function resumeIndex(){
  if(Number.isInteger(SV.last)&&isUnlocked(SV.last)&&!(SV.solved[SV.last]&&SV.last<LEVELS.length-1))return SV.last;
  for(let i=0;i<LEVELS.length;i++)if(!SV.solved[i]&&isUnlocked(i))return i;
  return 0;
}
function showLobby(screen){
  storyAbort();toastHide();
  if(mode==='recon'){capEl.classList.add('hidden')}
  hidePanel();mode='title';lobbyOn=true;lobbyScreen=screen||'home';
  lob.classList.remove('hidden');prEl.classList.add('hidden');lastPrompt='';
  renderLobby();lob.scrollTop=0;
}
function hideLobby(){lobbyOn=false;lob.classList.add('hidden')}
function renderLobby(){
  const n=SV.solved.filter(Boolean).length;let h='';
  if(lobbyScreen==='home'){
    const ri=resumeIndex(),started=n>0||Object.keys(SV.found).some(k=>(SV.found[k]||[]).length);
    h=`<div class="lobby-box"><div class="logo"><span class="l1">${t('lobbyA')}</span><span class="l2">${t('lobbyB')}</span><span class="l3">${t('lobbyC')}</span></div>
<div class="tag">${t('tagline')}</div>
<div class="pips" title="${t('progress',{n})}">${LEVELS.map((_,i)=>`<i class="pip${SV.solved[i]?' on':''}"></i>`).join('')}</div><div class="sub">${t('progress',{n})}</div>
<div class="menu"><button class="lbtn big" data-act="cont">▶ ${started?t('cont'):t('startNew')}<small>${t('contSub',{n:ri+1,t:levelText(LEVELS[ri].id).n})}</small></button>
<button class="lbtn sec" data-act="lobby" data-s="cases">${t('caseFiles')}</button>
${smileUnlocked()?`<button class="lbtn bonusb" data-act="start" data-i="12">★ ${s13t('title')}<small>${s13t('sub')}</small></button>`:''}
<button class="lbtn sec" data-act="lobby" data-s="help">${t('howTo')}</button>
<button class="lbtn sec" data-act="lobby" data-s="settings">${t('settings')}</button></div>
<div class="langs lrow"></div><div class="credit">${t('credits')}</div></div>`;
  }else if(lobbyScreen==='cases'){
    h=`<div class="lobby-box wide panelbox"><div class="bar2"><button class="btn dim" data-act="lobby" data-s="home">${t('back')}</button><h1>${t('caseFiles')}</h1><span class="sub">${t('progress',{n})}</span></div>${casesGrid()}</div>`;
  }else if(lobbyScreen==='help'){
    h=`<div class="lobby-box panelbox"><div class="bar2"><button class="btn dim" data-act="lobby" data-s="home">${t('back')}</button><h1>${t('howTitle')}</h1></div><ol class="how">${[1,2,3,4,5].map(k=>`<li>${t('how'+k)}</li>`).join('')}</ol><div class="cats">${CAT_ORDER.map(c=>`<span class="tag t-${c}">${t('cat')[c]}</span>`).join('')}</div></div>`;
  }else{
    h=`<div class="lobby-box panelbox"><div class="bar2"><button class="btn dim" data-act="lobby" data-s="home">${t('back')}</button><h1>${t('setTitle')}</h1></div>
<h2>${t('langLabel')}</h2><div class="langs big"></div>
<h2>${t('soundLabel')}</h2><button class="btn ${SV.muted?'dim':''}" data-act="mute">${SV.muted?t('soundOff'):t('soundOn')}</button>
<h2>&nbsp;</h2><button class="btn red" data-act="reset">${t('erase')}</button></div>`;
  }
  lui.innerHTML=h;buildLangButtons();paintThumbs(lui);
}
function continueGame(){
  const i=resumeIndex();hideLobby();loadLevel(i);mode='play';SV.last=i;persist();
  if(!found.size)showIntro();
}
