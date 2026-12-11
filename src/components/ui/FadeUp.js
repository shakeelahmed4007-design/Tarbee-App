import { useEffect } from 'react';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withDelay,
  withTiming,
  Easing,
  useReducedMotion,
} from 'react-native-reanimated';

// Staggered fade-up used for sections on screen enter (<= 350ms).
export default function FadeUp({ index = 0, children, style }) {
  const reduce = useReducedMotion();
  const v = useSharedValue(reduce ? 1 : 0);

  useEffect(() => {
    if (reduce) return;
    v.value = withDelay(index * 60, withTiming(1, { duration: 320, easing: Easing.out(Easing.cubic) }));
  }, [index, reduce, v]);

  const a = useAnimatedStyle(() => ({
    opacity: v.value,
    transform: [{ translateY: (1 - v.value) * 14 }],
  }));

  return <Animated.View style={[a, style]}>{children}</Animated.View>;
}
