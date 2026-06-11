import { LevelDef } from '../game/types';

/**
 * 50 path-based sliding-arrow levels with a monotonic difficulty curve.
 * Grid sizes grow 5x5 -> 6x6 -> 7x7 -> 8x8 -> 9x9 -> 10x10 with rising
 * arrow counts; every 3rd level uses a perimeter-tracing snake for visual
 * variety. Every cell is covered exactly once, no single-cell snakes, and
 * the offline solver verified each level before this file was emitted.
 */
export const LEVELS: import("../game/types").LevelDef[] = [
  {
    "id": 1,
    "size": 5,
    "maxHearts": 4,
    "name": "Level 1",
    "arrows": [
      {
        "id": "a1",
        "direction": "down",
        "path": [
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 4,
            "col": 4
          }
        ]
      },
      {
        "id": "a2",
        "direction": "right",
        "path": [
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 0,
            "col": 3
          }
        ]
      },
      {
        "id": "a3",
        "direction": "down",
        "path": [
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 3,
            "col": 1
          }
        ]
      },
      {
        "id": "a4",
        "direction": "left",
        "path": [
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 4,
            "col": 0
          }
        ]
      }
    ]
  },
  {
    "id": 2,
    "size": 5,
    "maxHearts": 4,
    "name": "Level 2",
    "arrows": [
      {
        "id": "a1",
        "direction": "up",
        "path": [
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 0,
            "col": 4
          }
        ]
      },
      {
        "id": "a2",
        "direction": "up",
        "path": [
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 2,
            "col": 3
          }
        ]
      },
      {
        "id": "a3",
        "direction": "left",
        "path": [
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 4,
            "col": 0
          }
        ]
      },
      {
        "id": "a4",
        "direction": "down",
        "path": [
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 1,
            "col": 2
          }
        ]
      }
    ]
  },
  {
    "id": 3,
    "size": 5,
    "maxHearts": 4,
    "name": "Level 3",
    "arrows": [
      {
        "id": "a1",
        "direction": "left",
        "path": [
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 4,
            "col": 1
          }
        ]
      },
      {
        "id": "a2",
        "direction": "right",
        "path": [
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 1,
            "col": 3
          }
        ]
      },
      {
        "id": "a3",
        "direction": "left",
        "path": [
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 3,
            "col": 1
          }
        ]
      },
      {
        "id": "a4",
        "direction": "down",
        "path": [
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 2,
            "col": 1
          }
        ]
      },
      {
        "id": "a5",
        "direction": "down",
        "path": [
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 4,
            "col": 0
          }
        ]
      }
    ]
  },
  {
    "id": 4,
    "size": 5,
    "maxHearts": 4,
    "name": "Level 4",
    "arrows": [
      {
        "id": "a1",
        "direction": "up",
        "path": [
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 3,
            "col": 4
          }
        ]
      },
      {
        "id": "a2",
        "direction": "up",
        "path": [
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 1,
            "col": 4
          }
        ]
      },
      {
        "id": "a3",
        "direction": "down",
        "path": [
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 1,
            "col": 0
          }
        ]
      },
      {
        "id": "a4",
        "direction": "down",
        "path": [
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 4,
            "col": 0
          }
        ]
      },
      {
        "id": "a5",
        "direction": "down",
        "path": [
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 2,
            "col": 2
          }
        ]
      }
    ]
  },
  {
    "id": 5,
    "size": 5,
    "maxHearts": 4,
    "name": "Level 5",
    "arrows": [
      {
        "id": "a1",
        "direction": "left",
        "path": [
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 3,
            "col": 3
          }
        ]
      },
      {
        "id": "a2",
        "direction": "right",
        "path": [
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 0,
            "col": 2
          }
        ]
      },
      {
        "id": "a3",
        "direction": "left",
        "path": [
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 2,
            "col": 2
          }
        ]
      },
      {
        "id": "a4",
        "direction": "right",
        "path": [
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 0,
            "col": 4
          }
        ]
      },
      {
        "id": "a5",
        "direction": "up",
        "path": [
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 3,
            "col": 0
          }
        ]
      },
      {
        "id": "a6",
        "direction": "left",
        "path": [
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 2,
            "col": 0
          }
        ]
      }
    ]
  },
  {
    "id": 6,
    "size": 5,
    "maxHearts": 4,
    "name": "Level 6",
    "arrows": [
      {
        "id": "a1",
        "direction": "left",
        "path": [
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 4,
            "col": 1
          }
        ]
      },
      {
        "id": "a2",
        "direction": "down",
        "path": [
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 2,
            "col": 0
          }
        ]
      },
      {
        "id": "a3",
        "direction": "right",
        "path": [
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 1,
            "col": 3
          }
        ]
      },
      {
        "id": "a4",
        "direction": "down",
        "path": [
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 3,
            "col": 3
          }
        ]
      },
      {
        "id": "a5",
        "direction": "down",
        "path": [
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 4,
            "col": 0
          }
        ]
      },
      {
        "id": "a6",
        "direction": "right",
        "path": [
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 3,
            "col": 2
          }
        ]
      }
    ]
  },
  {
    "id": 7,
    "size": 6,
    "maxHearts": 4,
    "name": "Level 7",
    "arrows": [
      {
        "id": "a1",
        "direction": "down",
        "path": [
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 3,
            "col": 0
          }
        ]
      },
      {
        "id": "a2",
        "direction": "left",
        "path": [
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 5,
            "col": 3
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 5,
            "col": 0
          }
        ]
      },
      {
        "id": "a3",
        "direction": "up",
        "path": [
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 0,
            "col": 0
          }
        ]
      },
      {
        "id": "a4",
        "direction": "up",
        "path": [
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 0,
            "col": 5
          }
        ]
      },
      {
        "id": "a5",
        "direction": "right",
        "path": [
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 3,
            "col": 3
          }
        ]
      }
    ]
  },
  {
    "id": 8,
    "size": 6,
    "maxHearts": 4,
    "name": "Level 8",
    "arrows": [
      {
        "id": "a1",
        "direction": "right",
        "path": [
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 0,
            "col": 1
          }
        ]
      },
      {
        "id": "a2",
        "direction": "up",
        "path": [
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 5,
            "col": 0
          },
          {
            "row": 2,
            "col": 0
          }
        ]
      },
      {
        "id": "a3",
        "direction": "down",
        "path": [
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 4,
            "col": 5
          }
        ]
      },
      {
        "id": "a4",
        "direction": "down",
        "path": [
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 3,
            "col": 1
          }
        ]
      },
      {
        "id": "a5",
        "direction": "down",
        "path": [
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 0,
            "col": 5
          },
          {
            "row": 2,
            "col": 5
          }
        ]
      },
      {
        "id": "a6",
        "direction": "right",
        "path": [
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 5,
            "col": 5
          }
        ]
      }
    ]
  },
  {
    "id": 9,
    "size": 6,
    "maxHearts": 4,
    "name": "Level 9",
    "arrows": [
      {
        "id": "a1",
        "direction": "left",
        "path": [
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 0,
            "col": 5
          },
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 5,
            "col": 1
          }
        ]
      },
      {
        "id": "a2",
        "direction": "down",
        "path": [
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 3,
            "col": 4
          }
        ]
      },
      {
        "id": "a3",
        "direction": "down",
        "path": [
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 3,
            "col": 1
          }
        ]
      },
      {
        "id": "a4",
        "direction": "down",
        "path": [
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 3,
            "col": 0
          }
        ]
      },
      {
        "id": "a5",
        "direction": "down",
        "path": [
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 5,
            "col": 0
          }
        ]
      },
      {
        "id": "a6",
        "direction": "right",
        "path": [
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 4,
            "col": 4
          }
        ]
      }
    ]
  },
  {
    "id": 10,
    "size": 6,
    "maxHearts": 4,
    "name": "Level 10",
    "arrows": [
      {
        "id": "a1",
        "direction": "up",
        "path": [
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 2,
            "col": 3
          }
        ]
      },
      {
        "id": "a2",
        "direction": "down",
        "path": [
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 0,
            "col": 5
          },
          {
            "row": 4,
            "col": 5
          }
        ]
      },
      {
        "id": "a3",
        "direction": "up",
        "path": [
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 1,
            "col": 2
          }
        ]
      },
      {
        "id": "a4",
        "direction": "down",
        "path": [
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 5,
            "col": 0
          }
        ]
      },
      {
        "id": "a5",
        "direction": "down",
        "path": [
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 5,
            "col": 3
          }
        ]
      },
      {
        "id": "a6",
        "direction": "left",
        "path": [
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 0,
            "col": 1
          }
        ]
      },
      {
        "id": "a7",
        "direction": "up",
        "path": [
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 0,
            "col": 0
          }
        ]
      }
    ]
  },
  {
    "id": 11,
    "size": 6,
    "maxHearts": 4,
    "name": "Level 11",
    "arrows": [
      {
        "id": "a1",
        "direction": "down",
        "path": [
          {
            "row": 5,
            "col": 0
          },
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 5,
            "col": 2
          }
        ]
      },
      {
        "id": "a2",
        "direction": "right",
        "path": [
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 0,
            "col": 3
          }
        ]
      },
      {
        "id": "a3",
        "direction": "left",
        "path": [
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 3,
            "col": 3
          }
        ]
      },
      {
        "id": "a4",
        "direction": "right",
        "path": [
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 2,
            "col": 5
          },
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 0,
            "col": 5
          }
        ]
      },
      {
        "id": "a5",
        "direction": "down",
        "path": [
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 2,
            "col": 0
          }
        ]
      },
      {
        "id": "a6",
        "direction": "left",
        "path": [
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 5,
            "col": 3
          }
        ]
      },
      {
        "id": "a7",
        "direction": "down",
        "path": [
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 4,
            "col": 0
          }
        ]
      }
    ]
  },
  {
    "id": 12,
    "size": 6,
    "maxHearts": 4,
    "name": "Level 12",
    "arrows": [
      {
        "id": "a1",
        "direction": "left",
        "path": [
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 0,
            "col": 5
          },
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 5,
            "col": 1
          }
        ]
      },
      {
        "id": "a2",
        "direction": "left",
        "path": [
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 1,
            "col": 1
          }
        ]
      },
      {
        "id": "a3",
        "direction": "down",
        "path": [
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 3,
            "col": 1
          }
        ]
      },
      {
        "id": "a4",
        "direction": "down",
        "path": [
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 5,
            "col": 0
          }
        ]
      },
      {
        "id": "a5",
        "direction": "down",
        "path": [
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 4,
            "col": 4
          }
        ]
      },
      {
        "id": "a6",
        "direction": "down",
        "path": [
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 2,
            "col": 3
          }
        ]
      },
      {
        "id": "a7",
        "direction": "up",
        "path": [
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 1,
            "col": 0
          }
        ]
      },
      {
        "id": "a8",
        "direction": "down",
        "path": [
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 4,
            "col": 3
          }
        ]
      }
    ]
  },
  {
    "id": 13,
    "size": 6,
    "maxHearts": 4,
    "name": "Level 13",
    "arrows": [
      {
        "id": "a1",
        "direction": "up",
        "path": [
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 0,
            "col": 2
          }
        ]
      },
      {
        "id": "a2",
        "direction": "up",
        "path": [
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 2,
            "col": 5
          }
        ]
      },
      {
        "id": "a3",
        "direction": "right",
        "path": [
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 5,
            "col": 0
          },
          {
            "row": 5,
            "col": 1
          }
        ]
      },
      {
        "id": "a4",
        "direction": "up",
        "path": [
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 0,
            "col": 3
          }
        ]
      },
      {
        "id": "a5",
        "direction": "left",
        "path": [
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 0,
            "col": 5
          },
          {
            "row": 0,
            "col": 4
          }
        ]
      },
      {
        "id": "a6",
        "direction": "right",
        "path": [
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 2,
            "col": 4
          }
        ]
      },
      {
        "id": "a7",
        "direction": "right",
        "path": [
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 5,
            "col": 3
          }
        ]
      },
      {
        "id": "a8",
        "direction": "up",
        "path": [
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 3,
            "col": 3
          }
        ]
      }
    ]
  },
  {
    "id": 14,
    "size": 6,
    "maxHearts": 4,
    "name": "Level 14",
    "arrows": [
      {
        "id": "a1",
        "direction": "left",
        "path": [
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 0,
            "col": 1
          }
        ]
      },
      {
        "id": "a2",
        "direction": "left",
        "path": [
          {
            "row": 2,
            "col": 5
          },
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 3,
            "col": 4
          }
        ]
      },
      {
        "id": "a3",
        "direction": "right",
        "path": [
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 5,
            "col": 3
          }
        ]
      },
      {
        "id": "a4",
        "direction": "right",
        "path": [
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 4,
            "col": 5
          }
        ]
      },
      {
        "id": "a5",
        "direction": "right",
        "path": [
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 2,
            "col": 4
          }
        ]
      },
      {
        "id": "a6",
        "direction": "up",
        "path": [
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 0,
            "col": 4
          }
        ]
      },
      {
        "id": "a7",
        "direction": "up",
        "path": [
          {
            "row": 5,
            "col": 0
          },
          {
            "row": 0,
            "col": 0
          }
        ]
      },
      {
        "id": "a8",
        "direction": "up",
        "path": [
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 3,
            "col": 2
          }
        ]
      },
      {
        "id": "a9",
        "direction": "up",
        "path": [
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 0,
            "col": 5
          }
        ]
      }
    ]
  },
  {
    "id": 15,
    "size": 6,
    "maxHearts": 4,
    "name": "Level 15",
    "arrows": [
      {
        "id": "a1",
        "direction": "left",
        "path": [
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 0,
            "col": 5
          },
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 5,
            "col": 1
          }
        ]
      },
      {
        "id": "a2",
        "direction": "down",
        "path": [
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 3,
            "col": 4
          }
        ]
      },
      {
        "id": "a3",
        "direction": "up",
        "path": [
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 1,
            "col": 0
          }
        ]
      },
      {
        "id": "a4",
        "direction": "left",
        "path": [
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 4,
            "col": 3
          }
        ]
      },
      {
        "id": "a5",
        "direction": "left",
        "path": [
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 3,
            "col": 1
          }
        ]
      },
      {
        "id": "a6",
        "direction": "up",
        "path": [
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 2,
            "col": 3
          }
        ]
      },
      {
        "id": "a7",
        "direction": "down",
        "path": [
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 2,
            "col": 1
          }
        ]
      },
      {
        "id": "a8",
        "direction": "left",
        "path": [
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 1,
            "col": 2
          }
        ]
      },
      {
        "id": "a9",
        "direction": "down",
        "path": [
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 5,
            "col": 0
          }
        ]
      }
    ]
  },
  {
    "id": 16,
    "size": 6,
    "maxHearts": 4,
    "name": "Level 16",
    "arrows": [
      {
        "id": "a1",
        "direction": "up",
        "path": [
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 3,
            "col": 0
          }
        ]
      },
      {
        "id": "a2",
        "direction": "up",
        "path": [
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 0,
            "col": 5
          }
        ]
      },
      {
        "id": "a3",
        "direction": "left",
        "path": [
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 5,
            "col": 0
          }
        ]
      },
      {
        "id": "a4",
        "direction": "up",
        "path": [
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 1,
            "col": 0
          }
        ]
      },
      {
        "id": "a5",
        "direction": "left",
        "path": [
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 3,
            "col": 1
          }
        ]
      },
      {
        "id": "a6",
        "direction": "up",
        "path": [
          {
            "row": 5,
            "col": 3
          },
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 3,
            "col": 4
          }
        ]
      },
      {
        "id": "a7",
        "direction": "left",
        "path": [
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 0,
            "col": 0
          }
        ]
      },
      {
        "id": "a8",
        "direction": "down",
        "path": [
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 1,
            "col": 2
          }
        ]
      },
      {
        "id": "a9",
        "direction": "down",
        "path": [
          {
            "row": 2,
            "col": 5
          },
          {
            "row": 5,
            "col": 5
          }
        ]
      },
      {
        "id": "a10",
        "direction": "right",
        "path": [
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 2,
            "col": 4
          }
        ]
      }
    ]
  },
  {
    "id": 17,
    "size": 7,
    "maxHearts": 4,
    "name": "Level 17",
    "arrows": [
      {
        "id": "a1",
        "direction": "down",
        "path": [
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 5,
            "col": 0
          },
          {
            "row": 6,
            "col": 0
          }
        ]
      },
      {
        "id": "a2",
        "direction": "down",
        "path": [
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 4,
            "col": 2
          }
        ]
      },
      {
        "id": "a3",
        "direction": "right",
        "path": [
          {
            "row": 0,
            "col": 6
          },
          {
            "row": 1,
            "col": 6
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 0,
            "col": 5
          }
        ]
      },
      {
        "id": "a4",
        "direction": "up",
        "path": [
          {
            "row": 4,
            "col": 6
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 2,
            "col": 5
          },
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 3,
            "col": 6
          },
          {
            "row": 2,
            "col": 6
          }
        ]
      },
      {
        "id": "a5",
        "direction": "down",
        "path": [
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 1,
            "col": 0
          }
        ]
      },
      {
        "id": "a6",
        "direction": "left",
        "path": [
          {
            "row": 5,
            "col": 6
          },
          {
            "row": 6,
            "col": 6
          },
          {
            "row": 6,
            "col": 5
          },
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 6,
            "col": 4
          },
          {
            "row": 6,
            "col": 3
          },
          {
            "row": 5,
            "col": 3
          },
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 6,
            "col": 2
          },
          {
            "row": 6,
            "col": 1
          }
        ]
      },
      {
        "id": "a7",
        "direction": "up",
        "path": [
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 0,
            "col": 3
          }
        ]
      }
    ]
  },
  {
    "id": 18,
    "size": 7,
    "maxHearts": 4,
    "name": "Level 18",
    "arrows": [
      {
        "id": "a1",
        "direction": "left",
        "path": [
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 0,
            "col": 6
          },
          {
            "row": 6,
            "col": 6
          },
          {
            "row": 6,
            "col": 1
          }
        ]
      },
      {
        "id": "a2",
        "direction": "down",
        "path": [
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 5,
            "col": 0
          },
          {
            "row": 6,
            "col": 0
          }
        ]
      },
      {
        "id": "a3",
        "direction": "right",
        "path": [
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 5,
            "col": 4
          }
        ]
      },
      {
        "id": "a4",
        "direction": "down",
        "path": [
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 2,
            "col": 0
          }
        ]
      },
      {
        "id": "a5",
        "direction": "up",
        "path": [
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 2,
            "col": 5
          }
        ]
      },
      {
        "id": "a6",
        "direction": "right",
        "path": [
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 1,
            "col": 5
          }
        ]
      },
      {
        "id": "a7",
        "direction": "down",
        "path": [
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 4,
            "col": 5
          },
          {
            "row": 5,
            "col": 5
          }
        ]
      },
      {
        "id": "a8",
        "direction": "right",
        "path": [
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 1,
            "col": 3
          }
        ]
      }
    ]
  },
  {
    "id": 19,
    "size": 7,
    "maxHearts": 4,
    "name": "Level 19",
    "arrows": [
      {
        "id": "a1",
        "direction": "left",
        "path": [
          {
            "row": 6,
            "col": 0
          },
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 2,
            "col": 0
          }
        ]
      },
      {
        "id": "a2",
        "direction": "up",
        "path": [
          {
            "row": 6,
            "col": 1
          },
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 2,
            "col": 2
          }
        ]
      },
      {
        "id": "a3",
        "direction": "left",
        "path": [
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 4,
            "col": 5
          },
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 5,
            "col": 3
          }
        ]
      },
      {
        "id": "a4",
        "direction": "right",
        "path": [
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 6,
            "col": 2
          },
          {
            "row": 6,
            "col": 4
          }
        ]
      },
      {
        "id": "a5",
        "direction": "left",
        "path": [
          {
            "row": 3,
            "col": 6
          },
          {
            "row": 2,
            "col": 6
          },
          {
            "row": 2,
            "col": 5
          },
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 1,
            "col": 6
          },
          {
            "row": 0,
            "col": 6
          },
          {
            "row": 0,
            "col": 5
          }
        ]
      },
      {
        "id": "a6",
        "direction": "down",
        "path": [
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 4,
            "col": 3
          }
        ]
      },
      {
        "id": "a7",
        "direction": "up",
        "path": [
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 0,
            "col": 0
          }
        ]
      },
      {
        "id": "a8",
        "direction": "left",
        "path": [
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 0,
            "col": 3
          }
        ]
      },
      {
        "id": "a9",
        "direction": "up",
        "path": [
          {
            "row": 6,
            "col": 6
          },
          {
            "row": 6,
            "col": 5
          },
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 5,
            "col": 6
          },
          {
            "row": 4,
            "col": 6
          }
        ]
      }
    ]
  },
  {
    "id": 20,
    "size": 7,
    "maxHearts": 4,
    "name": "Level 20",
    "arrows": [
      {
        "id": "a1",
        "direction": "up",
        "path": [
          {
            "row": 6,
            "col": 1
          },
          {
            "row": 6,
            "col": 0
          },
          {
            "row": 0,
            "col": 0
          }
        ]
      },
      {
        "id": "a2",
        "direction": "up",
        "path": [
          {
            "row": 6,
            "col": 4
          },
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 4,
            "col": 5
          }
        ]
      },
      {
        "id": "a3",
        "direction": "right",
        "path": [
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 3,
            "col": 3
          }
        ]
      },
      {
        "id": "a4",
        "direction": "right",
        "path": [
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 0,
            "col": 3
          }
        ]
      },
      {
        "id": "a5",
        "direction": "up",
        "path": [
          {
            "row": 6,
            "col": 5
          },
          {
            "row": 6,
            "col": 6
          },
          {
            "row": 4,
            "col": 6
          }
        ]
      },
      {
        "id": "a6",
        "direction": "up",
        "path": [
          {
            "row": 6,
            "col": 2
          },
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 3,
            "col": 1
          }
        ]
      },
      {
        "id": "a7",
        "direction": "right",
        "path": [
          {
            "row": 6,
            "col": 3
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 4,
            "col": 4
          }
        ]
      },
      {
        "id": "a8",
        "direction": "up",
        "path": [
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 3,
            "col": 6
          },
          {
            "row": 2,
            "col": 6
          },
          {
            "row": 2,
            "col": 5
          },
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 1,
            "col": 6
          },
          {
            "row": 0,
            "col": 6
          }
        ]
      },
      {
        "id": "a9",
        "direction": "right",
        "path": [
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 0,
            "col": 5
          }
        ]
      }
    ]
  },
  {
    "id": 21,
    "size": 7,
    "maxHearts": 4,
    "name": "Level 21",
    "arrows": [
      {
        "id": "a1",
        "direction": "left",
        "path": [
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 0,
            "col": 6
          },
          {
            "row": 6,
            "col": 6
          },
          {
            "row": 6,
            "col": 1
          }
        ]
      },
      {
        "id": "a2",
        "direction": "right",
        "path": [
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 5,
            "col": 3
          },
          {
            "row": 5,
            "col": 5
          }
        ]
      },
      {
        "id": "a3",
        "direction": "down",
        "path": [
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 5,
            "col": 0
          },
          {
            "row": 6,
            "col": 0
          }
        ]
      },
      {
        "id": "a4",
        "direction": "left",
        "path": [
          {
            "row": 4,
            "col": 5
          },
          {
            "row": 2,
            "col": 5
          },
          {
            "row": 2,
            "col": 4
          }
        ]
      },
      {
        "id": "a5",
        "direction": "down",
        "path": [
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 3,
            "col": 0
          }
        ]
      },
      {
        "id": "a6",
        "direction": "left",
        "path": [
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 1,
            "col": 0
          }
        ]
      },
      {
        "id": "a7",
        "direction": "right",
        "path": [
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 1,
            "col": 5
          }
        ]
      },
      {
        "id": "a8",
        "direction": "up",
        "path": [
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 2,
            "col": 3
          }
        ]
      },
      {
        "id": "a9",
        "direction": "down",
        "path": [
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 3,
            "col": 2
          }
        ]
      },
      {
        "id": "a10",
        "direction": "left",
        "path": [
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 4,
            "col": 0
          }
        ]
      }
    ]
  },
  {
    "id": 22,
    "size": 7,
    "maxHearts": 4,
    "name": "Level 22",
    "arrows": [
      {
        "id": "a1",
        "direction": "down",
        "path": [
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 3,
            "col": 0
          }
        ]
      },
      {
        "id": "a2",
        "direction": "left",
        "path": [
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 2,
            "col": 2
          }
        ]
      },
      {
        "id": "a3",
        "direction": "down",
        "path": [
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 5,
            "col": 0
          }
        ]
      },
      {
        "id": "a4",
        "direction": "right",
        "path": [
          {
            "row": 5,
            "col": 3
          },
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 3,
            "col": 4
          }
        ]
      },
      {
        "id": "a5",
        "direction": "down",
        "path": [
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 1,
            "col": 0
          }
        ]
      },
      {
        "id": "a6",
        "direction": "left",
        "path": [
          {
            "row": 6,
            "col": 4
          },
          {
            "row": 6,
            "col": 0
          }
        ]
      },
      {
        "id": "a7",
        "direction": "left",
        "path": [
          {
            "row": 0,
            "col": 6
          },
          {
            "row": 2,
            "col": 6
          },
          {
            "row": 2,
            "col": 5
          }
        ]
      },
      {
        "id": "a8",
        "direction": "right",
        "path": [
          {
            "row": 3,
            "col": 6
          },
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 4,
            "col": 5
          },
          {
            "row": 4,
            "col": 6
          }
        ]
      },
      {
        "id": "a9",
        "direction": "down",
        "path": [
          {
            "row": 0,
            "col": 5
          },
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 1,
            "col": 3
          }
        ]
      },
      {
        "id": "a10",
        "direction": "left",
        "path": [
          {
            "row": 6,
            "col": 5
          },
          {
            "row": 6,
            "col": 6
          },
          {
            "row": 5,
            "col": 6
          },
          {
            "row": 5,
            "col": 5
          }
        ]
      }
    ]
  },
  {
    "id": 23,
    "size": 7,
    "maxHearts": 4,
    "name": "Level 23",
    "arrows": [
      {
        "id": "a1",
        "direction": "right",
        "path": [
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 3,
            "col": 6
          }
        ]
      },
      {
        "id": "a2",
        "direction": "right",
        "path": [
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 1,
            "col": 4
          }
        ]
      },
      {
        "id": "a3",
        "direction": "left",
        "path": [
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 0,
            "col": 1
          }
        ]
      },
      {
        "id": "a4",
        "direction": "left",
        "path": [
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 3,
            "col": 0
          }
        ]
      },
      {
        "id": "a5",
        "direction": "up",
        "path": [
          {
            "row": 4,
            "col": 6
          },
          {
            "row": 4,
            "col": 5
          },
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 6,
            "col": 4
          },
          {
            "row": 6,
            "col": 6
          },
          {
            "row": 5,
            "col": 6
          }
        ]
      },
      {
        "id": "a6",
        "direction": "up",
        "path": [
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 6,
            "col": 1
          },
          {
            "row": 6,
            "col": 3
          },
          {
            "row": 5,
            "col": 3
          }
        ]
      },
      {
        "id": "a7",
        "direction": "up",
        "path": [
          {
            "row": 6,
            "col": 0
          },
          {
            "row": 4,
            "col": 0
          }
        ]
      },
      {
        "id": "a8",
        "direction": "down",
        "path": [
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 2,
            "col": 1
          }
        ]
      },
      {
        "id": "a9",
        "direction": "up",
        "path": [
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 2,
            "col": 6
          },
          {
            "row": 0,
            "col": 6
          }
        ]
      },
      {
        "id": "a10",
        "direction": "up",
        "path": [
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 0,
            "col": 0
          }
        ]
      },
      {
        "id": "a11",
        "direction": "down",
        "path": [
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 0,
            "col": 5
          },
          {
            "row": 1,
            "col": 5
          }
        ]
      }
    ]
  },
  {
    "id": 24,
    "size": 7,
    "maxHearts": 4,
    "name": "Level 24",
    "arrows": [
      {
        "id": "a1",
        "direction": "left",
        "path": [
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 0,
            "col": 6
          },
          {
            "row": 6,
            "col": 6
          },
          {
            "row": 6,
            "col": 1
          }
        ]
      },
      {
        "id": "a2",
        "direction": "down",
        "path": [
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 3,
            "col": 5
          }
        ]
      },
      {
        "id": "a3",
        "direction": "down",
        "path": [
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 6,
            "col": 0
          }
        ]
      },
      {
        "id": "a4",
        "direction": "left",
        "path": [
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 3,
            "col": 3
          }
        ]
      },
      {
        "id": "a5",
        "direction": "right",
        "path": [
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 4,
            "col": 3
          }
        ]
      },
      {
        "id": "a6",
        "direction": "left",
        "path": [
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 1,
            "col": 0
          }
        ]
      },
      {
        "id": "a7",
        "direction": "down",
        "path": [
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 4,
            "col": 5
          },
          {
            "row": 5,
            "col": 5
          }
        ]
      },
      {
        "id": "a8",
        "direction": "left",
        "path": [
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 1,
            "col": 3
          }
        ]
      },
      {
        "id": "a9",
        "direction": "right",
        "path": [
          {
            "row": 5,
            "col": 3
          },
          {
            "row": 5,
            "col": 4
          }
        ]
      },
      {
        "id": "a10",
        "direction": "down",
        "path": [
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 3,
            "col": 2
          }
        ]
      },
      {
        "id": "a11",
        "direction": "left",
        "path": [
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 2,
            "col": 0
          }
        ]
      }
    ]
  },
  {
    "id": 25,
    "size": 7,
    "maxHearts": 4,
    "name": "Level 25",
    "arrows": [
      {
        "id": "a1",
        "direction": "up",
        "path": [
          {
            "row": 6,
            "col": 0
          },
          {
            "row": 4,
            "col": 0
          }
        ]
      },
      {
        "id": "a2",
        "direction": "right",
        "path": [
          {
            "row": 1,
            "col": 6
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 2,
            "col": 5
          }
        ]
      },
      {
        "id": "a3",
        "direction": "left",
        "path": [
          {
            "row": 2,
            "col": 6
          },
          {
            "row": 3,
            "col": 6
          },
          {
            "row": 3,
            "col": 4
          }
        ]
      },
      {
        "id": "a4",
        "direction": "down",
        "path": [
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 2,
            "col": 2
          }
        ]
      },
      {
        "id": "a5",
        "direction": "right",
        "path": [
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 0,
            "col": 6
          }
        ]
      },
      {
        "id": "a6",
        "direction": "up",
        "path": [
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 2,
            "col": 3
          }
        ]
      },
      {
        "id": "a7",
        "direction": "left",
        "path": [
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 3,
            "col": 0
          }
        ]
      },
      {
        "id": "a8",
        "direction": "up",
        "path": [
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 0,
            "col": 0
          }
        ]
      },
      {
        "id": "a9",
        "direction": "up",
        "path": [
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 5,
            "col": 3
          },
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 4,
            "col": 4
          }
        ]
      },
      {
        "id": "a10",
        "direction": "right",
        "path": [
          {
            "row": 4,
            "col": 6
          },
          {
            "row": 4,
            "col": 5
          },
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 5,
            "col": 6
          }
        ]
      },
      {
        "id": "a11",
        "direction": "left",
        "path": [
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 6,
            "col": 2
          },
          {
            "row": 6,
            "col": 1
          }
        ]
      },
      {
        "id": "a12",
        "direction": "right",
        "path": [
          {
            "row": 6,
            "col": 3
          },
          {
            "row": 6,
            "col": 6
          }
        ]
      }
    ]
  },
  {
    "id": 26,
    "size": 7,
    "maxHearts": 4,
    "name": "Level 26",
    "arrows": [
      {
        "id": "a1",
        "direction": "left",
        "path": [
          {
            "row": 6,
            "col": 2
          },
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 6,
            "col": 4
          },
          {
            "row": 6,
            "col": 3
          }
        ]
      },
      {
        "id": "a2",
        "direction": "left",
        "path": [
          {
            "row": 6,
            "col": 1
          },
          {
            "row": 6,
            "col": 0
          }
        ]
      },
      {
        "id": "a3",
        "direction": "left",
        "path": [
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 1,
            "col": 0
          }
        ]
      },
      {
        "id": "a4",
        "direction": "down",
        "path": [
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 0,
            "col": 6
          },
          {
            "row": 1,
            "col": 6
          }
        ]
      },
      {
        "id": "a5",
        "direction": "up",
        "path": [
          {
            "row": 2,
            "col": 6
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 1,
            "col": 3
          }
        ]
      },
      {
        "id": "a6",
        "direction": "left",
        "path": [
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 4,
            "col": 1
          }
        ]
      },
      {
        "id": "a7",
        "direction": "down",
        "path": [
          {
            "row": 3,
            "col": 6
          },
          {
            "row": 6,
            "col": 6
          }
        ]
      },
      {
        "id": "a8",
        "direction": "left",
        "path": [
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 0,
            "col": 0
          }
        ]
      },
      {
        "id": "a9",
        "direction": "left",
        "path": [
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 3,
            "col": 0
          }
        ]
      },
      {
        "id": "a10",
        "direction": "up",
        "path": [
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 5,
            "col": 0
          },
          {
            "row": 4,
            "col": 0
          }
        ]
      },
      {
        "id": "a11",
        "direction": "up",
        "path": [
          {
            "row": 6,
            "col": 5
          },
          {
            "row": 3,
            "col": 5
          }
        ]
      },
      {
        "id": "a12",
        "direction": "right",
        "path": [
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 3,
            "col": 4
          }
        ]
      }
    ]
  },
  {
    "id": 27,
    "size": 7,
    "maxHearts": 4,
    "name": "Level 27",
    "arrows": [
      {
        "id": "a1",
        "direction": "left",
        "path": [
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 0,
            "col": 6
          },
          {
            "row": 6,
            "col": 6
          },
          {
            "row": 6,
            "col": 1
          }
        ]
      },
      {
        "id": "a2",
        "direction": "right",
        "path": [
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 3,
            "col": 2
          }
        ]
      },
      {
        "id": "a3",
        "direction": "left",
        "path": [
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 5,
            "col": 1
          }
        ]
      },
      {
        "id": "a4",
        "direction": "left",
        "path": [
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 4,
            "col": 0
          }
        ]
      },
      {
        "id": "a5",
        "direction": "down",
        "path": [
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 3,
            "col": 0
          }
        ]
      },
      {
        "id": "a6",
        "direction": "down",
        "path": [
          {
            "row": 5,
            "col": 0
          },
          {
            "row": 6,
            "col": 0
          }
        ]
      },
      {
        "id": "a7",
        "direction": "down",
        "path": [
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 5,
            "col": 3
          }
        ]
      },
      {
        "id": "a8",
        "direction": "right",
        "path": [
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 4,
            "col": 5
          }
        ]
      },
      {
        "id": "a9",
        "direction": "right",
        "path": [
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 5,
            "col": 5
          }
        ]
      },
      {
        "id": "a10",
        "direction": "down",
        "path": [
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 2,
            "col": 4
          }
        ]
      },
      {
        "id": "a11",
        "direction": "down",
        "path": [
          {
            "row": 2,
            "col": 5
          },
          {
            "row": 3,
            "col": 5
          }
        ]
      },
      {
        "id": "a12",
        "direction": "down",
        "path": [
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 2,
            "col": 2
          }
        ]
      },
      {
        "id": "a13",
        "direction": "down",
        "path": [
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 2,
            "col": 3
          }
        ]
      }
    ]
  },
  {
    "id": 28,
    "size": 7,
    "maxHearts": 4,
    "name": "Level 28",
    "arrows": [
      {
        "id": "a1",
        "direction": "right",
        "path": [
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 3,
            "col": 5
          }
        ]
      },
      {
        "id": "a2",
        "direction": "left",
        "path": [
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 1,
            "col": 4
          }
        ]
      },
      {
        "id": "a3",
        "direction": "up",
        "path": [
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 6,
            "col": 1
          },
          {
            "row": 6,
            "col": 0
          },
          {
            "row": 3,
            "col": 0
          }
        ]
      },
      {
        "id": "a4",
        "direction": "down",
        "path": [
          {
            "row": 3,
            "col": 6
          },
          {
            "row": 6,
            "col": 6
          }
        ]
      },
      {
        "id": "a5",
        "direction": "up",
        "path": [
          {
            "row": 1,
            "col": 6
          },
          {
            "row": 0,
            "col": 6
          }
        ]
      },
      {
        "id": "a6",
        "direction": "right",
        "path": [
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 6,
            "col": 2
          },
          {
            "row": 6,
            "col": 3
          }
        ]
      },
      {
        "id": "a7",
        "direction": "down",
        "path": [
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 5,
            "col": 3
          },
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 6,
            "col": 4
          }
        ]
      },
      {
        "id": "a8",
        "direction": "up",
        "path": [
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 0,
            "col": 0
          }
        ]
      },
      {
        "id": "a9",
        "direction": "left",
        "path": [
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 3,
            "col": 1
          }
        ]
      },
      {
        "id": "a10",
        "direction": "left",
        "path": [
          {
            "row": 0,
            "col": 5
          },
          {
            "row": 0,
            "col": 4
          }
        ]
      },
      {
        "id": "a11",
        "direction": "left",
        "path": [
          {
            "row": 2,
            "col": 6
          },
          {
            "row": 2,
            "col": 5
          }
        ]
      },
      {
        "id": "a12",
        "direction": "down",
        "path": [
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 4,
            "col": 5
          },
          {
            "row": 6,
            "col": 5
          }
        ]
      },
      {
        "id": "a13",
        "direction": "left",
        "path": [
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 1,
            "col": 2
          }
        ]
      }
    ]
  },
  {
    "id": 29,
    "size": 8,
    "maxHearts": 4,
    "name": "Level 29",
    "arrows": [
      {
        "id": "a1",
        "direction": "right",
        "path": [
          {
            "row": 7,
            "col": 7
          },
          {
            "row": 7,
            "col": 6
          },
          {
            "row": 6,
            "col": 6
          },
          {
            "row": 6,
            "col": 7
          }
        ]
      },
      {
        "id": "a2",
        "direction": "up",
        "path": [
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 0,
            "col": 0
          }
        ]
      },
      {
        "id": "a3",
        "direction": "down",
        "path": [
          {
            "row": 6,
            "col": 4
          },
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 7,
            "col": 5
          },
          {
            "row": 7,
            "col": 3
          },
          {
            "row": 6,
            "col": 3
          },
          {
            "row": 6,
            "col": 2
          },
          {
            "row": 7,
            "col": 2
          }
        ]
      },
      {
        "id": "a4",
        "direction": "down",
        "path": [
          {
            "row": 3,
            "col": 7
          },
          {
            "row": 5,
            "col": 7
          }
        ]
      },
      {
        "id": "a5",
        "direction": "down",
        "path": [
          {
            "row": 7,
            "col": 0
          },
          {
            "row": 7,
            "col": 1
          },
          {
            "row": 6,
            "col": 1
          },
          {
            "row": 6,
            "col": 0
          },
          {
            "row": 5,
            "col": 0
          },
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 5,
            "col": 3
          }
        ]
      },
      {
        "id": "a6",
        "direction": "right",
        "path": [
          {
            "row": 0,
            "col": 6
          },
          {
            "row": 0,
            "col": 5
          },
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 2,
            "col": 5
          }
        ]
      },
      {
        "id": "a7",
        "direction": "down",
        "path": [
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 4,
            "col": 5
          },
          {
            "row": 4,
            "col": 6
          },
          {
            "row": 5,
            "col": 6
          }
        ]
      },
      {
        "id": "a8",
        "direction": "left",
        "path": [
          {
            "row": 0,
            "col": 7
          },
          {
            "row": 1,
            "col": 7
          },
          {
            "row": 1,
            "col": 6
          }
        ]
      },
      {
        "id": "a9",
        "direction": "right",
        "path": [
          {
            "row": 3,
            "col": 6
          },
          {
            "row": 2,
            "col": 6
          },
          {
            "row": 2,
            "col": 7
          }
        ]
      },
      {
        "id": "a10",
        "direction": "down",
        "path": [
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 3,
            "col": 3
          }
        ]
      }
    ]
  },
  {
    "id": 30,
    "size": 8,
    "maxHearts": 4,
    "name": "Level 30",
    "arrows": [
      {
        "id": "a1",
        "direction": "left",
        "path": [
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 0,
            "col": 7
          },
          {
            "row": 7,
            "col": 7
          },
          {
            "row": 7,
            "col": 1
          }
        ]
      },
      {
        "id": "a2",
        "direction": "left",
        "path": [
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 1,
            "col": 3
          }
        ]
      },
      {
        "id": "a3",
        "direction": "up",
        "path": [
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 4,
            "col": 5
          },
          {
            "row": 4,
            "col": 6
          },
          {
            "row": 3,
            "col": 6
          }
        ]
      },
      {
        "id": "a4",
        "direction": "left",
        "path": [
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 1,
            "col": 1
          }
        ]
      },
      {
        "id": "a5",
        "direction": "down",
        "path": [
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 4,
            "col": 0
          }
        ]
      },
      {
        "id": "a6",
        "direction": "left",
        "path": [
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 1,
            "col": 6
          },
          {
            "row": 2,
            "col": 6
          },
          {
            "row": 2,
            "col": 5
          }
        ]
      },
      {
        "id": "a7",
        "direction": "right",
        "path": [
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 4,
            "col": 2
          }
        ]
      },
      {
        "id": "a8",
        "direction": "left",
        "path": [
          {
            "row": 6,
            "col": 2
          },
          {
            "row": 6,
            "col": 3
          },
          {
            "row": 5,
            "col": 3
          },
          {
            "row": 5,
            "col": 2
          }
        ]
      },
      {
        "id": "a9",
        "direction": "down",
        "path": [
          {
            "row": 6,
            "col": 1
          },
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 5,
            "col": 0
          },
          {
            "row": 7,
            "col": 0
          }
        ]
      },
      {
        "id": "a10",
        "direction": "up",
        "path": [
          {
            "row": 6,
            "col": 4
          },
          {
            "row": 5,
            "col": 4
          }
        ]
      },
      {
        "id": "a11",
        "direction": "up",
        "path": [
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 6,
            "col": 5
          },
          {
            "row": 6,
            "col": 6
          },
          {
            "row": 5,
            "col": 6
          }
        ]
      }
    ]
  },
  {
    "id": 31,
    "size": 8,
    "maxHearts": 4,
    "name": "Level 31",
    "arrows": [
      {
        "id": "a1",
        "direction": "right",
        "path": [
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 7,
            "col": 0
          },
          {
            "row": 7,
            "col": 1
          }
        ]
      },
      {
        "id": "a2",
        "direction": "left",
        "path": [
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 3,
            "col": 0
          }
        ]
      },
      {
        "id": "a3",
        "direction": "down",
        "path": [
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 1,
            "col": 0
          }
        ]
      },
      {
        "id": "a4",
        "direction": "right",
        "path": [
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 0,
            "col": 4
          }
        ]
      },
      {
        "id": "a5",
        "direction": "up",
        "path": [
          {
            "row": 6,
            "col": 2
          },
          {
            "row": 6,
            "col": 1
          },
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 4,
            "col": 2
          }
        ]
      },
      {
        "id": "a6",
        "direction": "down",
        "path": [
          {
            "row": 0,
            "col": 5
          },
          {
            "row": 2,
            "col": 5
          },
          {
            "row": 2,
            "col": 6
          },
          {
            "row": 3,
            "col": 6
          }
        ]
      },
      {
        "id": "a7",
        "direction": "up",
        "path": [
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 2,
            "col": 2
          }
        ]
      },
      {
        "id": "a8",
        "direction": "down",
        "path": [
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 4,
            "col": 5
          },
          {
            "row": 4,
            "col": 6
          },
          {
            "row": 5,
            "col": 6
          },
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 6,
            "col": 5
          }
        ]
      },
      {
        "id": "a9",
        "direction": "right",
        "path": [
          {
            "row": 7,
            "col": 2
          },
          {
            "row": 7,
            "col": 3
          },
          {
            "row": 6,
            "col": 3
          },
          {
            "row": 6,
            "col": 4
          },
          {
            "row": 7,
            "col": 4
          },
          {
            "row": 7,
            "col": 7
          }
        ]
      },
      {
        "id": "a10",
        "direction": "right",
        "path": [
          {
            "row": 0,
            "col": 7
          },
          {
            "row": 0,
            "col": 6
          },
          {
            "row": 1,
            "col": 6
          },
          {
            "row": 1,
            "col": 7
          }
        ]
      },
      {
        "id": "a11",
        "direction": "up",
        "path": [
          {
            "row": 6,
            "col": 6
          },
          {
            "row": 6,
            "col": 7
          },
          {
            "row": 2,
            "col": 7
          }
        ]
      },
      {
        "id": "a12",
        "direction": "left",
        "path": [
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 5,
            "col": 3
          }
        ]
      }
    ]
  },
  {
    "id": 32,
    "size": 8,
    "maxHearts": 4,
    "name": "Level 32",
    "arrows": [
      {
        "id": "a1",
        "direction": "left",
        "path": [
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 1,
            "col": 3
          }
        ]
      },
      {
        "id": "a2",
        "direction": "up",
        "path": [
          {
            "row": 6,
            "col": 4
          },
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 5,
            "col": 3
          },
          {
            "row": 6,
            "col": 3
          },
          {
            "row": 6,
            "col": 2
          },
          {
            "row": 5,
            "col": 2
          }
        ]
      },
      {
        "id": "a3",
        "direction": "right",
        "path": [
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 3,
            "col": 7
          }
        ]
      },
      {
        "id": "a4",
        "direction": "down",
        "path": [
          {
            "row": 7,
            "col": 7
          },
          {
            "row": 4,
            "col": 7
          },
          {
            "row": 4,
            "col": 6
          },
          {
            "row": 5,
            "col": 6
          }
        ]
      },
      {
        "id": "a5",
        "direction": "down",
        "path": [
          {
            "row": 2,
            "col": 6
          },
          {
            "row": 1,
            "col": 6
          },
          {
            "row": 1,
            "col": 7
          },
          {
            "row": 2,
            "col": 7
          }
        ]
      },
      {
        "id": "a6",
        "direction": "down",
        "path": [
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 4,
            "col": 0
          }
        ]
      },
      {
        "id": "a7",
        "direction": "left",
        "path": [
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 5,
            "col": 0
          },
          {
            "row": 6,
            "col": 0
          },
          {
            "row": 6,
            "col": 1
          },
          {
            "row": 7,
            "col": 1
          },
          {
            "row": 7,
            "col": 0
          }
        ]
      },
      {
        "id": "a8",
        "direction": "down",
        "path": [
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 3,
            "col": 1
          }
        ]
      },
      {
        "id": "a9",
        "direction": "left",
        "path": [
          {
            "row": 2,
            "col": 5
          },
          {
            "row": 2,
            "col": 3
          }
        ]
      },
      {
        "id": "a10",
        "direction": "right",
        "path": [
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 4,
            "col": 5
          }
        ]
      },
      {
        "id": "a11",
        "direction": "left",
        "path": [
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 6,
            "col": 5
          },
          {
            "row": 6,
            "col": 6
          },
          {
            "row": 7,
            "col": 6
          },
          {
            "row": 7,
            "col": 2
          }
        ]
      },
      {
        "id": "a12",
        "direction": "up",
        "path": [
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 3,
            "col": 3
          }
        ]
      },
      {
        "id": "a13",
        "direction": "right",
        "path": [
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 0,
            "col": 5
          },
          {
            "row": 0,
            "col": 7
          }
        ]
      }
    ]
  },
  {
    "id": 33,
    "size": 8,
    "maxHearts": 4,
    "name": "Level 33",
    "arrows": [
      {
        "id": "a1",
        "direction": "left",
        "path": [
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 0,
            "col": 7
          },
          {
            "row": 7,
            "col": 7
          },
          {
            "row": 7,
            "col": 1
          }
        ]
      },
      {
        "id": "a2",
        "direction": "down",
        "path": [
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 4,
            "col": 3
          }
        ]
      },
      {
        "id": "a3",
        "direction": "right",
        "path": [
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 5,
            "col": 3
          }
        ]
      },
      {
        "id": "a4",
        "direction": "down",
        "path": [
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 2,
            "col": 0
          }
        ]
      },
      {
        "id": "a5",
        "direction": "down",
        "path": [
          {
            "row": 6,
            "col": 2
          },
          {
            "row": 6,
            "col": 0
          },
          {
            "row": 7,
            "col": 0
          }
        ]
      },
      {
        "id": "a6",
        "direction": "up",
        "path": [
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 1,
            "col": 3
          }
        ]
      },
      {
        "id": "a7",
        "direction": "right",
        "path": [
          {
            "row": 4,
            "col": 5
          },
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 3,
            "col": 5
          }
        ]
      },
      {
        "id": "a8",
        "direction": "left",
        "path": [
          {
            "row": 5,
            "col": 0
          },
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 3,
            "col": 0
          }
        ]
      },
      {
        "id": "a9",
        "direction": "right",
        "path": [
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 1,
            "col": 6
          }
        ]
      },
      {
        "id": "a10",
        "direction": "down",
        "path": [
          {
            "row": 2,
            "col": 5
          },
          {
            "row": 2,
            "col": 6
          },
          {
            "row": 3,
            "col": 6
          }
        ]
      },
      {
        "id": "a11",
        "direction": "left",
        "path": [
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 6,
            "col": 4
          },
          {
            "row": 6,
            "col": 3
          }
        ]
      },
      {
        "id": "a12",
        "direction": "down",
        "path": [
          {
            "row": 4,
            "col": 6
          },
          {
            "row": 6,
            "col": 6
          }
        ]
      },
      {
        "id": "a13",
        "direction": "down",
        "path": [
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 6,
            "col": 5
          }
        ]
      }
    ]
  },
  {
    "id": 34,
    "size": 8,
    "maxHearts": 4,
    "name": "Level 34",
    "arrows": [
      {
        "id": "a1",
        "direction": "right",
        "path": [
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 7,
            "col": 1
          },
          {
            "row": 7,
            "col": 3
          }
        ]
      },
      {
        "id": "a2",
        "direction": "down",
        "path": [
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 7,
            "col": 0
          }
        ]
      },
      {
        "id": "a3",
        "direction": "left",
        "path": [
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 2,
            "col": 2
          }
        ]
      },
      {
        "id": "a4",
        "direction": "up",
        "path": [
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 6,
            "col": 2
          },
          {
            "row": 6,
            "col": 3
          },
          {
            "row": 5,
            "col": 3
          }
        ]
      },
      {
        "id": "a5",
        "direction": "up",
        "path": [
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 2,
            "col": 5
          },
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 1,
            "col": 6
          },
          {
            "row": 0,
            "col": 6
          }
        ]
      },
      {
        "id": "a6",
        "direction": "right",
        "path": [
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 3,
            "col": 2
          }
        ]
      },
      {
        "id": "a7",
        "direction": "right",
        "path": [
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 1,
            "col": 4
          }
        ]
      },
      {
        "id": "a8",
        "direction": "down",
        "path": [
          {
            "row": 4,
            "col": 6
          },
          {
            "row": 3,
            "col": 6
          },
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 4,
            "col": 5
          }
        ]
      },
      {
        "id": "a9",
        "direction": "up",
        "path": [
          {
            "row": 7,
            "col": 7
          },
          {
            "row": 7,
            "col": 6
          },
          {
            "row": 6,
            "col": 6
          },
          {
            "row": 6,
            "col": 7
          },
          {
            "row": 3,
            "col": 7
          }
        ]
      },
      {
        "id": "a10",
        "direction": "left",
        "path": [
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 4,
            "col": 2
          }
        ]
      },
      {
        "id": "a11",
        "direction": "right",
        "path": [
          {
            "row": 5,
            "col": 6
          },
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 6,
            "col": 5
          },
          {
            "row": 6,
            "col": 4
          },
          {
            "row": 7,
            "col": 4
          },
          {
            "row": 7,
            "col": 5
          }
        ]
      },
      {
        "id": "a12",
        "direction": "up",
        "path": [
          {
            "row": 2,
            "col": 6
          },
          {
            "row": 2,
            "col": 7
          },
          {
            "row": 0,
            "col": 7
          }
        ]
      },
      {
        "id": "a13",
        "direction": "left",
        "path": [
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 2,
            "col": 0
          }
        ]
      },
      {
        "id": "a14",
        "direction": "left",
        "path": [
          {
            "row": 0,
            "col": 5
          },
          {
            "row": 0,
            "col": 1
          }
        ]
      }
    ]
  },
  {
    "id": 35,
    "size": 8,
    "maxHearts": 4,
    "name": "Level 35",
    "arrows": [
      {
        "id": "a1",
        "direction": "right",
        "path": [
          {
            "row": 5,
            "col": 0
          },
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 2,
            "col": 2
          }
        ]
      },
      {
        "id": "a2",
        "direction": "up",
        "path": [
          {
            "row": 2,
            "col": 6
          },
          {
            "row": 1,
            "col": 6
          },
          {
            "row": 1,
            "col": 7
          },
          {
            "row": 0,
            "col": 7
          }
        ]
      },
      {
        "id": "a3",
        "direction": "up",
        "path": [
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 2,
            "col": 5
          }
        ]
      },
      {
        "id": "a4",
        "direction": "down",
        "path": [
          {
            "row": 3,
            "col": 6
          },
          {
            "row": 4,
            "col": 6
          },
          {
            "row": 4,
            "col": 5
          },
          {
            "row": 5,
            "col": 5
          }
        ]
      },
      {
        "id": "a5",
        "direction": "right",
        "path": [
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 0,
            "col": 4
          }
        ]
      },
      {
        "id": "a6",
        "direction": "right",
        "path": [
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 1,
            "col": 2
          }
        ]
      },
      {
        "id": "a7",
        "direction": "right",
        "path": [
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 0,
            "col": 5
          },
          {
            "row": 0,
            "col": 6
          }
        ]
      },
      {
        "id": "a8",
        "direction": "up",
        "path": [
          {
            "row": 5,
            "col": 7
          },
          {
            "row": 5,
            "col": 6
          },
          {
            "row": 6,
            "col": 6
          },
          {
            "row": 6,
            "col": 5
          },
          {
            "row": 7,
            "col": 5
          },
          {
            "row": 7,
            "col": 7
          },
          {
            "row": 6,
            "col": 7
          }
        ]
      },
      {
        "id": "a9",
        "direction": "up",
        "path": [
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 1,
            "col": 3
          }
        ]
      },
      {
        "id": "a10",
        "direction": "down",
        "path": [
          {
            "row": 7,
            "col": 0
          },
          {
            "row": 6,
            "col": 0
          },
          {
            "row": 6,
            "col": 1
          },
          {
            "row": 7,
            "col": 1
          }
        ]
      },
      {
        "id": "a11",
        "direction": "down",
        "path": [
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 6,
            "col": 2
          }
        ]
      },
      {
        "id": "a12",
        "direction": "up",
        "path": [
          {
            "row": 4,
            "col": 7
          },
          {
            "row": 2,
            "col": 7
          }
        ]
      },
      {
        "id": "a13",
        "direction": "down",
        "path": [
          {
            "row": 7,
            "col": 2
          },
          {
            "row": 7,
            "col": 3
          },
          {
            "row": 6,
            "col": 3
          },
          {
            "row": 6,
            "col": 4
          },
          {
            "row": 7,
            "col": 4
          }
        ]
      },
      {
        "id": "a14",
        "direction": "down",
        "path": [
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 5,
            "col": 3
          }
        ]
      }
    ]
  },
  {
    "id": 36,
    "size": 8,
    "maxHearts": 4,
    "name": "Level 36",
    "arrows": [
      {
        "id": "a1",
        "direction": "left",
        "path": [
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 0,
            "col": 7
          },
          {
            "row": 7,
            "col": 7
          },
          {
            "row": 7,
            "col": 1
          }
        ]
      },
      {
        "id": "a2",
        "direction": "up",
        "path": [
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 1,
            "col": 2
          }
        ]
      },
      {
        "id": "a3",
        "direction": "left",
        "path": [
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 2,
            "col": 0
          }
        ]
      },
      {
        "id": "a4",
        "direction": "left",
        "path": [
          {
            "row": 2,
            "col": 6
          },
          {
            "row": 1,
            "col": 6
          },
          {
            "row": 1,
            "col": 3
          }
        ]
      },
      {
        "id": "a5",
        "direction": "right",
        "path": [
          {
            "row": 6,
            "col": 6
          },
          {
            "row": 5,
            "col": 6
          },
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 4,
            "col": 5
          },
          {
            "row": 4,
            "col": 6
          }
        ]
      },
      {
        "id": "a6",
        "direction": "right",
        "path": [
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 2,
            "col": 5
          },
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 3,
            "col": 6
          }
        ]
      },
      {
        "id": "a7",
        "direction": "left",
        "path": [
          {
            "row": 6,
            "col": 3
          },
          {
            "row": 6,
            "col": 1
          }
        ]
      },
      {
        "id": "a8",
        "direction": "left",
        "path": [
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 1,
            "col": 0
          }
        ]
      },
      {
        "id": "a9",
        "direction": "up",
        "path": [
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 3,
            "col": 4
          }
        ]
      },
      {
        "id": "a10",
        "direction": "right",
        "path": [
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 4,
            "col": 2
          }
        ]
      },
      {
        "id": "a11",
        "direction": "up",
        "path": [
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 3,
            "col": 0
          }
        ]
      },
      {
        "id": "a12",
        "direction": "down",
        "path": [
          {
            "row": 5,
            "col": 0
          },
          {
            "row": 7,
            "col": 0
          }
        ]
      },
      {
        "id": "a13",
        "direction": "down",
        "path": [
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 3,
            "col": 3
          }
        ]
      },
      {
        "id": "a14",
        "direction": "left",
        "path": [
          {
            "row": 5,
            "col": 3
          },
          {
            "row": 5,
            "col": 1
          }
        ]
      },
      {
        "id": "a15",
        "direction": "up",
        "path": [
          {
            "row": 6,
            "col": 5
          },
          {
            "row": 6,
            "col": 4
          },
          {
            "row": 5,
            "col": 4
          }
        ]
      }
    ]
  },
  {
    "id": 37,
    "size": 8,
    "maxHearts": 4,
    "name": "Level 37",
    "arrows": [
      {
        "id": "a1",
        "direction": "right",
        "path": [
          {
            "row": 5,
            "col": 6
          },
          {
            "row": 3,
            "col": 6
          },
          {
            "row": 3,
            "col": 7
          }
        ]
      },
      {
        "id": "a2",
        "direction": "up",
        "path": [
          {
            "row": 7,
            "col": 4
          },
          {
            "row": 4,
            "col": 4
          }
        ]
      },
      {
        "id": "a3",
        "direction": "down",
        "path": [
          {
            "row": 5,
            "col": 3
          },
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 7,
            "col": 1
          }
        ]
      },
      {
        "id": "a4",
        "direction": "right",
        "path": [
          {
            "row": 4,
            "col": 7
          },
          {
            "row": 6,
            "col": 7
          },
          {
            "row": 6,
            "col": 6
          },
          {
            "row": 7,
            "col": 6
          },
          {
            "row": 7,
            "col": 7
          }
        ]
      },
      {
        "id": "a5",
        "direction": "down",
        "path": [
          {
            "row": 4,
            "col": 5
          },
          {
            "row": 7,
            "col": 5
          }
        ]
      },
      {
        "id": "a6",
        "direction": "down",
        "path": [
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 0,
            "col": 6
          },
          {
            "row": 1,
            "col": 6
          }
        ]
      },
      {
        "id": "a7",
        "direction": "left",
        "path": [
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 4,
            "col": 1
          }
        ]
      },
      {
        "id": "a8",
        "direction": "left",
        "path": [
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 2,
            "col": 0
          }
        ]
      },
      {
        "id": "a9",
        "direction": "right",
        "path": [
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 1,
            "col": 5
          }
        ]
      },
      {
        "id": "a10",
        "direction": "right",
        "path": [
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 1,
            "col": 3
          }
        ]
      },
      {
        "id": "a11",
        "direction": "left",
        "path": [
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 1,
            "col": 0
          }
        ]
      },
      {
        "id": "a12",
        "direction": "right",
        "path": [
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 2,
            "col": 5
          },
          {
            "row": 2,
            "col": 6
          }
        ]
      },
      {
        "id": "a13",
        "direction": "up",
        "path": [
          {
            "row": 2,
            "col": 7
          },
          {
            "row": 0,
            "col": 7
          }
        ]
      },
      {
        "id": "a14",
        "direction": "up",
        "path": [
          {
            "row": 7,
            "col": 0
          },
          {
            "row": 3,
            "col": 0
          }
        ]
      },
      {
        "id": "a15",
        "direction": "right",
        "path": [
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 3,
            "col": 4
          }
        ]
      },
      {
        "id": "a16",
        "direction": "left",
        "path": [
          {
            "row": 6,
            "col": 2
          },
          {
            "row": 6,
            "col": 3
          },
          {
            "row": 7,
            "col": 3
          },
          {
            "row": 7,
            "col": 2
          }
        ]
      }
    ]
  },
  {
    "id": 38,
    "size": 8,
    "maxHearts": 4,
    "name": "Level 38",
    "arrows": [
      {
        "id": "a1",
        "direction": "up",
        "path": [
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 0,
            "col": 1
          }
        ]
      },
      {
        "id": "a2",
        "direction": "down",
        "path": [
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 1,
            "col": 2
          }
        ]
      },
      {
        "id": "a3",
        "direction": "down",
        "path": [
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 5,
            "col": 4
          }
        ]
      },
      {
        "id": "a4",
        "direction": "up",
        "path": [
          {
            "row": 0,
            "col": 7
          },
          {
            "row": 0,
            "col": 6
          },
          {
            "row": 1,
            "col": 6
          },
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 0,
            "col": 5
          }
        ]
      },
      {
        "id": "a5",
        "direction": "down",
        "path": [
          {
            "row": 3,
            "col": 7
          },
          {
            "row": 4,
            "col": 7
          },
          {
            "row": 4,
            "col": 6
          },
          {
            "row": 5,
            "col": 6
          },
          {
            "row": 5,
            "col": 7
          },
          {
            "row": 7,
            "col": 7
          }
        ]
      },
      {
        "id": "a6",
        "direction": "down",
        "path": [
          {
            "row": 6,
            "col": 2
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 5,
            "col": 3
          }
        ]
      },
      {
        "id": "a7",
        "direction": "up",
        "path": [
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 0,
            "col": 0
          }
        ]
      },
      {
        "id": "a8",
        "direction": "down",
        "path": [
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 2,
            "col": 4
          }
        ]
      },
      {
        "id": "a9",
        "direction": "right",
        "path": [
          {
            "row": 3,
            "col": 6
          },
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 6,
            "col": 5
          },
          {
            "row": 6,
            "col": 6
          }
        ]
      },
      {
        "id": "a10",
        "direction": "up",
        "path": [
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 5,
            "col": 0
          },
          {
            "row": 4,
            "col": 0
          }
        ]
      },
      {
        "id": "a11",
        "direction": "down",
        "path": [
          {
            "row": 6,
            "col": 1
          },
          {
            "row": 6,
            "col": 0
          },
          {
            "row": 7,
            "col": 0
          }
        ]
      },
      {
        "id": "a12",
        "direction": "left",
        "path": [
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 3,
            "col": 0
          }
        ]
      },
      {
        "id": "a13",
        "direction": "down",
        "path": [
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 3,
            "col": 2
          }
        ]
      },
      {
        "id": "a14",
        "direction": "right",
        "path": [
          {
            "row": 6,
            "col": 4
          },
          {
            "row": 6,
            "col": 3
          },
          {
            "row": 7,
            "col": 3
          },
          {
            "row": 7,
            "col": 6
          }
        ]
      },
      {
        "id": "a15",
        "direction": "left",
        "path": [
          {
            "row": 1,
            "col": 7
          },
          {
            "row": 2,
            "col": 7
          },
          {
            "row": 2,
            "col": 5
          }
        ]
      },
      {
        "id": "a16",
        "direction": "right",
        "path": [
          {
            "row": 7,
            "col": 1
          },
          {
            "row": 7,
            "col": 2
          }
        ]
      }
    ]
  },
  {
    "id": 39,
    "size": 9,
    "maxHearts": 4,
    "name": "Level 39",
    "arrows": [
      {
        "id": "a1",
        "direction": "left",
        "path": [
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 0,
            "col": 8
          },
          {
            "row": 8,
            "col": 8
          },
          {
            "row": 8,
            "col": 1
          }
        ]
      },
      {
        "id": "a2",
        "direction": "right",
        "path": [
          {
            "row": 4,
            "col": 7
          },
          {
            "row": 5,
            "col": 7
          },
          {
            "row": 5,
            "col": 6
          },
          {
            "row": 3,
            "col": 6
          },
          {
            "row": 3,
            "col": 7
          }
        ]
      },
      {
        "id": "a3",
        "direction": "down",
        "path": [
          {
            "row": 2,
            "col": 6
          },
          {
            "row": 2,
            "col": 5
          },
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 1,
            "col": 7
          },
          {
            "row": 2,
            "col": 7
          }
        ]
      },
      {
        "id": "a4",
        "direction": "left",
        "path": [
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 4,
            "col": 3
          }
        ]
      },
      {
        "id": "a5",
        "direction": "right",
        "path": [
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 1,
            "col": 4
          }
        ]
      },
      {
        "id": "a6",
        "direction": "up",
        "path": [
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 1,
            "col": 2
          }
        ]
      },
      {
        "id": "a7",
        "direction": "left",
        "path": [
          {
            "row": 6,
            "col": 0
          },
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 3,
            "col": 0
          }
        ]
      },
      {
        "id": "a8",
        "direction": "down",
        "path": [
          {
            "row": 7,
            "col": 4
          },
          {
            "row": 7,
            "col": 0
          },
          {
            "row": 8,
            "col": 0
          }
        ]
      },
      {
        "id": "a9",
        "direction": "down",
        "path": [
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 5,
            "col": 2
          }
        ]
      },
      {
        "id": "a10",
        "direction": "left",
        "path": [
          {
            "row": 7,
            "col": 5
          },
          {
            "row": 7,
            "col": 7
          },
          {
            "row": 6,
            "col": 7
          },
          {
            "row": 6,
            "col": 5
          }
        ]
      },
      {
        "id": "a11",
        "direction": "left",
        "path": [
          {
            "row": 4,
            "col": 5
          },
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 5,
            "col": 3
          }
        ]
      },
      {
        "id": "a12",
        "direction": "up",
        "path": [
          {
            "row": 6,
            "col": 4
          },
          {
            "row": 6,
            "col": 1
          },
          {
            "row": 5,
            "col": 1
          }
        ]
      },
      {
        "id": "a13",
        "direction": "up",
        "path": [
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 1,
            "col": 0
          }
        ]
      }
    ]
  },
  {
    "id": 40,
    "size": 9,
    "maxHearts": 4,
    "name": "Level 40",
    "arrows": [
      {
        "id": "a1",
        "direction": "right",
        "path": [
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 5,
            "col": 3
          },
          {
            "row": 6,
            "col": 3
          },
          {
            "row": 6,
            "col": 2
          },
          {
            "row": 7,
            "col": 2
          },
          {
            "row": 7,
            "col": 3
          }
        ]
      },
      {
        "id": "a2",
        "direction": "left",
        "path": [
          {
            "row": 7,
            "col": 6
          },
          {
            "row": 6,
            "col": 6
          },
          {
            "row": 6,
            "col": 5
          },
          {
            "row": 7,
            "col": 5
          },
          {
            "row": 7,
            "col": 4
          },
          {
            "row": 8,
            "col": 4
          },
          {
            "row": 8,
            "col": 2
          }
        ]
      },
      {
        "id": "a3",
        "direction": "left",
        "path": [
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 5,
            "col": 0
          },
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 6,
            "col": 1
          },
          {
            "row": 6,
            "col": 0
          },
          {
            "row": 7,
            "col": 0
          },
          {
            "row": 7,
            "col": 1
          },
          {
            "row": 8,
            "col": 1
          },
          {
            "row": 8,
            "col": 0
          }
        ]
      },
      {
        "id": "a4",
        "direction": "right",
        "path": [
          {
            "row": 1,
            "col": 8
          },
          {
            "row": 1,
            "col": 7
          },
          {
            "row": 2,
            "col": 7
          },
          {
            "row": 2,
            "col": 8
          }
        ]
      },
      {
        "id": "a5",
        "direction": "right",
        "path": [
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 1,
            "col": 1
          }
        ]
      },
      {
        "id": "a6",
        "direction": "down",
        "path": [
          {
            "row": 4,
            "col": 8
          },
          {
            "row": 8,
            "col": 8
          }
        ]
      },
      {
        "id": "a7",
        "direction": "left",
        "path": [
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 2,
            "col": 3
          }
        ]
      },
      {
        "id": "a8",
        "direction": "right",
        "path": [
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 0,
            "col": 5
          }
        ]
      },
      {
        "id": "a9",
        "direction": "right",
        "path": [
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 1,
            "col": 6
          },
          {
            "row": 0,
            "col": 6
          },
          {
            "row": 0,
            "col": 8
          }
        ]
      },
      {
        "id": "a10",
        "direction": "right",
        "path": [
          {
            "row": 5,
            "col": 6
          },
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 4,
            "col": 5
          },
          {
            "row": 4,
            "col": 6
          }
        ]
      },
      {
        "id": "a11",
        "direction": "left",
        "path": [
          {
            "row": 6,
            "col": 7
          },
          {
            "row": 8,
            "col": 7
          },
          {
            "row": 8,
            "col": 5
          }
        ]
      },
      {
        "id": "a12",
        "direction": "down",
        "path": [
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 2,
            "col": 5
          },
          {
            "row": 2,
            "col": 6
          },
          {
            "row": 3,
            "col": 6
          }
        ]
      },
      {
        "id": "a13",
        "direction": "down",
        "path": [
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 6,
            "col": 4
          }
        ]
      },
      {
        "id": "a14",
        "direction": "right",
        "path": [
          {
            "row": 5,
            "col": 7
          },
          {
            "row": 3,
            "col": 7
          },
          {
            "row": 3,
            "col": 8
          }
        ]
      }
    ]
  },
  {
    "id": 41,
    "size": 9,
    "maxHearts": 4,
    "name": "Level 41",
    "arrows": [
      {
        "id": "a1",
        "direction": "down",
        "path": [
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 1,
            "col": 3
          }
        ]
      },
      {
        "id": "a2",
        "direction": "right",
        "path": [
          {
            "row": 6,
            "col": 6
          },
          {
            "row": 6,
            "col": 5
          },
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 5,
            "col": 6
          },
          {
            "row": 4,
            "col": 6
          },
          {
            "row": 4,
            "col": 7
          }
        ]
      },
      {
        "id": "a3",
        "direction": "up",
        "path": [
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 0,
            "col": 0
          }
        ]
      },
      {
        "id": "a4",
        "direction": "right",
        "path": [
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 2,
            "col": 5
          }
        ]
      },
      {
        "id": "a5",
        "direction": "left",
        "path": [
          {
            "row": 7,
            "col": 2
          },
          {
            "row": 7,
            "col": 3
          },
          {
            "row": 8,
            "col": 3
          },
          {
            "row": 8,
            "col": 2
          }
        ]
      },
      {
        "id": "a6",
        "direction": "down",
        "path": [
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 4,
            "col": 5
          },
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 5,
            "col": 4
          }
        ]
      },
      {
        "id": "a7",
        "direction": "up",
        "path": [
          {
            "row": 0,
            "col": 5
          },
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 1,
            "col": 6
          },
          {
            "row": 0,
            "col": 6
          }
        ]
      },
      {
        "id": "a8",
        "direction": "right",
        "path": [
          {
            "row": 6,
            "col": 2
          },
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 5,
            "col": 3
          },
          {
            "row": 6,
            "col": 3
          },
          {
            "row": 6,
            "col": 4
          },
          {
            "row": 7,
            "col": 4
          },
          {
            "row": 7,
            "col": 5
          }
        ]
      },
      {
        "id": "a9",
        "direction": "up",
        "path": [
          {
            "row": 3,
            "col": 6
          },
          {
            "row": 2,
            "col": 6
          },
          {
            "row": 2,
            "col": 7
          },
          {
            "row": 0,
            "col": 7
          }
        ]
      },
      {
        "id": "a10",
        "direction": "left",
        "path": [
          {
            "row": 7,
            "col": 6
          },
          {
            "row": 7,
            "col": 8
          },
          {
            "row": 8,
            "col": 8
          },
          {
            "row": 8,
            "col": 4
          }
        ]
      },
      {
        "id": "a11",
        "direction": "up",
        "path": [
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 2,
            "col": 1
          }
        ]
      },
      {
        "id": "a12",
        "direction": "up",
        "path": [
          {
            "row": 3,
            "col": 7
          },
          {
            "row": 3,
            "col": 8
          },
          {
            "row": 0,
            "col": 8
          }
        ]
      },
      {
        "id": "a13",
        "direction": "left",
        "path": [
          {
            "row": 6,
            "col": 1
          },
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 5,
            "col": 0
          }
        ]
      },
      {
        "id": "a14",
        "direction": "right",
        "path": [
          {
            "row": 4,
            "col": 8
          },
          {
            "row": 5,
            "col": 8
          },
          {
            "row": 5,
            "col": 7
          },
          {
            "row": 6,
            "col": 7
          },
          {
            "row": 6,
            "col": 8
          }
        ]
      },
      {
        "id": "a15",
        "direction": "left",
        "path": [
          {
            "row": 6,
            "col": 0
          },
          {
            "row": 7,
            "col": 0
          },
          {
            "row": 7,
            "col": 1
          },
          {
            "row": 8,
            "col": 1
          },
          {
            "row": 8,
            "col": 0
          }
        ]
      }
    ]
  },
  {
    "id": 42,
    "size": 9,
    "maxHearts": 4,
    "name": "Level 42",
    "arrows": [
      {
        "id": "a1",
        "direction": "left",
        "path": [
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 0,
            "col": 8
          },
          {
            "row": 8,
            "col": 8
          },
          {
            "row": 8,
            "col": 0
          }
        ]
      },
      {
        "id": "a2",
        "direction": "up",
        "path": [
          {
            "row": 5,
            "col": 7
          },
          {
            "row": 7,
            "col": 7
          },
          {
            "row": 7,
            "col": 5
          },
          {
            "row": 6,
            "col": 5
          }
        ]
      },
      {
        "id": "a3",
        "direction": "left",
        "path": [
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 1,
            "col": 0
          }
        ]
      },
      {
        "id": "a4",
        "direction": "left",
        "path": [
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 5,
            "col": 0
          }
        ]
      },
      {
        "id": "a5",
        "direction": "up",
        "path": [
          {
            "row": 6,
            "col": 6
          },
          {
            "row": 5,
            "col": 6
          },
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 4,
            "col": 5
          }
        ]
      },
      {
        "id": "a6",
        "direction": "right",
        "path": [
          {
            "row": 6,
            "col": 1
          },
          {
            "row": 6,
            "col": 0
          },
          {
            "row": 7,
            "col": 0
          },
          {
            "row": 7,
            "col": 1
          }
        ]
      },
      {
        "id": "a7",
        "direction": "left",
        "path": [
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 5,
            "col": 3
          }
        ]
      },
      {
        "id": "a8",
        "direction": "down",
        "path": [
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 2,
            "col": 4
          }
        ]
      },
      {
        "id": "a9",
        "direction": "right",
        "path": [
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 2,
            "col": 5
          },
          {
            "row": 2,
            "col": 6
          },
          {
            "row": 1,
            "col": 6
          },
          {
            "row": 1,
            "col": 7
          }
        ]
      },
      {
        "id": "a10",
        "direction": "left",
        "path": [
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 4,
            "col": 0
          }
        ]
      },
      {
        "id": "a11",
        "direction": "right",
        "path": [
          {
            "row": 2,
            "col": 7
          },
          {
            "row": 3,
            "col": 7
          },
          {
            "row": 3,
            "col": 6
          },
          {
            "row": 4,
            "col": 6
          },
          {
            "row": 4,
            "col": 7
          }
        ]
      },
      {
        "id": "a12",
        "direction": "right",
        "path": [
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 7,
            "col": 2
          },
          {
            "row": 7,
            "col": 3
          }
        ]
      },
      {
        "id": "a13",
        "direction": "right",
        "path": [
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 4,
            "col": 3
          }
        ]
      },
      {
        "id": "a14",
        "direction": "down",
        "path": [
          {
            "row": 6,
            "col": 3
          },
          {
            "row": 6,
            "col": 4
          },
          {
            "row": 7,
            "col": 4
          }
        ]
      },
      {
        "id": "a15",
        "direction": "up",
        "path": [
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 2,
            "col": 0
          }
        ]
      },
      {
        "id": "a16",
        "direction": "right",
        "path": [
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 3,
            "col": 5
          }
        ]
      }
    ]
  },
  {
    "id": 43,
    "size": 9,
    "maxHearts": 4,
    "name": "Level 43",
    "arrows": [
      {
        "id": "a1",
        "direction": "down",
        "path": [
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 3,
            "col": 0
          }
        ]
      },
      {
        "id": "a2",
        "direction": "right",
        "path": [
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 1,
            "col": 3
          }
        ]
      },
      {
        "id": "a3",
        "direction": "right",
        "path": [
          {
            "row": 8,
            "col": 8
          },
          {
            "row": 7,
            "col": 8
          },
          {
            "row": 7,
            "col": 7
          },
          {
            "row": 8,
            "col": 7
          },
          {
            "row": 8,
            "col": 5
          },
          {
            "row": 7,
            "col": 5
          },
          {
            "row": 7,
            "col": 6
          }
        ]
      },
      {
        "id": "a4",
        "direction": "left",
        "path": [
          {
            "row": 3,
            "col": 8
          },
          {
            "row": 6,
            "col": 8
          },
          {
            "row": 6,
            "col": 5
          }
        ]
      },
      {
        "id": "a5",
        "direction": "down",
        "path": [
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 6,
            "col": 1
          }
        ]
      },
      {
        "id": "a6",
        "direction": "down",
        "path": [
          {
            "row": 5,
            "col": 0
          },
          {
            "row": 6,
            "col": 0
          }
        ]
      },
      {
        "id": "a7",
        "direction": "down",
        "path": [
          {
            "row": 7,
            "col": 0
          },
          {
            "row": 8,
            "col": 0
          }
        ]
      },
      {
        "id": "a8",
        "direction": "left",
        "path": [
          {
            "row": 5,
            "col": 3
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 4,
            "col": 0
          }
        ]
      },
      {
        "id": "a9",
        "direction": "right",
        "path": [
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 5,
            "col": 7
          },
          {
            "row": 4,
            "col": 7
          },
          {
            "row": 4,
            "col": 6
          },
          {
            "row": 3,
            "col": 6
          },
          {
            "row": 3,
            "col": 7
          }
        ]
      },
      {
        "id": "a10",
        "direction": "up",
        "path": [
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 6,
            "col": 2
          },
          {
            "row": 6,
            "col": 3
          },
          {
            "row": 7,
            "col": 3
          },
          {
            "row": 7,
            "col": 4
          },
          {
            "row": 5,
            "col": 4
          }
        ]
      },
      {
        "id": "a11",
        "direction": "right",
        "path": [
          {
            "row": 7,
            "col": 2
          },
          {
            "row": 8,
            "col": 2
          },
          {
            "row": 8,
            "col": 4
          }
        ]
      },
      {
        "id": "a12",
        "direction": "up",
        "path": [
          {
            "row": 0,
            "col": 7
          },
          {
            "row": 1,
            "col": 7
          },
          {
            "row": 1,
            "col": 6
          },
          {
            "row": 2,
            "col": 6
          },
          {
            "row": 2,
            "col": 8
          },
          {
            "row": 0,
            "col": 8
          }
        ]
      },
      {
        "id": "a13",
        "direction": "down",
        "path": [
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 3,
            "col": 3
          }
        ]
      },
      {
        "id": "a14",
        "direction": "up",
        "path": [
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 4,
            "col": 5
          },
          {
            "row": 3,
            "col": 5
          }
        ]
      },
      {
        "id": "a15",
        "direction": "right",
        "path": [
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 0,
            "col": 6
          }
        ]
      },
      {
        "id": "a16",
        "direction": "down",
        "path": [
          {
            "row": 7,
            "col": 1
          },
          {
            "row": 8,
            "col": 1
          }
        ]
      },
      {
        "id": "a17",
        "direction": "up",
        "path": [
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 2,
            "col": 5
          },
          {
            "row": 1,
            "col": 5
          }
        ]
      }
    ]
  },
  {
    "id": 44,
    "size": 9,
    "maxHearts": 4,
    "name": "Level 44",
    "arrows": [
      {
        "id": "a1",
        "direction": "right",
        "path": [
          {
            "row": 6,
            "col": 5
          },
          {
            "row": 6,
            "col": 4
          },
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 5,
            "col": 6
          }
        ]
      },
      {
        "id": "a2",
        "direction": "left",
        "path": [
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 5,
            "col": 0
          },
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 6,
            "col": 1
          },
          {
            "row": 6,
            "col": 0
          }
        ]
      },
      {
        "id": "a3",
        "direction": "up",
        "path": [
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 2,
            "col": 8
          },
          {
            "row": 1,
            "col": 8
          }
        ]
      },
      {
        "id": "a4",
        "direction": "right",
        "path": [
          {
            "row": 0,
            "col": 6
          },
          {
            "row": 0,
            "col": 5
          },
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 1,
            "col": 7
          },
          {
            "row": 0,
            "col": 7
          },
          {
            "row": 0,
            "col": 8
          }
        ]
      },
      {
        "id": "a5",
        "direction": "up",
        "path": [
          {
            "row": 7,
            "col": 7
          },
          {
            "row": 8,
            "col": 7
          },
          {
            "row": 8,
            "col": 6
          },
          {
            "row": 7,
            "col": 6
          }
        ]
      },
      {
        "id": "a6",
        "direction": "right",
        "path": [
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 0,
            "col": 4
          }
        ]
      },
      {
        "id": "a7",
        "direction": "up",
        "path": [
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 0,
            "col": 2
          }
        ]
      },
      {
        "id": "a8",
        "direction": "up",
        "path": [
          {
            "row": 6,
            "col": 6
          },
          {
            "row": 6,
            "col": 7
          },
          {
            "row": 5,
            "col": 7
          },
          {
            "row": 5,
            "col": 8
          },
          {
            "row": 3,
            "col": 8
          }
        ]
      },
      {
        "id": "a9",
        "direction": "up",
        "path": [
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 1,
            "col": 0
          }
        ]
      },
      {
        "id": "a10",
        "direction": "right",
        "path": [
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 3,
            "col": 7
          }
        ]
      },
      {
        "id": "a11",
        "direction": "right",
        "path": [
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 5,
            "col": 3
          }
        ]
      },
      {
        "id": "a12",
        "direction": "right",
        "path": [
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 4,
            "col": 7
          }
        ]
      },
      {
        "id": "a13",
        "direction": "up",
        "path": [
          {
            "row": 8,
            "col": 8
          },
          {
            "row": 6,
            "col": 8
          }
        ]
      },
      {
        "id": "a14",
        "direction": "right",
        "path": [
          {
            "row": 7,
            "col": 0
          },
          {
            "row": 7,
            "col": 2
          },
          {
            "row": 6,
            "col": 2
          },
          {
            "row": 6,
            "col": 3
          }
        ]
      },
      {
        "id": "a15",
        "direction": "right",
        "path": [
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 0,
            "col": 1
          }
        ]
      },
      {
        "id": "a16",
        "direction": "left",
        "path": [
          {
            "row": 7,
            "col": 3
          },
          {
            "row": 8,
            "col": 3
          },
          {
            "row": 8,
            "col": 0
          }
        ]
      },
      {
        "id": "a17",
        "direction": "right",
        "path": [
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 3,
            "col": 2
          }
        ]
      },
      {
        "id": "a18",
        "direction": "down",
        "path": [
          {
            "row": 8,
            "col": 4
          },
          {
            "row": 7,
            "col": 4
          },
          {
            "row": 7,
            "col": 5
          },
          {
            "row": 8,
            "col": 5
          }
        ]
      }
    ]
  },
  {
    "id": 45,
    "size": 10,
    "maxHearts": 4,
    "name": "Level 45",
    "arrows": [
      {
        "id": "a1",
        "direction": "left",
        "path": [
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 0,
            "col": 9
          },
          {
            "row": 9,
            "col": 9
          },
          {
            "row": 9,
            "col": 1
          }
        ]
      },
      {
        "id": "a2",
        "direction": "left",
        "path": [
          {
            "row": 6,
            "col": 5
          },
          {
            "row": 7,
            "col": 5
          },
          {
            "row": 7,
            "col": 4
          }
        ]
      },
      {
        "id": "a3",
        "direction": "left",
        "path": [
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 3,
            "col": 1
          }
        ]
      },
      {
        "id": "a4",
        "direction": "right",
        "path": [
          {
            "row": 8,
            "col": 3
          },
          {
            "row": 8,
            "col": 5
          }
        ]
      },
      {
        "id": "a5",
        "direction": "up",
        "path": [
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 2,
            "col": 5
          },
          {
            "row": 2,
            "col": 6
          },
          {
            "row": 1,
            "col": 6
          },
          {
            "row": 1,
            "col": 7
          },
          {
            "row": 2,
            "col": 7
          },
          {
            "row": 2,
            "col": 8
          },
          {
            "row": 1,
            "col": 8
          }
        ]
      },
      {
        "id": "a6",
        "direction": "down",
        "path": [
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 5,
            "col": 0
          },
          {
            "row": 9,
            "col": 0
          }
        ]
      },
      {
        "id": "a7",
        "direction": "right",
        "path": [
          {
            "row": 5,
            "col": 3
          },
          {
            "row": 6,
            "col": 3
          },
          {
            "row": 6,
            "col": 4
          }
        ]
      },
      {
        "id": "a8",
        "direction": "up",
        "path": [
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 2,
            "col": 0
          }
        ]
      },
      {
        "id": "a9",
        "direction": "down",
        "path": [
          {
            "row": 6,
            "col": 8
          },
          {
            "row": 6,
            "col": 7
          },
          {
            "row": 4,
            "col": 7
          },
          {
            "row": 4,
            "col": 6
          },
          {
            "row": 3,
            "col": 6
          },
          {
            "row": 3,
            "col": 8
          },
          {
            "row": 5,
            "col": 8
          }
        ]
      },
      {
        "id": "a10",
        "direction": "left",
        "path": [
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 1,
            "col": 0
          }
        ]
      },
      {
        "id": "a11",
        "direction": "right",
        "path": [
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 4,
            "col": 5
          }
        ]
      },
      {
        "id": "a12",
        "direction": "right",
        "path": [
          {
            "row": 7,
            "col": 8
          },
          {
            "row": 7,
            "col": 7
          },
          {
            "row": 8,
            "col": 7
          },
          {
            "row": 8,
            "col": 8
          }
        ]
      },
      {
        "id": "a13",
        "direction": "up",
        "path": [
          {
            "row": 7,
            "col": 1
          },
          {
            "row": 6,
            "col": 1
          },
          {
            "row": 6,
            "col": 2
          },
          {
            "row": 5,
            "col": 2
          }
        ]
      },
      {
        "id": "a14",
        "direction": "left",
        "path": [
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 4,
            "col": 1
          }
        ]
      },
      {
        "id": "a15",
        "direction": "down",
        "path": [
          {
            "row": 5,
            "col": 6
          },
          {
            "row": 8,
            "col": 6
          }
        ]
      },
      {
        "id": "a16",
        "direction": "left",
        "path": [
          {
            "row": 7,
            "col": 3
          },
          {
            "row": 7,
            "col": 2
          },
          {
            "row": 8,
            "col": 2
          },
          {
            "row": 8,
            "col": 1
          }
        ]
      }
    ]
  },
  {
    "id": 46,
    "size": 10,
    "maxHearts": 4,
    "name": "Level 46",
    "arrows": [
      {
        "id": "a1",
        "direction": "down",
        "path": [
          {
            "row": 1,
            "col": 8
          },
          {
            "row": 0,
            "col": 8
          },
          {
            "row": 0,
            "col": 7
          },
          {
            "row": 1,
            "col": 7
          },
          {
            "row": 1,
            "col": 6
          },
          {
            "row": 0,
            "col": 6
          },
          {
            "row": 0,
            "col": 5
          },
          {
            "row": 1,
            "col": 5
          }
        ]
      },
      {
        "id": "a2",
        "direction": "left",
        "path": [
          {
            "row": 5,
            "col": 9
          },
          {
            "row": 9,
            "col": 9
          },
          {
            "row": 9,
            "col": 7
          }
        ]
      },
      {
        "id": "a3",
        "direction": "left",
        "path": [
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 0,
            "col": 0
          }
        ]
      },
      {
        "id": "a4",
        "direction": "up",
        "path": [
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 6,
            "col": 1
          },
          {
            "row": 6,
            "col": 0
          },
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 1,
            "col": 0
          }
        ]
      },
      {
        "id": "a5",
        "direction": "left",
        "path": [
          {
            "row": 7,
            "col": 6
          },
          {
            "row": 7,
            "col": 5
          },
          {
            "row": 8,
            "col": 5
          },
          {
            "row": 8,
            "col": 6
          },
          {
            "row": 9,
            "col": 6
          },
          {
            "row": 9,
            "col": 5
          }
        ]
      },
      {
        "id": "a6",
        "direction": "down",
        "path": [
          {
            "row": 5,
            "col": 7
          },
          {
            "row": 6,
            "col": 7
          },
          {
            "row": 6,
            "col": 4
          },
          {
            "row": 7,
            "col": 4
          }
        ]
      },
      {
        "id": "a7",
        "direction": "left",
        "path": [
          {
            "row": 4,
            "col": 9
          },
          {
            "row": 3,
            "col": 9
          },
          {
            "row": 3,
            "col": 8
          }
        ]
      },
      {
        "id": "a8",
        "direction": "left",
        "path": [
          {
            "row": 8,
            "col": 4
          },
          {
            "row": 9,
            "col": 4
          },
          {
            "row": 9,
            "col": 1
          }
        ]
      },
      {
        "id": "a9",
        "direction": "up",
        "path": [
          {
            "row": 5,
            "col": 8
          },
          {
            "row": 4,
            "col": 8
          }
        ]
      },
      {
        "id": "a10",
        "direction": "left",
        "path": [
          {
            "row": 4,
            "col": 7
          },
          {
            "row": 3,
            "col": 7
          },
          {
            "row": 3,
            "col": 6
          },
          {
            "row": 2,
            "col": 6
          },
          {
            "row": 2,
            "col": 5
          },
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 3,
            "col": 4
          }
        ]
      },
      {
        "id": "a11",
        "direction": "down",
        "path": [
          {
            "row": 0,
            "col": 9
          },
          {
            "row": 1,
            "col": 9
          }
        ]
      },
      {
        "id": "a12",
        "direction": "right",
        "path": [
          {
            "row": 2,
            "col": 7
          },
          {
            "row": 2,
            "col": 9
          }
        ]
      },
      {
        "id": "a13",
        "direction": "up",
        "path": [
          {
            "row": 5,
            "col": 6
          },
          {
            "row": 4,
            "col": 6
          },
          {
            "row": 4,
            "col": 5
          },
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 4,
            "col": 4
          }
        ]
      },
      {
        "id": "a14",
        "direction": "left",
        "path": [
          {
            "row": 8,
            "col": 3
          },
          {
            "row": 8,
            "col": 2
          },
          {
            "row": 7,
            "col": 2
          },
          {
            "row": 7,
            "col": 3
          },
          {
            "row": 6,
            "col": 3
          },
          {
            "row": 6,
            "col": 2
          }
        ]
      },
      {
        "id": "a15",
        "direction": "up",
        "path": [
          {
            "row": 5,
            "col": 3
          },
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 1,
            "col": 1
          }
        ]
      },
      {
        "id": "a16",
        "direction": "down",
        "path": [
          {
            "row": 8,
            "col": 1
          },
          {
            "row": 7,
            "col": 1
          },
          {
            "row": 7,
            "col": 0
          },
          {
            "row": 9,
            "col": 0
          }
        ]
      },
      {
        "id": "a17",
        "direction": "up",
        "path": [
          {
            "row": 6,
            "col": 8
          },
          {
            "row": 8,
            "col": 8
          },
          {
            "row": 8,
            "col": 7
          },
          {
            "row": 7,
            "col": 7
          }
        ]
      }
    ]
  },
  {
    "id": 47,
    "size": 10,
    "maxHearts": 4,
    "name": "Level 47",
    "arrows": [
      {
        "id": "a1",
        "direction": "up",
        "path": [
          {
            "row": 9,
            "col": 9
          },
          {
            "row": 9,
            "col": 7
          },
          {
            "row": 7,
            "col": 7
          }
        ]
      },
      {
        "id": "a2",
        "direction": "left",
        "path": [
          {
            "row": 7,
            "col": 2
          },
          {
            "row": 7,
            "col": 4
          },
          {
            "row": 8,
            "col": 4
          },
          {
            "row": 8,
            "col": 6
          },
          {
            "row": 9,
            "col": 6
          },
          {
            "row": 9,
            "col": 4
          }
        ]
      },
      {
        "id": "a3",
        "direction": "left",
        "path": [
          {
            "row": 2,
            "col": 7
          },
          {
            "row": 3,
            "col": 7
          },
          {
            "row": 3,
            "col": 6
          },
          {
            "row": 4,
            "col": 6
          },
          {
            "row": 4,
            "col": 5
          }
        ]
      },
      {
        "id": "a4",
        "direction": "up",
        "path": [
          {
            "row": 1,
            "col": 9
          },
          {
            "row": 0,
            "col": 9
          },
          {
            "row": 0,
            "col": 8
          },
          {
            "row": 1,
            "col": 8
          },
          {
            "row": 1,
            "col": 7
          },
          {
            "row": 0,
            "col": 7
          }
        ]
      },
      {
        "id": "a5",
        "direction": "left",
        "path": [
          {
            "row": 5,
            "col": 0
          },
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 6,
            "col": 1
          },
          {
            "row": 6,
            "col": 0
          }
        ]
      },
      {
        "id": "a6",
        "direction": "right",
        "path": [
          {
            "row": 6,
            "col": 9
          },
          {
            "row": 6,
            "col": 8
          },
          {
            "row": 5,
            "col": 8
          },
          {
            "row": 5,
            "col": 9
          }
        ]
      },
      {
        "id": "a7",
        "direction": "up",
        "path": [
          {
            "row": 2,
            "col": 5
          },
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 0,
            "col": 4
          }
        ]
      },
      {
        "id": "a8",
        "direction": "right",
        "path": [
          {
            "row": 6,
            "col": 7
          },
          {
            "row": 4,
            "col": 7
          },
          {
            "row": 4,
            "col": 9
          }
        ]
      },
      {
        "id": "a9",
        "direction": "left",
        "path": [
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 1,
            "col": 0
          }
        ]
      },
      {
        "id": "a10",
        "direction": "right",
        "path": [
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 3,
            "col": 2
          }
        ]
      },
      {
        "id": "a11",
        "direction": "right",
        "path": [
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 5,
            "col": 3
          },
          {
            "row": 5,
            "col": 4
          }
        ]
      },
      {
        "id": "a12",
        "direction": "left",
        "path": [
          {
            "row": 9,
            "col": 3
          },
          {
            "row": 8,
            "col": 3
          },
          {
            "row": 8,
            "col": 2
          },
          {
            "row": 9,
            "col": 2
          },
          {
            "row": 9,
            "col": 0
          }
        ]
      },
      {
        "id": "a13",
        "direction": "right",
        "path": [
          {
            "row": 8,
            "col": 9
          },
          {
            "row": 8,
            "col": 8
          },
          {
            "row": 7,
            "col": 8
          },
          {
            "row": 7,
            "col": 9
          }
        ]
      },
      {
        "id": "a14",
        "direction": "right",
        "path": [
          {
            "row": 2,
            "col": 6
          },
          {
            "row": 1,
            "col": 6
          },
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 0,
            "col": 5
          },
          {
            "row": 0,
            "col": 6
          }
        ]
      },
      {
        "id": "a15",
        "direction": "left",
        "path": [
          {
            "row": 7,
            "col": 5
          },
          {
            "row": 7,
            "col": 6
          },
          {
            "row": 5,
            "col": 6
          },
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 6,
            "col": 5
          },
          {
            "row": 6,
            "col": 2
          }
        ]
      },
      {
        "id": "a16",
        "direction": "down",
        "path": [
          {
            "row": 8,
            "col": 0
          },
          {
            "row": 7,
            "col": 0
          },
          {
            "row": 7,
            "col": 1
          },
          {
            "row": 8,
            "col": 1
          }
        ]
      },
      {
        "id": "a17",
        "direction": "down",
        "path": [
          {
            "row": 3,
            "col": 8
          },
          {
            "row": 2,
            "col": 8
          },
          {
            "row": 2,
            "col": 9
          },
          {
            "row": 3,
            "col": 9
          }
        ]
      },
      {
        "id": "a18",
        "direction": "down",
        "path": [
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 1,
            "col": 3
          }
        ]
      }
    ]
  },
  {
    "id": 48,
    "size": 10,
    "maxHearts": 4,
    "name": "Level 48",
    "arrows": [
      {
        "id": "a1",
        "direction": "left",
        "path": [
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 0,
            "col": 9
          },
          {
            "row": 9,
            "col": 9
          },
          {
            "row": 9,
            "col": 1
          }
        ]
      },
      {
        "id": "a2",
        "direction": "left",
        "path": [
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 5,
            "col": 6
          },
          {
            "row": 4,
            "col": 6
          },
          {
            "row": 4,
            "col": 5
          }
        ]
      },
      {
        "id": "a3",
        "direction": "down",
        "path": [
          {
            "row": 8,
            "col": 1
          },
          {
            "row": 8,
            "col": 0
          },
          {
            "row": 9,
            "col": 0
          }
        ]
      },
      {
        "id": "a4",
        "direction": "down",
        "path": [
          {
            "row": 1,
            "col": 8
          },
          {
            "row": 4,
            "col": 8
          }
        ]
      },
      {
        "id": "a5",
        "direction": "left",
        "path": [
          {
            "row": 6,
            "col": 4
          },
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 5,
            "col": 3
          },
          {
            "row": 6,
            "col": 3
          },
          {
            "row": 6,
            "col": 2
          }
        ]
      },
      {
        "id": "a6",
        "direction": "down",
        "path": [
          {
            "row": 6,
            "col": 7
          },
          {
            "row": 6,
            "col": 6
          },
          {
            "row": 7,
            "col": 6
          }
        ]
      },
      {
        "id": "a7",
        "direction": "left",
        "path": [
          {
            "row": 4,
            "col": 7
          },
          {
            "row": 3,
            "col": 7
          },
          {
            "row": 3,
            "col": 6
          }
        ]
      },
      {
        "id": "a8",
        "direction": "up",
        "path": [
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 2,
            "col": 0
          }
        ]
      },
      {
        "id": "a9",
        "direction": "down",
        "path": [
          {
            "row": 5,
            "col": 7
          },
          {
            "row": 5,
            "col": 8
          },
          {
            "row": 7,
            "col": 8
          }
        ]
      },
      {
        "id": "a10",
        "direction": "down",
        "path": [
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 4,
            "col": 3
          }
        ]
      },
      {
        "id": "a11",
        "direction": "left",
        "path": [
          {
            "row": 8,
            "col": 3
          },
          {
            "row": 8,
            "col": 4
          },
          {
            "row": 7,
            "col": 4
          },
          {
            "row": 7,
            "col": 3
          }
        ]
      },
      {
        "id": "a12",
        "direction": "left",
        "path": [
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 1,
            "col": 2
          }
        ]
      },
      {
        "id": "a13",
        "direction": "up",
        "path": [
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 2,
            "col": 5
          }
        ]
      },
      {
        "id": "a14",
        "direction": "down",
        "path": [
          {
            "row": 7,
            "col": 0
          },
          {
            "row": 6,
            "col": 0
          },
          {
            "row": 6,
            "col": 1
          },
          {
            "row": 7,
            "col": 1
          },
          {
            "row": 7,
            "col": 2
          },
          {
            "row": 8,
            "col": 2
          }
        ]
      },
      {
        "id": "a15",
        "direction": "right",
        "path": [
          {
            "row": 7,
            "col": 7
          },
          {
            "row": 8,
            "col": 7
          },
          {
            "row": 8,
            "col": 8
          }
        ]
      },
      {
        "id": "a16",
        "direction": "up",
        "path": [
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 5,
            "col": 0
          },
          {
            "row": 4,
            "col": 0
          }
        ]
      },
      {
        "id": "a17",
        "direction": "right",
        "path": [
          {
            "row": 6,
            "col": 5
          },
          {
            "row": 8,
            "col": 5
          },
          {
            "row": 8,
            "col": 6
          }
        ]
      },
      {
        "id": "a18",
        "direction": "down",
        "path": [
          {
            "row": 2,
            "col": 6
          },
          {
            "row": 1,
            "col": 6
          },
          {
            "row": 1,
            "col": 7
          },
          {
            "row": 2,
            "col": 7
          }
        ]
      },
      {
        "id": "a19",
        "direction": "left",
        "path": [
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 1,
            "col": 0
          }
        ]
      }
    ]
  },
  {
    "id": 49,
    "size": 10,
    "maxHearts": 4,
    "name": "Level 49",
    "arrows": [
      {
        "id": "a1",
        "direction": "up",
        "path": [
          {
            "row": 8,
            "col": 1
          },
          {
            "row": 8,
            "col": 2
          },
          {
            "row": 7,
            "col": 2
          }
        ]
      },
      {
        "id": "a2",
        "direction": "up",
        "path": [
          {
            "row": 7,
            "col": 7
          },
          {
            "row": 8,
            "col": 7
          },
          {
            "row": 8,
            "col": 8
          },
          {
            "row": 9,
            "col": 8
          },
          {
            "row": 9,
            "col": 9
          },
          {
            "row": 7,
            "col": 9
          }
        ]
      },
      {
        "id": "a3",
        "direction": "right",
        "path": [
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 2,
            "col": 3
          }
        ]
      },
      {
        "id": "a4",
        "direction": "right",
        "path": [
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 7,
            "col": 5
          },
          {
            "row": 7,
            "col": 6
          },
          {
            "row": 6,
            "col": 6
          },
          {
            "row": 6,
            "col": 7
          }
        ]
      },
      {
        "id": "a5",
        "direction": "right",
        "path": [
          {
            "row": 1,
            "col": 7
          },
          {
            "row": 1,
            "col": 6
          },
          {
            "row": 0,
            "col": 6
          },
          {
            "row": 0,
            "col": 9
          }
        ]
      },
      {
        "id": "a6",
        "direction": "right",
        "path": [
          {
            "row": 2,
            "col": 9
          },
          {
            "row": 1,
            "col": 9
          },
          {
            "row": 1,
            "col": 8
          },
          {
            "row": 2,
            "col": 8
          },
          {
            "row": 2,
            "col": 7
          },
          {
            "row": 3,
            "col": 7
          },
          {
            "row": 3,
            "col": 9
          }
        ]
      },
      {
        "id": "a7",
        "direction": "up",
        "path": [
          {
            "row": 5,
            "col": 0
          },
          {
            "row": 6,
            "col": 0
          },
          {
            "row": 6,
            "col": 1
          },
          {
            "row": 5,
            "col": 1
          }
        ]
      },
      {
        "id": "a8",
        "direction": "right",
        "path": [
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 3,
            "col": 3
          }
        ]
      },
      {
        "id": "a9",
        "direction": "up",
        "path": [
          {
            "row": 4,
            "col": 7
          },
          {
            "row": 5,
            "col": 7
          },
          {
            "row": 5,
            "col": 6
          },
          {
            "row": 4,
            "col": 6
          },
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 2,
            "col": 4
          }
        ]
      },
      {
        "id": "a10",
        "direction": "left",
        "path": [
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 0,
            "col": 0
          }
        ]
      },
      {
        "id": "a11",
        "direction": "right",
        "path": [
          {
            "row": 7,
            "col": 8
          },
          {
            "row": 6,
            "col": 8
          },
          {
            "row": 6,
            "col": 9
          },
          {
            "row": 5,
            "col": 9
          },
          {
            "row": 5,
            "col": 8
          },
          {
            "row": 4,
            "col": 8
          },
          {
            "row": 4,
            "col": 9
          }
        ]
      },
      {
        "id": "a12",
        "direction": "up",
        "path": [
          {
            "row": 8,
            "col": 4
          },
          {
            "row": 8,
            "col": 3
          },
          {
            "row": 7,
            "col": 3
          },
          {
            "row": 7,
            "col": 4
          },
          {
            "row": 6,
            "col": 4
          }
        ]
      },
      {
        "id": "a13",
        "direction": "left",
        "path": [
          {
            "row": 9,
            "col": 3
          },
          {
            "row": 9,
            "col": 0
          }
        ]
      },
      {
        "id": "a14",
        "direction": "left",
        "path": [
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 4,
            "col": 0
          }
        ]
      },
      {
        "id": "a15",
        "direction": "left",
        "path": [
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 6,
            "col": 3
          },
          {
            "row": 6,
            "col": 2
          }
        ]
      },
      {
        "id": "a16",
        "direction": "up",
        "path": [
          {
            "row": 2,
            "col": 6
          },
          {
            "row": 3,
            "col": 6
          },
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 2,
            "col": 5
          }
        ]
      },
      {
        "id": "a17",
        "direction": "right",
        "path": [
          {
            "row": 8,
            "col": 0
          },
          {
            "row": 7,
            "col": 0
          },
          {
            "row": 7,
            "col": 1
          }
        ]
      },
      {
        "id": "a18",
        "direction": "left",
        "path": [
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 1,
            "col": 2
          }
        ]
      },
      {
        "id": "a19",
        "direction": "right",
        "path": [
          {
            "row": 0,
            "col": 5
          },
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 1,
            "col": 5
          }
        ]
      },
      {
        "id": "a20",
        "direction": "right",
        "path": [
          {
            "row": 9,
            "col": 4
          },
          {
            "row": 9,
            "col": 5
          },
          {
            "row": 8,
            "col": 5
          },
          {
            "row": 8,
            "col": 6
          },
          {
            "row": 9,
            "col": 6
          },
          {
            "row": 9,
            "col": 7
          }
        ]
      }
    ]
  },
  {
    "id": 50,
    "size": 10,
    "maxHearts": 4,
    "name": "Level 50",
    "arrows": [
      {
        "id": "a1",
        "direction": "left",
        "path": [
          {
            "row": 9,
            "col": 5
          },
          {
            "row": 9,
            "col": 0
          }
        ]
      },
      {
        "id": "a2",
        "direction": "up",
        "path": [
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 2,
            "col": 0
          }
        ]
      },
      {
        "id": "a3",
        "direction": "down",
        "path": [
          {
            "row": 7,
            "col": 4
          },
          {
            "row": 6,
            "col": 4
          },
          {
            "row": 6,
            "col": 5
          },
          {
            "row": 8,
            "col": 5
          }
        ]
      },
      {
        "id": "a4",
        "direction": "up",
        "path": [
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 1,
            "col": 3
          }
        ]
      },
      {
        "id": "a5",
        "direction": "up",
        "path": [
          {
            "row": 5,
            "col": 7
          },
          {
            "row": 4,
            "col": 7
          },
          {
            "row": 4,
            "col": 6
          },
          {
            "row": 1,
            "col": 6
          }
        ]
      },
      {
        "id": "a6",
        "direction": "up",
        "path": [
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 2,
            "col": 4
          }
        ]
      },
      {
        "id": "a7",
        "direction": "right",
        "path": [
          {
            "row": 2,
            "col": 5
          },
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 5,
            "col": 6
          }
        ]
      },
      {
        "id": "a8",
        "direction": "left",
        "path": [
          {
            "row": 8,
            "col": 9
          },
          {
            "row": 9,
            "col": 9
          },
          {
            "row": 9,
            "col": 6
          }
        ]
      },
      {
        "id": "a9",
        "direction": "left",
        "path": [
          {
            "row": 5,
            "col": 0
          },
          {
            "row": 6,
            "col": 0
          },
          {
            "row": 6,
            "col": 1
          },
          {
            "row": 7,
            "col": 1
          },
          {
            "row": 7,
            "col": 0
          }
        ]
      },
      {
        "id": "a10",
        "direction": "right",
        "path": [
          {
            "row": 3,
            "col": 7
          },
          {
            "row": 0,
            "col": 7
          },
          {
            "row": 0,
            "col": 8
          }
        ]
      },
      {
        "id": "a11",
        "direction": "right",
        "path": [
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 0,
            "col": 5
          },
          {
            "row": 0,
            "col": 6
          }
        ]
      },
      {
        "id": "a12",
        "direction": "left",
        "path": [
          {
            "row": 5,
            "col": 3
          },
          {
            "row": 7,
            "col": 3
          },
          {
            "row": 7,
            "col": 2
          }
        ]
      },
      {
        "id": "a13",
        "direction": "left",
        "path": [
          {
            "row": 8,
            "col": 4
          },
          {
            "row": 8,
            "col": 0
          }
        ]
      },
      {
        "id": "a14",
        "direction": "up",
        "path": [
          {
            "row": 3,
            "col": 8
          },
          {
            "row": 1,
            "col": 8
          },
          {
            "row": 1,
            "col": 9
          },
          {
            "row": 0,
            "col": 9
          }
        ]
      },
      {
        "id": "a15",
        "direction": "right",
        "path": [
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 0,
            "col": 4
          }
        ]
      },
      {
        "id": "a16",
        "direction": "down",
        "path": [
          {
            "row": 7,
            "col": 9
          },
          {
            "row": 6,
            "col": 9
          },
          {
            "row": 6,
            "col": 8
          },
          {
            "row": 8,
            "col": 8
          }
        ]
      },
      {
        "id": "a17",
        "direction": "left",
        "path": [
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 1,
            "col": 0
          }
        ]
      },
      {
        "id": "a18",
        "direction": "left",
        "path": [
          {
            "row": 6,
            "col": 7
          },
          {
            "row": 6,
            "col": 6
          },
          {
            "row": 7,
            "col": 6
          },
          {
            "row": 7,
            "col": 7
          },
          {
            "row": 8,
            "col": 7
          },
          {
            "row": 8,
            "col": 6
          }
        ]
      },
      {
        "id": "a19",
        "direction": "left",
        "path": [
          {
            "row": 6,
            "col": 2
          },
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 5,
            "col": 1
          }
        ]
      },
      {
        "id": "a20",
        "direction": "right",
        "path": [
          {
            "row": 2,
            "col": 9
          },
          {
            "row": 4,
            "col": 9
          },
          {
            "row": 4,
            "col": 8
          },
          {
            "row": 5,
            "col": 8
          },
          {
            "row": 5,
            "col": 9
          }
        ]
      },
      {
        "id": "a21",
        "direction": "right",
        "path": [
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 2,
            "col": 2
          }
        ]
      }
    ]
  }
];

export function getLevel(id: number): LevelDef | undefined {
  return LEVELS.find((l) => l.id === id);
}
