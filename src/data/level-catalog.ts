import type { Difficulty, Piece, SolveResult } from '../core'

export interface GeneratedLevel {
  difficulty: Difficulty
  pieces: Piece[]
  result: SolveResult
  seed: number
}

/**
 * Offline-generated 6x6 levels. Each result is the BFS minimum-move solution.
 * Challenge and master levels additionally have locked-vehicle proof records
 * checked by the catalogue test suite.
 */
export const generatedLevels: GeneratedLevel[] = [
  {
    "difficulty": "入门",
    "pieces": [
      {
        "id": "target",
        "x": 3,
        "y": 0,
        "axis": "horizontal",
        "length": 2,
        "color": "white",
        "isTarget": true
      },
      {
        "id": "car-1",
        "x": 2,
        "y": 4,
        "axis": "horizontal",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-2",
        "x": 0,
        "y": 1,
        "axis": "vertical",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-3",
        "x": 3,
        "y": 5,
        "axis": "horizontal",
        "length": 3,
        "color": "green"
      },
      {
        "id": "car-4",
        "x": 5,
        "y": 0,
        "axis": "vertical",
        "length": 2,
        "color": "yellow"
      },
      {
        "id": "car-5",
        "x": 2,
        "y": 2,
        "axis": "horizontal",
        "length": 4,
        "color": "red"
      },
      {
        "id": "car-6",
        "x": 1,
        "y": 1,
        "axis": "vertical",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-7",
        "x": 0,
        "y": 0,
        "axis": "horizontal",
        "length": 3,
        "color": "green"
      }
    ],
    "result": {
      "status": "solved",
      "moves": [
        {
          "pieceId": "car-6",
          "distance": 2
        },
        {
          "pieceId": "car-5",
          "distance": -1
        },
        {
          "pieceId": "car-4",
          "distance": 1
        },
        {
          "pieceId": "target",
          "distance": 3
        }
      ],
      "visitedStates": 334,
      "depth": 4
    },
    "seed": 1
  },
  {
    "difficulty": "入门",
    "pieces": [
      {
        "id": "target",
        "x": 0,
        "y": 5,
        "axis": "horizontal",
        "length": 2,
        "color": "white",
        "isTarget": true
      },
      {
        "id": "car-1",
        "x": 5,
        "y": 1,
        "axis": "vertical",
        "length": 3,
        "color": "red"
      },
      {
        "id": "car-2",
        "x": 0,
        "y": 0,
        "axis": "vertical",
        "length": 4,
        "color": "blue"
      },
      {
        "id": "car-3",
        "x": 3,
        "y": 2,
        "axis": "vertical",
        "length": 2,
        "color": "green"
      },
      {
        "id": "car-4",
        "x": 1,
        "y": 3,
        "axis": "horizontal",
        "length": 2,
        "color": "yellow"
      },
      {
        "id": "car-5",
        "x": 2,
        "y": 4,
        "axis": "vertical",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-6",
        "x": 4,
        "y": 0,
        "axis": "horizontal",
        "length": 2,
        "color": "blue"
      }
    ],
    "result": {
      "status": "solved",
      "moves": [
        {
          "pieceId": "car-3",
          "distance": -2
        },
        {
          "pieceId": "car-4",
          "distance": 2
        },
        {
          "pieceId": "car-5",
          "distance": -4
        },
        {
          "pieceId": "target",
          "distance": 6
        }
      ],
      "visitedStates": 304,
      "depth": 4
    },
    "seed": 2
  },
  {
    "difficulty": "入门",
    "pieces": [
      {
        "id": "target",
        "x": 0,
        "y": 5,
        "axis": "horizontal",
        "length": 2,
        "color": "white",
        "isTarget": true
      },
      {
        "id": "car-1",
        "x": 1,
        "y": 0,
        "axis": "vertical",
        "length": 4,
        "color": "red"
      },
      {
        "id": "car-2",
        "x": 5,
        "y": 2,
        "axis": "vertical",
        "length": 4,
        "color": "blue"
      },
      {
        "id": "car-3",
        "x": 2,
        "y": 3,
        "axis": "vertical",
        "length": 3,
        "color": "green"
      },
      {
        "id": "car-4",
        "x": 2,
        "y": 2,
        "axis": "horizontal",
        "length": 2,
        "color": "yellow"
      },
      {
        "id": "car-5",
        "x": 0,
        "y": 0,
        "axis": "vertical",
        "length": 3,
        "color": "red"
      }
    ],
    "result": {
      "status": "solved",
      "moves": [
        {
          "pieceId": "car-2",
          "distance": -2
        },
        {
          "pieceId": "car-4",
          "distance": 1
        },
        {
          "pieceId": "car-3",
          "distance": -3
        },
        {
          "pieceId": "target",
          "distance": 6
        }
      ],
      "visitedStates": 88,
      "depth": 4
    },
    "seed": 3
  },
  {
    "difficulty": "入门",
    "pieces": [
      {
        "id": "target",
        "x": 1,
        "y": 1,
        "axis": "horizontal",
        "length": 2,
        "color": "white",
        "isTarget": true
      },
      {
        "id": "car-1",
        "x": 3,
        "y": 2,
        "axis": "horizontal",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-2",
        "x": 1,
        "y": 4,
        "axis": "vertical",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-3",
        "x": 3,
        "y": 0,
        "axis": "vertical",
        "length": 2,
        "color": "green"
      },
      {
        "id": "car-4",
        "x": 2,
        "y": 2,
        "axis": "vertical",
        "length": 4,
        "color": "yellow"
      },
      {
        "id": "car-5",
        "x": 0,
        "y": 0,
        "axis": "vertical",
        "length": 3,
        "color": "red"
      },
      {
        "id": "car-6",
        "x": 5,
        "y": 0,
        "axis": "vertical",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-7",
        "x": 0,
        "y": 3,
        "axis": "horizontal",
        "length": 2,
        "color": "green"
      }
    ],
    "result": {
      "status": "solved",
      "moves": [
        {
          "pieceId": "car-6",
          "distance": 3
        },
        {
          "pieceId": "car-1",
          "distance": 1
        },
        {
          "pieceId": "car-3",
          "distance": 2
        },
        {
          "pieceId": "target",
          "distance": 5
        }
      ],
      "visitedStates": 49,
      "depth": 4
    },
    "seed": 4
  },
  {
    "difficulty": "入门",
    "pieces": [
      {
        "id": "target",
        "x": 0,
        "y": 4,
        "axis": "horizontal",
        "length": 2,
        "color": "white",
        "isTarget": true
      },
      {
        "id": "car-1",
        "x": 0,
        "y": 1,
        "axis": "vertical",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-2",
        "x": 1,
        "y": 2,
        "axis": "horizontal",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-3",
        "x": 2,
        "y": 3,
        "axis": "vertical",
        "length": 3,
        "color": "green"
      },
      {
        "id": "car-4",
        "x": 3,
        "y": 3,
        "axis": "horizontal",
        "length": 2,
        "color": "yellow"
      },
      {
        "id": "car-5",
        "x": 4,
        "y": 2,
        "axis": "horizontal",
        "length": 2,
        "color": "red"
      }
    ],
    "result": {
      "status": "solved",
      "moves": [
        {
          "pieceId": "car-1",
          "distance": -1
        },
        {
          "pieceId": "car-2",
          "distance": -1
        },
        {
          "pieceId": "car-3",
          "distance": -3
        },
        {
          "pieceId": "target",
          "distance": 6
        }
      ],
      "visitedStates": 29,
      "depth": 4
    },
    "seed": 5
  },
  {
    "difficulty": "入门",
    "pieces": [
      {
        "id": "target",
        "x": 0,
        "y": 2,
        "axis": "horizontal",
        "length": 2,
        "color": "white",
        "isTarget": true
      },
      {
        "id": "car-1",
        "x": 3,
        "y": 1,
        "axis": "horizontal",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-2",
        "x": 1,
        "y": 3,
        "axis": "horizontal",
        "length": 3,
        "color": "blue"
      },
      {
        "id": "car-3",
        "x": 4,
        "y": 2,
        "axis": "vertical",
        "length": 3,
        "color": "green"
      },
      {
        "id": "car-4",
        "x": 2,
        "y": 1,
        "axis": "vertical",
        "length": 2,
        "color": "yellow"
      },
      {
        "id": "car-5",
        "x": 1,
        "y": 4,
        "axis": "horizontal",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-6",
        "x": 0,
        "y": 3,
        "axis": "vertical",
        "length": 3,
        "color": "blue"
      },
      {
        "id": "car-7",
        "x": 0,
        "y": 0,
        "axis": "horizontal",
        "length": 3,
        "color": "green"
      }
    ],
    "result": {
      "status": "solved",
      "moves": [
        {
          "pieceId": "car-3",
          "distance": 1
        },
        {
          "pieceId": "car-7",
          "distance": 3
        },
        {
          "pieceId": "car-4",
          "distance": -1
        },
        {
          "pieceId": "target",
          "distance": 6
        }
      ],
      "visitedStates": 47,
      "depth": 4
    },
    "seed": 6
  },
  {
    "difficulty": "入门",
    "pieces": [
      {
        "id": "target",
        "x": 2,
        "y": 5,
        "axis": "horizontal",
        "length": 2,
        "color": "white",
        "isTarget": true
      },
      {
        "id": "car-1",
        "x": 1,
        "y": 3,
        "axis": "vertical",
        "length": 3,
        "color": "red"
      },
      {
        "id": "car-2",
        "x": 3,
        "y": 0,
        "axis": "vertical",
        "length": 3,
        "color": "blue"
      },
      {
        "id": "car-3",
        "x": 5,
        "y": 2,
        "axis": "vertical",
        "length": 4,
        "color": "green"
      },
      {
        "id": "car-4",
        "x": 0,
        "y": 0,
        "axis": "vertical",
        "length": 2,
        "color": "yellow"
      },
      {
        "id": "car-5",
        "x": 0,
        "y": 2,
        "axis": "horizontal",
        "length": 3,
        "color": "red"
      },
      {
        "id": "car-6",
        "x": 4,
        "y": 1,
        "axis": "horizontal",
        "length": 2,
        "color": "blue"
      }
    ],
    "result": {
      "status": "solved",
      "moves": [
        {
          "pieceId": "car-2",
          "distance": 2
        },
        {
          "pieceId": "car-6",
          "distance": -3
        },
        {
          "pieceId": "car-3",
          "distance": -2
        },
        {
          "pieceId": "target",
          "distance": 4
        }
      ],
      "visitedStates": 33,
      "depth": 4
    },
    "seed": 7
  },
  {
    "difficulty": "入门",
    "pieces": [
      {
        "id": "target",
        "x": 0,
        "y": 4,
        "axis": "horizontal",
        "length": 2,
        "color": "white",
        "isTarget": true
      },
      {
        "id": "car-1",
        "x": 5,
        "y": 4,
        "axis": "vertical",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-2",
        "x": 1,
        "y": 0,
        "axis": "vertical",
        "length": 3,
        "color": "blue"
      },
      {
        "id": "car-3",
        "x": 4,
        "y": 1,
        "axis": "horizontal",
        "length": 2,
        "color": "green"
      },
      {
        "id": "car-4",
        "x": 0,
        "y": 5,
        "axis": "horizontal",
        "length": 4,
        "color": "yellow"
      },
      {
        "id": "car-5",
        "x": 4,
        "y": 2,
        "axis": "horizontal",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-6",
        "x": 3,
        "y": 3,
        "axis": "horizontal",
        "length": 3,
        "color": "blue"
      }
    ],
    "result": {
      "status": "solved",
      "moves": [
        {
          "pieceId": "car-5",
          "distance": -2
        },
        {
          "pieceId": "car-6",
          "distance": -3
        },
        {
          "pieceId": "car-1",
          "distance": -2
        },
        {
          "pieceId": "target",
          "distance": 6
        }
      ],
      "visitedStates": 599,
      "depth": 4
    },
    "seed": 8
  },
  {
    "difficulty": "简单",
    "pieces": [
      {
        "id": "target",
        "x": 3,
        "y": 3,
        "axis": "horizontal",
        "length": 2,
        "color": "white",
        "isTarget": true
      },
      {
        "id": "car-1",
        "x": 0,
        "y": 3,
        "axis": "vertical",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-2",
        "x": 2,
        "y": 1,
        "axis": "vertical",
        "length": 3,
        "color": "blue"
      },
      {
        "id": "car-3",
        "x": 4,
        "y": 0,
        "axis": "horizontal",
        "length": 2,
        "color": "green"
      },
      {
        "id": "car-4",
        "x": 3,
        "y": 0,
        "axis": "vertical",
        "length": 2,
        "color": "yellow"
      },
      {
        "id": "car-5",
        "x": 5,
        "y": 2,
        "axis": "vertical",
        "length": 3,
        "color": "red"
      },
      {
        "id": "car-6",
        "x": 4,
        "y": 1,
        "axis": "horizontal",
        "length": 2,
        "color": "blue"
      }
    ],
    "result": {
      "status": "solved",
      "moves": [
        {
          "pieceId": "car-2",
          "distance": -1
        },
        {
          "pieceId": "target",
          "distance": -2
        },
        {
          "pieceId": "car-4",
          "distance": 4
        },
        {
          "pieceId": "car-3",
          "distance": -1
        },
        {
          "pieceId": "car-6",
          "distance": -1
        },
        {
          "pieceId": "car-5",
          "distance": -2
        },
        {
          "pieceId": "target",
          "distance": 5
        }
      ],
      "visitedStates": 1854,
      "depth": 7
    },
    "seed": 9
  },
  {
    "difficulty": "简单",
    "pieces": [
      {
        "id": "target",
        "x": 2,
        "y": 0,
        "axis": "horizontal",
        "length": 2,
        "color": "white",
        "isTarget": true
      },
      {
        "id": "car-1",
        "x": 4,
        "y": 2,
        "axis": "horizontal",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-2",
        "x": 4,
        "y": 0,
        "axis": "vertical",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-3",
        "x": 3,
        "y": 4,
        "axis": "vertical",
        "length": 2,
        "color": "green"
      },
      {
        "id": "car-4",
        "x": 3,
        "y": 2,
        "axis": "vertical",
        "length": 2,
        "color": "yellow"
      },
      {
        "id": "car-5",
        "x": 0,
        "y": 3,
        "axis": "horizontal",
        "length": 3,
        "color": "red"
      },
      {
        "id": "car-6",
        "x": 2,
        "y": 1,
        "axis": "horizontal",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-7",
        "x": 0,
        "y": 4,
        "axis": "vertical",
        "length": 2,
        "color": "green"
      }
    ],
    "result": {
      "status": "solved",
      "moves": [
        {
          "pieceId": "target",
          "distance": -2
        },
        {
          "pieceId": "car-6",
          "distance": -2
        },
        {
          "pieceId": "car-4",
          "distance": -2
        },
        {
          "pieceId": "car-1",
          "distance": -4
        },
        {
          "pieceId": "car-2",
          "distance": 1
        },
        {
          "pieceId": "car-4",
          "distance": 1
        },
        {
          "pieceId": "target",
          "distance": 6
        }
      ],
      "visitedStates": 729,
      "depth": 7
    },
    "seed": 10
  },
  {
    "difficulty": "简单",
    "pieces": [
      {
        "id": "target",
        "x": 0,
        "y": 1,
        "axis": "horizontal",
        "length": 2,
        "color": "white",
        "isTarget": true
      },
      {
        "id": "car-1",
        "x": 2,
        "y": 1,
        "axis": "vertical",
        "length": 3,
        "color": "red"
      },
      {
        "id": "car-2",
        "x": 2,
        "y": 0,
        "axis": "horizontal",
        "length": 3,
        "color": "blue"
      },
      {
        "id": "car-3",
        "x": 3,
        "y": 5,
        "axis": "horizontal",
        "length": 3,
        "color": "green"
      },
      {
        "id": "car-4",
        "x": 0,
        "y": 0,
        "axis": "horizontal",
        "length": 2,
        "color": "yellow"
      },
      {
        "id": "car-5",
        "x": 4,
        "y": 3,
        "axis": "horizontal",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-6",
        "x": 3,
        "y": 2,
        "axis": "vertical",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-7",
        "x": 5,
        "y": 0,
        "axis": "vertical",
        "length": 2,
        "color": "green"
      },
      {
        "id": "car-8",
        "x": 1,
        "y": 3,
        "axis": "vertical",
        "length": 3,
        "color": "yellow"
      }
    ],
    "result": {
      "status": "solved",
      "moves": [
        {
          "pieceId": "car-1",
          "distance": 1
        },
        {
          "pieceId": "car-8",
          "distance": -1
        },
        {
          "pieceId": "car-3",
          "distance": -3
        },
        {
          "pieceId": "car-6",
          "distance": 2
        },
        {
          "pieceId": "car-5",
          "distance": -1
        },
        {
          "pieceId": "car-7",
          "distance": 2
        },
        {
          "pieceId": "target",
          "distance": 6
        }
      ],
      "visitedStates": 830,
      "depth": 7
    },
    "seed": 11
  },
  {
    "difficulty": "简单",
    "pieces": [
      {
        "id": "target",
        "x": 2,
        "y": 5,
        "axis": "horizontal",
        "length": 2,
        "color": "white",
        "isTarget": true
      },
      {
        "id": "car-1",
        "x": 0,
        "y": 2,
        "axis": "horizontal",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-2",
        "x": 1,
        "y": 4,
        "axis": "horizontal",
        "length": 3,
        "color": "blue"
      },
      {
        "id": "car-3",
        "x": 4,
        "y": 2,
        "axis": "vertical",
        "length": 4,
        "color": "green"
      },
      {
        "id": "car-4",
        "x": 5,
        "y": 2,
        "axis": "vertical",
        "length": 2,
        "color": "yellow"
      },
      {
        "id": "car-5",
        "x": 0,
        "y": 5,
        "axis": "horizontal",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-6",
        "x": 4,
        "y": 1,
        "axis": "horizontal",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-7",
        "x": 0,
        "y": 3,
        "axis": "vertical",
        "length": 2,
        "color": "green"
      },
      {
        "id": "car-8",
        "x": 3,
        "y": 0,
        "axis": "vertical",
        "length": 3,
        "color": "yellow"
      }
    ],
    "result": {
      "status": "solved",
      "moves": [
        {
          "pieceId": "car-1",
          "distance": 1
        },
        {
          "pieceId": "car-7",
          "distance": -3
        },
        {
          "pieceId": "car-2",
          "distance": -1
        },
        {
          "pieceId": "car-8",
          "distance": 2
        },
        {
          "pieceId": "car-6",
          "distance": -3
        },
        {
          "pieceId": "car-3",
          "distance": -2
        },
        {
          "pieceId": "target",
          "distance": 4
        }
      ],
      "visitedStates": 211,
      "depth": 7
    },
    "seed": 12
  },
  {
    "difficulty": "简单",
    "pieces": [
      {
        "id": "target",
        "x": 2,
        "y": 0,
        "axis": "horizontal",
        "length": 2,
        "color": "white",
        "isTarget": true
      },
      {
        "id": "car-1",
        "x": 0,
        "y": 0,
        "axis": "horizontal",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-2",
        "x": 3,
        "y": 2,
        "axis": "vertical",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-3",
        "x": 4,
        "y": 0,
        "axis": "vertical",
        "length": 2,
        "color": "green"
      },
      {
        "id": "car-4",
        "x": 1,
        "y": 4,
        "axis": "horizontal",
        "length": 3,
        "color": "yellow"
      },
      {
        "id": "car-5",
        "x": 4,
        "y": 2,
        "axis": "horizontal",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-6",
        "x": 0,
        "y": 3,
        "axis": "horizontal",
        "length": 3,
        "color": "blue"
      },
      {
        "id": "car-7",
        "x": 0,
        "y": 4,
        "axis": "vertical",
        "length": 2,
        "color": "green"
      }
    ],
    "result": {
      "status": "solved",
      "moves": [
        {
          "pieceId": "car-2",
          "distance": -1
        },
        {
          "pieceId": "car-6",
          "distance": 1
        },
        {
          "pieceId": "car-7",
          "distance": -3
        },
        {
          "pieceId": "car-4",
          "distance": -1
        },
        {
          "pieceId": "car-6",
          "distance": -1
        },
        {
          "pieceId": "car-2",
          "distance": 2
        },
        {
          "pieceId": "car-5",
          "distance": -3
        },
        {
          "pieceId": "car-3",
          "distance": 1
        },
        {
          "pieceId": "target",
          "distance": 4
        }
      ],
      "visitedStates": 116,
      "depth": 9
    },
    "seed": 13
  },
  {
    "difficulty": "简单",
    "pieces": [
      {
        "id": "target",
        "x": 0,
        "y": 3,
        "axis": "horizontal",
        "length": 2,
        "color": "white",
        "isTarget": true
      },
      {
        "id": "car-1",
        "x": 3,
        "y": 0,
        "axis": "vertical",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-2",
        "x": 1,
        "y": 5,
        "axis": "horizontal",
        "length": 3,
        "color": "blue"
      },
      {
        "id": "car-3",
        "x": 1,
        "y": 0,
        "axis": "horizontal",
        "length": 2,
        "color": "green"
      },
      {
        "id": "car-4",
        "x": 4,
        "y": 1,
        "axis": "vertical",
        "length": 2,
        "color": "yellow"
      },
      {
        "id": "car-5",
        "x": 2,
        "y": 1,
        "axis": "vertical",
        "length": 3,
        "color": "red"
      },
      {
        "id": "car-6",
        "x": 3,
        "y": 2,
        "axis": "vertical",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-7",
        "x": 0,
        "y": 4,
        "axis": "vertical",
        "length": 2,
        "color": "green"
      },
      {
        "id": "car-8",
        "x": 1,
        "y": 4,
        "axis": "horizontal",
        "length": 2,
        "color": "yellow"
      }
    ],
    "result": {
      "status": "solved",
      "moves": [
        {
          "pieceId": "car-3",
          "distance": -1
        },
        {
          "pieceId": "car-5",
          "distance": -1
        },
        {
          "pieceId": "target",
          "distance": 1
        },
        {
          "pieceId": "car-7",
          "distance": -3
        },
        {
          "pieceId": "car-2",
          "distance": -1
        },
        {
          "pieceId": "car-6",
          "distance": 2
        },
        {
          "pieceId": "target",
          "distance": 5
        }
      ],
      "visitedStates": 1086,
      "depth": 7
    },
    "seed": 14
  },
  {
    "difficulty": "简单",
    "pieces": [
      {
        "id": "target",
        "x": 0,
        "y": 5,
        "axis": "horizontal",
        "length": 2,
        "color": "white",
        "isTarget": true
      },
      {
        "id": "car-1",
        "x": 0,
        "y": 3,
        "axis": "horizontal",
        "length": 3,
        "color": "red"
      },
      {
        "id": "car-2",
        "x": 3,
        "y": 1,
        "axis": "horizontal",
        "length": 3,
        "color": "blue"
      },
      {
        "id": "car-3",
        "x": 0,
        "y": 0,
        "axis": "vertical",
        "length": 2,
        "color": "green"
      },
      {
        "id": "car-4",
        "x": 1,
        "y": 0,
        "axis": "horizontal",
        "length": 3,
        "color": "yellow"
      },
      {
        "id": "car-5",
        "x": 2,
        "y": 4,
        "axis": "vertical",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-6",
        "x": 5,
        "y": 2,
        "axis": "vertical",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-7",
        "x": 1,
        "y": 1,
        "axis": "horizontal",
        "length": 2,
        "color": "green"
      },
      {
        "id": "car-8",
        "x": 0,
        "y": 2,
        "axis": "horizontal",
        "length": 2,
        "color": "yellow"
      }
    ],
    "result": {
      "status": "solved",
      "moves": [
        {
          "pieceId": "car-6",
          "distance": 2
        },
        {
          "pieceId": "car-1",
          "distance": 3
        },
        {
          "pieceId": "car-5",
          "distance": -2
        },
        {
          "pieceId": "target",
          "distance": 3
        },
        {
          "pieceId": "car-5",
          "distance": 2
        },
        {
          "pieceId": "car-1",
          "distance": -3
        },
        {
          "pieceId": "car-6",
          "distance": -2
        },
        {
          "pieceId": "target",
          "distance": 3
        }
      ],
      "visitedStates": 2146,
      "depth": 8
    },
    "seed": 15
  },
  {
    "difficulty": "简单",
    "pieces": [
      {
        "id": "target",
        "x": 0,
        "y": 4,
        "axis": "horizontal",
        "length": 2,
        "color": "white",
        "isTarget": true
      },
      {
        "id": "car-1",
        "x": 3,
        "y": 4,
        "axis": "vertical",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-2",
        "x": 3,
        "y": 1,
        "axis": "vertical",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-3",
        "x": 2,
        "y": 3,
        "axis": "horizontal",
        "length": 3,
        "color": "green"
      },
      {
        "id": "car-4",
        "x": 0,
        "y": 1,
        "axis": "vertical",
        "length": 3,
        "color": "yellow"
      },
      {
        "id": "car-5",
        "x": 2,
        "y": 4,
        "axis": "vertical",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-6",
        "x": 4,
        "y": 1,
        "axis": "horizontal",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-7",
        "x": 1,
        "y": 2,
        "axis": "vertical",
        "length": 2,
        "color": "green"
      }
    ],
    "result": {
      "status": "solved",
      "moves": [
        {
          "pieceId": "car-2",
          "distance": -1
        },
        {
          "pieceId": "car-3",
          "distance": 1
        },
        {
          "pieceId": "car-4",
          "distance": -1
        },
        {
          "pieceId": "car-5",
          "distance": -4
        },
        {
          "pieceId": "car-7",
          "distance": -2
        },
        {
          "pieceId": "car-3",
          "distance": -3
        },
        {
          "pieceId": "car-1",
          "distance": -2
        },
        {
          "pieceId": "target",
          "distance": 6
        }
      ],
      "visitedStates": 339,
      "depth": 8
    },
    "seed": 16
  },
  {
    "difficulty": "进阶",
    "pieces": [
      {
        "id": "target",
        "x": 0,
        "y": 2,
        "axis": "horizontal",
        "length": 2,
        "color": "white",
        "isTarget": true
      },
      {
        "id": "car-1",
        "x": 3,
        "y": 1,
        "axis": "horizontal",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-2",
        "x": 4,
        "y": 3,
        "axis": "vertical",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-3",
        "x": 3,
        "y": 2,
        "axis": "vertical",
        "length": 2,
        "color": "green"
      },
      {
        "id": "car-4",
        "x": 1,
        "y": 5,
        "axis": "horizontal",
        "length": 2,
        "color": "yellow"
      },
      {
        "id": "car-5",
        "x": 3,
        "y": 4,
        "axis": "vertical",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-6",
        "x": 1,
        "y": 4,
        "axis": "horizontal",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-7",
        "x": 3,
        "y": 0,
        "axis": "horizontal",
        "length": 2,
        "color": "green"
      },
      {
        "id": "car-8",
        "x": 0,
        "y": 3,
        "axis": "vertical",
        "length": 3,
        "color": "yellow"
      },
      {
        "id": "car-9",
        "x": 2,
        "y": 0,
        "axis": "vertical",
        "length": 3,
        "color": "red"
      }
    ],
    "result": {
      "status": "solved",
      "moves": [
        {
          "pieceId": "car-1",
          "distance": 1
        },
        {
          "pieceId": "car-2",
          "distance": -1
        },
        {
          "pieceId": "car-7",
          "distance": 1
        },
        {
          "pieceId": "car-3",
          "distance": -2
        },
        {
          "pieceId": "car-5",
          "distance": -2
        },
        {
          "pieceId": "car-4",
          "distance": 3
        },
        {
          "pieceId": "car-6",
          "distance": 3
        },
        {
          "pieceId": "car-5",
          "distance": 2
        },
        {
          "pieceId": "car-3",
          "distance": 2
        },
        {
          "pieceId": "car-9",
          "distance": 3
        },
        {
          "pieceId": "car-1",
          "distance": -4
        },
        {
          "pieceId": "car-7",
          "distance": -4
        },
        {
          "pieceId": "car-2",
          "distance": -2
        },
        {
          "pieceId": "car-3",
          "distance": -2
        },
        {
          "pieceId": "target",
          "distance": 6
        }
      ],
      "visitedStates": 1814,
      "depth": 15
    },
    "seed": 17
  },
  {
    "difficulty": "进阶",
    "pieces": [
      {
        "id": "target",
        "x": 2,
        "y": 5,
        "axis": "horizontal",
        "length": 2,
        "color": "white",
        "isTarget": true
      },
      {
        "id": "car-1",
        "x": 2,
        "y": 0,
        "axis": "vertical",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-2",
        "x": 4,
        "y": 3,
        "axis": "vertical",
        "length": 3,
        "color": "blue"
      },
      {
        "id": "car-3",
        "x": 3,
        "y": 0,
        "axis": "vertical",
        "length": 3,
        "color": "green"
      },
      {
        "id": "car-4",
        "x": 1,
        "y": 0,
        "axis": "vertical",
        "length": 2,
        "color": "yellow"
      },
      {
        "id": "car-5",
        "x": 0,
        "y": 0,
        "axis": "vertical",
        "length": 4,
        "color": "red"
      },
      {
        "id": "car-6",
        "x": 0,
        "y": 4,
        "axis": "vertical",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-7",
        "x": 5,
        "y": 2,
        "axis": "vertical",
        "length": 4,
        "color": "green"
      },
      {
        "id": "car-8",
        "x": 4,
        "y": 0,
        "axis": "horizontal",
        "length": 2,
        "color": "yellow"
      },
      {
        "id": "car-9",
        "x": 1,
        "y": 2,
        "axis": "vertical",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-10",
        "x": 2,
        "y": 2,
        "axis": "vertical",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-11",
        "x": 3,
        "y": 3,
        "axis": "vertical",
        "length": 2,
        "color": "green"
      },
      {
        "id": "car-12",
        "x": 4,
        "y": 1,
        "axis": "vertical",
        "length": 2,
        "color": "yellow"
      }
    ],
    "result": {
      "status": "solved",
      "moves": [
        {
          "pieceId": "target",
          "distance": -1
        },
        {
          "pieceId": "car-7",
          "distance": -1
        },
        {
          "pieceId": "car-9",
          "distance": 1
        },
        {
          "pieceId": "car-4",
          "distance": 1
        },
        {
          "pieceId": "car-10",
          "distance": 1
        },
        {
          "pieceId": "car-1",
          "distance": 1
        },
        {
          "pieceId": "car-11",
          "distance": 1
        },
        {
          "pieceId": "car-3",
          "distance": 1
        },
        {
          "pieceId": "car-8",
          "distance": -3
        },
        {
          "pieceId": "car-3",
          "distance": -1
        },
        {
          "pieceId": "car-11",
          "distance": -1
        },
        {
          "pieceId": "car-12",
          "distance": -1
        },
        {
          "pieceId": "car-2",
          "distance": -1
        },
        {
          "pieceId": "target",
          "distance": 5
        }
      ],
      "visitedStates": 189,
      "depth": 14
    },
    "seed": 18
  },
  {
    "difficulty": "进阶",
    "pieces": [
      {
        "id": "target",
        "x": 0,
        "y": 2,
        "axis": "horizontal",
        "length": 2,
        "color": "white",
        "isTarget": true
      },
      {
        "id": "car-1",
        "x": 2,
        "y": 1,
        "axis": "horizontal",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-2",
        "x": 4,
        "y": 1,
        "axis": "horizontal",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-3",
        "x": 0,
        "y": 5,
        "axis": "horizontal",
        "length": 4,
        "color": "green"
      },
      {
        "id": "car-4",
        "x": 0,
        "y": 4,
        "axis": "horizontal",
        "length": 3,
        "color": "yellow"
      },
      {
        "id": "car-5",
        "x": 0,
        "y": 0,
        "axis": "vertical",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-6",
        "x": 2,
        "y": 2,
        "axis": "vertical",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-7",
        "x": 1,
        "y": 0,
        "axis": "horizontal",
        "length": 2,
        "color": "green"
      },
      {
        "id": "car-8",
        "x": 4,
        "y": 0,
        "axis": "horizontal",
        "length": 2,
        "color": "yellow"
      },
      {
        "id": "car-9",
        "x": 3,
        "y": 3,
        "axis": "vertical",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-10",
        "x": 5,
        "y": 2,
        "axis": "vertical",
        "length": 3,
        "color": "blue"
      }
    ],
    "result": {
      "status": "solved",
      "moves": [
        {
          "pieceId": "car-1",
          "distance": -1
        },
        {
          "pieceId": "car-2",
          "distance": -1
        },
        {
          "pieceId": "car-9",
          "distance": -1
        },
        {
          "pieceId": "car-10",
          "distance": -1
        },
        {
          "pieceId": "car-4",
          "distance": 3
        },
        {
          "pieceId": "car-6",
          "distance": 1
        },
        {
          "pieceId": "target",
          "distance": 1
        },
        {
          "pieceId": "car-5",
          "distance": 3
        },
        {
          "pieceId": "target",
          "distance": -1
        },
        {
          "pieceId": "car-1",
          "distance": -1
        },
        {
          "pieceId": "car-7",
          "distance": -1
        },
        {
          "pieceId": "car-6",
          "distance": -3
        },
        {
          "pieceId": "car-4",
          "distance": -2
        },
        {
          "pieceId": "car-10",
          "distance": 2
        },
        {
          "pieceId": "car-2",
          "distance": 1
        },
        {
          "pieceId": "car-9",
          "distance": -2
        },
        {
          "pieceId": "target",
          "distance": 6
        }
      ],
      "visitedStates": 2673,
      "depth": 17
    },
    "seed": 19
  },
  {
    "difficulty": "进阶",
    "pieces": [
      {
        "id": "target",
        "x": 1,
        "y": 1,
        "axis": "horizontal",
        "length": 2,
        "color": "white",
        "isTarget": true
      },
      {
        "id": "car-1",
        "x": 1,
        "y": 2,
        "axis": "vertical",
        "length": 3,
        "color": "red"
      },
      {
        "id": "car-2",
        "x": 4,
        "y": 4,
        "axis": "horizontal",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-3",
        "x": 2,
        "y": 0,
        "axis": "horizontal",
        "length": 3,
        "color": "green"
      },
      {
        "id": "car-4",
        "x": 0,
        "y": 1,
        "axis": "vertical",
        "length": 3,
        "color": "yellow"
      },
      {
        "id": "car-5",
        "x": 2,
        "y": 4,
        "axis": "vertical",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-6",
        "x": 4,
        "y": 1,
        "axis": "vertical",
        "length": 3,
        "color": "blue"
      },
      {
        "id": "car-7",
        "x": 3,
        "y": 1,
        "axis": "vertical",
        "length": 2,
        "color": "green"
      },
      {
        "id": "car-8",
        "x": 5,
        "y": 2,
        "axis": "vertical",
        "length": 2,
        "color": "yellow"
      },
      {
        "id": "car-9",
        "x": 2,
        "y": 3,
        "axis": "horizontal",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-10",
        "x": 5,
        "y": 0,
        "axis": "vertical",
        "length": 2,
        "color": "blue"
      }
    ],
    "result": {
      "status": "solved",
      "moves": [
        {
          "pieceId": "car-2",
          "distance": -1
        },
        {
          "pieceId": "car-3",
          "distance": -2
        },
        {
          "pieceId": "car-6",
          "distance": -1
        },
        {
          "pieceId": "car-8",
          "distance": 2
        },
        {
          "pieceId": "car-9",
          "distance": 2
        },
        {
          "pieceId": "car-5",
          "distance": -2
        },
        {
          "pieceId": "car-7",
          "distance": 1
        },
        {
          "pieceId": "target",
          "distance": 1
        },
        {
          "pieceId": "car-1",
          "distance": -1
        },
        {
          "pieceId": "car-2",
          "distance": -3
        },
        {
          "pieceId": "car-5",
          "distance": 2
        },
        {
          "pieceId": "car-7",
          "distance": 2
        },
        {
          "pieceId": "car-9",
          "distance": -2
        },
        {
          "pieceId": "car-6",
          "distance": 2
        },
        {
          "pieceId": "car-10",
          "distance": 2
        },
        {
          "pieceId": "target",
          "distance": 4
        }
      ],
      "visitedStates": 3190,
      "depth": 16
    },
    "seed": 20
  },
  {
    "difficulty": "进阶",
    "pieces": [
      {
        "id": "target",
        "x": 1,
        "y": 3,
        "axis": "horizontal",
        "length": 2,
        "color": "white",
        "isTarget": true
      },
      {
        "id": "car-1",
        "x": 0,
        "y": 0,
        "axis": "vertical",
        "length": 3,
        "color": "red"
      },
      {
        "id": "car-2",
        "x": 0,
        "y": 4,
        "axis": "horizontal",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-3",
        "x": 0,
        "y": 5,
        "axis": "horizontal",
        "length": 2,
        "color": "green"
      },
      {
        "id": "car-4",
        "x": 4,
        "y": 5,
        "axis": "horizontal",
        "length": 2,
        "color": "yellow"
      },
      {
        "id": "car-5",
        "x": 2,
        "y": 4,
        "axis": "vertical",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-6",
        "x": 5,
        "y": 2,
        "axis": "vertical",
        "length": 3,
        "color": "blue"
      },
      {
        "id": "car-7",
        "x": 4,
        "y": 0,
        "axis": "horizontal",
        "length": 2,
        "color": "green"
      },
      {
        "id": "car-8",
        "x": 4,
        "y": 1,
        "axis": "horizontal",
        "length": 2,
        "color": "yellow"
      },
      {
        "id": "car-9",
        "x": 1,
        "y": 2,
        "axis": "horizontal",
        "length": 3,
        "color": "red"
      },
      {
        "id": "car-10",
        "x": 3,
        "y": 4,
        "axis": "horizontal",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-11",
        "x": 3,
        "y": 0,
        "axis": "vertical",
        "length": 2,
        "color": "green"
      }
    ],
    "result": {
      "status": "solved",
      "moves": [
        {
          "pieceId": "target",
          "distance": -1
        },
        {
          "pieceId": "car-4",
          "distance": -1
        },
        {
          "pieceId": "car-6",
          "distance": 1
        },
        {
          "pieceId": "car-9",
          "distance": 2
        },
        {
          "pieceId": "car-5",
          "distance": -4
        },
        {
          "pieceId": "target",
          "distance": 1
        },
        {
          "pieceId": "car-2",
          "distance": 1
        },
        {
          "pieceId": "car-3",
          "distance": 1
        },
        {
          "pieceId": "car-1",
          "distance": 3
        },
        {
          "pieceId": "car-9",
          "distance": -3
        },
        {
          "pieceId": "car-11",
          "distance": 2
        },
        {
          "pieceId": "car-7",
          "distance": -1
        },
        {
          "pieceId": "car-8",
          "distance": -1
        },
        {
          "pieceId": "car-6",
          "distance": -3
        },
        {
          "pieceId": "car-4",
          "distance": 1
        },
        {
          "pieceId": "car-10",
          "distance": 1
        },
        {
          "pieceId": "car-11",
          "distance": 2
        },
        {
          "pieceId": "target",
          "distance": 5
        }
      ],
      "visitedStates": 861,
      "depth": 18
    },
    "seed": 21
  },
  {
    "difficulty": "进阶",
    "pieces": [
      {
        "id": "target",
        "x": 0,
        "y": 4,
        "axis": "horizontal",
        "length": 2,
        "color": "white",
        "isTarget": true
      },
      {
        "id": "car-1",
        "x": 1,
        "y": 2,
        "axis": "vertical",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-2",
        "x": 1,
        "y": 1,
        "axis": "horizontal",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-3",
        "x": 3,
        "y": 1,
        "axis": "horizontal",
        "length": 2,
        "color": "green"
      },
      {
        "id": "car-4",
        "x": 4,
        "y": 2,
        "axis": "horizontal",
        "length": 2,
        "color": "yellow"
      },
      {
        "id": "car-5",
        "x": 1,
        "y": 0,
        "axis": "horizontal",
        "length": 3,
        "color": "red"
      },
      {
        "id": "car-6",
        "x": 5,
        "y": 3,
        "axis": "vertical",
        "length": 3,
        "color": "blue"
      },
      {
        "id": "car-7",
        "x": 0,
        "y": 1,
        "axis": "vertical",
        "length": 2,
        "color": "green"
      },
      {
        "id": "car-8",
        "x": 0,
        "y": 5,
        "axis": "horizontal",
        "length": 4,
        "color": "yellow"
      },
      {
        "id": "car-9",
        "x": 2,
        "y": 2,
        "axis": "horizontal",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-10",
        "x": 2,
        "y": 3,
        "axis": "vertical",
        "length": 2,
        "color": "blue"
      }
    ],
    "result": {
      "status": "solved",
      "moves": [
        {
          "pieceId": "car-3",
          "distance": 1
        },
        {
          "pieceId": "car-2",
          "distance": 1
        },
        {
          "pieceId": "car-5",
          "distance": 1
        },
        {
          "pieceId": "car-1",
          "distance": -2
        },
        {
          "pieceId": "car-7",
          "distance": -1
        },
        {
          "pieceId": "car-9",
          "distance": -2
        },
        {
          "pieceId": "car-10",
          "distance": -1
        },
        {
          "pieceId": "target",
          "distance": 3
        },
        {
          "pieceId": "car-10",
          "distance": 1
        },
        {
          "pieceId": "car-9",
          "distance": 2
        },
        {
          "pieceId": "car-1",
          "distance": 3
        },
        {
          "pieceId": "car-2",
          "distance": -1
        },
        {
          "pieceId": "car-3",
          "distance": -1
        },
        {
          "pieceId": "car-9",
          "distance": -2
        },
        {
          "pieceId": "car-4",
          "distance": -2
        },
        {
          "pieceId": "car-6",
          "distance": -3
        },
        {
          "pieceId": "target",
          "distance": 3
        }
      ],
      "visitedStates": 1729,
      "depth": 17
    },
    "seed": 22
  },
  {
    "difficulty": "进阶",
    "pieces": [
      {
        "id": "target",
        "x": 1,
        "y": 1,
        "axis": "horizontal",
        "length": 2,
        "color": "white",
        "isTarget": true
      },
      {
        "id": "car-1",
        "x": 1,
        "y": 2,
        "axis": "vertical",
        "length": 3,
        "color": "red"
      },
      {
        "id": "car-2",
        "x": 1,
        "y": 0,
        "axis": "horizontal",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-3",
        "x": 5,
        "y": 1,
        "axis": "vertical",
        "length": 4,
        "color": "green"
      },
      {
        "id": "car-4",
        "x": 0,
        "y": 0,
        "axis": "vertical",
        "length": 2,
        "color": "yellow"
      },
      {
        "id": "car-5",
        "x": 2,
        "y": 2,
        "axis": "vertical",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-6",
        "x": 2,
        "y": 4,
        "axis": "vertical",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-7",
        "x": 3,
        "y": 2,
        "axis": "horizontal",
        "length": 2,
        "color": "green"
      },
      {
        "id": "car-8",
        "x": 3,
        "y": 4,
        "axis": "horizontal",
        "length": 2,
        "color": "yellow"
      },
      {
        "id": "car-9",
        "x": 3,
        "y": 0,
        "axis": "vertical",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-10",
        "x": 0,
        "y": 2,
        "axis": "vertical",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-11",
        "x": 4,
        "y": 0,
        "axis": "horizontal",
        "length": 2,
        "color": "green"
      }
    ],
    "result": {
      "status": "solved",
      "moves": [
        {
          "pieceId": "car-1",
          "distance": 1
        },
        {
          "pieceId": "car-10",
          "distance": 2
        },
        {
          "pieceId": "car-4",
          "distance": 2
        },
        {
          "pieceId": "target",
          "distance": -1
        },
        {
          "pieceId": "car-2",
          "distance": -1
        },
        {
          "pieceId": "car-5",
          "distance": -2
        },
        {
          "pieceId": "car-7",
          "distance": -2
        },
        {
          "pieceId": "car-9",
          "distance": 1
        },
        {
          "pieceId": "car-11",
          "distance": -1
        },
        {
          "pieceId": "car-3",
          "distance": -1
        },
        {
          "pieceId": "car-8",
          "distance": 1
        },
        {
          "pieceId": "car-9",
          "distance": 2
        },
        {
          "pieceId": "car-7",
          "distance": 2
        },
        {
          "pieceId": "car-5",
          "distance": 2
        },
        {
          "pieceId": "target",
          "distance": 3
        },
        {
          "pieceId": "car-5",
          "distance": -2
        },
        {
          "pieceId": "car-7",
          "distance": -2
        },
        {
          "pieceId": "car-9",
          "distance": -1
        },
        {
          "pieceId": "car-8",
          "distance": -1
        },
        {
          "pieceId": "car-3",
          "distance": 2
        },
        {
          "pieceId": "target",
          "distance": 3
        }
      ],
      "visitedStates": 619,
      "depth": 21
    },
    "seed": 23
  },
  {
    "difficulty": "进阶",
    "pieces": [
      {
        "id": "target",
        "x": 0,
        "y": 4,
        "axis": "horizontal",
        "length": 2,
        "color": "white",
        "isTarget": true
      },
      {
        "id": "car-1",
        "x": 0,
        "y": 3,
        "axis": "horizontal",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-2",
        "x": 1,
        "y": 1,
        "axis": "horizontal",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-3",
        "x": 2,
        "y": 3,
        "axis": "vertical",
        "length": 3,
        "color": "green"
      },
      {
        "id": "car-4",
        "x": 4,
        "y": 0,
        "axis": "horizontal",
        "length": 2,
        "color": "yellow"
      },
      {
        "id": "car-5",
        "x": 3,
        "y": 3,
        "axis": "horizontal",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-6",
        "x": 0,
        "y": 0,
        "axis": "vertical",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-7",
        "x": 3,
        "y": 5,
        "axis": "horizontal",
        "length": 3,
        "color": "green"
      },
      {
        "id": "car-8",
        "x": 5,
        "y": 3,
        "axis": "vertical",
        "length": 2,
        "color": "yellow"
      },
      {
        "id": "car-9",
        "x": 5,
        "y": 1,
        "axis": "vertical",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-10",
        "x": 3,
        "y": 0,
        "axis": "vertical",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-11",
        "x": 1,
        "y": 0,
        "axis": "horizontal",
        "length": 2,
        "color": "green"
      }
    ],
    "result": {
      "status": "solved",
      "moves": [
        {
          "pieceId": "car-3",
          "distance": -1
        },
        {
          "pieceId": "car-7",
          "distance": -3
        },
        {
          "pieceId": "car-8",
          "distance": 1
        },
        {
          "pieceId": "car-5",
          "distance": 1
        },
        {
          "pieceId": "car-10",
          "distance": 2
        },
        {
          "pieceId": "car-2",
          "distance": 2
        },
        {
          "pieceId": "car-3",
          "distance": -1
        },
        {
          "pieceId": "target",
          "distance": 3
        },
        {
          "pieceId": "car-3",
          "distance": 1
        },
        {
          "pieceId": "car-2",
          "distance": -2
        },
        {
          "pieceId": "car-4",
          "distance": -1
        },
        {
          "pieceId": "car-9",
          "distance": -1
        },
        {
          "pieceId": "car-10",
          "distance": -1
        },
        {
          "pieceId": "car-5",
          "distance": -1
        },
        {
          "pieceId": "car-8",
          "distance": -2
        },
        {
          "pieceId": "target",
          "distance": 3
        }
      ],
      "visitedStates": 1802,
      "depth": 16
    },
    "seed": 24
  },
  {
    "difficulty": "挑战",
    "pieces": [
      {
        "id": "target",
        "x": 0,
        "y": 3,
        "axis": "horizontal",
        "length": 2,
        "color": "white",
        "isTarget": true
      },
      {
        "id": "car-1",
        "x": 2,
        "y": 3,
        "axis": "vertical",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-2",
        "x": 3,
        "y": 2,
        "axis": "vertical",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-3",
        "x": 4,
        "y": 3,
        "axis": "vertical",
        "length": 3,
        "color": "green"
      },
      {
        "id": "car-4",
        "x": 5,
        "y": 0,
        "axis": "vertical",
        "length": 2,
        "color": "yellow"
      },
      {
        "id": "car-6",
        "x": 3,
        "y": 1,
        "axis": "horizontal",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-8",
        "x": 1,
        "y": 1,
        "axis": "vertical",
        "length": 2,
        "color": "yellow"
      },
      {
        "id": "car-10",
        "x": 0,
        "y": 4,
        "axis": "horizontal",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-11",
        "x": 0,
        "y": 0,
        "axis": "vertical",
        "length": 3,
        "color": "green"
      },
      {
        "id": "car-5",
        "x": 1,
        "y": 0,
        "axis": "horizontal",
        "length": 4,
        "color": "red"
      },
      {
        "id": "car-7",
        "x": 5,
        "y": 3,
        "axis": "vertical",
        "length": 2,
        "color": "green"
      },
      {
        "id": "car-9",
        "x": 1,
        "y": 5,
        "axis": "horizontal",
        "length": 3,
        "color": "red"
      }
    ],
    "result": {
      "status": "solved",
      "moves": [
        {
          "pieceId": "car-1",
          "distance": -2
        },
        {
          "pieceId": "car-3",
          "distance": -1
        },
        {
          "pieceId": "car-10",
          "distance": 2
        },
        {
          "pieceId": "car-7",
          "distance": 1
        },
        {
          "pieceId": "car-4",
          "distance": 2
        },
        {
          "pieceId": "car-6",
          "distance": 1
        },
        {
          "pieceId": "car-2",
          "distance": -1
        },
        {
          "pieceId": "target",
          "distance": 2
        },
        {
          "pieceId": "car-9",
          "distance": 1
        },
        {
          "pieceId": "car-8",
          "distance": 3
        },
        {
          "pieceId": "target",
          "distance": -2
        },
        {
          "pieceId": "car-1",
          "distance": 1
        },
        {
          "pieceId": "car-2",
          "distance": 1
        },
        {
          "pieceId": "car-6",
          "distance": -3
        },
        {
          "pieceId": "car-2",
          "distance": -1
        },
        {
          "pieceId": "car-3",
          "distance": -1
        },
        {
          "pieceId": "car-4",
          "distance": -2
        },
        {
          "pieceId": "car-10",
          "distance": 1
        },
        {
          "pieceId": "car-7",
          "distance": -2
        },
        {
          "pieceId": "car-9",
          "distance": 1
        },
        {
          "pieceId": "car-1",
          "distance": 2
        },
        {
          "pieceId": "target",
          "distance": 1
        },
        {
          "pieceId": "car-11",
          "distance": 1
        },
        {
          "pieceId": "car-5",
          "distance": -1
        },
        {
          "pieceId": "car-3",
          "distance": -1
        },
        {
          "pieceId": "target",
          "distance": 2
        },
        {
          "pieceId": "car-1",
          "distance": -2
        },
        {
          "pieceId": "car-9",
          "distance": -1
        },
        {
          "pieceId": "car-7",
          "distance": 2
        },
        {
          "pieceId": "target",
          "distance": 3
        }
      ],
      "visitedStates": 6205,
      "depth": 30
    },
    "seed": 25
  },
  {
    "difficulty": "挑战",
    "pieces": [
      {
        "id": "target",
        "x": 0,
        "y": 3,
        "axis": "horizontal",
        "length": 2,
        "color": "white",
        "isTarget": true
      },
      {
        "id": "car-2",
        "x": 3,
        "y": 2,
        "axis": "vertical",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-3",
        "x": 4,
        "y": 3,
        "axis": "vertical",
        "length": 3,
        "color": "green"
      },
      {
        "id": "car-4",
        "x": 5,
        "y": 0,
        "axis": "vertical",
        "length": 2,
        "color": "yellow"
      },
      {
        "id": "car-6",
        "x": 3,
        "y": 1,
        "axis": "horizontal",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-7",
        "x": 0,
        "y": 5,
        "axis": "horizontal",
        "length": 3,
        "color": "green"
      },
      {
        "id": "car-8",
        "x": 1,
        "y": 1,
        "axis": "vertical",
        "length": 2,
        "color": "yellow"
      },
      {
        "id": "car-9",
        "x": 5,
        "y": 4,
        "axis": "vertical",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-10",
        "x": 0,
        "y": 4,
        "axis": "horizontal",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-5",
        "x": 1,
        "y": 0,
        "axis": "horizontal",
        "length": 4,
        "color": "red"
      },
      {
        "id": "car-1",
        "x": 0,
        "y": 0,
        "axis": "vertical",
        "length": 3,
        "color": "red"
      },
      {
        "id": "car-11",
        "x": 2,
        "y": 1,
        "axis": "vertical",
        "length": 2,
        "color": "green"
      }
    ],
    "result": {
      "status": "solved",
      "moves": [
        {
          "pieceId": "car-3",
          "distance": -1
        },
        {
          "pieceId": "car-4",
          "distance": 2
        },
        {
          "pieceId": "car-6",
          "distance": 1
        },
        {
          "pieceId": "car-2",
          "distance": -1
        },
        {
          "pieceId": "target",
          "distance": 2
        },
        {
          "pieceId": "car-7",
          "distance": 2
        },
        {
          "pieceId": "car-10",
          "distance": 2
        },
        {
          "pieceId": "car-8",
          "distance": 3
        },
        {
          "pieceId": "target",
          "distance": -2
        },
        {
          "pieceId": "car-2",
          "distance": 1
        },
        {
          "pieceId": "car-11",
          "distance": 1
        },
        {
          "pieceId": "car-6",
          "distance": -3
        },
        {
          "pieceId": "car-2",
          "distance": -1
        },
        {
          "pieceId": "car-3",
          "distance": -1
        },
        {
          "pieceId": "car-4",
          "distance": -2
        },
        {
          "pieceId": "car-9",
          "distance": -2
        },
        {
          "pieceId": "car-7",
          "distance": 1
        },
        {
          "pieceId": "car-10",
          "distance": 1
        },
        {
          "pieceId": "car-11",
          "distance": 2
        },
        {
          "pieceId": "target",
          "distance": 1
        },
        {
          "pieceId": "car-1",
          "distance": 1
        },
        {
          "pieceId": "car-5",
          "distance": -1
        },
        {
          "pieceId": "car-3",
          "distance": -1
        },
        {
          "pieceId": "target",
          "distance": 2
        },
        {
          "pieceId": "car-11",
          "distance": -2
        },
        {
          "pieceId": "car-7",
          "distance": -1
        },
        {
          "pieceId": "car-9",
          "distance": 2
        },
        {
          "pieceId": "target",
          "distance": 3
        }
      ],
      "visitedStates": 6210,
      "depth": 28
    },
    "seed": 26
  },
  {
    "difficulty": "挑战",
    "pieces": [
      {
        "id": "target",
        "x": 0,
        "y": 3,
        "axis": "horizontal",
        "length": 2,
        "color": "white",
        "isTarget": true
      },
      {
        "id": "car-1",
        "x": 2,
        "y": 3,
        "axis": "vertical",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-2",
        "x": 3,
        "y": 2,
        "axis": "vertical",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-3",
        "x": 4,
        "y": 3,
        "axis": "vertical",
        "length": 3,
        "color": "green"
      },
      {
        "id": "car-6",
        "x": 3,
        "y": 1,
        "axis": "horizontal",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-7",
        "x": 0,
        "y": 5,
        "axis": "horizontal",
        "length": 3,
        "color": "green"
      },
      {
        "id": "car-8",
        "x": 1,
        "y": 1,
        "axis": "vertical",
        "length": 2,
        "color": "yellow"
      },
      {
        "id": "car-10",
        "x": 0,
        "y": 4,
        "axis": "horizontal",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-11",
        "x": 0,
        "y": 0,
        "axis": "vertical",
        "length": 3,
        "color": "green"
      },
      {
        "id": "car-5",
        "x": 1,
        "y": 0,
        "axis": "horizontal",
        "length": 4,
        "color": "red"
      },
      {
        "id": "car-4",
        "x": 5,
        "y": 1,
        "axis": "vertical",
        "length": 2,
        "color": "yellow"
      },
      {
        "id": "car-9",
        "x": 5,
        "y": 4,
        "axis": "vertical",
        "length": 2,
        "color": "red"
      }
    ],
    "result": {
      "status": "solved",
      "moves": [
        {
          "pieceId": "car-1",
          "distance": -2
        },
        {
          "pieceId": "car-3",
          "distance": -1
        },
        {
          "pieceId": "car-7",
          "distance": 2
        },
        {
          "pieceId": "car-10",
          "distance": 2
        },
        {
          "pieceId": "car-4",
          "distance": 1
        },
        {
          "pieceId": "car-6",
          "distance": 1
        },
        {
          "pieceId": "car-2",
          "distance": -1
        },
        {
          "pieceId": "target",
          "distance": 2
        },
        {
          "pieceId": "car-8",
          "distance": 3
        },
        {
          "pieceId": "target",
          "distance": -2
        },
        {
          "pieceId": "car-1",
          "distance": 1
        },
        {
          "pieceId": "car-2",
          "distance": 1
        },
        {
          "pieceId": "car-6",
          "distance": -3
        },
        {
          "pieceId": "car-2",
          "distance": -1
        },
        {
          "pieceId": "car-3",
          "distance": -1
        },
        {
          "pieceId": "car-10",
          "distance": 1
        },
        {
          "pieceId": "car-4",
          "distance": -2
        },
        {
          "pieceId": "car-9",
          "distance": -2
        },
        {
          "pieceId": "car-7",
          "distance": 1
        },
        {
          "pieceId": "car-1",
          "distance": 2
        },
        {
          "pieceId": "target",
          "distance": 1
        },
        {
          "pieceId": "car-11",
          "distance": 1
        },
        {
          "pieceId": "car-5",
          "distance": -1
        },
        {
          "pieceId": "car-3",
          "distance": -1
        },
        {
          "pieceId": "target",
          "distance": 2
        },
        {
          "pieceId": "car-1",
          "distance": -2
        },
        {
          "pieceId": "car-7",
          "distance": -1
        },
        {
          "pieceId": "car-9",
          "distance": 2
        },
        {
          "pieceId": "target",
          "distance": 3
        }
      ],
      "visitedStates": 6191,
      "depth": 29
    },
    "seed": 27
  },
  {
    "difficulty": "挑战",
    "pieces": [
      {
        "id": "target",
        "x": 0,
        "y": 3,
        "axis": "horizontal",
        "length": 2,
        "color": "white",
        "isTarget": true
      },
      {
        "id": "car-1",
        "x": 2,
        "y": 3,
        "axis": "vertical",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-3",
        "x": 4,
        "y": 3,
        "axis": "vertical",
        "length": 3,
        "color": "green"
      },
      {
        "id": "car-6",
        "x": 3,
        "y": 1,
        "axis": "horizontal",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-7",
        "x": 0,
        "y": 5,
        "axis": "horizontal",
        "length": 3,
        "color": "green"
      },
      {
        "id": "car-8",
        "x": 1,
        "y": 1,
        "axis": "vertical",
        "length": 2,
        "color": "yellow"
      },
      {
        "id": "car-9",
        "x": 5,
        "y": 4,
        "axis": "vertical",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-10",
        "x": 0,
        "y": 4,
        "axis": "horizontal",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-11",
        "x": 0,
        "y": 0,
        "axis": "vertical",
        "length": 3,
        "color": "green"
      },
      {
        "id": "car-5",
        "x": 1,
        "y": 0,
        "axis": "horizontal",
        "length": 4,
        "color": "red"
      },
      {
        "id": "car-2",
        "x": 5,
        "y": 0,
        "axis": "vertical",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-4",
        "x": 3,
        "y": 4,
        "axis": "vertical",
        "length": 2,
        "color": "yellow"
      }
    ],
    "result": {
      "status": "solved",
      "moves": [
        {
          "pieceId": "car-1",
          "distance": -2
        },
        {
          "pieceId": "car-3",
          "distance": -1
        },
        {
          "pieceId": "car-2",
          "distance": 2
        },
        {
          "pieceId": "car-6",
          "distance": 1
        },
        {
          "pieceId": "car-4",
          "distance": -3
        },
        {
          "pieceId": "target",
          "distance": 2
        },
        {
          "pieceId": "car-7",
          "distance": 2
        },
        {
          "pieceId": "car-10",
          "distance": 2
        },
        {
          "pieceId": "car-8",
          "distance": 3
        },
        {
          "pieceId": "target",
          "distance": -2
        },
        {
          "pieceId": "car-1",
          "distance": 1
        },
        {
          "pieceId": "car-4",
          "distance": 1
        },
        {
          "pieceId": "car-6",
          "distance": -3
        },
        {
          "pieceId": "car-3",
          "distance": -1
        },
        {
          "pieceId": "car-10",
          "distance": 1
        },
        {
          "pieceId": "car-2",
          "distance": -2
        },
        {
          "pieceId": "car-9",
          "distance": -2
        },
        {
          "pieceId": "car-7",
          "distance": 1
        },
        {
          "pieceId": "car-1",
          "distance": 2
        },
        {
          "pieceId": "target",
          "distance": 1
        },
        {
          "pieceId": "car-11",
          "distance": 1
        },
        {
          "pieceId": "car-5",
          "distance": -1
        },
        {
          "pieceId": "car-3",
          "distance": -1
        },
        {
          "pieceId": "car-4",
          "distance": -1
        },
        {
          "pieceId": "target",
          "distance": 2
        },
        {
          "pieceId": "car-1",
          "distance": -2
        },
        {
          "pieceId": "car-7",
          "distance": -1
        },
        {
          "pieceId": "car-9",
          "distance": 2
        },
        {
          "pieceId": "target",
          "distance": 3
        }
      ],
      "visitedStates": 6190,
      "depth": 29
    },
    "seed": 28
  },
  {
    "difficulty": "挑战",
    "pieces": [
      {
        "id": "target",
        "x": 0,
        "y": 3,
        "axis": "horizontal",
        "length": 2,
        "color": "white",
        "isTarget": true
      },
      {
        "id": "car-2",
        "x": 3,
        "y": 2,
        "axis": "vertical",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-3",
        "x": 4,
        "y": 3,
        "axis": "vertical",
        "length": 3,
        "color": "green"
      },
      {
        "id": "car-6",
        "x": 3,
        "y": 1,
        "axis": "horizontal",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-7",
        "x": 0,
        "y": 5,
        "axis": "horizontal",
        "length": 3,
        "color": "green"
      },
      {
        "id": "car-8",
        "x": 1,
        "y": 1,
        "axis": "vertical",
        "length": 2,
        "color": "yellow"
      },
      {
        "id": "car-9",
        "x": 5,
        "y": 4,
        "axis": "vertical",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-10",
        "x": 0,
        "y": 4,
        "axis": "horizontal",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-11",
        "x": 0,
        "y": 0,
        "axis": "vertical",
        "length": 3,
        "color": "green"
      },
      {
        "id": "car-5",
        "x": 1,
        "y": 0,
        "axis": "horizontal",
        "length": 4,
        "color": "red"
      },
      {
        "id": "car-1",
        "x": 2,
        "y": 1,
        "axis": "vertical",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-4",
        "x": 5,
        "y": 2,
        "axis": "vertical",
        "length": 2,
        "color": "yellow"
      }
    ],
    "result": {
      "status": "solved",
      "moves": [
        {
          "pieceId": "car-3",
          "distance": -1
        },
        {
          "pieceId": "car-6",
          "distance": 1
        },
        {
          "pieceId": "car-2",
          "distance": -1
        },
        {
          "pieceId": "target",
          "distance": 2
        },
        {
          "pieceId": "car-7",
          "distance": 2
        },
        {
          "pieceId": "car-10",
          "distance": 2
        },
        {
          "pieceId": "car-8",
          "distance": 3
        },
        {
          "pieceId": "target",
          "distance": -2
        },
        {
          "pieceId": "car-2",
          "distance": 1
        },
        {
          "pieceId": "car-1",
          "distance": 1
        },
        {
          "pieceId": "car-6",
          "distance": -3
        },
        {
          "pieceId": "car-2",
          "distance": -1
        },
        {
          "pieceId": "car-3",
          "distance": -1
        },
        {
          "pieceId": "car-10",
          "distance": 1
        },
        {
          "pieceId": "car-4",
          "distance": -2
        },
        {
          "pieceId": "car-9",
          "distance": -2
        },
        {
          "pieceId": "car-7",
          "distance": 1
        },
        {
          "pieceId": "car-1",
          "distance": 2
        },
        {
          "pieceId": "target",
          "distance": 1
        },
        {
          "pieceId": "car-11",
          "distance": 1
        },
        {
          "pieceId": "car-5",
          "distance": -1
        },
        {
          "pieceId": "car-3",
          "distance": -1
        },
        {
          "pieceId": "target",
          "distance": 2
        },
        {
          "pieceId": "car-1",
          "distance": -2
        },
        {
          "pieceId": "car-7",
          "distance": -1
        },
        {
          "pieceId": "car-9",
          "distance": 2
        },
        {
          "pieceId": "target",
          "distance": 3
        }
      ],
      "visitedStates": 6210,
      "depth": 27
    },
    "seed": 29
  },
  {
    "difficulty": "挑战",
    "pieces": [
      {
        "id": "target",
        "x": 0,
        "y": 3,
        "axis": "horizontal",
        "length": 2,
        "color": "white",
        "isTarget": true
      },
      {
        "id": "car-2",
        "x": 3,
        "y": 2,
        "axis": "vertical",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-3",
        "x": 4,
        "y": 3,
        "axis": "vertical",
        "length": 3,
        "color": "green"
      },
      {
        "id": "car-4",
        "x": 5,
        "y": 0,
        "axis": "vertical",
        "length": 2,
        "color": "yellow"
      },
      {
        "id": "car-6",
        "x": 3,
        "y": 1,
        "axis": "horizontal",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-8",
        "x": 1,
        "y": 1,
        "axis": "vertical",
        "length": 2,
        "color": "yellow"
      },
      {
        "id": "car-9",
        "x": 5,
        "y": 4,
        "axis": "vertical",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-10",
        "x": 0,
        "y": 4,
        "axis": "horizontal",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-11",
        "x": 0,
        "y": 0,
        "axis": "vertical",
        "length": 3,
        "color": "green"
      },
      {
        "id": "car-5",
        "x": 1,
        "y": 0,
        "axis": "horizontal",
        "length": 4,
        "color": "red"
      },
      {
        "id": "car-1",
        "x": 2,
        "y": 2,
        "axis": "vertical",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-7",
        "x": 1,
        "y": 5,
        "axis": "horizontal",
        "length": 3,
        "color": "green"
      }
    ],
    "result": {
      "status": "solved",
      "moves": [
        {
          "pieceId": "car-3",
          "distance": -1
        },
        {
          "pieceId": "car-4",
          "distance": 2
        },
        {
          "pieceId": "car-6",
          "distance": 1
        },
        {
          "pieceId": "car-2",
          "distance": -1
        },
        {
          "pieceId": "car-10",
          "distance": 2
        },
        {
          "pieceId": "car-1",
          "distance": -1
        },
        {
          "pieceId": "target",
          "distance": 2
        },
        {
          "pieceId": "car-7",
          "distance": 1
        },
        {
          "pieceId": "car-8",
          "distance": 3
        },
        {
          "pieceId": "target",
          "distance": -2
        },
        {
          "pieceId": "car-2",
          "distance": 1
        },
        {
          "pieceId": "car-1",
          "distance": 1
        },
        {
          "pieceId": "car-6",
          "distance": -3
        },
        {
          "pieceId": "car-2",
          "distance": -1
        },
        {
          "pieceId": "car-3",
          "distance": -1
        },
        {
          "pieceId": "car-4",
          "distance": -2
        },
        {
          "pieceId": "car-9",
          "distance": -2
        },
        {
          "pieceId": "car-10",
          "distance": 1
        },
        {
          "pieceId": "car-7",
          "distance": 1
        },
        {
          "pieceId": "car-1",
          "distance": 2
        },
        {
          "pieceId": "target",
          "distance": 1
        },
        {
          "pieceId": "car-11",
          "distance": 1
        },
        {
          "pieceId": "car-5",
          "distance": -1
        },
        {
          "pieceId": "car-3",
          "distance": -1
        },
        {
          "pieceId": "target",
          "distance": 2
        },
        {
          "pieceId": "car-1",
          "distance": -2
        },
        {
          "pieceId": "car-7",
          "distance": -1
        },
        {
          "pieceId": "car-9",
          "distance": 2
        },
        {
          "pieceId": "target",
          "distance": 3
        }
      ],
      "visitedStates": 6211,
      "depth": 29
    },
    "seed": 30
  },
  {
    "difficulty": "挑战",
    "pieces": [
      {
        "id": "target",
        "x": 0,
        "y": 3,
        "axis": "horizontal",
        "length": 2,
        "color": "white",
        "isTarget": true
      },
      {
        "id": "car-1",
        "x": 2,
        "y": 3,
        "axis": "vertical",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-2",
        "x": 3,
        "y": 2,
        "axis": "vertical",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-3",
        "x": 4,
        "y": 3,
        "axis": "vertical",
        "length": 3,
        "color": "green"
      },
      {
        "id": "car-6",
        "x": 3,
        "y": 1,
        "axis": "horizontal",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-7",
        "x": 0,
        "y": 5,
        "axis": "horizontal",
        "length": 3,
        "color": "green"
      },
      {
        "id": "car-8",
        "x": 1,
        "y": 1,
        "axis": "vertical",
        "length": 2,
        "color": "yellow"
      },
      {
        "id": "car-9",
        "x": 5,
        "y": 4,
        "axis": "vertical",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-10",
        "x": 0,
        "y": 4,
        "axis": "horizontal",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-11",
        "x": 0,
        "y": 0,
        "axis": "vertical",
        "length": 3,
        "color": "green"
      },
      {
        "id": "car-4",
        "x": 5,
        "y": 2,
        "axis": "vertical",
        "length": 2,
        "color": "yellow"
      },
      {
        "id": "car-5",
        "x": 2,
        "y": 0,
        "axis": "horizontal",
        "length": 4,
        "color": "red"
      }
    ],
    "result": {
      "status": "solved",
      "moves": [
        {
          "pieceId": "car-1",
          "distance": -2
        },
        {
          "pieceId": "car-3",
          "distance": -1
        },
        {
          "pieceId": "car-6",
          "distance": 1
        },
        {
          "pieceId": "car-2",
          "distance": -1
        },
        {
          "pieceId": "target",
          "distance": 2
        },
        {
          "pieceId": "car-7",
          "distance": 2
        },
        {
          "pieceId": "car-10",
          "distance": 2
        },
        {
          "pieceId": "car-8",
          "distance": 3
        },
        {
          "pieceId": "target",
          "distance": -2
        },
        {
          "pieceId": "car-1",
          "distance": 1
        },
        {
          "pieceId": "car-2",
          "distance": 1
        },
        {
          "pieceId": "car-6",
          "distance": -3
        },
        {
          "pieceId": "car-2",
          "distance": -1
        },
        {
          "pieceId": "car-3",
          "distance": -1
        },
        {
          "pieceId": "car-10",
          "distance": 1
        },
        {
          "pieceId": "car-4",
          "distance": -1
        },
        {
          "pieceId": "car-9",
          "distance": -1
        },
        {
          "pieceId": "car-7",
          "distance": 1
        },
        {
          "pieceId": "car-1",
          "distance": 2
        },
        {
          "pieceId": "target",
          "distance": 1
        },
        {
          "pieceId": "car-11",
          "distance": 1
        },
        {
          "pieceId": "car-5",
          "distance": -2
        },
        {
          "pieceId": "car-3",
          "distance": -1
        },
        {
          "pieceId": "target",
          "distance": 2
        },
        {
          "pieceId": "car-1",
          "distance": -2
        },
        {
          "pieceId": "car-7",
          "distance": -1
        },
        {
          "pieceId": "car-9",
          "distance": 1
        },
        {
          "pieceId": "target",
          "distance": 3
        }
      ],
      "visitedStates": 5990,
      "depth": 28
    },
    "seed": 31
  },
  {
    "difficulty": "挑战",
    "pieces": [
      {
        "id": "target",
        "x": 0,
        "y": 3,
        "axis": "horizontal",
        "length": 2,
        "color": "white",
        "isTarget": true
      },
      {
        "id": "car-1",
        "x": 2,
        "y": 3,
        "axis": "vertical",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-2",
        "x": 3,
        "y": 2,
        "axis": "vertical",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-3",
        "x": 4,
        "y": 3,
        "axis": "vertical",
        "length": 3,
        "color": "green"
      },
      {
        "id": "car-4",
        "x": 5,
        "y": 0,
        "axis": "vertical",
        "length": 2,
        "color": "yellow"
      },
      {
        "id": "car-7",
        "x": 0,
        "y": 5,
        "axis": "horizontal",
        "length": 3,
        "color": "green"
      },
      {
        "id": "car-8",
        "x": 1,
        "y": 1,
        "axis": "vertical",
        "length": 2,
        "color": "yellow"
      },
      {
        "id": "car-9",
        "x": 5,
        "y": 4,
        "axis": "vertical",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-11",
        "x": 0,
        "y": 0,
        "axis": "vertical",
        "length": 3,
        "color": "green"
      },
      {
        "id": "car-5",
        "x": 1,
        "y": 0,
        "axis": "horizontal",
        "length": 4,
        "color": "red"
      },
      {
        "id": "car-6",
        "x": 2,
        "y": 1,
        "axis": "horizontal",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-10",
        "x": 0,
        "y": 4,
        "axis": "horizontal",
        "length": 2,
        "color": "blue"
      }
    ],
    "result": {
      "status": "solved",
      "moves": [
        {
          "pieceId": "car-3",
          "distance": -1
        },
        {
          "pieceId": "car-4",
          "distance": 2
        },
        {
          "pieceId": "car-7",
          "distance": 2
        },
        {
          "pieceId": "car-6",
          "distance": 2
        },
        {
          "pieceId": "car-1",
          "distance": -2
        },
        {
          "pieceId": "car-2",
          "distance": -1
        },
        {
          "pieceId": "target",
          "distance": 2
        },
        {
          "pieceId": "car-10",
          "distance": 2
        },
        {
          "pieceId": "car-8",
          "distance": 3
        },
        {
          "pieceId": "target",
          "distance": -2
        },
        {
          "pieceId": "car-1",
          "distance": 1
        },
        {
          "pieceId": "car-2",
          "distance": 1
        },
        {
          "pieceId": "car-6",
          "distance": -3
        },
        {
          "pieceId": "car-2",
          "distance": -1
        },
        {
          "pieceId": "car-3",
          "distance": -1
        },
        {
          "pieceId": "car-4",
          "distance": -2
        },
        {
          "pieceId": "car-9",
          "distance": -2
        },
        {
          "pieceId": "car-7",
          "distance": 1
        },
        {
          "pieceId": "car-10",
          "distance": 1
        },
        {
          "pieceId": "car-1",
          "distance": 2
        },
        {
          "pieceId": "target",
          "distance": 1
        },
        {
          "pieceId": "car-11",
          "distance": 1
        },
        {
          "pieceId": "car-5",
          "distance": -1
        },
        {
          "pieceId": "car-3",
          "distance": -1
        },
        {
          "pieceId": "target",
          "distance": 2
        },
        {
          "pieceId": "car-1",
          "distance": -2
        },
        {
          "pieceId": "car-7",
          "distance": -1
        },
        {
          "pieceId": "car-9",
          "distance": 2
        },
        {
          "pieceId": "target",
          "distance": 3
        }
      ],
      "visitedStates": 6190,
      "depth": 29
    },
    "seed": 32
  },
  {
    "difficulty": "大师",
    "pieces": [
      {
        "id": "target",
        "x": 2,
        "y": 3,
        "axis": "horizontal",
        "length": 2,
        "color": "white",
        "isTarget": true
      },
      {
        "id": "car-1",
        "x": 2,
        "y": 1,
        "axis": "vertical",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-2",
        "x": 3,
        "y": 4,
        "axis": "vertical",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-3",
        "x": 4,
        "y": 2,
        "axis": "vertical",
        "length": 3,
        "color": "green"
      },
      {
        "id": "car-4",
        "x": 5,
        "y": 1,
        "axis": "vertical",
        "length": 2,
        "color": "yellow"
      },
      {
        "id": "car-6",
        "x": 3,
        "y": 1,
        "axis": "horizontal",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-8",
        "x": 1,
        "y": 2,
        "axis": "vertical",
        "length": 2,
        "color": "yellow"
      },
      {
        "id": "car-10",
        "x": 0,
        "y": 4,
        "axis": "horizontal",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-5a",
        "x": 0,
        "y": 0,
        "axis": "horizontal",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-7",
        "x": 5,
        "y": 3,
        "axis": "vertical",
        "length": 2,
        "color": "green"
      },
      {
        "id": "car-9",
        "x": 0,
        "y": 5,
        "axis": "horizontal",
        "length": 3,
        "color": "red"
      },
      {
        "id": "car-11",
        "x": 4,
        "y": 0,
        "axis": "horizontal",
        "length": 2,
        "color": "green"
      },
      {
        "id": "car-5b",
        "x": 0,
        "y": 1,
        "axis": "vertical",
        "length": 3,
        "color": "yellow"
      }
    ],
    "result": {
      "status": "solved",
      "moves": [
        {
          "pieceId": "car-8",
          "distance": -1
        },
        {
          "pieceId": "target",
          "distance": -1
        },
        {
          "pieceId": "car-5a",
          "distance": 1
        },
        {
          "pieceId": "car-7",
          "distance": 1
        },
        {
          "pieceId": "car-4",
          "distance": 1
        },
        {
          "pieceId": "car-6",
          "distance": 1
        },
        {
          "pieceId": "car-2",
          "distance": -4
        },
        {
          "pieceId": "target",
          "distance": 1
        },
        {
          "pieceId": "car-10",
          "distance": 2
        },
        {
          "pieceId": "car-9",
          "distance": 2
        },
        {
          "pieceId": "car-8",
          "distance": 3
        },
        {
          "pieceId": "car-5b",
          "distance": -1
        },
        {
          "pieceId": "target",
          "distance": -2
        },
        {
          "pieceId": "car-1",
          "distance": 1
        },
        {
          "pieceId": "car-2",
          "distance": 2
        },
        {
          "pieceId": "car-6",
          "distance": -3
        },
        {
          "pieceId": "car-2",
          "distance": -1
        },
        {
          "pieceId": "car-3",
          "distance": -1
        },
        {
          "pieceId": "car-4",
          "distance": -1
        },
        {
          "pieceId": "car-10",
          "distance": 1
        },
        {
          "pieceId": "car-7",
          "distance": -1
        },
        {
          "pieceId": "car-9",
          "distance": 1
        },
        {
          "pieceId": "car-1",
          "distance": 2
        },
        {
          "pieceId": "target",
          "distance": 1
        },
        {
          "pieceId": "car-5b",
          "distance": 1
        },
        {
          "pieceId": "car-5a",
          "distance": -1
        },
        {
          "pieceId": "car-11",
          "distance": -2
        },
        {
          "pieceId": "car-3",
          "distance": -1
        },
        {
          "pieceId": "target",
          "distance": 2
        },
        {
          "pieceId": "car-1",
          "distance": -2
        },
        {
          "pieceId": "car-9",
          "distance": -1
        },
        {
          "pieceId": "car-7",
          "distance": 1
        },
        {
          "pieceId": "target",
          "distance": 3
        }
      ],
      "visitedStates": 10083,
      "depth": 33
    },
    "seed": 1
  },
  {
    "difficulty": "大师",
    "pieces": [
      {
        "id": "target",
        "x": 1,
        "y": 3,
        "axis": "horizontal",
        "length": 2,
        "color": "white",
        "isTarget": true
      },
      {
        "id": "car-1",
        "x": 2,
        "y": 4,
        "axis": "vertical",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-2",
        "x": 3,
        "y": 3,
        "axis": "vertical",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-3",
        "x": 4,
        "y": 1,
        "axis": "vertical",
        "length": 3,
        "color": "green"
      },
      {
        "id": "car-4",
        "x": 5,
        "y": 0,
        "axis": "vertical",
        "length": 2,
        "color": "yellow"
      },
      {
        "id": "car-6",
        "x": 2,
        "y": 1,
        "axis": "horizontal",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-8",
        "x": 1,
        "y": 1,
        "axis": "vertical",
        "length": 2,
        "color": "yellow"
      },
      {
        "id": "car-10",
        "x": 4,
        "y": 4,
        "axis": "horizontal",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-5a",
        "x": 1,
        "y": 0,
        "axis": "horizontal",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-7",
        "x": 5,
        "y": 2,
        "axis": "vertical",
        "length": 2,
        "color": "green"
      },
      {
        "id": "car-9",
        "x": 3,
        "y": 5,
        "axis": "horizontal",
        "length": 3,
        "color": "red"
      },
      {
        "id": "car-11",
        "x": 3,
        "y": 0,
        "axis": "horizontal",
        "length": 2,
        "color": "green"
      },
      {
        "id": "car-5b",
        "x": 0,
        "y": 3,
        "axis": "vertical",
        "length": 3,
        "color": "yellow"
      }
    ],
    "result": {
      "status": "solved",
      "moves": [
        {
          "pieceId": "car-2",
          "distance": -1
        },
        {
          "pieceId": "car-5b",
          "distance": -3
        },
        {
          "pieceId": "target",
          "distance": -1
        },
        {
          "pieceId": "car-1",
          "distance": -2
        },
        {
          "pieceId": "car-10",
          "distance": -2
        },
        {
          "pieceId": "car-3",
          "distance": 1
        },
        {
          "pieceId": "car-9",
          "distance": -1
        },
        {
          "pieceId": "car-7",
          "distance": 2
        },
        {
          "pieceId": "car-4",
          "distance": 2
        },
        {
          "pieceId": "car-6",
          "distance": 2
        },
        {
          "pieceId": "car-1",
          "distance": -1
        },
        {
          "pieceId": "car-2",
          "distance": -1
        },
        {
          "pieceId": "target",
          "distance": 2
        },
        {
          "pieceId": "car-8",
          "distance": 3
        },
        {
          "pieceId": "target",
          "distance": -2
        },
        {
          "pieceId": "car-1",
          "distance": 1
        },
        {
          "pieceId": "car-2",
          "distance": 1
        },
        {
          "pieceId": "car-6",
          "distance": -3
        },
        {
          "pieceId": "car-2",
          "distance": -1
        },
        {
          "pieceId": "car-3",
          "distance": -1
        },
        {
          "pieceId": "car-4",
          "distance": -2
        },
        {
          "pieceId": "car-10",
          "distance": 1
        },
        {
          "pieceId": "car-7",
          "distance": -2
        },
        {
          "pieceId": "car-9",
          "distance": 1
        },
        {
          "pieceId": "car-1",
          "distance": 2
        },
        {
          "pieceId": "target",
          "distance": 1
        },
        {
          "pieceId": "car-5b",
          "distance": 1
        },
        {
          "pieceId": "car-5a",
          "distance": -1
        },
        {
          "pieceId": "car-11",
          "distance": -1
        },
        {
          "pieceId": "car-3",
          "distance": -1
        },
        {
          "pieceId": "target",
          "distance": 2
        },
        {
          "pieceId": "car-1",
          "distance": -2
        },
        {
          "pieceId": "car-9",
          "distance": -1
        },
        {
          "pieceId": "car-7",
          "distance": 2
        },
        {
          "pieceId": "target",
          "distance": 3
        }
      ],
      "visitedStates": 10273,
      "depth": 35
    },
    "seed": 1
  },
  {
    "difficulty": "大师",
    "pieces": [
      {
        "id": "target",
        "x": 1,
        "y": 3,
        "axis": "horizontal",
        "length": 2,
        "color": "white",
        "isTarget": true
      },
      {
        "id": "car-1",
        "x": 2,
        "y": 4,
        "axis": "vertical",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-2",
        "x": 3,
        "y": 2,
        "axis": "vertical",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-3",
        "x": 4,
        "y": 2,
        "axis": "vertical",
        "length": 3,
        "color": "green"
      },
      {
        "id": "car-4",
        "x": 5,
        "y": 1,
        "axis": "vertical",
        "length": 2,
        "color": "yellow"
      },
      {
        "id": "car-6",
        "x": 2,
        "y": 1,
        "axis": "horizontal",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-8",
        "x": 1,
        "y": 1,
        "axis": "vertical",
        "length": 2,
        "color": "yellow"
      },
      {
        "id": "car-10",
        "x": 0,
        "y": 4,
        "axis": "horizontal",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-5a",
        "x": 0,
        "y": 0,
        "axis": "horizontal",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-7",
        "x": 5,
        "y": 3,
        "axis": "vertical",
        "length": 2,
        "color": "green"
      },
      {
        "id": "car-9",
        "x": 3,
        "y": 5,
        "axis": "horizontal",
        "length": 3,
        "color": "red"
      },
      {
        "id": "car-11",
        "x": 3,
        "y": 0,
        "axis": "horizontal",
        "length": 2,
        "color": "green"
      },
      {
        "id": "car-5b",
        "x": 0,
        "y": 1,
        "axis": "vertical",
        "length": 3,
        "color": "yellow"
      }
    ],
    "result": {
      "status": "solved",
      "moves": [
        {
          "pieceId": "car-6",
          "distance": 1
        },
        {
          "pieceId": "car-5a",
          "distance": 1
        },
        {
          "pieceId": "car-5b",
          "distance": -1
        },
        {
          "pieceId": "target",
          "distance": -1
        },
        {
          "pieceId": "car-1",
          "distance": -3
        },
        {
          "pieceId": "car-10",
          "distance": 2
        },
        {
          "pieceId": "car-9",
          "distance": -1
        },
        {
          "pieceId": "car-7",
          "distance": 1
        },
        {
          "pieceId": "car-4",
          "distance": 1
        },
        {
          "pieceId": "car-6",
          "distance": 1
        },
        {
          "pieceId": "car-2",
          "distance": -1
        },
        {
          "pieceId": "target",
          "distance": 2
        },
        {
          "pieceId": "car-8",
          "distance": 3
        },
        {
          "pieceId": "target",
          "distance": -2
        },
        {
          "pieceId": "car-1",
          "distance": 1
        },
        {
          "pieceId": "car-2",
          "distance": 1
        },
        {
          "pieceId": "car-6",
          "distance": -3
        },
        {
          "pieceId": "car-2",
          "distance": -1
        },
        {
          "pieceId": "car-3",
          "distance": -1
        },
        {
          "pieceId": "car-4",
          "distance": -2
        },
        {
          "pieceId": "car-10",
          "distance": 1
        },
        {
          "pieceId": "car-7",
          "distance": -2
        },
        {
          "pieceId": "car-9",
          "distance": 1
        },
        {
          "pieceId": "car-1",
          "distance": 2
        },
        {
          "pieceId": "target",
          "distance": 1
        },
        {
          "pieceId": "car-5b",
          "distance": 1
        },
        {
          "pieceId": "car-5a",
          "distance": -1
        },
        {
          "pieceId": "car-11",
          "distance": -1
        },
        {
          "pieceId": "car-3",
          "distance": -1
        },
        {
          "pieceId": "target",
          "distance": 2
        },
        {
          "pieceId": "car-1",
          "distance": -2
        },
        {
          "pieceId": "car-9",
          "distance": -1
        },
        {
          "pieceId": "car-7",
          "distance": 2
        },
        {
          "pieceId": "target",
          "distance": 3
        }
      ],
      "visitedStates": 10273,
      "depth": 34
    },
    "seed": 1
  },
  {
    "difficulty": "大师",
    "pieces": [
      {
        "id": "target",
        "x": 2,
        "y": 3,
        "axis": "horizontal",
        "length": 2,
        "color": "white",
        "isTarget": true
      },
      {
        "id": "car-1",
        "x": 2,
        "y": 1,
        "axis": "vertical",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-2",
        "x": 3,
        "y": 4,
        "axis": "vertical",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-3",
        "x": 4,
        "y": 3,
        "axis": "vertical",
        "length": 3,
        "color": "green"
      },
      {
        "id": "car-4",
        "x": 5,
        "y": 1,
        "axis": "vertical",
        "length": 2,
        "color": "yellow"
      },
      {
        "id": "car-6",
        "x": 3,
        "y": 1,
        "axis": "horizontal",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-8",
        "x": 1,
        "y": 2,
        "axis": "vertical",
        "length": 2,
        "color": "yellow"
      },
      {
        "id": "car-10",
        "x": 1,
        "y": 4,
        "axis": "horizontal",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-5a",
        "x": 1,
        "y": 0,
        "axis": "horizontal",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-7",
        "x": 5,
        "y": 3,
        "axis": "vertical",
        "length": 2,
        "color": "green"
      },
      {
        "id": "car-9",
        "x": 0,
        "y": 5,
        "axis": "horizontal",
        "length": 3,
        "color": "red"
      },
      {
        "id": "car-11",
        "x": 4,
        "y": 0,
        "axis": "horizontal",
        "length": 2,
        "color": "green"
      },
      {
        "id": "car-5b",
        "x": 0,
        "y": 1,
        "axis": "vertical",
        "length": 3,
        "color": "yellow"
      }
    ],
    "result": {
      "status": "solved",
      "moves": [
        {
          "pieceId": "car-3",
          "distance": -1
        },
        {
          "pieceId": "car-8",
          "distance": -1
        },
        {
          "pieceId": "target",
          "distance": -1
        },
        {
          "pieceId": "car-7",
          "distance": 1
        },
        {
          "pieceId": "car-4",
          "distance": 1
        },
        {
          "pieceId": "car-6",
          "distance": 1
        },
        {
          "pieceId": "car-2",
          "distance": -4
        },
        {
          "pieceId": "target",
          "distance": 1
        },
        {
          "pieceId": "car-10",
          "distance": 1
        },
        {
          "pieceId": "car-9",
          "distance": 2
        },
        {
          "pieceId": "car-8",
          "distance": 3
        },
        {
          "pieceId": "car-5b",
          "distance": -1
        },
        {
          "pieceId": "target",
          "distance": -2
        },
        {
          "pieceId": "car-1",
          "distance": 1
        },
        {
          "pieceId": "car-2",
          "distance": 2
        },
        {
          "pieceId": "car-6",
          "distance": -3
        },
        {
          "pieceId": "car-2",
          "distance": -1
        },
        {
          "pieceId": "car-3",
          "distance": -1
        },
        {
          "pieceId": "car-4",
          "distance": -1
        },
        {
          "pieceId": "car-10",
          "distance": 1
        },
        {
          "pieceId": "car-7",
          "distance": -1
        },
        {
          "pieceId": "car-9",
          "distance": 1
        },
        {
          "pieceId": "car-1",
          "distance": 2
        },
        {
          "pieceId": "target",
          "distance": 1
        },
        {
          "pieceId": "car-5b",
          "distance": 1
        },
        {
          "pieceId": "car-5a",
          "distance": -1
        },
        {
          "pieceId": "car-11",
          "distance": -2
        },
        {
          "pieceId": "car-3",
          "distance": -1
        },
        {
          "pieceId": "target",
          "distance": 2
        },
        {
          "pieceId": "car-1",
          "distance": -2
        },
        {
          "pieceId": "car-9",
          "distance": -1
        },
        {
          "pieceId": "car-7",
          "distance": 1
        },
        {
          "pieceId": "target",
          "distance": 3
        }
      ],
      "visitedStates": 10083,
      "depth": 33
    },
    "seed": 1
  },
  {
    "difficulty": "大师",
    "pieces": [
      {
        "id": "target",
        "x": 1,
        "y": 3,
        "axis": "horizontal",
        "length": 2,
        "color": "white",
        "isTarget": true
      },
      {
        "id": "car-1",
        "x": 2,
        "y": 4,
        "axis": "vertical",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-2",
        "x": 3,
        "y": 2,
        "axis": "vertical",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-3",
        "x": 4,
        "y": 0,
        "axis": "vertical",
        "length": 3,
        "color": "green"
      },
      {
        "id": "car-4",
        "x": 5,
        "y": 0,
        "axis": "vertical",
        "length": 2,
        "color": "yellow"
      },
      {
        "id": "car-6",
        "x": 2,
        "y": 1,
        "axis": "horizontal",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-8",
        "x": 1,
        "y": 1,
        "axis": "vertical",
        "length": 2,
        "color": "yellow"
      },
      {
        "id": "car-10",
        "x": 4,
        "y": 4,
        "axis": "horizontal",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-5a",
        "x": 0,
        "y": 0,
        "axis": "horizontal",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-7",
        "x": 5,
        "y": 2,
        "axis": "vertical",
        "length": 2,
        "color": "green"
      },
      {
        "id": "car-9",
        "x": 3,
        "y": 5,
        "axis": "horizontal",
        "length": 3,
        "color": "red"
      },
      {
        "id": "car-11",
        "x": 2,
        "y": 0,
        "axis": "horizontal",
        "length": 2,
        "color": "green"
      },
      {
        "id": "car-5b",
        "x": 0,
        "y": 1,
        "axis": "vertical",
        "length": 3,
        "color": "yellow"
      }
    ],
    "result": {
      "status": "solved",
      "moves": [
        {
          "pieceId": "car-3",
          "distance": 1
        },
        {
          "pieceId": "car-11",
          "distance": 1
        },
        {
          "pieceId": "car-5a",
          "distance": 1
        },
        {
          "pieceId": "car-5b",
          "distance": -1
        },
        {
          "pieceId": "target",
          "distance": -1
        },
        {
          "pieceId": "car-1",
          "distance": -2
        },
        {
          "pieceId": "car-10",
          "distance": -2
        },
        {
          "pieceId": "car-3",
          "distance": 1
        },
        {
          "pieceId": "car-9",
          "distance": -1
        },
        {
          "pieceId": "car-7",
          "distance": 2
        },
        {
          "pieceId": "car-4",
          "distance": 2
        },
        {
          "pieceId": "car-6",
          "distance": 2
        },
        {
          "pieceId": "car-1",
          "distance": -1
        },
        {
          "pieceId": "car-2",
          "distance": -1
        },
        {
          "pieceId": "target",
          "distance": 2
        },
        {
          "pieceId": "car-8",
          "distance": 3
        },
        {
          "pieceId": "target",
          "distance": -2
        },
        {
          "pieceId": "car-1",
          "distance": 1
        },
        {
          "pieceId": "car-2",
          "distance": 1
        },
        {
          "pieceId": "car-6",
          "distance": -3
        },
        {
          "pieceId": "car-2",
          "distance": -1
        },
        {
          "pieceId": "car-3",
          "distance": -1
        },
        {
          "pieceId": "car-4",
          "distance": -2
        },
        {
          "pieceId": "car-10",
          "distance": 1
        },
        {
          "pieceId": "car-7",
          "distance": -2
        },
        {
          "pieceId": "car-9",
          "distance": 1
        },
        {
          "pieceId": "car-1",
          "distance": 2
        },
        {
          "pieceId": "target",
          "distance": 1
        },
        {
          "pieceId": "car-5b",
          "distance": 1
        },
        {
          "pieceId": "car-5a",
          "distance": -1
        },
        {
          "pieceId": "car-11",
          "distance": -1
        },
        {
          "pieceId": "car-3",
          "distance": -1
        },
        {
          "pieceId": "target",
          "distance": 2
        },
        {
          "pieceId": "car-1",
          "distance": -2
        },
        {
          "pieceId": "car-9",
          "distance": -1
        },
        {
          "pieceId": "car-7",
          "distance": 2
        },
        {
          "pieceId": "target",
          "distance": 3
        }
      ],
      "visitedStates": 10273,
      "depth": 37
    },
    "seed": 1
  },
  {
    "difficulty": "大师",
    "pieces": [
      {
        "id": "target",
        "x": 2,
        "y": 3,
        "axis": "horizontal",
        "length": 2,
        "color": "white",
        "isTarget": true
      },
      {
        "id": "car-1",
        "x": 2,
        "y": 0,
        "axis": "vertical",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-2",
        "x": 3,
        "y": 4,
        "axis": "vertical",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-3",
        "x": 4,
        "y": 2,
        "axis": "vertical",
        "length": 3,
        "color": "green"
      },
      {
        "id": "car-4",
        "x": 5,
        "y": 1,
        "axis": "vertical",
        "length": 2,
        "color": "yellow"
      },
      {
        "id": "car-6",
        "x": 3,
        "y": 1,
        "axis": "horizontal",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-8",
        "x": 1,
        "y": 2,
        "axis": "vertical",
        "length": 2,
        "color": "yellow"
      },
      {
        "id": "car-10",
        "x": 1,
        "y": 4,
        "axis": "horizontal",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-5a",
        "x": 0,
        "y": 0,
        "axis": "horizontal",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-7",
        "x": 5,
        "y": 3,
        "axis": "vertical",
        "length": 2,
        "color": "green"
      },
      {
        "id": "car-9",
        "x": 0,
        "y": 5,
        "axis": "horizontal",
        "length": 3,
        "color": "red"
      },
      {
        "id": "car-11",
        "x": 4,
        "y": 0,
        "axis": "horizontal",
        "length": 2,
        "color": "green"
      },
      {
        "id": "car-5b",
        "x": 0,
        "y": 2,
        "axis": "vertical",
        "length": 3,
        "color": "yellow"
      }
    ],
    "result": {
      "status": "solved",
      "moves": [
        {
          "pieceId": "car-1",
          "distance": 1
        },
        {
          "pieceId": "car-8",
          "distance": -1
        },
        {
          "pieceId": "target",
          "distance": -1
        },
        {
          "pieceId": "car-5a",
          "distance": 1
        },
        {
          "pieceId": "car-7",
          "distance": 1
        },
        {
          "pieceId": "car-4",
          "distance": 1
        },
        {
          "pieceId": "car-6",
          "distance": 1
        },
        {
          "pieceId": "car-2",
          "distance": -4
        },
        {
          "pieceId": "target",
          "distance": 1
        },
        {
          "pieceId": "car-10",
          "distance": 1
        },
        {
          "pieceId": "car-9",
          "distance": 2
        },
        {
          "pieceId": "car-8",
          "distance": 3
        },
        {
          "pieceId": "car-5b",
          "distance": -2
        },
        {
          "pieceId": "target",
          "distance": -2
        },
        {
          "pieceId": "car-1",
          "distance": 1
        },
        {
          "pieceId": "car-2",
          "distance": 2
        },
        {
          "pieceId": "car-6",
          "distance": -3
        },
        {
          "pieceId": "car-2",
          "distance": -1
        },
        {
          "pieceId": "car-3",
          "distance": -1
        },
        {
          "pieceId": "car-4",
          "distance": -1
        },
        {
          "pieceId": "car-10",
          "distance": 1
        },
        {
          "pieceId": "car-7",
          "distance": -1
        },
        {
          "pieceId": "car-9",
          "distance": 1
        },
        {
          "pieceId": "car-1",
          "distance": 2
        },
        {
          "pieceId": "target",
          "distance": 1
        },
        {
          "pieceId": "car-5b",
          "distance": 1
        },
        {
          "pieceId": "car-5a",
          "distance": -1
        },
        {
          "pieceId": "car-11",
          "distance": -2
        },
        {
          "pieceId": "car-3",
          "distance": -1
        },
        {
          "pieceId": "target",
          "distance": 2
        },
        {
          "pieceId": "car-1",
          "distance": -2
        },
        {
          "pieceId": "car-9",
          "distance": -1
        },
        {
          "pieceId": "car-7",
          "distance": 1
        },
        {
          "pieceId": "target",
          "distance": 3
        }
      ],
      "visitedStates": 10083,
      "depth": 34
    },
    "seed": 1
  },
  {
    "difficulty": "大师",
    "pieces": [
      {
        "id": "target",
        "x": 2,
        "y": 3,
        "axis": "horizontal",
        "length": 2,
        "color": "white",
        "isTarget": true
      },
      {
        "id": "car-1",
        "x": 2,
        "y": 1,
        "axis": "vertical",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-2",
        "x": 3,
        "y": 4,
        "axis": "vertical",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-3",
        "x": 4,
        "y": 3,
        "axis": "vertical",
        "length": 3,
        "color": "green"
      },
      {
        "id": "car-4",
        "x": 5,
        "y": 1,
        "axis": "vertical",
        "length": 2,
        "color": "yellow"
      },
      {
        "id": "car-6",
        "x": 3,
        "y": 1,
        "axis": "horizontal",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-8",
        "x": 1,
        "y": 2,
        "axis": "vertical",
        "length": 2,
        "color": "yellow"
      },
      {
        "id": "car-10",
        "x": 1,
        "y": 4,
        "axis": "horizontal",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-5a",
        "x": 0,
        "y": 0,
        "axis": "horizontal",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-7",
        "x": 5,
        "y": 4,
        "axis": "vertical",
        "length": 2,
        "color": "green"
      },
      {
        "id": "car-9",
        "x": 0,
        "y": 5,
        "axis": "horizontal",
        "length": 3,
        "color": "red"
      },
      {
        "id": "car-11",
        "x": 4,
        "y": 0,
        "axis": "horizontal",
        "length": 2,
        "color": "green"
      },
      {
        "id": "car-5b",
        "x": 0,
        "y": 2,
        "axis": "vertical",
        "length": 3,
        "color": "yellow"
      }
    ],
    "result": {
      "status": "solved",
      "moves": [
        {
          "pieceId": "car-3",
          "distance": -1
        },
        {
          "pieceId": "car-4",
          "distance": 1
        },
        {
          "pieceId": "car-6",
          "distance": 1
        },
        {
          "pieceId": "car-8",
          "distance": -1
        },
        {
          "pieceId": "target",
          "distance": -1
        },
        {
          "pieceId": "car-2",
          "distance": -4
        },
        {
          "pieceId": "target",
          "distance": 1
        },
        {
          "pieceId": "car-10",
          "distance": 1
        },
        {
          "pieceId": "car-5a",
          "distance": 1
        },
        {
          "pieceId": "car-9",
          "distance": 2
        },
        {
          "pieceId": "car-8",
          "distance": 3
        },
        {
          "pieceId": "car-5b",
          "distance": -2
        },
        {
          "pieceId": "target",
          "distance": -2
        },
        {
          "pieceId": "car-1",
          "distance": 1
        },
        {
          "pieceId": "car-2",
          "distance": 2
        },
        {
          "pieceId": "car-6",
          "distance": -3
        },
        {
          "pieceId": "car-2",
          "distance": -1
        },
        {
          "pieceId": "car-3",
          "distance": -1
        },
        {
          "pieceId": "car-4",
          "distance": -1
        },
        {
          "pieceId": "car-10",
          "distance": 1
        },
        {
          "pieceId": "car-7",
          "distance": -1
        },
        {
          "pieceId": "car-9",
          "distance": 1
        },
        {
          "pieceId": "car-1",
          "distance": 2
        },
        {
          "pieceId": "target",
          "distance": 1
        },
        {
          "pieceId": "car-5b",
          "distance": 1
        },
        {
          "pieceId": "car-5a",
          "distance": -1
        },
        {
          "pieceId": "car-11",
          "distance": -2
        },
        {
          "pieceId": "car-3",
          "distance": -1
        },
        {
          "pieceId": "target",
          "distance": 2
        },
        {
          "pieceId": "car-1",
          "distance": -2
        },
        {
          "pieceId": "car-9",
          "distance": -1
        },
        {
          "pieceId": "car-7",
          "distance": 1
        },
        {
          "pieceId": "target",
          "distance": 3
        }
      ],
      "visitedStates": 10083,
      "depth": 33
    },
    "seed": 1
  },
  {
    "difficulty": "大师",
    "pieces": [
      {
        "id": "target",
        "x": 1,
        "y": 3,
        "axis": "horizontal",
        "length": 2,
        "color": "white",
        "isTarget": true
      },
      {
        "id": "car-1",
        "x": 2,
        "y": 4,
        "axis": "vertical",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-2",
        "x": 3,
        "y": 3,
        "axis": "vertical",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-3",
        "x": 4,
        "y": 2,
        "axis": "vertical",
        "length": 3,
        "color": "green"
      },
      {
        "id": "car-4",
        "x": 5,
        "y": 1,
        "axis": "vertical",
        "length": 2,
        "color": "yellow"
      },
      {
        "id": "car-6",
        "x": 2,
        "y": 1,
        "axis": "horizontal",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-8",
        "x": 1,
        "y": 1,
        "axis": "vertical",
        "length": 2,
        "color": "yellow"
      },
      {
        "id": "car-10",
        "x": 0,
        "y": 4,
        "axis": "horizontal",
        "length": 2,
        "color": "blue"
      },
      {
        "id": "car-5a",
        "x": 1,
        "y": 0,
        "axis": "horizontal",
        "length": 2,
        "color": "red"
      },
      {
        "id": "car-7",
        "x": 5,
        "y": 3,
        "axis": "vertical",
        "length": 2,
        "color": "green"
      },
      {
        "id": "car-9",
        "x": 3,
        "y": 5,
        "axis": "horizontal",
        "length": 3,
        "color": "red"
      },
      {
        "id": "car-11",
        "x": 4,
        "y": 0,
        "axis": "horizontal",
        "length": 2,
        "color": "green"
      },
      {
        "id": "car-5b",
        "x": 0,
        "y": 1,
        "axis": "vertical",
        "length": 3,
        "color": "yellow"
      }
    ],
    "result": {
      "status": "solved",
      "moves": [
        {
          "pieceId": "car-6",
          "distance": 1
        },
        {
          "pieceId": "car-5b",
          "distance": -1
        },
        {
          "pieceId": "target",
          "distance": -1
        },
        {
          "pieceId": "car-1",
          "distance": -3
        },
        {
          "pieceId": "car-9",
          "distance": -1
        },
        {
          "pieceId": "car-7",
          "distance": 1
        },
        {
          "pieceId": "car-4",
          "distance": 1
        },
        {
          "pieceId": "car-6",
          "distance": 1
        },
        {
          "pieceId": "car-2",
          "distance": -3
        },
        {
          "pieceId": "target",
          "distance": 2
        },
        {
          "pieceId": "car-10",
          "distance": 2
        },
        {
          "pieceId": "car-8",
          "distance": 3
        },
        {
          "pieceId": "target",
          "distance": -2
        },
        {
          "pieceId": "car-1",
          "distance": 1
        },
        {
          "pieceId": "car-2",
          "distance": 2
        },
        {
          "pieceId": "car-6",
          "distance": -3
        },
        {
          "pieceId": "car-2",
          "distance": -1
        },
        {
          "pieceId": "car-3",
          "distance": -1
        },
        {
          "pieceId": "car-4",
          "distance": -1
        },
        {
          "pieceId": "car-10",
          "distance": 1
        },
        {
          "pieceId": "car-7",
          "distance": -1
        },
        {
          "pieceId": "car-9",
          "distance": 1
        },
        {
          "pieceId": "car-1",
          "distance": 2
        },
        {
          "pieceId": "target",
          "distance": 1
        },
        {
          "pieceId": "car-5b",
          "distance": 1
        },
        {
          "pieceId": "car-5a",
          "distance": -1
        },
        {
          "pieceId": "car-11",
          "distance": -2
        },
        {
          "pieceId": "car-3",
          "distance": -1
        },
        {
          "pieceId": "target",
          "distance": 2
        },
        {
          "pieceId": "car-1",
          "distance": -2
        },
        {
          "pieceId": "car-9",
          "distance": -1
        },
        {
          "pieceId": "car-7",
          "distance": 1
        },
        {
          "pieceId": "target",
          "distance": 3
        }
      ],
      "visitedStates": 10273,
      "depth": 33
    },
    "seed": 1
  }
]
