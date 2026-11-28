/* =====================================================================
   CITY — world logic of bonus level 13 "Smile": stages, scripted scenes,
   locks, street exits, lighting, city map and fast travel.
   (Rooms, doors and props come from js/data/levels/13_smile.js and use the normal engine.)
   ===================================================================== */
let S13=null;                       /* = SV.smile (saved by stage) */
const S13_DEF=()=>({stage:1,intro1:false,papers:[],sorted:false,col:false,intro2:false,letters:[],phrase:false,called:false,barGone:false,vis:{hq:1},done:false});
function s13init(){
  if(!SV.smile||typeof SV.smile!=='object')SV.smile=S13_DEF();
  S13=SV.smile;const d=S13_DEF();
  for(const k in d)if(!(k in S13)||typeof S13[k]!==typeof d[k])S13[k]=d[k];
  if(!Array.isArray(S13.papers))S13.papers=[];if(!Array.isArray(S13.letters))S13.letters=[];
}
function s13t(key,vars){
  const L=LANG[curLang],E=LANG.en;
  let s=(L&&L.smile&&L.smile[key]!==undefined)?L.smile[key]:(E.smile&&E.smile[key]!==undefined?E.smile[key]:key);
  if(vars)for(const k in vars)s=s.split('{'+k+'}').join(vars[k]);
  return s;
}
const npcById=id=>SMILE.npcs.find(n=>n.id===id);
const NUM_PAPERS=12,NUM_LETTERS=7;

/* ---------- visibility / lock rules ---------- */
const SHOW={
  paper:o=>S13.stage===1&&S13.intro1&&!S13.papers.includes(o.n),
  board:()=>S13.stage===2&&S13.intro2,
  talk:()=>S13.stage===3&&S13.called&&!S13.barGone,
  bartender:()=>!S13.barGone,
  bar:()=>true
};
const LOCKS={office:()=>S13.stage<3,back:()=>true,streets:()=>S13.stage<3};
const LOCKMSG={office:'lockedOffice',back:'lockedBack',streets:'lockedFar'};

/* ---------- toast (short message over the screen) ---------- */
let toastT=0;
function toastKey(key,vars){toastText(s13t(key,vars))}
function toastText(txt){
  const el=$('#toast');if(!el)return;
  el.textContent=txt;el.classList.remove('hidden');clearTimeout(toastT);toastT=setTimeout(()=>el.classList.add('hidden'),2300);
}
function toastHide(){const el=$('#toast');if(el)el.classList.add('hidden');clearTimeout(toastT)}

/* ---------- start / load ---------- */
function s13prep(){
  if(SMILE._ready)return;SMILE._ready=true;
  SMILE.papers.forEach((p,i)=>SMILE.acts.push({id:'paper'+i,p:i<9?'sheet':'sheetOld',x:p[0],y:p[1],r:0,act:'paper',n:i,lk:'o_paper',sh:'paper'}));
}
function startSmile(){
  hideLobby();hidePanel();storyAbort();toastHide();
  s13init();s13prep();
  LV=SMILE;LI=12;found=new Set();
  resetWorld();buildItems();
  for(const k in lightCache)delete lightCache[k];
  if(S13.stage>=4){RM=2;PL.x=160;PL.y=130}else RM=0;
  syncNpcs();applyS13Text();mode='play';
  refreshHUD();stageEnter();
}
function syncNpcs(){
  const D=npcById('davis'),B=npcById('bartender');
  B.r=3;B.x=156;B.y=94;B.dir=-1;B.hide=false;B.mv=false;
  D.hide=true;D.mv=false;
  if(S13.called&&!S13.barGone){D.r=4;D.x=250;D.y=96;D.dir=-1;D.hide=false}
  if(S13.barGone)B.hide=true;
  for(const d of LV.doors)d.open=0;
}
function applyS13Text(){
  for(const o of LV.acts)o.l=s13t(o.lk);
  for(const o of LV.doors)o.l=t('door');
}
function persistS13(){persist()}

/* ---------- HUD ---------- */
function s13obj(){
  const s=S13.stage;
  if(s===1)return S13.papers.length<NUM_PAPERS?'obj1':'obj1b';
  if(s===2)return 'obj2';
  if(s===3)return S13.called?'obj3b':'obj3a';
  return '';
}
function hud13(){
  const st=Math.min(S13.stage,7);
  $('#lvl').textContent=s13t('stage',{n:st});
  $('#ttl').textContent=s13t('st'+st);
  const c=S13.stage===1?s13t('papers')+' '+S13.papers.length+'/'+NUM_PAPERS:S13.stage===2?s13t('letters')+' '+S13.letters.length+'/'+NUM_LETTERS:'';
  const ce=$('#clues');ce.textContent=c;ce.classList.toggle('hidden',!c);
  const o=s13obj();
  $('#foot').innerHTML=(o?`<b class="obj">▸ ${s13t(o)}</b> · `:'')+s13t('foot13');
  $('#bMap').textContent=s13t('map')+' [Tab]';
}

