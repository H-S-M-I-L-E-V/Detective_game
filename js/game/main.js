/* ---------- main loop ---------- */
let lastT=performance.now();
function loop(now){
  requestAnimationFrame(loop);
  const dt=Math.min(.05,(now-lastT)/1000);lastT=now;T+=dt;
  try{update(dt);render()}catch(err){console.error(err)}
}
initLang();fit();showLobby('home');requestAnimationFrame(loop);
