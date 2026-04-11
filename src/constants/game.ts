// Grid configuration
export const GRID_SIZE = 20; // 20x20 grid
export const CELL_SIZE = 15; // Each cell is 15x15 pixels
export const BOARD_SIZE = GRID_SIZE * CELL_SIZE; // Total board size

// Game speed (ms between ticks)
export const GAME_SPEED = 250;

// Directions as [dx, dy]
export const Direction = {
  UP: {x: 0, y: -1},
  DOWN: {x: 0, y: 1},
  LEFT: {x: -1, y: 0},
  RIGHT: {x: 1, y: 0},
} as const;

export type DirectionType = (typeof Direction)[keyof typeof Direction];

// Initial snake position (center of board)
export const INITIAL_SNAKE = [
  {x: 10, y: 10},
  {x: 9, y: 10},
  {x: 8, y: 10},
];

// Game status
export type GameStatus = 'idle' | 'playing' | 'game_over';
