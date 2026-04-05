import React, {useMemo} from 'react';
import {View, StyleSheet} from 'react-native';
import {GRID_SIZE, BOARD_SIZE, CELL_SIZE, Colors} from '../constants';
import {useAppSelector} from '../store';
import Cell from './Cell';

/**
 * The game board component.
 * Renders a GRID_SIZE x GRID_SIZE grid of Cell components.
 * Reads snake and food position from Redux store.
 */
const GameBoard: React.FC = () => {
  const snake = useAppSelector(state => state.game.snake);
  const food = useAppSelector(state => state.game.food);

  // Pre-compute a lookup set for fast cell type checking
  const cellTypes = useMemo(() => {
    const map = new Map<string, 'snake_head' | 'snake_body' | 'food'>();

    // Mark food
    map.set(`${food.x},${food.y}`, 'food');

    // Mark snake segments
    snake.forEach((segment, index) => {
      const key = `${segment.x},${segment.y}`;
      map.set(key, index === 0 ? 'snake_head' : 'snake_body');
    });

    return map;
  }, [snake, food]);

  // Render the grid row by row
  const rows = useMemo(() => {
    const grid = [];
    for (let y = 0; y < GRID_SIZE; y++) {
      const row = [];
      for (let x = 0; x < GRID_SIZE; x++) {
        const type = cellTypes.get(`${x},${y}`) || 'empty';
        row.push(<Cell key={`${x}-${y}`} type={type} />);
      }
      grid.push(
        <View key={`row-${y}`} style={styles.row}>
          {row}
        </View>,
      );
    }
    return grid;
  }, [cellTypes]);

  return (
    <View style={styles.boardContainer}>
      <View style={styles.screenBezel}>
        <View style={styles.board}>{rows}</View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  boardContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  screenBezel: {
    backgroundColor: Colors.screenBgDark,
    borderRadius: 8,
    padding: 6,
    borderWidth: 2,
    borderColor: '#6A7A0A',
  },
  board: {
    width: BOARD_SIZE,
    height: BOARD_SIZE,
    backgroundColor: Colors.screenBg,
    borderRadius: 4,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    height: CELL_SIZE,
  },
});

export default GameBoard;
