import Svg, { Circle, Path } from 'react-native-svg';
import colors from '../../theme/colors';

// Friendly child portrait used for the child switcher.
export default function ChildFace({ size = 120 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100" accessibilityLabel="Child avatar">
      <Circle cx="50" cy="50" r="50" fill={colors.sky[200]} />
      <Path d="M18 100 Q20 80 50 80 Q80 80 82 100 Z" fill={colors.teal[600]} />
      <Circle cx="50" cy="50" r="27" fill={colors.honey[300]} />
      <Path d="M22 48 Q22 20 50 20 Q78 20 78 48 Q68 33 50 35 Q32 33 22 48 Z" fill={colors.ink[700]} />
      <Circle cx="40" cy="52" r="3" fill={colors.ink[900]} />
      <Circle cx="60" cy="52" r="3" fill={colors.ink[900]} />
      <Circle cx="34" cy="60" r="4" fill={colors.honey[500]} opacity="0.5" />
      <Circle cx="66" cy="60" r="4" fill={colors.honey[500]} opacity="0.5" />
      <Path d="M42 62 Q50 70 58 62" stroke={colors.ink[900]} strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </Svg>
  );
}
