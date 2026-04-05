import React, {useCallback} from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import {Colors} from '../constants';
import {useAppDispatch, useAppSelector, changeDirection, startGame} from '../store';
import {keyToDirection} from '../utils';

/**
 * Reusable button for the keypad grid.
 */
interface KeypadButtonProps {
  label: string;
  sublabel?: string;
  onPress: () => void;
  style?: object;
  isDpad?: boolean;
}

const KeypadButton: React.FC<KeypadButtonProps> = React.memo(
  ({label, sublabel, onPress, style, isDpad}) => (
    <TouchableOpacity
      activeOpacity={0.6}
      onPress={onPress}
      style={[styles.button, isDpad && styles.dpadButton, style]}>
      <Text style={[styles.buttonLabel, isDpad && styles.dpadLabel]}>
        {label}
      </Text>
      {sublabel && <Text style={styles.buttonSublabel}>{sublabel}</Text>}
    </TouchableOpacity>
  ),
);

/**
 * Nokia-style keypad with D-pad controls (2=Up, 4=Left, 6=Right, 8=Down)
 * and a central 5/Start button.
 */
const Keypad: React.FC = () => {
  const dispatch = useAppDispatch();
  const status = useAppSelector(state => state.game.status);

  const handleDirectionPress = useCallback(
    (key: number) => {
      if (status !== 'playing') {
        return;
      }
      const dir = keyToDirection(key);
      if (dir) {
        dispatch(changeDirection(dir));
      }
    },
    [dispatch, status],
  );

  const handleStartPress = useCallback(() => {
    dispatch(startGame());
  }, [dispatch]);

  return (
    <View style={styles.container}>
      {/* D-Pad area */}
      <View style={styles.dpadContainer}>
        {/* Row 1: Up (2) */}
        <View style={styles.dpadRow}>
          <KeypadButton
            label="▲"
            sublabel="2"
            onPress={() => handleDirectionPress(2)}
            isDpad
          />
        </View>

        {/* Row 2: Left (4), Start (5), Right (6) */}
        <View style={styles.dpadRow}>
          <KeypadButton
            label="◄"
            sublabel="4"
            onPress={() => handleDirectionPress(4)}
            isDpad
          />
          <TouchableOpacity
            activeOpacity={0.6}
            onPress={handleStartPress}
            style={styles.startButton}>
            <Text style={styles.startButtonText}>
              {status === 'game_over' ? '↻' : '▶'}
            </Text>
            <Text style={styles.startLabel}>
              {status === 'game_over' ? 'RETRY' : 'START'}
            </Text>
          </TouchableOpacity>
          <KeypadButton
            label="►"
            sublabel="6"
            onPress={() => handleDirectionPress(6)}
            isDpad
          />
        </View>

        {/* Row 3: Down (8) */}
        <View style={styles.dpadRow}>
          <KeypadButton
            label="▼"
            sublabel="8"
            onPress={() => handleDirectionPress(8)}
            isDpad
          />
        </View>
      </View>

      {/* Number pad below */}
      <View style={styles.numpadContainer}>
        <View style={styles.numpadRow}>
          <KeypadButton label="1" onPress={() => {}} />
          <KeypadButton label="2" sublabel="ABC" onPress={() => handleDirectionPress(2)} />
          <KeypadButton label="3" sublabel="DEF" onPress={() => handleDirectionPress(3)} />
        </View>
        <View style={styles.numpadRow}>
          <KeypadButton label="4" sublabel="GHI" onPress={() => handleDirectionPress(4)} />
          <KeypadButton label="5" sublabel="JKL" onPress={handleStartPress} />
          <KeypadButton label="6" sublabel="MNO" onPress={() => handleDirectionPress(6)} />
        </View>
        <View style={styles.numpadRow}>
          <KeypadButton label="7" sublabel="PQRS" onPress={() => {}} />
          <KeypadButton label="8" sublabel="TUV" onPress={() => handleDirectionPress(8)} />
          <KeypadButton label="9" sublabel="WXYZ" onPress={() => {}} />
        </View>
        <View style={styles.numpadRow}>
          <KeypadButton label="*" onPress={() => {}} />
          <KeypadButton label="0" sublabel="+" onPress={() => {}} />
          <KeypadButton label="#" onPress={() => {}} />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingTop: 16,
    paddingBottom: 8,
  },
  // D-Pad
  dpadContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  dpadRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dpadButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.dpadBg,
    margin: 4,
    borderWidth: 1,
    borderColor: Colors.phoneAccent,
  },
  dpadLabel: {
    fontSize: 20,
    color: Colors.textPrimary,
  },
  // Start button
  startButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.accentGreen,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 8,
    elevation: 4,
    shadowColor: Colors.accentGreen,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.4,
    shadowRadius: 6,
  },
  startButtonText: {
    fontSize: 22,
    color: '#FFFFFF',
    fontWeight: '800',
  },
  startLabel: {
    fontSize: 8,
    color: '#FFFFFF',
    fontWeight: '700',
    letterSpacing: 1,
    marginTop: 1,
  },
  // Number pad
  numpadContainer: {
    alignItems: 'center',
  },
  numpadRow: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  button: {
    width: 70,
    height: 42,
    borderRadius: 8,
    backgroundColor: Colors.buttonBg,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 3,
    borderWidth: 1,
    borderColor: Colors.phoneAccent,
  },
  buttonLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.buttonText,
  },
  buttonSublabel: {
    fontSize: 7,
    color: Colors.textSecondary,
    letterSpacing: 1,
    marginTop: 1,
  },
});

export default Keypad;
