/* Bonus level 13 "Smile": a city of several screens (districts + building interiors) joined by DOORS and street exits.
   Not part of LEVELS (those are the 12 locked-room cases). Structure only; text lives in js/lang/<code>/smile.js.
   rooms: 0 office · 1 HQ street · 2 bar street · 3 bar interior · 4 back alley                               */
const SMILE={
 id:'smile',
 det:{coat:'#3a3f55',hat:'fedora',hc:'#2a2a3a'},
 rooms:[
  {name:'office',node:'hq',room:[10,70,310,186],dark:.34,lights:[[60,52,80,'255,214,150'],[220,52,80,'255,214,150'],[154,96,70,'255,226,170']],
   bg:{wall:{c:'#34425a',c2:'#2a354a',pat:'panel'},floor:{c:'#4a3a2e',c2:'#3e3026',pat:'planks'}}},
  {name:'hqstreet',node:'hq',room:[10,70,310,186],dark:.5,lights:[[120,34,70,'255,226,140'],[236,34,70,'255,226,140'],[71,50,40,'120,160,255']],
   bg:{wall:{c:'#3a2a2e',c2:'#2e2024',pat:'brick'},floor:{c:'#2a2832',c2:'#211f29',pat:'stone'},fx:'rain'}},
  {name:'barstreet',node:'bar',room:[10,70,310,186],dark:.5,lights:[[30,34,60,'255,226,140'],[160,34,60,'255,226,140'],[211,20,70,'255,110,170']],
   bg:{wall:{c:'#34243a',c2:'#2a1c30',pat:'brick'},floor:{c:'#2a2832',c2:'#211f29',pat:'stone'},fx:'rain'}},
  {name:'bar',node:'bar',room:[10,70,310,186],dark:.42,lights:[[160,60,100,'255,170,90'],[40,110,70,'255,150,80'],[250,60,60,'255,100,140']],
   bg:{wall:{c:'#3a1e28',c2:'#2c141e',pat:'panel'},floor:{c:'#3a2418',c2:'#2e1c12',pat:'planks'}}},
  {name:'alley',node:'bar',room:[10,70,310,186],dark:.58,lights:[[260,34,60,'255,226,140'],[211,40,40,'160,30,30']],
   bg:{wall:{c:'#2a2a30',c2:'#202026',pat:'brick'},floor:{c:'#1c1c22',c2:'#17171c',pat:'stone'},fx:'rain'}}
 ],
 spawnRoom:0,spawn:[190,132],
 /* extra solid blocks: [x,y,w,h,room] */
 ob:[[96,70,120,34,3]],
 decor:[
  /* office */
  ['windowN',40,14,{wall:1}],['windowN',204,14,{wall:1}],['clock',160,12,{wall:1}],
  ['cabinet',16,28,{wall:1}],['cabinet',38,28,{wall:1}],
  ['desk',132,78,{sol:1}],['board',96,22,{wall:1}],['armchair',236,112,{sol:1}],['plant',294,104,{sol:1}],['rug',60,128,{flat:1}],
  /* hq street */
  ['plaque',62,12,{wall:1,r:1}],['windowN',110,14,{wall:1,r:1}],['windowN',160,14,{wall:1,r:1}],['windowN',260,14,{wall:1,r:1}],
  ['lampPost',120,30,{sol:1,r:1}],['lampPost',236,30,{sol:1,r:1}],['bench',190,108,{sol:1,r:1}],
  /* bar street */
  ['windowN',60,14,{wall:1,r:2}],['windowN',120,14,{wall:1,r:2}],['windowN',270,14,{wall:1,r:2}],['neon',191,4,{wall:1,r:2}],
  ['lampPost',30,30,{sol:1,r:2}],['lampPost',160,30,{sol:1,r:2}],['bench',96,120,{sol:1,r:2}],
  /* bar interior */
  ['bottles',118,16,{wall:1,r:3}],['counter',96,92,{sol:1,r:3}],['jukebox',240,34,{wall:1,r:3}],
  ['table',24,120,{sol:1,r:3}],['table',226,136,{sol:1,r:3}],['stool',70,126,{sol:1,r:3}],['stool',60,126,{sol:1,r:3}],['stool',140,124,{sol:1,r:3}],['stool',170,124,{sol:1,r:3}],
  /* alley */
  ['dumpster',50,36,{sol:1,r:4}],['crate',120,46,{sol:1,r:4}],['lampPost',260,30,{sol:1,r:4}]
 ],
 obj:[],
 dec:[
  {p:'barrel',x:30,y:144,sol:1,r:1},{p:'crate',x:276,y:150,sol:1,r:1},
  {p:'barrel',x:244,y:150,sol:1,r:2},{p:'crate',x:56,y:156,sol:1,r:2},
  {p:'barrel',x:120,y:120,sol:1,r:4},{p:'crate',x:268,y:150,sol:1,r:4},{p:'rock',x:150,y:170,r:4},
  {p:'vase',x:292,y:150,sol:1,r:0}
 ],
 doors:[
  {r:0,x:270,pair:1,lock:'office'},
  {r:1,x:60,pair:0},
  {r:2,x:200,pair:3},
  {r:3,x:40,pair:2},
  {r:3,x:270,pair:5,st:'b',lock:'back'},
  {r:4,x:200,pair:4,st:'b',lock:'back'}
 ],
 /* interactables with scripted behaviour. sh = visibility rule (see city.js SHOW) */
 acts:[
  {id:'board',p:'board',x:96,y:22,w:56,h:34,wall:1,r:0,act:'board',lk:'o_board',sh:'board',invisible:1},
  {id:'bartender',p:'sheet',x:124,y:66,w:64,h:48,r:3,act:'bartender',lk:'o_bar',sh:'talk',invisible:1}
 ],
 papers:[
  [26,96],[74,130],[118,166],[150,112],[206,150],[272,128],[286,164],[200,84],[90,90],  /* this week's cases (0-8) */
  [52,170],[300,130],[166,168]                                                         /* old Smile papers (9-11) */
 ],
 /* movement between screens by walking off an edge: from room r, side s (e/w/n/s) → room "to" */
 exits:[
  {r:1,s:'e',to:2,ty:130,lock:'streets'},
  {r:2,s:'w',to:1,ty:130,lock:'streets'},
  {r:2,s:'e',to:4,ty:130,lock:'streets'},
  {r:4,s:'w',to:2,ty:130,lock:'streets'}
 ],
 npcs:[
  {id:'bartender',r:3,x:156,y:94,dir:-1,look:{coat:'#8a2a3a',hair:'#222',mus:1},sh:'bartender'},
  {id:'davis',r:0,x:0,y:0,dir:1,hide:1,look:{coat:'#1f2f70',hat:'bowler',hc:'#1f2f70'}},
  {id:'patron1',r:3,x:64,y:140,dir:1,look:{coat:'#5a6a3a',hair:'#3a2a1a'},sh:'bar',solid:1},
  {id:'patron2',r:3,x:224,y:158,dir:-1,look:{coat:'#7a4a7a',hair:'#222'},sh:'bar',solid:1}
 ],
 /* city map (for the map screen and fast travel). x,y on a 320x192 map. enter = where Smith appears. */
 nodes:[
  {id:'hq',x:70,y:56,room:1,at:[100,120],ic:'hq'},
  {id:'bar',x:150,y:70,room:2,at:[160,130],ic:'bar'},
  {id:'u1',x:40,y:150,unk:1},{id:'u2',x:104,y:112,unk:1},{id:'u3',x:206,y:46,unk:1},{id:'u4',x:250,y:96,unk:1},{id:'u5',x:276,y:150,unk:1},{id:'u6',x:190,y:150,unk:1}
 ]
};
