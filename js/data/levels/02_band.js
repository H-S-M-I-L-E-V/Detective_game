/* Level 2: structure only (room, props, clues, actors). Text lives in js/lang/<code>/levels.js */
LEVELS.push({
 "id": "band",
 "det": {
  "coat": "#6b5a42",
  "hat": "deer",
  "hc": "#8a7a5a"
 },
 "bg": {
  "wall": {
   "c": "#4c4a38",
   "c2": "#434131",
   "pat": "brick"
  },
  "floor": {
   "c": "#5b4a35",
   "c2": "#4d3d2b",
   "pat": "planks"
  }
 },
 "tint": "rgba(10,40,20,.12)",
 "room": [
  10,
  70,
  310,
  186
 ],
 "spawn": [
  60,
  160
 ],
 "decor": [
  [
   "windowB",
   150,
   14,
   {
    "wall": 1
   }
  ],
  [
   "chair",
   246,
   86,
   {
    "sol": 1,
    "r": 1
   }
  ],
  [
   "lamp",
   280,
   32,
   {
    "sol": 1,
    "r": 1
   }
  ],
  [
   "vent",
   92,
   18,
   {
    "wall": 1,
    "r": 1
   }
  ],
  [
   "rug",
   120,
   110,
   {
    "flat": 1,
    "r": 1
   }
  ],
  [
   "rug",
   170,
   124,
   {
    "flat": 1
   }
  ]
 ],
 "obj": [
  {
   "id": "bed",
   "p": "bed",
   "x": 76,
   "y": 98,
   "sol": 1,
   "k": "mechanics"
  },
  {
   "id": "rope",
   "p": "bellrope",
   "x": 98,
   "y": 24,
   "wall": 1,
   "k": "mechanics"
  },
  {
   "id": "vent",
   "p": "vent",
   "x": 114,
   "y": 18,
   "wall": 1,
   "k": "mechanics"
  },
  {
   "id": "door",
   "p": "door",
   "x": 30,
   "y": 28,
   "wall": 1,
   "k": "testimony"
  },
  {
   "id": "safe",
   "p": "safe",
   "x": 232,
   "y": 38,
   "sol": 1,
   "k": "physical",
   "r": 1
  },
  {
   "id": "bowl",
   "p": "bowl",
   "x": 238,
   "y": 112,
   "k": "physical",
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
     "doc",
     226,
     94,
     226,
     94
    ],
    [
     "snake",
     236,
     76,
     206,
     102,
     {
      "e": 0.9
     }
    ]
   ],
   "k": "safe",
   "rm": 1
  },
  {
   "a": [
    [
     "snake",
     210,
     62,
     96,
     28,
     {
      "e": 0.9,
      "show": [
       0,
       0.85
      ]
     }
    ]
   ],
   "k": "vent",
   "rm": 1
  },
  {
   "a": [
    [
     "snake",
     112,
     28,
     104,
     94,
     {
      "e": 0.9
     }
    ],
    [
     "girl",
     98,
     122,
     98,
     122,
     {
      "show": [
       0,
       0.5
      ]
     }
    ]
   ],
   "k": "rope",
   "rm": 0
  },
  {
   "fx": "flash",
   "a": [
    [
     "girl",
     100,
     112,
     40,
     76,
     {
      "d": 0.3
     }
    ],
    [
     "snake",
     110,
     96,
     112,
     30,
     {
      "d": 0.4,
      "e": 0.9
     }
    ]
   ],
   "k": "door",
   "rm": 0
  },
  {
   "a": [
    [
     "det",
     41,
     68,
     140,
     120,
     {
      "show": [
       0.04,
       1
      ]
     }
    ],
    [
     "snake",
     96,
     28,
     200,
     100,
     {
      "e": 0.9
     }
    ],
    [
     "doc",
     226,
     94,
     226,
     94,
     {
      "fx": "ex"
     }
    ]
   ],
   "k": "bowl",
   "rm": 1,
   "dr": [
    [
     1,
     0,
     0.38
    ]
   ]
  }
 ],
 "dec": [
  {
   "p": "stool",
   "x": 190,
   "y": 110,
   "sol": 1
  },
  {
   "p": "books",
   "x": 240,
   "y": 150
  },
  {
   "p": "trunk",
   "x": 30,
   "y": 140,
   "sol": 1
  },
  {
   "p": "bookshelf",
   "x": 60,
   "y": 22,
   "sol": 1,
   "r": 1
  },
  {
   "p": "barrel",
   "x": 60,
   "y": 130,
   "sol": 1,
   "r": 1
  },
  {
   "p": "vase",
   "x": 150,
   "y": 110,
   "sol": 1,
   "r": 1
  },
  {
   "p": "plant",
   "x": 120,
   "y": 50,
   "sol": 1,
   "r": 1
  }
 ],
 "rooms": [
  {
   "bg": {
    "wall": {
     "c": "#4c4a38",
     "c2": "#434131",
     "pat": "brick"
    },
    "floor": {
     "c": "#5b4a35",
     "c2": "#4d3d2b",
     "pat": "planks"
    }
   },
   "room": [
    10,
    70,
    310,
    186
   ]
  },
  {
   "bg": {
    "wall": {
     "c": "#3e3a40",
     "c2": "#35323a",
     "pat": "brick"
    },
    "floor": {
     "c": "#4a3a2c",
     "c2": "#3e3024",
     "pat": "planks"
    }
   },
   "room": [
    10,
    70,
    310,
    186
   ]
  }
 ],
 "doors": [
  {
   "r": 0,
   "x": 270,
   "pair": 1
  },
  {
   "r": 1,
   "x": 30,
   "pair": 0
  }
 ]
});
