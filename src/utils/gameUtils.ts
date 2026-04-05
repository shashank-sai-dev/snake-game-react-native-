import {GRID_SIZE, DirectionType, Direction} from '../constants';

export interface Coordinate {
  x: number;
  y: number;
}

/**
 * Generate a random food position that doesn't overlap with the snake.
 */
export const generateFood = (snake: Coordinate[]): Coordinate => {
  let food: Coordinate;
  do {
    food = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
  } while (snake.some(segment => segment.x === food.x && segment.y === food.y));
  return food;
};

/**
 * Move the snake by one step in the given direction.
 * Returns the new snake array (with the tail removed unless it ate food).
 */
export const moveSnake = (
  snake: Coordinate[],
  direction: DirectionType,
  food: Coordinate,
): {newSnake: Coordinate[]; ate: boolean; gameOver: boolean} => {
  const head = snake[0];
  const newHead: Coordinate = {
    x: head.x + direction.x,
    y: head.y + direction.y,
  };

  // Wall collision
  if (
    newHead.x < 0 ||
    newHead.x >= GRID_SIZE ||
    newHead.y < 0 ||
    newHead.y >= GRID_SIZE
  ) {
    return {newSnake: snake, ate: false, gameOver: true};
  }

  // Self collision (check against all segments except the tail, which will move away)
  const willEat = newHead.x === food.x && newHead.y === food.y;
  const bodyToCheck = willEat ? snake : snake.slice(0, -1);
  if (bodyToCheck.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
    return {newSnake: snake, ate: false, gameOver: true};
  }

  // Build new snake
  const newSnake = [newHead, ...snake];
  if (!willEat) {
    newSnake.pop(); // Remove tail if didn't eat
  }

  return {newSnake, ate: willEat, gameOver: false};
};

/**
 * Check if a direction change is valid (can't reverse 180°).
 */
export const isOppositeDirection = (
  current: DirectionType,
  next: DirectionType,
): boolean => {
  return current.x + next.x === 0 && current.y + next.y === 0;
};

/**
 * Map keypad number to direction.
 */
export const keyToDirection = (key: number): DirectionType | null => {
  switch (key) {
    case 2:
      return Direction.UP;
    case 8:
      return Direction.DOWN;
    case 4:
      return Direction.LEFT;
    case 6:
      return Direction.RIGHT;
    default:
      return null;
  }
};
