/* Level 10: structure only (room, props, clues, actors). Text lives in js/lang/<code>/levels.js */
LEVELS.push({
 "id": "ackroyd",
 "det": {
  "coat": "#2a2a2a",
  "hat": "bowler",
  "hc": "#1a1a1a",
  "mus": 1
 },
 "bg": {
  "wall": {
   "c": "#4a3f33",
   "c2": "#54483a",
   "pat": "panel"
  },
  "floor": {
   "c": "#6a3b3b",
   "c2": "#5a2f2f",
   "pat": "carpet"
  }
 },
 "tint": "rgba(40,20,0,.12)",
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
   "bookshelf",
   14,
   22,
   {
    "sol": 1
   }
  ],
  [
   "desk",
   148,
   76,
   {
    "sol": 1
   }
  ],
  [
   "lamp",
   110,
   32,
   {
    "sol": 1
   }
  ],
  [
   "rug",
   100,
   126,
   {
    "flat": 1
   }
  ],
  [
   "chair",
   200,
   150,
   {
    "sol": 1
   }
  ]
 ],
 "obj": [
  {
   "id": "chair",
   "p": "armchair",
   "x": 204,
   "y": 98,
   "sol": 1,
   "k": "physical"
  },
  {
   "id": "dicta",
   "p": "dictaphone",
   "x": 164,
   "y": 68,
   "z": 999,
   "k": "physical"
  },
  {
   "id": "win",
   "p": "windowN",
   "x": 236,
   "y": 14,
   "wall": 1,
   "k": "mechanics"
  },
  {
   "id": "dagger",
   "p": "dagger",
   "x": 122,
   "y": 128,
   "k": "physical"
  },
  {
   "id": "ms",
   "p": "paper",
   "x": 58,
   "y": 114,
   "k": "timeline"
  },
  {
   "id": "butler",
   "p": "paper",
   "x": 40,
   "y": 152,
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
     "doc",
     90,
     150,
     150,
     110,
     {
      "e": 0.9
     }
    ],
    [
     "old",
     190,
     100,
     190,
     100
    ]
   ],
   "k": "butler"
  },
  {
   "fx": "flash",
   "a": [
    [
     "doc",
     176,
     110,
     176,
     110
    ],
    [
     "body",
     190,
     104,
     190,
     104,
     {
      "show": [
       0.5,
       1
      ]
     }
    ]
   ],
   "k": "dagger"
  },
  {
   "a": [
    [
     "doc",
     176,
     110,
     230,
     80,
     {
      "e": 0.5
     }
    ],
    [
     "dictaphone",
     170,
     76,
     170,
     76
    ]
   ],
   "k": "dicta"
  },
  {
   "a": [
    [
     "armchair",
     220,
     120,
     206,
     110,
     {
      "e": 0.6
     }
    ],
    [
     "doc",
     230,
     80,
     300,
     150,
     {
      "d": 0.5,
      "e": 0.95
     }
    ]
   ],
   "k": "chair"
  },
  {
   "a": [
    [
     "old",
     60,
     150,
     100,
     150
    ],
    [
     "det",
     150,
     170,
     190,
     130
    ],
    [
     "doc",
     120,
     160,
     120,
     160,
     {
      "fx": "ex"
     }
    ]
   ],
   "k": "ms"
  }
 ],
 "dec": [
  {
   "p": "plant",
   "x": 280,
   "y": 110,
   "sol": 1
  },
  {
   "p": "books",
   "x": 90,
   "y": 166
  },
  {
   "p": "stool",
   "x": 170,
   "y": 150,
   "sol": 1
  }
 ]
});