/* ---------- stage controller ---------- */
const sayB13=(k,w,v)=>sayB(k,w,v);
function stageEnter(){
  const st=S13.stage;
  if(st===1){
    if(!S13.intro1)storyPlay([sayB('s1_01','think'),sayB('s1_02','think')],()=>{S13.intro1=true;persist();refreshHUD()});
    else if(S13.sorted&&!S13.col)storyPlay(S1_COL(),endStage1);
    else if(S13.papers.length>=NUM_PAPERS&&!S13.sorted)storyPlay([sayB('s1_03','think')],showSort);
  }else if(st===2){
    if(!S13.intro2)storyPlay([sayB('s2_01','think'),sayB('s2_02','think'),sayB('s2_03','think')],()=>{S13.intro2=true;persist();refreshHUD()});
    else if(S13.letters.length>=NUM_LETTERS&&!S13.phrase)showArr();
  }else if(st>=4)showTBC();
  refreshHUD();
}
function endStage1(){S13.col=true;S13.stage=2;S13.intro2=false;persist();refreshHUD();stageEnter()}
function endStage2(){S13.stage=3;persist();refreshHUD();toastKey('obj3a')}
function endStage3(){S13.stage=4;S13.barGone=true;persist();refreshHUD();showTBC()}

/* ---------- interactions ---------- */
function actRun(o){
  switch(o.act){
    case'paper':takePaper(o);break;
    case'board':showFiles();break;
    case'bartender':TALK={msg:'',tries:0};showTalk();break;
  }
}
function takePaper(o){
  if(S13.papers.includes(o.n))return;
  S13.papers.push(o.n);persist();AU.play('paper');refreshHUD();
  toastText(s13t('papers')+' '+S13.papers.length+'/'+NUM_PAPERS);
  if(S13.papers.length>=NUM_PAPERS){near=null;storyPlay([sayB('s1_03','think')],showSort)}
}

/* ---------- scripted scenes ---------- */
function S1_COL(){
  const D=npcById('davis'),d0=LV.doors[0];
  return[
    sayB('s1_04','think'),sayB('s1_05','think'),
    doB(()=>{RM=0;PL.dir=1;D.r=0;D.x=d0.x+11;D.y=d0.y+d0.h-2;D.dir=-1;D.hide=false;doorAnim(d0,1,.3,'door')}),
    doB(()=>{walk(D,236,100,62,()=>{PL.dir=1})}),
    doB(()=>{doorAnim(d0,0,.3,'doorClose')}),
    sayB('s1_06','davis'),sayB('s1_07','smith'),sayB('s1_08','davis'),sayB('s1_09','smith'),sayB('s1_10','davis'),
    doB(()=>{doorAnim(d0,1,.3,'door');walk(D,d0.x+11,d0.y+d0.h-2,62,()=>{D.hide=true;doorAnim(d0,0,.3,'doorClose')})})
  ];
}
function S2_DONE(){return[sayB('s2_05','think'),sayB('s2_06','think'),sayB('s2_07','think')]}
function S3_CALL(){
  return[
    doB(()=>AU.play('phone')),waitB(.9),
    sayB('s3_01','phone'),sayB('s3_02','phone'),sayB('s3_03','davis'),sayB('s3_04','phone'),sayB('s3_05','davis'),
    doB(()=>{S13.called=true;persist();syncNpcs();refreshHUD()})
  ];
}
function S3_SCARE(){
  const B=npcById('bartender'),D=npcById('davis'),d4=LV.doors[4],d5=LV.doors[5];
  return[
    sayB('s3_06','bar'),sayB('s3_07','smith'),sayB('s3_08','bar'),
    doB(()=>{AU.play('glass');SHK.a=1.5;SHK.t=.3;AU.play('run');
      walk(B,232,92,95,()=>{doorAnim(d4,1,.25,'door');walk(B,d4.x+11,d4.y+d4.h-2,95,()=>{B.hide=true;doorAnim(d4,0,.3,'doorClose')})})}),
    sayB('s3_09','smith'),
    doB(()=>{fadeThen(()=>{
      RM=4;PL.hide=true;B.r=4;B.x=d5.x+11;B.y=d5.y+d5.h-2;B.dir=-1;B.hide=false;
      D.r=4;D.x=250;D.y=96;D.dir=-1;D.hide=false;d4.open=0;d5.open=0;
    })}),
    doB(()=>{doorAnim(d5,1,.3,'door')}),
    doB(()=>{AU.play('run');walk(B,176,114,100);walk(D,190,110,115,()=>{AU.play('thud');SHK.a=2;SHK.t=.35;D.dir=-1;doorAnim(d5,0,.3,'doorClose')})}),
    sayB('s3_10','davis'),
    doB(()=>{PL.hide=false;PL.x=d5.x+11;PL.y=d5.y+d5.h-2;PL.dir=-1;doorAnim(d5,1,.3,'door');walk(PL,150,116,70,()=>{doorAnim(d5,0,.3,'doorClose')})}),
    sayB('s3_11','smith')
  ];
}
function S3_END(){
  const B=npcById('bartender'),D=npcById('davis');
  return[
    sayB('s3_14','bar'),sayB('s3_15','smith'),
    doB(()=>{walk(B,16,128,60,()=>{B.hide=true});walk(D,28,128,60,()=>{D.hide=true})}),
    sayB('s3_16','think')
  ];
}

