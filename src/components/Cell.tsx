import React from 'react';
import {View, StyleSheet} from 'react-native';
import {CELL_SIZE, Colors} from '../constants';

interface CellProps {
  type: 'empty' | 'snake_head' | 'snake_body' | 'food';
}

/**
 * A single cell on the game board.
 * Renders differently based on type (empty, snake head, snake body, food).
 */
const Cell: React.FC<CellProps> = React.memo(({type}) => {
  const getCellStyle = () => {
    switch (type) {
      case 'snake_head':
        return styles.snakeHead;
      case 'snake_body':
        return styles.snakeBody;
      case 'food':
        return styles.food;
      default:
        return styles.empty;
    }
  };

  return <View style={[styles.cell, getCellStyle()]} />;
});

const styles = StyleSheet.create({
  cell: {
    width: CELL_SIZE,
    height: CELL_SIZE,
  },
  empty: {
    backgroundColor: 'transparent',
  },
  snakeHead: {
    backgroundColor: Colors.snakeHead,
    borderRadius: 2,
  },
  snakeBody: {
    backgroundColor: Colors.snakeBody,
    borderRadius: 1,
    margin: 0.5,
  },
  food: {
    backgroundColor: Colors.food,
    borderRadius: CELL_SIZE / 2,
    margin: 1,
  },
});

export default Cell;
