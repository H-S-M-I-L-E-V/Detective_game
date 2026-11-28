/* Level 9: structure only (room, props, clues, actors). Text lives in js/lang/<code>/levels.js */
LEVELS.push({
 "id": "none",
 "det": {
  "coat": "#3a3a3a",
  "hat": "bowler",
  "hc": "#2a2a2a"
 },
 "bg": {
  "wall": {
   "c": "#3c4a4a",
   "c2": "#344242",
   "pat": "panel"
  },
  "floor": {
   "c": "#5a5048",
   "c2": "#4c433b",
   "pat": "carpet"
  },
  "fx": "rain"
 },
 "alt": {
  "island": {
   "sky": [
    "#10204a",
    "#4a6a9a"
   ],
   "sea": 1,
   "floor": {
    "c": "#6a6a6a",
    "c2": "#555555",
    "pat": "stone"
   },
   "fx": "rain",
   "props": [
    [
     "rock",
     40,
     150
    ],
    [
     "rock",
     260,
     160
    ]
   ]
  }
 },
 "tint": "rgba(0,10,40,.2)",
 "room": [
  10,
  70,
  310,
  186
 ],
 "spawn": [
  160,
  176
 ],
 "decor": [
  [
   "windowN",
   28,
   14,
   {
    "wall": 1
   }
  ],
  [
   "windowN",
   66,
   14,
   {
    "wall": 1
   }
  ],
  [
   "fireplace",
   222,
   28,
   {
    "sol": 1
   }
  ],
  [
   "armchair",
   118,
   92,
   {
    "sol": 1
   }
  ],
  [
   "lamp",
   292,
   34,
   {
    "sol": 1
   }
  ]
 ],
 "obj": [
  {
   "id": "rhyme",
   "p": "frame",
   "x": 130,
   "y": 14,
   "wall": 1,
   "k": "testimony"
  },
  {
   "id": "figs",
   "p": "soldiers",
   "x": 226,
   "y": 14,
   "wall": 1,
   "k": "physical"
  },
  {
   "id": "gram",
   "p": "gramophone",
   "x": 50,
   "y": 96,
   "sol": 1,
   "k": "testimony"
  },
  {
   "id": "body",
   "p": "body",
   "x": 146,
   "y": 128,
   "k": "physical"
  },
  {
   "id": "gun",
   "p": "gun",
   "x": 96,
   "y": 150,
   "k": "physical"
  },
  {
   "id": "map",
   "p": "map",
   "x": 240,
   "y": 104,
   "k": "mechanics"
  }
 ],
 "q": {
  "who": {},
  "how": {}
 },
 "rec": [
  {
   "sc": "island",
   "a": [
    [
     "guest",
     30,
     160,
     120,
     160,
     {
      "c": "#8a4a4a"
     }
    ],
    [
     "maid",
     20,
     172,
     100,
     172,
     {
      "d": 0.1
     }
    ],
    [
     "man",
     10,
     166,
     110,
     166,
     {
      "d": 0.2,
      "c": "#3a5a6a"
     }
    ]
   ],
   "k": "gram"
  },
  {
   "a": [
    [
     "judge",
     160,
     110,
     200,
     100,
     {
      "e": 0.8
     }
    ],
    [
     "body",
     180,
     134,
     180,
     134,
     {
      "show": [
       0.5,
       1
      ]
     }
    ]
   ],
   "k": "rhyme"
  },
  {
   "a": [
    [
     "doc",
     126,
     126,
     126,
     126
    ],
    [
     "body",
     148,
     134,
     148,
     134
    ],
    [
     "judge",
     148,
     134,
     148,
     134,
     {
      "show": [
       0,
       0.01
      ]
     }
    ]
   ],
   "fx": "flash",
   "k": "body"
  },
  {
   "a": [
    [
     "judge",
     240,
     100,
     120,
     100,
     {
      "e": 0.9
     }
    ],
    [
     "doc",
     60,
     130,
     30,
     160,
     {
      "d": 0.3,
      "e": 0.9
     }
    ]
   ],
   "k": "figs"
  },
  {
   "fx": "flash",
   "a": [
    [
     "body",
     160,
     120,
     160,
     120
    ],
    [
     "gun",
     200,
     150,
     176,
     130,
     {
      "d": 0.5,
      "e": 0.8
     }
    ]
   ],
   "k": "gun"
  }
 ],
 "dec": [
  {
   "p": "vase",
   "x": 190,
   "y": 90,
   "sol": 1
  },
  {
   "p": "plant",
   "x": 280,
   "y": 140,
   "sol": 1
  },
  {
   "p": "stool",
   "x": 30,
   "y": 150,
   "sol": 1
  },
  {
   "p": "books",
   "x": 200,
   "y": 160
  }
 ]
});
