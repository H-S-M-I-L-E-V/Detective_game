/* Level 11: structure only (room, props, clues, actors). Text lives in js/lang/<code>/levels.js */
LEVELS.push({
 "id": "orient",
 "det": {
  "coat": "#2a2a2a",
  "hat": "bowler",
  "hc": "#1a1a1a",
  "mus": 1
 },
 "bg": {
  "wall": {
   "c": "#4a2e2e",
   "c2": "#3a2222",
   "pat": "panel"
  },
  "floor": {
   "c": "#6a2a2a",
   "c2": "#5a2020",
   "pat": "carpet"
  }
 },
 "tint": "rgba(40,0,0,.12)",
 "room": [
  16,
  72,
  304,
  176
 ],
 "spawn": [
  160,
  160
 ],
 "decor": [
  [
   "lamp",
   92,
   34,
   {
    "sol": 1
   }
  ],
  [
   "chair",
   232,
   100,
   {
    "sol": 1
   }
  ],
  [
   "crate",
   262,
   138,
   {
    "sol": 1,
    "r": 1
   }
  ],
  [
   "lamp",
   200,
   34,
   {
    "sol": 1,
    "r": 1
   }
  ],
  [
   "windowS",
   160,
   16,
   {
    "wall": 1,
    "r": 1
   }
  ]
 ],
 "obj": [
  {
   "id": "bed",
   "p": "bedB",
   "x": 26,
   "y": 44,
   "sol": 1,
   "k": "physical"
  },
  {
   "id": "chain",
   "p": "doorChain",
   "x": 266,
   "y": 28,
   "wall": 1,
   "k": "mechanics"
  },
  {
   "id": "watch",
   "p": "watch",
   "x": 132,
   "y": 132,
   "k": "timeline",
   "r": 1
  },
  {
   "id": "letter",
   "p": "burn",
   "x": 196,
   "y": 136,
   "k": "physical"
  },
  {
   "id": "win",
   "p": "windowS",
   "x": 160,
   "y": 16,
   "wall": 1,
   "k": "mechanics"
  },
  {
   "id": "list",
   "p": "paper",
   "x": 70,
   "y": 126,
   "k": "testimony",
   "r": 1
  }
 ],
 "q": {
  "who": {},
  "how": {}
 },
 "rec": [
  {
   "a": [
    [
     "woman",
     40,
     160,
     90,
     160
    ],
    [
     "man",
     60,
     176,
     120,
     176,
     {
      "c": "#4a3a2a"
     }
    ],
    [
     "maid",
     30,
     170,
     100,
     170,
     {
      "d": 0.2
     }
    ]
   ],
   "k": "letter"
  },
  {
   "a": [
    [
     "guest",
     280,
     150,
     230,
     150
    ],
    [
     "body",
     60,
     120,
     60,
     120,
     {
      "show": [
       0.5,
       1
      ]
     }
    ]
   ],
   "k": "list"
  },
  {
   "fx": "flash",
   "a": [
    [
     "man",
     250,
     130,
     70,
     134,
     {
      "c": "#4a3a2a",
      "e": 0.9
     }
    ],
    [
     "woman",
     250,
     142,
     70,
     142,
     {
      "d": 0.25,
      "e": 0.9
     }
    ],
    [
     "old",
     250,
     150,
     70,
     150,
     {
      "d": 0.5,
      "e": 0.9
     }
    ]
   ],
   "k": "bed"
  },
  {
   "a": [
    [
     "watch",
     150,
     148,
     150,
     148
    ],
    [
     "maid",
     140,
     160,
     217,
     68,
     {
      "d": 0.3,
      "e": 0.95,
      "show": [
       0,
       0.9
      ]
     }
    ]
   ],
   "k": "watch",
   "dr": [
    [
     0,
     0.5,
     0.95
    ]
   ]
  },
  {
   "a": [
    [
     "det",
     150,
     170,
     180,
     150
    ],
    [
     "guest",
     230,
     160,
     230,
     160
    ],
    [
     "man",
     270,
     170,
     270,
     170,
     {
      "c": "#2a4a6a"
     }
    ]
   ],
   "k": "chain"
  }
 ],
 "dec": [
  {
   "p": "trunk",
   "x": 60,
   "y": 150,
   "sol": 1
  },
  {
   "p": "vase",
   "x": 140,
   "y": 96,
   "sol": 1
  },
  {
   "p": "books",
   "x": 240,
   "y": 150
  },
  {
   "p": "plant",
   "x": 250,
   "y": 100,
   "sol": 1,
   "r": 1
  },
  {
   "p": "stool",
   "x": 160,
   "y": 160,
   "sol": 1,
   "r": 1
  },
  {
   "p": "vase",
   "x": 110,
   "y": 100,
   "sol": 1,
   "r": 1
  }
 ],
 "rooms": [
  {
   "bg": {
    "wall": {
     "c": "#4a2e2e",
     "c2": "#3a2222",
     "pat": "panel"
    },
    "floor": {
     "c": "#6a2a2a",
     "c2": "#5a2020",
     "pat": "carpet"
    }
   },
   "room": [
    16,
    72,
    304,
    176
   ]
  },
  {
   "bg": {
    "wall": {
     "c": "#2e3a52",
     "c2": "#26304a",
     "pat": "panel"
    },
    "floor": {
     "c": "#2a3a6a",
     "c2": "#223060",
     "pat": "carpet"
    }
   },
   "room": [
    16,
    72,
    304,
    176
   ]
  }
 ],
 "doors": [
  {
   "r": 0,
   "x": 206,
   "pair": 1
  },
  {
   "r": 1,
   "x": 40,
   "pair": 0
  }
 ]
});