/* ---------- rooms: arrival hooks ---------- */
function onRoom13(){
  if(!is13())return;
  const nd=SMILE.rooms[RM].node;
  if(nd&&!S13.vis[nd]){S13.vis[nd]=1;persist()}
  if(S13.stage===3&&RM===2&&!S13.called)storyPlay(S3_CALL(),()=>{refreshHUD()});
}
/* walking off the east/west edge of a street */
function checkExits(vx){
  const b=roomBox();
  for(const e of SMILE.exits){
    if(e.r!==RM)continue;
    const hit=(e.s==='e'&&vx>0.1&&PL.x>=b[2]-5.5)||(e.s==='w'&&vx<-0.1&&PL.x<=b[0]+5.5);
    if(!hit)continue;
    if(e.lock&&LOCKS[e.lock]&&LOCKS[e.lock](e)){toastKey(LOCKMSG[e.lock]);PL.x-=vx*2;return}
    const nb=SMILE.rooms[e.to].room,tx=e.s==='e'?nb[0]+6:nb[2]-6;
    tgt=pend=null;AU.play('step');
    fadeThen(()=>{RM=e.to;PL.x=tx;PL.y=e.ty;PL.dir=e.s==='e'?1:-1;PL.mv=false},onRoom13,.2);
    return;
  }
}

