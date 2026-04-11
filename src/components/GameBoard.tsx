import React, {useMemo} from 'react';
import {View, StyleSheet} from 'react-native';
import {GRID_SIZE, BOARD_SIZE, CELL_SIZE, Colors} from '../constants';
import {useAppSelector} from '../store';
import Cell from './Cell';

interface CellInfo {
  type: 'empty' | 'snake_head' | 'snake_body' | 'food';
}

/**
 * Authentic Nokia GameBoard
 * Purely the grid of cells. Borders are handled by the parent screen container.
 */
const GameBoard: React.FC = () => {
  const snake = useAppSelector(state => state.game.snake);
  const food = useAppSelector(state => state.game.food);
  const direction = useAppSelector(state => state.game.direction);

  // Pre-compute lookup map for cells
  const cellMap = useMemo(() => {
    const map = new Map<string, CellInfo>();

    // Mark food
    map.set(`${food.x},${food.y}`, {type: 'food'});

    // Mark snake segments
    snake.forEach((segment, index) => {
      const key = `${segment.x},${segment.y}`;
      map.set(key, {
        type: index === 0 ? 'snake_head' : 'snake_body',
      });
    });

    return map;
  }, [snake, food]);

  // Render the grid
  const rows = useMemo(() => {
    const grid = [];
    for (let y = 0; y < GRID_SIZE; y++) {
      const row = [];
      for (let x = 0; x < GRID_SIZE; x++) {
        const info = cellMap.get(`${x},${y}`);
        row.push(
          <Cell 
            key={`${x}-${y}`} 
            type={info?.type || 'empty'} 
            direction={info?.type === 'snake_head' ? direction : undefined}
          />
        );
      }
      grid.push(
        <View key={`row-${y}`} style={styles.row}>
          {row}
        </View>,
      );
    }
    return grid;
  }, [cellMap, direction]);

  return (
    <View style={styles.board}>
      {rows}
    </View>
  );
};

const styles = StyleSheet.create({
  board: {
    width: BOARD_SIZE,
    height: BOARD_SIZE,
    backgroundColor: Colors.screenBg,
    // Ensure the grid is perfectly contained
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    height: CELL_SIZE,
  },
});

export default GameBoard;
