import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  Easing,
} from 'react-native-reanimated';

function Fill({ pct, className, delay = 0 }) {
  const v = useSharedValue(0);
  useEffect(() => {
    v.value = withDelay(delay, withTiming(pct, { duration: 700, easing: Easing.out(Easing.cubic) }));
  }, [pct, delay, v]);
  const a = useAnimatedStyle(() => ({ width: `${v.value}%` }));
  return (
    <Animated.View style={[{ height: '100%' }, a]}>
      <View className={`h-full w-full ${className}`} />
    </Animated.View>
  );
}

// Single fill on a track. value 0..100.
export function ProgressBar({ value, height = 10, trackClass = 'bg-teal-100', fillClass = 'bg-honey-400' }) {
  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: Math.round(value) }}
      className={`overflow-hidden rounded-full ${trackClass}`}
      style={{ height }}
    >
      <Fill pct={Math.max(0, Math.min(100, value))} className={`rounded-full ${fillClass}`} />
    </View>
  );
}

// Two side-by-side segments, e.g. safe (teal) + nudged (honey).
export function SegmentedBar({ segments, height = 12 }) {
  return (
    <View className="flex-row overflow-hidden rounded-full bg-teal-100" style={{ height }}>
      {segments.map((s, i) => (
        <View key={s.label} style={{ width: `${s.pct}%`, height: '100%', marginLeft: i === 0 ? 0 : 2 }}>
          <Fill pct={100} delay={i * 250} className={s.className} />
        </View>
      ))}
    </View>
  );
}

export default ProgressBar;
