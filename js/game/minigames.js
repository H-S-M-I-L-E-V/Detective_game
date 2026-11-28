/* =====================================================================
   MINI-GAMES of level 13 (stages 1–3): paper sorting, crime-scene letters,
   letter arrangement, bar conversation, interrogation, "to be continued".
   All of them are panels (modal) driven by data-act buttons.
   ===================================================================== */
const keepScroll=fn=>{const st=pn.scrollTop;fn();pn.scrollTop=st};

/* ---------- STAGE 1: sort the papers ---------- */
const PAPER_NUM=[1,4,7,2,5,8,3,6,9,10,11,12];           /* spot index → text number pp1..pp12 */
const caseOf=n=>n<=3?'drunk':n<=6?'gold':n<=9?'cash':'smile';
let SORT=null;
function sortInit(){SORT={placed:{},sel:-1,msg:'',mc:'info',smile:false,order:shuffle([...Array(NUM_PAPERS).keys()],rng(77))}}
function showSort(){
  if(!is13())return;
  if(!SORT)sortInit();
  const bins=['drunk','gold','cash','smile'],left=NUM_PAPERS-Object.keys(SORT.placed).length;
  const cards=SORT.order.filter(k=>!(k in SORT.placed)).map(k=>{
    const n=PAPER_NUM[k],old=caseOf(n)==='smile';
    return`<button class="sheetc${old?' old':''}${SORT.sel===k?' sel':''}" data-act="sp" data-i="${k}">${s13t('pp'+n)}</button>`;
  }).join('');
  const cnt=b=>Object.values(SORT.placed).filter(v=>v===b).length;
  const binH=bins.map(b=>{
    const hidden=b==='smile'&&!SORT.smile;
    return`<button class="bin b-${b}${hidden?' hid':''}" data-act="sb" data-b="${b}"><b>${hidden?s13t('binUnknown'):s13t('bin_'+b)}</b><small>${hidden?'':cnt(b)+' / 3'}</small></button>`;
  }).join('');
  keepScroll(()=>showPanel(`<h1>${s13t('sortTitle')}</h1><div class="sub">${s13t('sortHelp')}</div>${SORT.msg?`<div class="msg ${SORT.mc}">${SORT.msg}</div>`:''}<h2>${s13t('papers')} · ${s13t('sortLeft',{n:left})}</h2><div class="s13papers">${cards}</div><h2>&nbsp;</h2><div class="bins">${binH}</div><div class="acts"><button class="btn dim" data-act="close">${s13t('close')}</button></div>`,'sort'));
}
function sortPick(k){
  if(!SORT||k in SORT.placed||k<0||k>=NUM_PAPERS)return;
  SORT.sel=k;SORT.msg='';SORT.mc='info';
  if(caseOf(PAPER_NUM[k])==='smile'&&!SORT.smile){SORT.smile=true;SORT.msg=s13t('sortSmile');SORT.mc='good';AU.play('stamp')}else AU.play('tick');
  showSort();
}
function sortBin(b){
  if(!SORT)return;
  if(SORT.sel<0){SORT.msg=s13t('sortPick');SORT.mc='info';AU.play('bad');showSort();return}
  const k=SORT.sel,n=PAPER_NUM[k];
  if(caseOf(n)===b&&(b!=='smile'||SORT.smile)){
    SORT.placed[k]=b;SORT.sel=-1;SORT.msg='';AU.play('paper');
    if(Object.keys(SORT.placed).length>=NUM_PAPERS){sortFinish();return}
  }else{SORT.msg=s13t('sortWrong');SORT.mc='';SORT.sel=-1;AU.play('bad')}
  showSort();
}
function sortFinish(){
  SORT=null;hidePanel();S13.sorted=true;persist();AU.play('ok');
  storyPlay(S1_COL(),endStage1);
}

