import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {Direction, DirectionType, GameStatus, INITIAL_SNAKE} from '../constants';
import {Coordinate, generateFood, moveSnake, isOppositeDirection} from '../utils';

interface GameState {
  snake: Coordinate[];
  food: Coordinate;
  direction: DirectionType;
  status: GameStatus;
  score: number;
  highScore: number;
}

const initialState: GameState = {
  snake: INITIAL_SNAKE,
  food: generateFood(INITIAL_SNAKE),
  direction: Direction.RIGHT,
  status: 'idle',
  score: 0,
  highScore: 0,
};

const gameSlice = createSlice({
  name: 'game',
  initialState,
  reducers: {
    /** Start or restart the game */
    startGame(state) {
      state.snake = INITIAL_SNAKE;
      state.food = generateFood(INITIAL_SNAKE);
      state.direction = Direction.RIGHT;
      state.status = 'playing';
      state.score = 0;
    },

    /** Pause the game */
    pauseGame(state) {
      if (state.status === 'playing') {
        state.status = 'idle';
      }
    },

    /** Resume the game */
    resumeGame(state) {
      if (state.status === 'idle' && state.score > 0) {
        state.status = 'playing';
      }
    },

    /** Change direction (ignores 180° reversal) */
    changeDirection(state, action: PayloadAction<DirectionType>) {
      const newDirection = action.payload;
      if (!isOppositeDirection(state.direction, newDirection)) {
        state.direction = newDirection;
      }
    },

    /** Advance the game by one tick */
    tick(state) {
      if (state.status !== 'playing') {
        return;
      }

      const {newSnake, ate, gameOver} = moveSnake(
        state.snake,
        state.direction,
        state.food,
      );

      if (gameOver) {
        state.status = 'game_over';
        if (state.score > state.highScore) {
          state.highScore = state.score;
        }
        return;
      }

      state.snake = newSnake;

      if (ate) {
        state.score += 10;
        state.food = generateFood(newSnake);
      }
    },
  },
});

export const {startGame, pauseGame, resumeGame, changeDirection, tick} =
  gameSlice.actions;
export default gameSlice.reducer;
