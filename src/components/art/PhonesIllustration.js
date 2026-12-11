import { useEffect } from 'react';
import Svg, { G, Polygon, Rect } from 'react-native-svg';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  Easing,
  useReducedMotion,
} from 'react-native-reanimated';
import colors from '../../theme/colors';

function hex(cx, cy, R) {
  return [0, 1, 2, 3, 4, 5]
    .map((k) => {
      const a = ((60 * k - 90) * Math.PI) / 180;
      return `${(cx + R * Math.cos(a)).toFixed(1)},${(cy + R * Math.sin(a)).toFixed(1)}`;
    })
    .join(' ');
}

// Cluster of 7 hexes (centre + 6 around) = honeycomb on a phone screen.
function Cluster({ cx, cy, R, fills }) {
  const d = R * 1.76;
  const centers = [[0, 0]];
  for (let k = 0; k < 6; k++) {
    const a = (60 * k * Math.PI) / 180;
    centers.push([d * Math.cos(a), d * Math.sin(a)]);
  }
  return centers.map(([dx, dy], i) => (
    <Polygon key={i} points={hex(cx + dx, cy + dy, R)} fill={fills[i % fills.length]} />
  ));
}

// Two phones with honeycomb screens (honey + teal), gently floating.
export default function PhonesIllustration({ width = 300, height = 190 }) {
  const reduce = useReducedMotion();
  const y = useSharedValue(0);

  useEffect(() => {
    if (reduce) return;
    y.value = withRepeat(
      withSequence(
        withTiming(-6, { duration: 1600, easing: Easing.inOut(Easing.quad) }),
        withTiming(0, { duration: 1600, easing: Easing.inOut(Easing.quad) })
      ),
      -1
    );
  }, [reduce, y]);

  const a = useAnimatedStyle(() => ({ transform: [{ translateY: y.value }] }));

  return (
    <Animated.View style={[{ alignItems: 'center' }, a]} accessibilityLabel="Two phones connected by honeycomb">
      <Svg width={width} height={height} viewBox="0 0 300 190">
        <G transform="rotate(-5 105 100)">
          <Rect x="52" y="18" width="104" height="164" rx="20" fill={colors.cream[50]} stroke={colors.ink[200]} strokeWidth="2" />
          <Rect x="60" y="30" width="88" height="140" rx="12" fill={colors.honey[100]} />
          <Cluster cx={104} cy={100} R={13} fills={[colors.honey[400], colors.honey[300], colors.honey[500]]} />
        </G>
        <G transform="rotate(5 200 104)">
          <Rect x="148" y="22" width="104" height="164" rx="20" fill={colors.teal[700]} />
          <Rect x="156" y="34" width="88" height="140" rx="12" fill={colors.teal[600]} />
          <Cluster cx={200} cy={104} R={13} fills={[colors.teal[400], colors.teal[200], colors.teal[500]]} />
        </G>
      </Svg>
    </Animated.View>
  );
}
