/* ---------- debug self-test: selfTest() in the console ----------
   Loads every case, flood-fills each room from the arrival point and checks that every clue, decoy and door
   is reachable, nothing stands inside a wall/prop, and every passage door leads to a paired door. */
function selfTest(){
  const log=[],bad=m=>log.push('PROBLEM: '+m);
  const saveLV=LI,saveMode=mode;
  for(let i=0;i<LEVELS.length;i++){
    loadLevel(i);
    const id=LV.id;
    LV.rooms.forEach((R,r)=>{
      RM=r;const b=R.room;
      const arrive=[];
      if(r===(LV.spawnRoom||0))arrive.push([LV.spawn[0],LV.spawn[1]]);
      LV.doors.forEach(d=>{if(d.r!==r){const pr=LV.doors[d.pair];if(pr&&pr.r===r)arrive.push([pr.x+pr.w/2,clamp(pr.y+pr.h+8,b[1]+1,b[3])])}});
      if(!arrive.length){bad(id+' room '+r+' has no entrance');return}
      for(const a of arrive)if(!free(a[0],a[1]))bad(id+' room '+r+' arrival point '+a+' is blocked');
      const seen=new Set(),q=[[Math.round(arrive[0][0]),Math.round(arrive[0][1])]];seen.add(q[0].join());
      while(q.length){const[x,y]=q.pop();for(const[dx,dy]of[[2,0],[-2,0],[0,2],[0,-2]]){const nx=x+dx,ny=y+dy,k=nx+','+ny;if(!seen.has(k)&&free(nx,ny)){seen.add(k);q.push([nx,ny])}}}
      for(const o of inters()){
        let reachable=false;
        const save={x:PL.x,y:PL.y};
        for(const k of seen){const[x,y]=k.split(',').map(Number);PL.x=x;PL.y=y;if(reach(o)>=0){reachable=true;break}}
        PL.x=save.x;PL.y=save.y;
        if(!reachable)bad(id+' room '+r+': '+o.kind+' "'+o.id+'" cannot be reached');
      }
      // props must not overlap solids' footprints at spawn etc.: check interactables are not buried in a solid
      for(const o of inters())if(o.kind!=='door'&&!o.wall&&o.y+o.h>b[1]+6){
        const cx=o.x+o.w/2,cy=o.y+o.h+2;
        // standing spot in front must be free (else only reachable from the sides)
        if(!free(cx,cy)&&!free(o.x-6,o.y+o.h)&&!free(o.x+o.w+6,o.y+o.h))bad(id+' '+o.id+' is boxed in');
      }
    });
    for(const d of LV.doors)for(const it of LV.items)if(it.r===d.r&&!it.flat&&it.x<d.x+d.w&&it.x+it.w>d.x&&it.y<d.y+d.h&&it.y+it.h>d.y)bad(id+' door '+d.id+' is covered by prop '+it.p);
    LV.doors.forEach((d,n)=>{const pr=LV.doors[d.pair];if(!pr||pr.pair!==n||pr.r===d.r)bad(id+' door '+n+' has no valid partner')});
    for(const k of['who','how'])if(LV.q[k].ok<0)bad(id+' '+k+' answer missing');
    LV.rec.forEach((s,n)=>{if(!s.t)bad(id+' rec '+n+' has no text');if(s.rm&&!LV.rooms[s.rm])bad(id+' rec '+n+' bad room')});
    if(LV.rooms.length>1&&!LV.doors.length)bad(id+' has several rooms but no doors');
    RM=0;
  }
  if(saveLV>=0){loadLevel(saveLV);mode=saveMode}else{LV=null;LI=-1}
  log.push(log.length?'selfTest finished with '+log.length+' problem(s)':'selfTest OK: '+LEVELS.length+' cases, all clues/decoys/doors reachable');
  console.log(log.join('\n'));return log;
}