/* ---------- STAGE 2: crime-scene files → letters ---------- */
const LETTER_FILES=['m','c','a','e','t','o','c'];        /* letter hidden in file 1..7 */
/* pixel font for the letters used */
const FONT5={A:['.###.','#...#','#...#','#####','#...#','#...#','#...#'],C:['.###.','#...#','#....','#....','#....','#...#','.###.'],E:['#####','#....','#....','####.','#....','#....','#####'],M:['#...#','##.##','#.#.#','#.#.#','#...#','#...#','#...#'],O:['.###.','#...#','#...#','#...#','#...#','#...#','.###.'],T:['#####','..#..','..#..','..#..','..#..','..#..','..#..']};
function glyph(c,ch,x,y,col,sc){
  const f=FONT5[ch.toUpperCase()];c.fillStyle=col;
  for(let j=0;j<7;j++)for(let i=0;i<5;i++)if(f[j][i]==='#')c.fillRect(x+i*sc,y+j*sc,sc,sc);
}
/* where each letter sits (centre, in the 160x96 picture) and its colour */
const LETTER_POS=[[124,36,'#8a909a'],[36,46,'#d8d6c8'],[104,30,'#c43b6a'],[58,66,'#14141a'],[96,58,'#4a2c17'],[44,72,'#101018'],[84,76,'#7a7a82']];
function crimeArt(c,i,got){
  const r=rng(100+i),R=(col,x,y,w,h)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
  const sc=[['#cfc8b0','#8a8470'],['#4a3a3a','#2e2424'],['#5a3a4a','#3e2434'],['#3a4048','#262a30'],['#4a6a8a','#3a5a3a'],['#3a3a46','#26262e'],['#4a3a28','#33261a']][i];
  R(sc[0],0,0,160,60);R(sc[1],0,60,160,36);R('rgba(0,0,0,.2)',0,56,160,4);
  for(let k=0;k<40;k++)R('rgba(0,0,0,.08)',(r()*160)|0,(r()*96)|0,2,1);
  /* scene specific set-dressing */
  if(i===0){R('#9aa0a8',110,10,36,50);R('#7a8088',112,12,32,22);R('#5a6068',138,20,2,8);R('#e0d8c0',10,40,60,20);R('#6a5a4a',10,56,60,4)}
  if(i===1){for(let y=0;y<60;y+=8){R('#2e2020',0,y,160,1);for(let x=(y/8%2)*8;x<160;x+=16)R('#2e2020',x,y,1,8)}R('#1c2c1c',100,34,30,26);R('#14201a',100,34,30,3)}
  if(i===2){R('#a08060',88,8,40,52);R('#8fb8d0',91,11,34,46);R('rgba(255,255,255,.25)',95,14,6,40);R('#3a2a3a',6,40,60,20);R('#a23b3b',8,42,56,8)}
  if(i===3){R('#6a4a2a',30,56,80,8);R('#5a3a1a',34,64,4,26);R('#5a3a1a',102,64,4,26);R('#8a8a94',126,30,18,26);R('#c43b3b',130,36,10,4)}
  if(i===4){R('#2a5a2a',0,52,160,44);R('#8a5a33',70,50,56,6);R('#5a351d',74,56,4,16);R('#5a351d',118,56,4,16);R('#7a4a23',70,40,56,10);R('#3a8a4a',10,14,24,30);R('#2a6a3a',14,30,16,22)}
  if(i===5){for(let s=0;s<6;s++)R('#5a5a68',92+s*10,70-s*8,10,6+s*8+4);R('#3a3a48',20,10,6,50);R('#6a6a78',0,60,160,2)}
  if(i===6){for(let s=0;s<5;s++){R(['#6a2a2a','#2a4a6a','#2a6a3a','#8a6a2a','#5a2a6a'][s],8+s*14,8,12,50);R('rgba(0,0,0,.25)',8+s*14,8,1,50)}R('#e8e0c8',64,62,40,18);R('#cfc7a4',82,62,2,18);R('#8a7a5a',64,80,40,3)}
  /* chalk outline of the body + the smiley (blood) */
  const bx=[52,88,40,70,108,56,100][i],by=[74,80,76,84,78,84,64][i];
  c.strokeStyle='rgba(240,240,230,.75)';c.lineWidth=1;
  R('rgba(0,0,0,.18)',bx-2,by-2,28,10);
  c.strokeRect(bx+.5,by+.5,24,6);c.strokeRect(bx-5.5,by-3.5,6,6);c.strokeRect(bx+22.5,by-2.5,8,3);
  const sx=[20,22,126,118,28,126,24][i],sy=[22,18,66,18,28,14,18][i];
  R('#b01020',sx,sy,11,11);R('#d82030',sx+1,sy+1,9,9);R('#2a0408',sx+3,sy+3,1,2);R('#2a0408',sx+7,sy+3,1,2);R('#2a0408',sx+2,sy+7,1,1);R('#2a0408',sx+3,sy+8,5,1);R('#2a0408',sx+8,sy+7,1,1);
  /* the letter */
  const L=LETTER_POS[i],ch=LETTER_FILES[i];
  if(got){c.strokeStyle='#ffe27a';c.lineWidth=1;c.strokeRect(L[0]-8.5,L[1]-8.5,17,17)}
  glyph(c,ch,L[0]-2,L[1]-3,L[2],1);
}
let curFile=-1;
function showFiles(){
  if(!is13())return;
  const n=S13.letters.length;
  const btns=[0,1,2,3,4,5,6].map(i=>{const got=S13.letters.includes(i);return`<button class="fbtn${got?' got':''}" data-act="fo" data-i="${i}"><b>${s13t('fl'+(i+1)+'n')}</b><small>${got?s13t('filesGot',{c:LETTER_FILES[i].toUpperCase()}):s13t('filesNone')}</small></button>`}).join('');
  showPanel(`<h1>${s13t('files')}</h1><div class="sub">${s13t('filesHelp')}</div><h2>${s13t('letters')} · ${n}/${NUM_LETTERS}</h2><div class="fgrid">${btns}</div><div class="acts"><button class="btn dim" data-act="close">${s13t('close')}</button></div>`,'files');
}
let fileMsg='';
function showFile(i,msg){
  curFile=i;fileMsg=msg||'';
  const got=S13.letters.includes(i);
  showPanel(`<h1 style="font-size:18px">${s13t('fl'+(i+1)+'n')}</h1><canvas id="fc" class="pix" width="160" height="96" style="width:100%;max-width:560px;cursor:crosshair;touch-action:manipulation"></canvas>${fileMsg?`<div class="msg ${got?'good':'info'}">${fileMsg}</div>`:''}<div class="acts"><button class="btn dim" data-act="fb">${s13t('fileBack')}</button>${got?'':`<button class="btn alt" data-act="fh">${s13t('fileHintBtn')}</button>`}</div>`,'file');
  const cv2=$('#fc'),c=cv2.getContext('2d');c.imageSmoothingEnabled=false;crimeArt(c,i,got);
  cv2.addEventListener('click',e=>{
    const r=cv2.getBoundingClientRect(),x=(e.clientX-r.left)*160/r.width,y=(e.clientY-r.top)*96/r.height,L=LETTER_POS[i];
    if(Math.abs(x-L[0])<=9&&Math.abs(y-L[1])<=9)fileFound(i);else{AU.play('bad');const m=$('#fc').parentNode.querySelector('.msg');if(!m){showFile(i,s13t('fileMiss'))}}
  });
}
function fileFound(i){
  if(S13.letters.includes(i))return;
  S13.letters.push(i);persist();refreshHUD();AU.play('pick');
  if(S13.letters.length>=NUM_LETTERS){hidePanel();storyPlay([sayB('s2_04','think')],showArr);return}
  showFile(i,s13t('filesGot',{c:LETTER_FILES[i].toUpperCase()}));
}

