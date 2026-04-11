import React from 'react';
import {View, StyleSheet} from 'react-native';
import {CELL_SIZE, Colors, DirectionType} from '../constants';

interface CellProps {
  type: 'empty' | 'snake_head' | 'snake_body' | 'food';
  direction?: DirectionType;
  index?: number;
  isLast?: boolean;
}

/**
 * Authentic Nokia Snake Cell
 * Optimized to show individual "pixels" with gaps for that classic look.
 */
const Cell: React.FC<CellProps> = React.memo(({type, direction}) => {
  const getCellStyle = () => {
    switch (type) {
      case 'snake_head':
      case 'snake_body':
        return styles.snakePixel;
      case 'food':
        return styles.foodPixel;
      default:
        return styles.empty;
    }
  };

  const getEyeStyles = () => {
    if (!direction) return styles.eyeContainerVertical;
    if (direction.x !== 0) return styles.eyeContainerVertical;
    return styles.eyeContainerHorizontal;
  };

  return (
    <View style={styles.cell}>
      <View style={[getCellStyle()]}>
        {type === 'snake_head' && (
          <View style={getEyeStyles()}>
            <View style={styles.eye} />
            <View style={styles.eye} />
          </View>
        )}
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  cell: {
    width: CELL_SIZE,
    height: CELL_SIZE,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  empty: {
    backgroundColor: 'transparent',
  },
  snakePixel: {
    backgroundColor: Colors.snakeBody,
    width: CELL_SIZE - 1.5, // Creates a small gap between segments
    height: CELL_SIZE - 1.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  foodPixel: {
    backgroundColor: Colors.snakeBody,
    width: CELL_SIZE / 2, // Small pixel for food
    height: CELL_SIZE / 2,
  },
  eyeContainerVertical: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    paddingHorizontal: 1,
  },
  eyeContainerHorizontal: {
    flexDirection: 'column',
    justifyContent: 'space-around',
    height: '100%',
    paddingVertical: 1,
  },
  eye: {
    width: 2,
    height: 2,
    backgroundColor: Colors.screenBg, // Eye "hole"
  },
});

export default Cell;
