import { View, StyleSheet } from 'react-native';
import Svg, { Polygon, G } from 'react-native-svg';

// Pointy-top hexagon, inset so rounded line-joins stay inside the viewBox.
const PTS = '50,4.62 96,31.17 96,84.29 50,110.86 4,84.29 4,31.17';
export const HEX_RATIO = 1.1547;

/**
 * Signature shape. `fill` is a palette token value. `ring` draws a thick outline in that
 * colour around the fill (used for selected buddies).
 */
export default function Hexagon({ size = 80, fill, ring, children, style }) {
  const h = size * HEX_RATIO;
  return (
    <View style={[{ width: size, height: h, alignItems: 'center', justifyContent: 'center' }, style]}>
      <Svg width={size} height={h} viewBox="0 0 100 115.47" style={StyleSheet.absoluteFill}>
        {ring ? (
          <>
            <Polygon points={PTS} fill={ring} stroke={ring} strokeWidth={8} strokeLinejoin="round" />
            <G transform="translate(50 57.735) scale(0.84) translate(-50 -57.735)">
              <Polygon points={PTS} fill={fill} stroke={fill} strokeWidth={8} strokeLinejoin="round" />
            </G>
          </>
        ) : (
          <Polygon points={PTS} fill={fill} stroke={fill} strokeWidth={8} strokeLinejoin="round" />
        )}
      </Svg>
      {children}
    </View>
  );
}
