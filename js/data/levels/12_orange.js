/* Level 12: structure only (room, props, clues, actors). Text lives in js/lang/<code>/levels.js */
LEVELS.push({
 "id": "orange",
 "det": {
  "coat": "#5a4a3a",
  "hat": "fedora",
  "hc": "#3a2e22",
  "gl": 1
 },
 "bg": {
  "wall": {
   "c": "#2f3f5a",
   "c2": "#3a4c6a",
   "pat": "stripe"
  },
  "floor": {
   "c": "#6b4a4a",
   "c2": "#5a3a3a",
   "pat": "carpet"
  }
 },
 "tint": "rgba(10,20,50,.12)",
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
   "lamp",
   40,
   32,
   {
    "sol": 1
   }
  ],
  [
   "desk",
   172,
   80,
   {
    "sol": 1
   }
  ],
  [
   "rug",
   110,
   150,
   {
    "flat": 1
   }
  ],
  [
   "bookshelf",
   22,
   24,
   {
    "sol": 1
   }
  ]
 ],
 "obj": [
  {
   "id": "pic",
   "p": "frameRev",
   "x": 96,
   "y": 14,
   "wall": 1,
   "k": "mechanics"
  },
  {
   "id": "chair",
   "p": "chair",
   "x": 208,
   "y": 104,
   "sol": 1,
   "k": "mechanics"
  },
  {
   "id": "body",
   "p": "body",
   "x": 138,
   "y": 128,
   "k": "physical"
  },
  {
   "id": "stamp",
   "p": "album",
   "x": 62,
   "y": 124,
   "k": "physical"
  },
  {
   "id": "collar",
   "p": "collar",
   "x": 240,
   "y": 138,
   "k": "physical"
  },
  {
   "id": "door",
   "p": "doorBolt",
   "x": 270,
   "y": 28,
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
     "man",
     30,
     170,
     140,
     120,
     {
      "c": "#2a4a2a",
      "e": 0.9
     }
    ],
    [
     "priest",
     200,
     110,
     200,
     110
    ]
   ],
   "k": "stamp"
  },
  {
   "fx": "flash",
   "a": [
    [
     "man",
     150,
     120,
     150,
     120,
     {
      "c": "#2a4a2a"
     }
    ],
    [
     "body",
     178,
     124,
     178,
     124,
     {
      "show": [
       0.5,
       1
      ]
     }
    ]
   ],
   "k": "stamp"
  },
  {
   "a": [
    [
     "man",
     150,
     120,
     150,
     120,
     {
      "c": "#2a4a2a",
      "fx": "ex"
     }
    ],
    [
     "collar",
     186,
     130,
     186,
     130
    ]
   ],
   "k": "collar"
  },
  {
   "a": [
    [
     "man",
     130,
     120,
     230,
     120,
     {
      "c": "#2a4a2a",
      "e": 0.8
     }
    ],
    [
     "chair",
     216,
     128,
     216,
     128
    ],
    [
     "frameRev",
     110,
     60,
     110,
     60
    ]
   ],
   "k": "pic"
  },
  {
   "a": [
    [
     "man",
     280,
     150,
     300,
     170,
     {
      "c": "#2a4a2a"
     }
    ],
    [
     "det",
     150,
     170,
     190,
     140
    ]
   ],
   "k": "door"
  }
 ],
 "dec": [
  {
   "p": "plant",
   "x": 290,
   "y": 120,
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
   "x": 80,
   "y": 170
  }
 ]
});
