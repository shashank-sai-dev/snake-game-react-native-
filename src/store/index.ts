export {store} from './store';
export type {RootState, AppDispatch} from './store';
export {useAppDispatch, useAppSelector} from './hooks';
export {startGame, pauseGame, resumeGame, changeDirection, tick} from './gameSlice';
