/* Level 7: structure only (room, props, clues, actors). Text lives in js/lang/<code>/levels.js */
LEVELS.push({
 "id": "coffins",
 "det": {
  "coat": "#2a2a3a",
  "hat": "bowler",
  "hc": "#222",
  "mus": 1
 },
 "bg": {
  "wall": {
   "c": "#2f2a3a",
   "c2": "#3a3348",
   "pat": "panel"
  },
  "floor": {
   "c": "#4a3a2a",
   "c2": "#3f3023",
   "pat": "planks"
  }
 },
 "alt": {
  "street": {
   "sky": [
    "#0a0a1e",
    "#262a4e"
   ],
   "stars": 1,
   "bld": "#14142c",
   "floor": {
    "c": "#e8eef6",
    "c2": "#cfd8e8",
    "pat": "snow"
   },
   "fx": "snow",
   "props": [
    [
     "lampPost",
     60,
     70
    ],
    [
     "lampPost",
     250,
     70
    ]
   ]
  }
 },
 "tint": "rgba(20,20,60,.18)",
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
   "bookshelf",
   20,
   22,
   {
    "sol": 1
   }
  ],
  [
   "desk",
   148,
   74,
   {
    "sol": 1
   }
  ],
  [
   "rug",
   120,
   120,
   {
    "flat": 1
   }
  ],
  [
   "armchair",
   44,
   110,
   {
    "sol": 1
   }
  ]
 ],
 "obj": [
  {
   "id": "mirror",
   "p": "mirror",
   "x": 96,
   "y": 16,
   "wall": 1,
   "k": "mechanics"
  },
  {
   "id": "fire",
   "p": "fireplace",
   "x": 232,
   "y": 28,
   "sol": 1,
   "k": "physical"
  },
  {
   "id": "win",
   "p": "windowS",
   "x": 176,
   "y": 14,
   "wall": 1,
   "k": "mechanics"
  },
  {
   "id": "clock",
   "p": "clock",
   "x": 134,
   "y": 12,
   "wall": 1,
   "k": "timeline"
  },
  {
   "id": "gun",
   "p": "gun",
   "x": 112,
   "y": 142,
   "k": "physical"
  },
  {
   "id": "note",
   "p": "paper",
   "x": 60,
   "y": 150,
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
     "man",
     30,
     176,
     150,
     92,
     {
      "c": "#2a2a2a",
      "e": 0.9
     }
    ]
   ],
   "k": "clock"
  },
  {
   "a": [
    [
     "man",
     150,
     92,
     240,
     80,
     {
      "c": "#2a2a2a"
     }
    ],
    [
     "man",
     240,
     80,
     60,
     176,
     {
      "c": "#2a2a2a",
      "d": 0.5,
      "e": 0.95,
      "show": [
       0.5,
       1
      ]
     }
    ]
   ],
   "k": "fire"
  },
  {
   "sc": "street",
   "fx": "flash",
   "a": [
    [
     "man",
     80,
     170,
     120,
     170,
     {
      "c": "#6a4a2a"
     }
    ],
    [
     "man",
     200,
     170,
     130,
     170,
     {
      "c": "#2a2a2a"
     }
    ],
    [
     "body",
     120,
     172,
     120,
     172,
     {
      "show": [
       0.5,
       1
      ]
     }
    ]
   ],
   "k": "clock"
  },
  {
   "a": [
    [
     "man",
     280,
     176,
     160,
     110,
     {
      "c": "#5a2a2a",
      "e": 0.9
     }
    ],
    [
     "shot",
     130,
     90,
     130,
     40,
     {
      "d": 0.5,
      "e": 0.8
     }
    ]
   ],
   "k": "mirror"
  },
  {
   "a": [
    [
     "body",
     160,
     140,
     160,
     140
    ],
    [
     "det",
     210,
     150,
     190,
     140
    ]
   ],
   "k": "gun"
  }
 ],
 "dec": [
  {
   "p": "plant",
   "x": 284,
   "y": 110,
   "sol": 1
  },
  {
   "p": "books",
   "x": 190,
   "y": 140
  },
  {
   "p": "stool",
   "x": 30,
   "y": 160,
   "sol": 1
  }
 ]
});