/* ---------- STAGE 2: arrange the letters ---------- */
let ARR=null;
function arrInit(){ARR={slots:Array(7).fill(-1),msg:'',order:shuffle([0,1,2,3,4,5,6],rng(5))}}
function showArr(){
  if(!is13())return;
  if(!ARR)arrInit();
  const used=new Set(ARR.slots);
  const tray=ARR.order.filter(k=>!used.has(k)).map(k=>`<button class="lt" data-act="lt" data-k="${k}">${LETTER_FILES[k].toUpperCase()}</button>`).join('');
  const slots=ARR.slots.map((k,i)=>`${i===4?'<span class="lgap"></span>':''}<button class="ls${k>=0?' full':''}" data-act="ls" data-i="${i}">${k>=0?LETTER_FILES[k].toUpperCase():''}</button>`).join('');
  showPanel(`<h1>${s13t('arrTitle')}</h1><div class="sub">${s13t('arrHelp')}</div>${ARR.msg?`<div class="msg">${ARR.msg}</div>`:''}<div class="lrow">${slots}</div><h2>${s13t('letters')}</h2><div class="lrow tray">${tray||'&nbsp;'}</div><div class="acts"><button class="btn dim" data-act="close">${s13t('close')}</button></div>`,'arr');
}
function arrPut(k){
  if(!ARR)return;const i=ARR.slots.indexOf(-1);if(i<0||ARR.slots.includes(k))return;
  ARR.slots[i]=k;ARR.msg='';AU.play('tick');
  if(!ARR.slots.includes(-1)){
    const w=ARR.slots.map(q=>LETTER_FILES[q]).join('').toUpperCase();
    if(w==='COMECAT'){ARR=null;S13.phrase=true;persist();hidePanel();AU.play('ok');storyPlay(S2_DONE(),endStage2);return}
    ARR.msg=s13t('arrWrong');AU.play('bad');
  }
  showArr();
}
function arrTake(i){if(!ARR||ARR.slots[i]<0)return;ARR.slots[i]=-1;ARR.msg='';AU.play('tick');showArr()}

