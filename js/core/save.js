'use strict';
/* ---------- save ---------- */
const KEY='lockedRoomFiles.v1';
let SV={solved:[],found:{},muted:false,lang:null};
try{const s=JSON.parse(localStorage.getItem(KEY)||'null');if(s&&typeof s==='object')SV=Object.assign(SV,s)}catch(e){}
function persist(){try{localStorage.setItem(KEY,JSON.stringify(SV))}catch(e){}}
const isUnlocked=i=>i===0||!!SV.solved[i-1];

