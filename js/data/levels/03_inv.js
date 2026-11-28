/* Level 3: structure only (room, props, clues, actors). Text lives in js/lang/<code>/levels.js */
LEVELS.push({
 "id": "inv",
 "det": {
  "coat": "#1a1a1a",
  "hat": "priest",
  "hc": "#111"
 },
 "bg": {
  "wall": {
   "c": "#5a4034",
   "c2": "#4b352b",
   "pat": "brick"
  },
  "floor": {
   "c": "#5c5c68",
   "c2": "#50505c",
   "pat": "stone"
  }
 },
 "tint": "rgba(40,30,90,.16)",
 "room": [
  10,
  72,
  310,
  186
 ],
 "spawn": [
  160,
  170
 ],
 "decor": [
  [
   "lampPost",
   36,
   30,
   {
    "wall": 1
   }
  ],
  [
   "lampPost",
   276,
   30,
   {
    "wall": 1
   }
  ],
  [
   "crate",
   280,
   130,
   {
    "sol": 1
   }
  ]
 ],
 "obj": [
  {
   "id": "door",
   "p": "door",
   "x": 150,
   "y": 28,
   "wall": 1,
   "k": "mechanics"
  },
  {
   "id": "cop",
   "p": "cop",
   "x": 92,
   "y": 76,
   "sol": 1,
   "k": "testimony"
  },
  {
   "id": "vend",
   "p": "cart",
   "x": 226,
   "y": 76,
   "sol": 1,
   "k": "testimony"
  },
  {
   "id": "note",
   "p": "paper",
   "x": 176,
   "y": 120,
   "k": "physical"
  },
  {
   "id": "blood",
   "p": "blood",
   "x": 122,
   "y": 150,
   "k": "physical"
  },
  {
   "id": "sack",
   "p": "sack",
   "x": 56,
   "y": 136,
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
     "man",
     280,
     170,
     240,
     150,
     {
      "c": "#6a2a2a"
     }
    ],
    [
     "cop",
     110,
     106,
     110,
     106
    ]
   ],
   "k": "note"
  },
  {
   "a": [
    [
     "postman",
     20,
     150,
     100,
     150
    ]
   ]
  },
  {
   "a": [
    [
     "postman",
     100,
     150,
     160,
     84,
     {
      "e": 0.9
     }
    ]
   ],
   "k": "cop"
  },
  {
   "fx": "flash",
   "a": [
    [
     "sack",
     160,
     100,
     160,
     100,
     {
      "show": [
       0.45,
       1
      ]
     }
    ],
    [
     "postman",
     160,
     84,
     160,
     84
    ]
   ]
  },
  {
   "a": [
    [
     "postman",
     160,
     84,
     290,
     160,
     {
      "e": 0.95
     }
    ],
    [
     "sack",
     166,
     76,
     296,
     152,
     {
      "e": 0.95
     }
    ]
   ],
   "k": "sack"
  }
 ],
 "dec": [
  {
   "p": "barrel",
   "x": 200,
   "y": 150,
   "sol": 1
  },
  {
   "p": "stool",
   "x": 30,
   "y": 110,
   "sol": 1
  },
  {
   "p": "trunk",
   "x": 250,
   "y": 160,
   "sol": 1
  },
  {
   "p": "rock",
   "x": 100,
   "y": 110,
   "sol": 1
  }
 ]
});
