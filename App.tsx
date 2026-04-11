import React, {useEffect, useRef} from 'react';
import {
  StatusBar,
  StyleSheet,
  View,
  SafeAreaView,
  PanResponder,
  TouchableOpacity,
  Text,
} from 'react-native';
import {Provider} from 'react-redux';
import {SafeAreaProvider} from 'react-native-safe-area-context';

import {
  store,
  useAppDispatch,
  useAppSelector,
  tick,
  changeDirection,
  startGame,
} from './src/store';
import {GAME_SPEED, Direction, Colors} from './src/constants';

import Header from './src/components/Header';
import GameBoard from './src/components/GameBoard';
import GameOverOverlay from './src/components/GameOverOverlay';

/**
 * Modern-Retro D-Pad with Screen-Matched Arrows
 */
const DPad = ({onPress}: {onPress: (dir: any) => void}) => {
  return (
    <View style={styles.dpadContainer}>
      <View style={styles.dpadRow}>
        <TouchableOpacity 
          style={[styles.dpadButton, styles.dpadUp]} 
          onPress={() => onPress(Direction.UP)}
          activeOpacity={0.7}
        >
          <Text style={styles.dpadText}>▲</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.dpadRow}>
        <TouchableOpacity 
          style={[styles.dpadButton, styles.dpadLeft]} 
          onPress={() => onPress(Direction.LEFT)}
          activeOpacity={0.7}
        >
          <Text style={styles.dpadText}>◀</Text>
        </TouchableOpacity>
        <View style={styles.dpadCenter}>
          <View style={styles.speakerGrill} />
        </View>
        <TouchableOpacity 
          style={[styles.dpadButton, styles.dpadRight]} 
          onPress={() => onPress(Direction.RIGHT)}
          activeOpacity={0.7}
        >
          <Text style={styles.dpadText}>▶</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.dpadRow}>
        <TouchableOpacity 
          style={[styles.dpadButton, styles.dpadDown]} 
          onPress={() => onPress(Direction.DOWN)}
          activeOpacity={0.7}
        >
          <Text style={styles.dpadText}>▼</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const AppContent = () => {
  const dispatch = useAppDispatch();
  const status = useAppSelector(state => state.game.status);

  // Initialize the game loop
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (status === 'playing') {
      interval = setInterval(() => {
        dispatch(tick());
      }, GAME_SPEED);
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [status, dispatch]);

  // Handle Swipe
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderRelease: (e, gestureState) => {
        const {dx, dy} = gestureState;
        const absX = Math.abs(dx);
        const absY = Math.abs(dy);

        if (absX > absY && absX > 30) {
          dispatch(changeDirection(dx > 0 ? Direction.RIGHT : Direction.LEFT));
        } else if (absY > absX && absY > 30) {
          dispatch(changeDirection(dy > 0 ? Direction.DOWN : Direction.UP));
        } else if (absX < 10 && absY < 10) {
          handleTap();
        }
      },
    }),
  ).current;

  const handleTap = () => {
    if (status === 'idle' || status === 'game_over') {
      dispatch(startGame());
    }
  };

  const handleDPadPress = (dir: any) => {
    dispatch(changeDirection(dir));
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />
      
      <View style={styles.container}>
        {/* Subtle Backdrop Glow */}
        <View style={styles.backdropGlow} />
        
        {/* Modern Handheld Body: Midnight Edition */}
        <View style={styles.handheldBody}>
          <View style={styles.speakerTop}>
            <View style={styles.speakerSensor} />
            <View style={styles.speakerStrip} />
          </View>
          
          <View style={styles.screenBezel}>
            <View style={styles.screenFrame}>
              <View style={styles.screenInset}>
                <Header />
                <View style={styles.lcdScreen} {...panResponder.panHandlers}>
                  <GameBoard />
                  {status === 'game_over' && <GameOverOverlay />}
                  
                  {(status === 'idle' || status === 'game_over') && (
                    <View style={styles.tapToStartContainer}>
                      <TouchableOpacity onPress={handleTap} activeOpacity={0.7} style={styles.startButton}>
                        <Text style={styles.startText}>{status === 'game_over' ? 'GAME OVER - TAP' : 'TAP TO START'}</Text>
                      </TouchableOpacity>
                    </View>
                  )}
                </View>
              </View>
            </View>
          </View>

          <View style={styles.buttonsSection}>
            <DPad onPress={handleDPadPress} />
            <Text style={styles.brandUtility}>Classic Pro Premium</Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

function App(): React.JSX.Element {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <AppContent />
      </SafeAreaProvider>
    </Provider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#000',
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
    overflow: 'hidden',
    backgroundColor: '#0A0A0C',
  },
  backdropGlow: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(164, 230, 29, 0.05)',
    zIndex: -1,
  },
  handheldBody: {
    width: '100%',
    maxWidth: 390,
    backgroundColor: '#1E1E22', 
    borderRadius: 75, 
    padding: 15,
    paddingTop: 30,
    paddingBottom: 45,
    borderWidth: 2,
    borderColor: '#333',
    elevation: 30,
    shadowColor: '#000',
    shadowOpacity: 0.8,
    shadowRadius: 40,
  },
  speakerTop: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
  },
  speakerSensor: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#111',
    marginRight: 10,
  },
  speakerStrip: {
    width: 60,
    height: 6,
    backgroundColor: '#111',
    borderRadius: 3,
  },
  screenBezel: {
    backgroundColor: '#2A2A2E',
    borderRadius: 32,
    padding: 6,
    borderWidth: 2,
    borderColor: '#3D3D42',
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  screenFrame: {
    backgroundColor: '#151518',
    borderRadius: 26,
    padding: 14,
    borderWidth: 1,
    borderColor: '#000',
    alignItems: 'center',
    justifyContent: 'center',
  },
  screenInset: {
    backgroundColor: '#222',
    padding: 3,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#333',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  lcdScreen: {
    backgroundColor: '#A4E61D',
    padding: 4,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 4,
  },
  buttonsSection: {
    alignItems: 'center',
    marginTop: 35,
  },
  dpadContainer: {
    marginTop: 10,
  },
  dpadRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dpadButton: {
    width: 72,
    height: 62,
    backgroundColor: '#252528', 
    borderRadius: 22, 
    justifyContent: 'center',
    alignItems: 'center',
    margin: 6,
    borderWidth: 1,
    borderColor: '#333',
    elevation: 10,
    shadowColor: '#000',
    shadowOpacity: 0.4,
    shadowRadius: 5,
  },
  dpadUp: { },
  dpadDown: { },
  dpadLeft: { },
  dpadRight: { },
  dpadText: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#A4E61D', 
    textShadowColor: 'rgba(164, 230, 29, 0.4)',
    textShadowOffset: {width: 0, height: 0},
    textShadowRadius: 8,
  },
  dpadCenter: {
    width: 70,
    height: 70,
    justifyContent: 'center',
    alignItems: 'center',
  },
  speakerGrill: {
    width: 30,
    height: 30,
    backgroundColor: '#1A1A1D',
    borderRadius: 15,
    borderWidth: 3,
    borderColor: '#2D2D30',
  },
  brandUtility: {
    color: '#444',
    fontSize: 10,
    fontWeight: '900',
    marginTop: 20,
    letterSpacing: 4,
    textTransform: 'uppercase',
  },
  tapToStartContainer: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(164, 230, 29, 0.05)',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
    zIndex: 100,
  },
  startButton: {
    backgroundColor: 'rgba(8, 28, 8, 0.95)',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#A4E61D',
  },
  startText: {
    color: '#A4E61D',
    fontSize: 13,
    fontWeight: '900',
    textAlign: 'center',
    letterSpacing: 1,
  },
});

export default App;
