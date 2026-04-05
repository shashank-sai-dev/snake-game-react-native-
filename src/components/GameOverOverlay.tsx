import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {Colors} from '../constants';
import {useAppSelector} from '../store';

/**
 * Game Over overlay displayed on top of the GameBoard when the game ends.
 */
const GameOverOverlay: React.FC = () => {
  const status = useAppSelector(state => state.game.status);
  const score = useAppSelector(state => state.game.score);

  if (status !== 'game_over') {
    return null;
  }

  return (
    <View style={styles.overlay}>
      <View style={styles.content}>
        <Text style={styles.gameOverText}>GAME</Text>
        <Text style={styles.gameOverText}>OVER</Text>
        <View style={styles.divider} />
        <Text style={styles.finalScore}>Score: {score}</Text>
        <Text style={styles.retryHint}>Press START to retry</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: Colors.gameOverOverlay,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 4,
  },
  content: {
    alignItems: 'center',
  },
  gameOverText: {
    fontSize: 32,
    fontWeight: '900',
    color: Colors.screenBg,
    letterSpacing: 8,
    lineHeight: 38,
  },
  divider: {
    width: 60,
    height: 2,
    backgroundColor: Colors.screenBg,
    marginVertical: 10,
    borderRadius: 1,
  },
  finalScore: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.screenBg,
    letterSpacing: 2,
  },
  retryHint: {
    fontSize: 10,
    color: Colors.screenBg,
    marginTop: 8,
    letterSpacing: 1,
    opacity: 0.8,
  },
});

export default GameOverOverlay;
