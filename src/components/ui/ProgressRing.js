import { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import Animated, {
  useSharedValue,
  useAnimatedProps,
  useAnimatedStyle,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import colors from '../../theme/colors';

const ACircle = Animated.createAnimatedComponent(Circle);

// Teal arc with a honey end-cap dot. progress 0..1. Children are centred inside.
export default function ProgressRing({ progress, size = 120, stroke = 14, children }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const p = useSharedValue(0);

  useEffect(() => {
    p.value = withTiming(Math.max(0, Math.min(1, progress)), { duration: 900, easing: Easing.out(Easing.cubic) });
  }, [progress, p]);

  const arc = useAnimatedProps(() => ({ strokeDashoffset: c * (1 - p.value) }));
  const rot = useAnimatedStyle(() => ({ transform: [{ rotate: `${p.value * 360}deg` }] }));
  const cap = stroke * 0.7;

  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: Math.round(progress * 100) }}
      style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}
    >
      <Svg width={size} height={size} style={StyleSheet.absoluteFill}>
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={colors.teal[100]} strokeWidth={stroke} fill="none" />
        <ACircle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={colors.teal[600]}
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={c}
          animatedProps={arc}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </Svg>
      <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, rot]}>
        <View
          style={{
            position: 'absolute',
            top: stroke / 2 - cap / 2,
            left: size / 2 - cap / 2,
            width: cap,
            height: cap,
            borderRadius: cap / 2,
            backgroundColor: colors.honey[400],
          }}
        />
      </Animated.View>
      {children}
    </View>
  );
}