/* ---------- lighting & city extras (drawn after props) ---------- */
const lightCache={};
function lightLayer(rm){
  if(lightCache[rm])return lightCache[rm];
  const R=SMILE.rooms[rm],c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
  x.fillStyle='rgba(8,10,28,'+R.dark+')';x.fillRect(0,0,W,H);
  let v=x.createRadialGradient(W/2,H/2,60,W/2,H/2,210);v.addColorStop(0,'rgba(0,0,8,0)');v.addColorStop(1,'rgba(0,0,8,.45)');
  x.fillStyle=v;x.fillRect(0,0,W,H);
  x.globalCompositeOperation='destination-out';
  for(const l of R.lights){const gr=x.createRadialGradient(l[0],l[1],0,l[0],l[1],l[2]);gr.addColorStop(0,'rgba(0,0,0,.85)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(l[0]-l[2],l[1]-l[2],l[2]*2,l[2]*2)}
  x.globalCompositeOperation='source-over';
  for(const l of R.lights){const gr=x.createRadialGradient(l[0],l[1],0,l[0],l[1],l[2]);gr.addColorStop(0,'rgba('+l[3]+',.20)');gr.addColorStop(1,'rgba('+l[3]+',0)');x.fillStyle=gr;x.fillRect(l[0]-l[2],l[1]-l[2],l[2]*2,l[2]*2)}
  return lightCache[rm]=c;
}
function drawCity13(rm){
  g.drawImage(lightLayer(rm),0,0);
  if(rm===0){ /* floating dust in the lamp light */
    g.fillStyle='rgba(255,236,190,.35)';
    for(let i=0;i<16;i++){const x=(40+i*17+Math.sin(T*.4+i)*9)%W,y=76+((i*23+T*3)%100);g.fillRect(x|0,y|0,1,1)}
  }
  if(rm===2){const a=.10+.06*Math.sin(T*7)*Math.sin(T*2.3);g.fillStyle='rgba(255,106,168,'+Math.max(0,a).toFixed(3)+')';g.fillRect(176,26,72,14)}
  if(rm===3){g.fillStyle='rgba(255,170,90,.05)';for(let i=0;i<6;i++){const x=(30+i*50+T*4)%W;g.fillRect(x|0,80+((i*13)|0),30,2)}}
  /* street exits: pulsing chevrons at the edge */
  if(!STORY.on)for(const e of SMILE.exits){
    if(e.r!==rm||(e.lock&&LOCKS[e.lock]&&LOCKS[e.lock](e)))continue;
    const east=e.s==='e',a=.35+.35*Math.sin(T*4),x0=east?W-10:5;
    g.fillStyle='rgba(255,226,122,'+a.toFixed(2)+')';
    for(let k=0;k<2;k++){
      const ox=x0+(east?1:-1)*k*4;
      for(let i=0;i<4;i++){g.fillRect(east?ox+i:ox+3-i,e.ty-4+i,1,1);g.fillRect(east?ox+i:ox+3-i,e.ty+4-i,1,1)}
    }
  }
}

/* ---------- city map ---------- */
let mapBase=null;
function mapArt(){
  if(mapBase)return mapBase;
  const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),r=rng(31);
  const R=(col,a,b,w,h)=>{x.fillStyle=col;x.fillRect(a,b,w,h)};
  R('#1c2230',0,0,W,H);
  /* river */
  for(let i=0;i<W;i+=2){const y=118+Math.round(Math.sin(i/38)*10+i/16);R('#1a3a5a',i,y,2,12);R('#2a5a86',i,y,2,1)}
  /* blocks */
  const cols=['#272e40','#2d3548','#232a3a','#313a50'];
  for(let by=6;by<H;by+=24)for(let bx=6;bx<W;bx+=30){
    if(r()>.9)continue;
    const w=18+((r()*8)|0),h=14+((r()*6)|0);R(cols[(r()*4)|0],bx,by,w,h);
    for(let k=0;k<3;k++)if(r()>.5)R('#e8c870',bx+2+((r()*(w-4))|0),by+2+((r()*(h-4))|0),1,1);
  }
  /* streets */
  for(let y=0;y<H;y+=24)R('#3a4258',0,y+2,W,3);
  for(let xx=0;xx<W;xx+=30)R('#3a4258',xx+2,0,3,H);
  /* park */
  R('#23402e',226,24,44,34);for(let i=0;i<14;i++)R('#2f5a3e',230+((r()*38)|0),28+((r()*26)|0),3,3);
  /* scanlines / border */
  R('rgba(0,0,0,.18)',0,0,W,2);
  return mapBase=c;
}
function mapNodeName(n){return n.unk?s13t('mapUnknown'):s13t('n_'+n.id)}
function openMap(){
  if(!is13()||mode!=='play'||modal||busy13()||TR)return;
  showMap();AU.play('page');
}
function showMap(){
  const here=SMILE.rooms[RM].node;
  const pins=SMILE.nodes.map(n=>{
    const known=n.unk?false:!!S13.vis[n.id],cur=known&&n.id===here;
    const cls='pin'+(cur?' cur':known?' ok':' unk');
    return`<button class="${cls}" style="left:${(n.x/W*100).toFixed(2)}%;top:${(n.y/H*100).toFixed(2)}%" ${known&&!cur?`data-act="trav" data-n="${n.id}"`:'data-act="noop"'} title="${known?mapNodeName(n):s13t('mapUnknown')}"><i></i><span>${known?mapNodeName(n)+(cur?' · '+s13t('mapHere'):''):'?'}</span></button>`;
  }).join('');
  showPanel(`<h1>${s13t('mapTitle')}</h1><div class="sub">${s13t('mapHint')}</div><div class="mapwrap"><canvas id="mapcv" width="320" height="192" class="pix"></canvas>${pins}</div><div class="acts"><button class="btn" data-act="close">${s13t('close')}</button></div>`,'map');
  const c=$('#mapcv').getContext('2d');c.imageSmoothingEnabled=false;c.drawImage(mapArt(),0,0);
}
function travelTo(id){
  const n=SMILE.nodes.find(q=>q.id===id);
  if(!n||n.unk||!S13.vis[id]||busy13()||TR||mode!=='play')return;
  if(S13.stage<3){toastKey('mapLocked');return}
  hidePanel();
  if(SMILE.rooms[RM].node===id&&RM===n.room)return;
  tgt=pend=null;AU.play('step');
  fadeThen(()=>{RM=n.room;PL.x=n.at[0];PL.y=n.at[1];PL.mv=false;PL.dir=1},onRoom13,.25);
}

/* restart the current stage of level 13 (clears only that stage's progress) */
function restartStage13(){
  const R={1:['intro1','papers','sorted','col'],2:['intro2','letters','phrase'],3:['called','barGone']},d=S13_DEF();
  (R[S13.stage]||[]).forEach(k=>{S13[k]=Array.isArray(d[k])?[]:d[k]});
  SORT=null;ARR=null;ASK={done:[]};persist();startSmile();
}
