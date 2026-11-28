/* =====================================================================
   GAME STATE — shared variables (mode, current level, player, input state)
   ===================================================================== */
HK.priest={coat:'#1a1a1a',hat:'priest',hc:'#111'};

let RM=0,TR=null,fadeA=0;
const SHK={t:0,a:2};
const is13=()=>typeof SMILE!=='undefined'&&LV===SMILE;
let mode='title',LV=null,LI=-1,found=new Set(),T=0,modal=null;
const PL={x:160,y:150,dir:1,ph:0,mv:false};
let curObj=null,tgt=null,pend=null,hover=null,near=null,stuck=0,stepT=0,SEL={who:-1,how:-1},lastMsg='';
const keys=new Set();
const RC={i:0,t:0,n:-1,replay:false,tx:null,bar:null};


