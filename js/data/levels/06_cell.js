/* Level 6: structure only (room, props, clues, actors). Text lives in js/lang/<code>/levels.js */
LEVELS.push({
 "id": "cell",
 "det": {
  "coat": "#3a3a4a",
  "hat": "none",
  "hair": "#eeeeee",
  "gl": 1
 },
 "bg": {
  "wall": {
   "c": "#2c3240",
   "c2": "#262b37",
   "pat": "brick"
  },
  "floor": {
   "c": "#3a3d45",
   "c2": "#33363e",
   "pat": "stone"
  }
 },
 "tint": "rgba(0,0,12,.2)",
 "room": [
  62,
  80,
  258,
  186
 ],
 "spawn": [
  160,
  170
 ],
 "box": [
  56,
  264
 ],
 "decor": [
  [
   "cot",
   66,
   98,
   {
    "sol": 1
   }
  ],
  [
   "lampPost",
   150,
   28,
   {
    "wall": 1
   }
  ]
 ],
 "obj": [
  {
   "id": "tin",
   "p": "tin",
   "x": 82,
   "y": 152,
   "k": "physical"
  },
  {
   "id": "bill",
   "p": "bill",
   "x": 128,
   "y": 150,
   "k": "physical"
  },
  {
   "id": "drain",
   "p": "drain",
   "x": 198,
   "y": 166,
   "k": "mechanics"
  },
  {
   "id": "grate",
   "p": "grate",
   "x": 110,
   "y": 30,
   "wall": 1,
   "k": "mechanics"
  },
  {
   "id": "cart",
   "p": "laundry",
   "x": 214,
   "y": 110,
   "sol": 1,
   "k": "timeline"
  },
  {
   "id": "bars",
   "p": "barsdoor",
   "x": 232,
   "y": 26,
   "wall": 1,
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
     "prof",
     150,
     150,
     150,
     150
    ],
    [
     "bill",
     130,
     150,
     130,
     150
    ]
   ],
   "k": "tin"
  },
  {
   "a": [
    [
     "rat",
     150,
     168,
     204,
     172,
     {
      "e": 0.9
     }
    ],
    [
     "prof",
     130,
     150,
     130,
     150
    ]
   ],
   "k": "drain"
  },
  {
   "a": [
    [
     "guest",
     280,
     160,
     230,
     160,
     {
      "c": "#4a6a8a"
     }
    ],
    [
     "guest",
     60,
     170,
     120,
     170,
     {
      "c": "#6a4a4a"
     }
    ]
   ],
   "k": "bill"
  },
  {
   "a": [
    [
     "laundry",
     214,
     136,
     214,
     136
    ],
    [
     "prof",
     160,
     150,
     214,
     140,
     {
      "e": 0.8
     }
    ]
   ],
   "k": "cart"
  },
  {
   "a": [
    [
     "prof",
     100,
     160,
     170,
     130
    ],
    [
     "doc",
     200,
     130,
     200,
     130,
     {
      "fx": "ex"
     }
    ]
   ],
   "k": "bars"
  }
 ],
 "dec": [
  {
   "p": "stool",
   "x": 150,
   "y": 110,
   "sol": 1
  },
  {
   "p": "barrel",
   "x": 240,
   "y": 150,
   "sol": 1
  }
 ]
});
