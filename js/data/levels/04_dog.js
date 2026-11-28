/* Level 4: structure only (room, props, clues, actors). Text lives in js/lang/<code>/levels.js */
LEVELS.push({
 "id": "dog",
 "det": {
  "coat": "#1a1a1a",
  "hat": "priest",
  "hc": "#111"
 },
 "bg": {
  "sky": [
   "#8ec5e8",
   "#cfeaf5"
  ],
  "sea": 1,
  "floor": {
   "c": "#e8d8a8",
   "c2": "#d0bc84",
   "pat": "sand"
  },
  "fx": "wave"
 },
 "tint": "rgba(255,240,200,.06)",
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
   "pavilion",
   112,
   6,
   {
    "wall": 1
   }
  ],
  [
   "palm",
   22,
   24,
   {
    "wall": 1
   }
  ],
  [
   "palm",
   290,
   24,
   {
    "wall": 1
   }
  ],
  [
   "rock",
   44,
   150
  ],
  [
   "bench",
   204,
   96,
   {
    "sol": 1
   }
  ]
 ],
 "obj": [
  {
   "id": "body",
   "p": "body",
   "x": 148,
   "y": 90,
   "k": "physical"
  },
  {
   "id": "dog",
   "p": "dog",
   "x": 252,
   "y": 72,
   "sol": 1,
   "k": "testimony"
  },
  {
   "id": "gate",
   "p": "gate",
   "x": 34,
   "y": 50,
   "wall": 1,
   "k": "timeline"
  },
  {
   "id": "sheath",
   "p": "scabbard",
   "x": 208,
   "y": 128,
   "k": "physical"
  },
  {
   "id": "will",
   "p": "paper",
   "x": 76,
   "y": 128,
   "k": "testimony"
  },
  {
   "id": "prints",
   "p": "prints",
   "x": 170,
   "y": 150,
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
     "old",
     110,
     176,
     150,
     98,
     {
      "e": 0.9
     }
    ],
    [
     "man",
     80,
     176,
     128,
     100,
     {
      "c": "#2a4a6a",
      "e": 0.9
     }
    ]
   ],
   "k": "will"
  },
  {
   "fx": "flash",
   "a": [
    [
     "man",
     140,
     98,
     140,
     98,
     {
      "c": "#2a4a6a"
     }
    ],
    [
     "body",
     150,
     96,
     150,
     96,
     {
      "show": [
       0.5,
       1
      ]
     }
    ]
   ],
   "k": "body"
  },
  {
   "a": [
    [
     "man",
     190,
     120,
     190,
     120,
     {
      "c": "#2a4a6a"
     }
    ],
    [
     "blade",
     200,
     100,
     262,
     50,
     {
      "e": 0.8
     }
    ],
    [
     "dog",
     244,
     86,
     244,
     86
    ]
   ],
   "k": "prints"
  },
  {
   "a": [
    [
     "dog",
     240,
     86,
     262,
     80,
     {
      "e": 0.5
     }
    ],
    [
     "dog",
     262,
     80,
     262,
     80,
     {
      "show": [
       0.5,
       1
      ],
      "fx": "ex"
     }
    ]
   ],
   "k": "dog"
  },
  {
   "a": [
    [
     "det",
     150,
     170,
     200,
     120
    ],
    [
     "dog",
     262,
     80,
     262,
     80
    ]
   ],
   "k": "sheath"
  }
 ],
 "dec": [
  {
   "p": "crate",
   "x": 270,
   "y": 140,
   "sol": 1
  },
  {
   "p": "barrel",
   "x": 60,
   "y": 100,
   "sol": 1
  },
  {
   "p": "rock",
   "x": 120,
   "y": 128,
   "sol": 1
  }
 ]
});