/* ---------- STAGE 3: talking to the bartender ---------- */
let TALK={msg:'',tries:0};
function showTalk(){
  const o=[1,2,3].map(i=>`<button class="opt" data-act="tk" data-i="${i}">${s13t('t'+i)}</button>`).join('');
  keepScroll(()=>showPanel(`<h1>${s13t('talk_title')}</h1><div class="sub">${s13t('talk_help')}</div>${TALK.msg?`<div class="msg info">${TALK.msg}</div>`:''}${o}<div class="acts"><button class="btn dim" data-act="close">${s13t('close')}</button></div>`,'talk'));
}
function talkPick(i){
  if(i===3){hidePanel();AU.play('stamp');storyPlay(S3_SCARE(),showAsk);return}
  TALK.tries++;TALK.msg=s13t('r'+i)+(TALK.tries>=2?'<br><i>'+s13t('talkHint')+'</i>':'');AU.play('bad');showTalk();
}

/* ---------- STAGE 3: interrogation ---------- */
let ASK={done:[]};
function showAsk(){
  if(!is13()||S13.stage!==3)return;
  const ok=ASK.done.includes(2);
  const q=[1,2,3,4].map(i=>`<button class="opt${ASK.done.includes(i)?' sel':''}" data-act="aq" data-i="${i}">${s13t('q'+i)}</button>`).join('');
  showPanel(`<h1>${s13t('ask_title')}</h1><div class="sub">${s13t('ask_help')}</div>${q}${ok?'':`<div class="msg info">${s13t('askLocked')}</div>`}<div class="acts"><button class="btn red" data-act="adone"${ok?'':' disabled'}>${s13t('ask_done')}</button></div>`,'ask');
}
function askPick(i){
  if(i<1||i>4)return;
  if(!ASK.done.includes(i))ASK.done.push(i);
  hidePanel();
  const beats=[sayB('q'+i,'smith'),sayB(i===2?'s3_12':'a'+i,'bar')];
  if(i===2)beats.push(sayB('s3_13','smith'));
  storyPlay(beats,showAsk);
}
function askDone(){
  if(!ASK.done.includes(2))return;
  hidePanel();ASK={done:[]};
  storyPlay(S3_END(),endStage3);
}

/* ---------- end of part 1 ---------- */
function showTBC(){
  showPanel(`<h1>${s13t('toBeCont')}</h1><div class="msg good">${s13t('toBeContTxt')}</div><div class="acts"><button class="btn" data-act="lobby" data-s="home">${s13t('toLobby')}</button><button class="btn dim" data-act="close">${s13t('tbcStay')}</button></div>`,'tbc');
}

/* ---------- routing of level-13 panel buttons ---------- */
function smileAct(a,d){
  switch(a){
    case'sp':sortPick(+d.i);break;
    case'sb':sortBin(d.b);break;
    case'fo':showFile(+d.i);AU.play('page');break;
    case'fb':showFiles();break;
    case'fh':showFile(curFile,s13t('fl'+(curFile+1)+'d'));break;
    case'lt':arrPut(+d.k);break;
    case'ls':arrTake(+d.i);break;
    case'tk':talkPick(+d.i);break;
    case'aq':askPick(+d.i);break;
    case'adone':askDone();break;
    case'map':openMap();break;
    case'trav':travelTo(d.n);break;
    case'snext':storyNext();break;
    case'sskip':storySkip();break;
  }
}
/* re-render the open panel after a language switch; true if handled */
function smileRefreshModal(k){
  switch(k){
    case'sort':showSort();return true;
    case'files':showFiles();return true;
    case'file':showFile(curFile,fileMsg?s13t(S13.letters.includes(curFile)?'filesGot':'fileMiss',{c:(LETTER_FILES[curFile]||'').toUpperCase()}):'');return true;
    case'arr':showArr();return true;
    case'talk':showTalk();return true;
    case'ask':showAsk();return true;
    case'map':showMap();return true;
    case'tbc':showTBC();return true;
  }
  return false;
}
