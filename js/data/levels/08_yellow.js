/* Level 8: structure only (room, props, clues, actors). Text lives in js/lang/<code>/levels.js */
LEVELS.push({
 "id": "yellow",
 "det": {
  "coat": "#4a5a7a",
  "hat": "cap",
  "hc": "#6a5a3a"
 },
 "bg": {
  "wall": {
   "c": "#b8962e",
   "c2": "#a68628",
   "pat": "stripe"
  },
  "floor": {
   "c": "#5a3d28",
   "c2": "#4c3322",
   "pat": "planks"
  }
 },
 "tint": "rgba(70,40,0,.12)",
 "room": [
  10,
  70,
  310,
  186
 ],
 "spawn": [
  160,
  172
 ],
 "decor": [
  [
   "bed",
   22,
   50,
   {
    "sol": 1
   }
  ],
  [
   "lamp",
   104,
   34,
   {
    "sol": 1
   }
  ],
  [
   "rug",
   140,
   98,
   {
    "flat": 1
   }
  ],
  [
   "chair",
   60,
   132,
   {
    "sol": 1
   }
  ]
 ],
 "obj": [
  {
   "id": "door",
   "p": "door",
   "x": 270,
   "y": 28,
   "wall": 1,
   "k": "testimony"
  },
  {
   "id": "win",
   "p": "windowB",
   "x": 56,
   "y": 14,
   "wall": 1,
   "k": "mechanics"
  },
  {
   "id": "hole",
   "p": "hole",
   "x": 150,
   "y": 18,
   "wall": 1,
   "k": "physical"
  },
  {
   "id": "revolver",
   "p": "gun",
   "x": 184,
   "y": 142,
   "k": "physical"
  },
  {
   "id": "report",
   "p": "paper",
   "x": 110,
   "y": 122,
   "k": "timeline"
  },
  {
   "id": "diary",
   "p": "diary",
   "x": 232,
   "y": 112,
   "k": "testimony"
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
     "guest",
     160,
     150,
     160,
     150,
     {
      "c": "#a24a8a"
     }
    ],
    [
     "man",
     230,
     150,
     176,
     150,
     {
      "c": "#2a2a2a"
     }
    ]
   ],
   "k": "diary"
  },
  {
   "a": [
    [
     "guest",
     280,
     150,
     100,
     150,
     {
      "c": "#a24a8a",
      "e": 0.9
     }
    ]
   ],
   "k": "door"
  },
  {
   "fx": "flash",
   "a": [
    [
     "guest",
     90,
     130,
     90,
     130,
     {
      "c": "#a24a8a",
      "fx": "ex"
     }
    ],
    [
     "shot",
     100,
     100,
     116,
     40,
     {
      "d": 0.4,
      "e": 0.8
     }
    ]
   ],
   "k": "revolver"
  },
  {
   "a": [
    [
     "man",
     300,
     160,
     190,
     150,
     {
      "c": "#2a2a2a",
      "e": 0.9
     }
    ],
    [
     "soldier",
     300,
     176,
     200,
     166,
     {
      "d": 0.2,
      "e": 0.9
     }
    ],
    [
     "man",
     300,
     168,
     180,
     172,
     {
      "c": "#4a3a2a",
      "d": 0.1,
      "e": 0.9
     }
    ]
   ],
   "k": "hole"
  },
  {
   "a": [
    [
     "det",
     200,
     150,
     150,
     140
    ],
    [
     "man",
     250,
     150,
     250,
     150,
     {
      "c": "#2a2a2a",
      "fx": "ex"
     }
    ]
   ],
   "k": "report"
  }
 ],
 "dec": [
  {
   "p": "plant",
   "x": 290,
   "y": 150,
   "sol": 1
  },
  {
   "p": "stool",
   "x": 250,
   "y": 160,
   "sol": 1
  },
  {
   "p": "books",
   "x": 90,
   "y": 160
  },
  {
   "p": "trunk",
   "x": 280,
   "y": 100,
   "sol": 1
  }
 ]
});
