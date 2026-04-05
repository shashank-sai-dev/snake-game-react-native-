import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {Colors} from '../constants';
import {useAppSelector} from '../store';

/**
 * Header component displaying score, high score, and game status.
 * Reads state from Redux store.
 */
const Header: React.FC = () => {
  const score = useAppSelector(state => state.game.score);
  const highScore = useAppSelector(state => state.game.highScore);
  const status = useAppSelector(state => state.game.status);

  const getStatusText = (): string => {
    switch (status) {
      case 'idle':
        return 'Press START';
      case 'playing':
        return 'Playing';
      case 'game_over':
        return 'Game Over!';
      default:
        return '';
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.brandRow}>
        <Text style={styles.brandText}>NOKIA</Text>
      </View>
      <View style={styles.scoreRow}>
        <View style={styles.scoreBlock}>
          <Text style={styles.scoreLabel}>SCORE</Text>
          <Text style={styles.scoreValue}>{score}</Text>
        </View>
        <View style={styles.statusBlock}>
          <Text
            style={[
              styles.statusText,
              status === 'game_over' && styles.gameOverText,
            ]}>
            {getStatusText()}
          </Text>
        </View>
        <View style={styles.scoreBlock}>
          <Text style={styles.scoreLabel}>HIGH</Text>
          <Text style={styles.scoreValue}>{highScore}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 12,
  },
  brandRow: {
    alignItems: 'center',
    marginBottom: 8,
  },
  brandText: {
    fontSize: 16,
    fontWeight: '900',
    color: Colors.textSecondary,
    letterSpacing: 6,
  },
  scoreRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.scoreBg,
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  scoreBlock: {
    alignItems: 'center',
  },
  scoreLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: Colors.textSecondary,
    letterSpacing: 2,
  },
  scoreValue: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.accentGreen,
    marginTop: 2,
  },
  statusBlock: {
    alignItems: 'center',
  },
  statusText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textSecondary,
    letterSpacing: 1,
  },
  gameOverText: {
    color: Colors.accentRed,
  },
});

export default Header;