/* ---------- selfTest13(): plays level 13 (stages 1–3) from the start and checks every step can be completed ---------- */
function selfTest13(){
  const log=[],bad=m=>log.push('PROBLEM: '+m);
  const saved=SV.smile,savedMode=mode,savedLV=LV,savedLI=LI;
  const settle=()=>{for(let i=0;i<60&&(STORY.on||TWS.length);i++){if(STORY.on)storySkip();else twFlush()}};
  /* 1. translations: every key of English exists in every language with the same placeholders/tags */
  const ph=s=>(String(s).match(/\{[a-z]+\}|<[^>]+>/g)||[]).sort().join();
  for(const c of['hy','ru','fr']){
    for(const k in LANG.en.smile){
      if(LANG[c].smile[k]===undefined){bad('lang '+c+' misses smile.'+k);continue}
      if(ph(LANG[c].smile[k])!==ph(LANG.en.smile[k]))bad('lang '+c+' placeholders differ in smile.'+k);
      if(k!=='who_none'&&!String(LANG[c].smile[k]).trim())bad('lang '+c+' empty smile.'+k);
    }
  }
  /* 2. geometry: arrivals free, interactables / doors / exits reachable in each room */
  SV.smile=null;s13init();s13prep();LV=SMILE;LI=12;found=new Set();resetWorld();buildItems();syncNpcs();
  const flood=(sx,sy)=>{const seen=new Set([sx+','+sy]),q=[[sx,sy]];while(q.length){const[x,y]=q.pop();for(const[dx,dy]of[[2,0],[-2,0],[0,2],[0,-2]]){const nx=x+dx,ny=y+dy,k=nx+','+ny;if(!seen.has(k)&&free(nx,ny)){seen.add(k);q.push([nx,ny])}}}return seen};
  const starts={};
  starts[0]=[[SMILE.spawn[0],SMILE.spawn[1]]];
  LV.doors.forEach((d,n)=>{const pr=LV.doors[d.pair];if(!pr||pr.pair!==n||pr.r===d.r)bad('door '+n+' unpaired');else{const b=SMILE.rooms[pr.r].room;(starts[pr.r]=starts[pr.r]||[]).push([Math.round(pr.x+pr.w/2),clamp(pr.y+pr.h+8,b[1]+1,b[3])])}});
  for(const e of SMILE.exits){const nb=SMILE.rooms[e.to].room;(starts[e.to]=starts[e.to]||[]).push([e.s==='e'?nb[0]+6:nb[2]-6,e.ty])}
  for(const n of SMILE.nodes)if(!n.unk)(starts[n.room]=starts[n.room]||[]).push(n.at);
  SMILE.rooms.forEach((R,r)=>{
    RM=r;const st=starts[r]||[];
    if(!st.length){bad('room '+r+' has no entrance');return}
    for(const a of st)if(!free(a[0],a[1]))bad('room '+r+' entrance '+a+' is blocked');
    const seen=flood(st[0][0],st[0][1]);
    for(const a of st.slice(1)){let ok=false;for(let dx=-2;dx<=2&&!ok;dx++)for(let dy=-2;dy<=2&&!ok;dy++)if(seen.has((a[0]+dx)+','+(a[1]+dy)))ok=true;if(!ok)bad('room '+r+' entrance '+a+' is cut off from the others')}
    const things=LV.doors.filter(d=>d.r===r).concat(LV.acts.filter(a=>a.r===r),LV.dec.filter(a=>a.r===r));
    const sv={x:PL.x,y:PL.y};
    for(const o of things){let ok=false;for(const k of seen){const[x,y]=k.split(',').map(Number);PL.x=x;PL.y=y;if(reach(o)>=0){ok=true;break}}if(!ok)bad('room '+r+': '+(o.id||o.p)+' unreachable')}
    for(const e of SMILE.exits)if(e.r===r){let ok=false;for(const k of seen){const[x,y]=k.split(',').map(Number);if(Math.abs(y-e.ty)<=40&&(e.s==='e'?x>=R.room[2]-6.5:x<=R.room[0]+6.5)){ok=true;break}}if(!ok)bad('room '+r+' exit '+e.s+' unreachable')}
    PL.x=sv.x;PL.y=sv.y;
    for(const it of LV.items)if(it.r===r&&it.obj&&it.obj.id&&it.obj.id.startsWith('paper')&&!it.obj.invisible){/* papers must not sit inside a solid */
      if(!free(it.x+it.w/2,it.y+it.h+3))bad('paper '+it.obj.id+' lies inside a solid')}
  });
  /* 3. play through stages 1–3 */
  try{
    SV.smile=null;startSmile();settle();
    if(!S13.intro1)bad('stage 1 intro did not finish');
    for(const o of LV.acts.filter(a=>a.act==='paper'))takePaper(o);
    settle();
    if(modal!=='sort')bad('sort panel did not open after 12 papers');
    for(let k=0;k<NUM_PAPERS;k++){sortPick(k);sortBin(caseOf(PAPER_NUM[k]))}
    settle();
    if(S13.stage!==2)bad('stage 1 did not end (stage='+S13.stage+')');
    if(!S13.intro2){settle()}
    for(let i=0;i<NUM_LETTERS;i++){
      if(LETTER_POS[i][0]<6||LETTER_POS[i][0]>154||LETTER_POS[i][1]<6||LETTER_POS[i][1]>90)bad('letter '+i+' outside the picture');
      fileFound(i);
    }
    settle();
    if(modal!=='arr')bad('arrange panel did not open');
    if(!ARR)arrInit();
    for(const ch of'COMECAT'){const k=[0,1,2,3,4,5,6].find(q=>!ARR.slots.includes(q)&&LETTER_FILES[q].toUpperCase()===ch);if(k===undefined){bad('missing letter '+ch);break}arrPut(k)}
    settle();
    if(S13.stage!==3)bad('stage 2 did not end (stage='+S13.stage+')');
    if(LOCKS.office())bad('office door still locked in stage 3');
    RM=2;onRoom13();settle();
    if(!S13.called)bad('phone call scene did not run');
    RM=3;
    if(!SHOW.talk())bad('bartender not talkable');
    talkPick(1);talkPick(2);talkPick(3);settle();
    if(modal!=='ask')bad('interrogation did not open');
    askPick(2);settle();
    if(!ASK.done.includes(2))bad('question 2 not recorded');
    askDone();settle();
    if(S13.stage!==4)bad('stage 3 did not end (stage='+S13.stage+')');
    if(modal!=='tbc')bad('end panel missing');
    /* walking off the street edge */
    S13.stage=3;RM=1;PL.x=300;PL.y=130;PL.hide=false;hidePanel();mode='play';keys.add('ArrowRight');
    for(let i=0;i<120&&RM===1;i++)update(.016);
    keys.delete('ArrowRight');
    for(let i=0;i<40&&TWS.length;i++)update(.05);
    if(RM!==2)bad('street exit did not lead to the next street (RM='+RM+')');
  }catch(e){bad('exception: '+e.message+' @ '+(e.stack||'').split('\n')[1])}
  settle();hidePanel();keys.clear();
  SV.smile=saved;persist();mode=savedMode;LV=savedLV;LI=savedLI;fadeA=0;storyAbort();
  log.push(log.length?'selfTest13: '+log.length+' problem(s)':'selfTest13 OK: stages 1–3 can be completed, all rooms/doors/papers reachable, all 4 languages complete');
  console.log(log.join('\n'));return log;
}
