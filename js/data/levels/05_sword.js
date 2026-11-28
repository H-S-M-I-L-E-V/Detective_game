/* Level 5: structure only (room, props, clues, actors). Text lives in js/lang/<code>/levels.js */
LEVELS.push({
 "id": "sword",
 "det": {
  "coat": "#1a1a1a",
  "hat": "priest",
  "hc": "#111"
 },
 "bg": {
  "sky": [
   "#5a2a3a",
   "#c06a4a"
  ],
  "floor": {
   "c": "#4a4a2c",
   "c2": "#3a3a22",
   "pat": "grass"
  }
 },
 "tint": "rgba(70,10,10,.14)",
 "room": [
  10,
  72,
  310,
  186
 ],
 "spawn": [
  160,
  176
 ],
 "decor": [
  [
   "chapel",
   14,
   6,
   {
    "wall": 1
   }
  ],
  [
   "tent",
   196,
   22,
   {
    "wall": 1
   }
  ],
  [
   "body",
   210,
   150
  ],
  [
   "body",
   100,
   172
  ],
  [
   "body",
   262,
   160
  ],
  [
   "rock",
   160,
   70
  ]
 ],
 "obj": [
  {
   "id": "hang",
   "p": "gallows",
   "x": 262,
   "y": 26,
   "sol": 1,
   "k": "physical"
  },
  {
   "id": "tip",
   "p": "swordtip",
   "x": 72,
   "y": 150,
   "k": "physical"
  },
  {
   "id": "heap",
   "p": "bodypile",
   "x": 128,
   "y": 100,
   "k": "mechanics"
  },
  {
   "id": "ledger",
   "p": "paper",
   "x": 40,
   "y": 100,
   "k": "timeline"
  },
  {
   "id": "letter",
   "p": "burn",
   "x": 196,
   "y": 120,
   "k": "physical"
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
     "officer",
     60,
     170,
     110,
     140
    ],
    [
     "paper",
     140,
     138,
     140,
     138
    ]
   ],
   "k": "letter"
  },
  {
   "fx": "flash",
   "a": [
    [
     "officer",
     120,
     140,
     120,
     140
    ],
    [
     "soldier",
     160,
     140,
     160,
     140,
     {
      "c": "#7a2a2a"
     }
    ],
    [
     "body",
     140,
     150,
     140,
     150,
     {
      "show": [
       0.6,
       1
      ]
     }
    ]
   ],
   "k": "tip"
  },
  {
   "a": [
    [
     "soldier",
     20,
     100,
     120,
     110,
     {
      "e": 0.9
     }
    ],
    [
     "soldier",
     20,
     130,
     130,
     140,
     {
      "e": 0.9,
      "d": 0.1
     }
    ],
    [
     "soldier",
     20,
     160,
     110,
     166,
     {
      "e": 0.9,
      "d": 0.2
     }
    ]
   ],
   "k": "heap"
  },
  {
   "a": [
    [
     "body",
     110,
     118,
     110,
     118
    ],
    [
     "body",
     130,
     126,
     130,
     126
    ],
    [
     "body",
     150,
     120,
     150,
     120
    ],
    [
     "body",
     140,
     138,
     140,
     138
    ]
   ],
   "k": "heap"
  },
  {
   "a": [
    [
     "officer",
     250,
     150,
     230,
     130,
     {
      "d": 0.2
     }
    ],
    [
     "gallows",
     275,
     76,
     275,
     76
    ]
   ],
   "k": "hang"
  }
 ],
 "dec": [
  {
   "p": "barrel",
   "x": 150,
   "y": 150,
   "sol": 1
  },
  {
   "p": "crate",
   "x": 30,
   "y": 130,
   "sol": 1
  },
  {
   "p": "rock",
   "x": 230,
   "y": 100,
   "sol": 1
  }
 ]
});
