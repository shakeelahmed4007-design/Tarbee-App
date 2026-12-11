import { useEffect } from 'react';
import { Pressable } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { tap } from '../../utils/haptics';
import colors from '../../theme/colors';

const W = 52;
const H = 32;
const KNOB = 26;

export default function ToggleSwitch({ value, onValueChange, accessibilityLabel }) {
  const x = useSharedValue(value ? 1 : 0);

  useEffect(() => {
    x.value = withSpring(value ? 1 : 0, { damping: 16, stiffness: 220 });
  }, [value, x]);

  const knob = useAnimatedStyle(() => ({ transform: [{ translateX: 3 + x.value * (W - KNOB - 6) }] }));

  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityState={{ checked: value }}
      accessibilityLabel={accessibilityLabel}
      onPress={() => {
        tap();
        onValueChange(!value);
      }}
      hitSlop={6}
      className={`justify-center rounded-full ${value ? 'bg-teal-600' : 'bg-ink-200'}`}
      style={{ width: W, height: H }}
    >
      <Animated.View
        style={[
          { width: KNOB, height: KNOB, borderRadius: KNOB / 2, backgroundColor: colors.white },
          knob,
        ]}
      />
    </Pressable>
  );
}
