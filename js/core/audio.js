'use strict';
/* ---------- audio (Web Audio chip-tune SFX) ---------- */
const AU={c:null,
  init(){if(!this.c){try{this.c=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(this.c&&this.c.state==='suspended')this.c.resume()},
  tn(f,d,ty,v,t0){if(SV.muted||!this.c)return;const c=this.c,o=c.createOscillator(),gn=c.createGain(),t=c.currentTime+(t0||0);
    o.type=ty||'square';o.frequency.setValueAtTime(f,t);gn.gain.setValueAtTime(v||.04,t);gn.gain.exponentialRampToValueAtTime(.0001,t+d);
    o.connect(gn);gn.connect(c.destination);o.start(t);o.stop(t+d+.02)},
  play(n){const S={step:[[110,.05,'square',.015]],ui:[[520,.06]],page:[[300,.05,'triangle',.05],[400,.05,'triangle',.05,.05]],
    clue:[[660,.08],[880,.08,0,0,.08],[1320,.16,0,0,.16]],bad:[[160,.18,'sawtooth',.05],[110,.28,'sawtooth',.05,.16]],
    ok:[[523,.1],[659,.1,0,0,.1],[784,.1,0,0,.2],[1046,.3,0,0,.3]],boom:[[70,.3,'sawtooth',.08],[50,.4,'square',.06,.05]],
    tick:[[880,.03,'square',.02]],door:[[90,.12,'sawtooth',.035],[140,.18,'triangle',.03,.05],[210,.1,'triangle',.02,.14]],doorClose:[[150,.06,'square',.04],[70,.14,'sawtooth',.04,.05]],paper:[[900,.03,'triangle',.03],[600,.05,'triangle',.03,.03]],phone:[[880,.08,'square',.03],[660,.08,'square',.03,.1],[880,.08,'square',.03,.3],[660,.08,'square',.03,.4],[880,.08,'square',.03,.6],[660,.08,'square',.03,.7]],stamp:[[120,.1,'square',.06],[80,.14,'sawtooth',.05,.04]],thud:[[60,.18,'sawtooth',.07],[40,.2,'square',.05,.04]],glass:[[1400,.05,'triangle',.03],[1900,.07,'triangle',.025,.04]],run:[[140,.04,'square',.02],[170,.04,'square',.02,.14]],pick:[[700,.05,'triangle',.04],[980,.06,'triangle',.04,.05]],knock:[[100,.04,'square',.05],[100,.04,'square',.05,.12]],locked:[[200,.05,'square',.04],[150,.08,'square',.04,.07]]}[n]||[];S.forEach(a=>this.tn(a[0],a[1],a[2],a[3],a[4]))}};

