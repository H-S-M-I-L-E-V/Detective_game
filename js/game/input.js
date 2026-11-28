/* ---------- input ---------- */
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-act]');if(!b)return;
  AU.init();if(b.blur)b.blur();act(b.dataset.act,b.dataset);
});
addEventListener('keydown',e=>{
  AU.init();
  const k=e.key.length===1?e.key.toLowerCase():e.key;
  if(lobbyOn){if(k==='Escape'&&lobbyScreen!=='home')showLobby('home');return}
  if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' ','Tab'].includes(k))e.preventDefault();
  if(STORY.on&&mode==='play'){if(k===' '||k==='Enter'||k==='ArrowRight')act('snext');return}
  if(k==='Tab'){if(modal==='map')hidePanel();else if(is13()&&mode==='play'&&!modal)openMap();return}
  if(modal){
    if(k==='Escape'){if(modal!=='intro'&&modal!=='result')hidePanel()}
    else if((k==='e'||k===' '||k==='Enter')&&modal==='inspect'){hidePanel()}
    else if(k==='n'&&modal==='notebook')hidePanel();
    return;
  }
  if(mode==='recon'){if(k===' '||k==='Enter'||k==='ArrowRight')act('rnext');else if(k==='Escape')act('rskip');return}
  if(mode!=='play'||!LV)return;
  keys.add(k);
  if(k==='e'||k===' '||k==='Enter'){if(near&&!TR)inspect(near)}
  else if(k==='n')act('note');
  else if(k==='d')act('deduce');
  else if(k==='m')act('mute');
  else if(k==='Escape')showMenu();
});
addEventListener('keyup',e=>{keys.delete(e.key.length===1?e.key.toLowerCase():e.key)});
addEventListener('blur',()=>keys.clear());
function toLocal(e){const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}}
cv.addEventListener('pointerdown',e=>{
  AU.init();if(STORY.on&&mode==='play'&&!modal){e.preventDefault();storyNext();return}
  if(mode!=='play'||modal||!LV||TR||(is13()&&busy13()))return;e.preventDefault();
  const p=toLocal(e),o=objAt(p.x,p.y),r=roomBox();
  if(o){if(reach(o)>=0){inspect(o);return}pend=o;tgt=standPoint(o)}
  else{pend=null;tgt={x:clamp(p.x,r[0]+4,r[2]-4),y:clamp(p.y,r[1],r[3])}}
});
cv.addEventListener('pointermove',e=>{
  if(mode!=='play'||modal||!LV){hover=null;return}
  const p=toLocal(e);hover=objAt(p.x,p.y);
});
cv.addEventListener('pointerleave',()=>{hover=null});

function fit(){
  const st=$('#stage'),aw=st.clientWidth-28,ah=st.clientHeight-28;
  let s=Math.floor(Math.min(aw/W,ah/H));if(s<2)s=Math.max(.5,Math.min(aw/W,ah/H));
  cv.style.width=(W*s)+'px';cv.style.height=(H*s)+'px';
}
addEventListener('resize',fit);

