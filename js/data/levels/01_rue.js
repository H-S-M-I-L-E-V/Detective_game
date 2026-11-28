/* Level 1: structure only (room, props, clues, actors). Text lives in js/lang/<code>/levels.js */
LEVELS.push({
 "id": "rue",
 "det": {
  "coat": "#2a2a3a",
  "hat": "top",
  "hc": "#15151f"
 },
 "bg": {
  "wall": {
   "c": "#3a2c40",
   "c2": "#46354d",
   "pat": "stripe"
  },
  "floor": {
   "c": "#5a4030",
   "c2": "#4c3526",
   "pat": "planks"
  }
 },
 "alt": {
  "street": {
   "sky": [
    "#0a0a1e",
    "#22224a"
   ],
   "stars": 1,
   "bld": "#15152e",
   "floor": {
    "c": "#3a3a48",
    "c2": "#32323f",
    "pat": "stone"
   },
   "props": [
    [
     "lampPost",
     40,
     70
    ],
    [
     "lampPost",
     270,
     70
    ]
   ]
  }
 },
 "tint": "rgba(40,10,60,.12)",
 "room": [
  10,
  70,
  310,
  186
 ],
 "spawn": [
  160,
  170
 ],
 "decor": [
  [
   "door",
   118,
   28,
   {
    "wall": 1
   }
  ],
  [
   "rug",
   116,
   118,
   {
    "flat": 1
   }
  ],
  [
   "bed",
   262,
   48,
   {
    "sol": 1
   }
  ],
  [
   "chair",
   200,
   132,
   {
    "sol": 1
   }
  ]
 ],
 "obj": [
  {
   "id": "win",
   "p": "windowN",
   "x": 190,
   "y": 14,
   "wall": 1,
   "cu": "nailcu",
   "k": "mechanics"
  },
  {
   "id": "fire",
   "p": "fireplace",
   "x": 22,
   "y": 30,
   "sol": 1,
   "k": "physical"
  },
  {
   "id": "razor",
   "p": "razor",
   "x": 138,
   "y": 152,
   "k": "physical"
  },
  {
   "id": "tuft",
   "p": "tuft",
   "x": 84,
   "y": 132,
   "k": "physical"
  },
  {
   "id": "gold",
   "p": "goldbag",
   "x": 232,
   "y": 126,
   "k": "testimony"
  },
  {
   "id": "stmt",
   "p": "table",
   "x": 56,
   "y": 100,
   "cu": "paper",
   "sol": 1,
   "k": "testimony"
  }
 ],
 "q": {
  "who": {},
  "how": {}
 },
 "rec": [
  {
   "sc": "street",
   "a": [
    [
     "sailor",
     40,
     170,
     100,
     170
    ],
    [
     "ape",
     230,
     170,
     170,
     170,
     {
      "d": 0.1,
      "fx": "ex"
     }
    ]
   ]
  },
  {
   "sc": "street",
   "a": [
    [
     "ape",
     250,
     176,
     250,
     66,
     {
      "e": 0.9
     }
    ]
   ],
   "k": "win"
  },
  {
   "a": [
    [
     "ape",
     200,
     60,
     170,
     124
    ],
    [
     "woman",
     100,
     132,
     100,
     132,
     {
      "fx": "ex"
     }
    ],
    [
     "old",
     132,
     130,
     132,
     130,
     {
      "fx": "ex",
      "d": 0.2
     }
    ]
   ],
   "k": "tuft"
  },
  {
   "fx": "flash",
   "a": [
    [
     "ape",
     150,
     136,
     100,
     120
    ],
    [
     "body",
     130,
     150,
     130,
     150,
     {
      "show": [
       0.5,
       1
      ]
     }
    ],
    [
     "razor",
     110,
     148,
     110,
     148
    ]
   ],
   "k": "fire"
  },
  {
   "a": [
    [
     "ape",
     150,
     124,
     205,
     62,
     {
      "e": 0.7
     }
    ],
    [
     "sailor",
     215,
     66,
     215,
     66,
     {
      "show": [
       0.3,
       1
      ]
     }
    ]
   ],
   "k": "win"
  }
 ],
 "dec": [
  {
   "p": "stool",
   "x": 150,
   "y": 92,
   "sol": 1
  },
  {
   "p": "barrel",
   "x": 290,
   "y": 120,
   "sol": 1
  },
  {
   "p": "books",
   "x": 30,
   "y": 160
  },
  {
   "p": "plant",
   "x": 20,
   "y": 100,
   "sol": 1
  }
 ]
});
