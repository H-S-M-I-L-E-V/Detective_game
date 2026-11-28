'use strict';
const $=s=>document.querySelector(s);
const W=320,H=192;
const cv=$('#cv'),g=cv.getContext('2d');g.imageSmoothingEnabled=false;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function rng(seed){return()=>(seed=(seed*1664525+1013904223)>>>0)/4294967296}
function mix(a,b,t){const pa=parseInt(a.slice(1),16),pb=parseInt(b.slice(1),16);const c=i=>Math.round(((pa>>i)&255)*(1-t)+((pb>>i)&255)*t);return'rgb('+c(16)+','+c(8)+','+c(0)+')'}
function shuffle(a,r){a=a.slice();for(let i=a.length-1;i>0;i--){const j=(r()*(i+1))|0;[a[i],a[j]]=[a[j],a[i]]}return a}

