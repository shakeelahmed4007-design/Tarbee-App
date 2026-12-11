import { useMemo } from 'react';
import { View } from 'react-native';
import Svg, { Polygon } from 'react-native-svg';
import colors from '../../theme/colors';

// Faint honeycomb outline pattern (opacity capped at 8%).
export default function HoneycombPattern({
  width = 200,
  height = 200,
  size = 34,
  color = colors.teal[600],
  opacity = 0.07,
  style,
}) {
  const hexes = useMemo(() => {
    const R = size / Math.sqrt(3);
    const rowStep = R * 1.5;
    const out = [];
    const rows = Math.ceil(height / rowStep) + 1;
    const cols = Math.ceil(width / size) + 1;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cx = c * size + (r % 2 ? size / 2 : 0);
        const cy = r * rowStep;
        const pts = [0, 1, 2, 3, 4, 5]
          .map((k) => {
            const a = ((60 * k - 90) * Math.PI) / 180;
            return `${(cx + R * Math.cos(a)).toFixed(1)},${(cy + R * Math.sin(a)).toFixed(1)}`;
          })
          .join(' ');
        out.push(pts);
      }
    }
    return out;
  }, [width, height, size]);

  return (
    <View pointerEvents="none" style={[{ width, height, opacity: Math.min(opacity, 0.08) }, style]}>
      <Svg width={width} height={height}>
        {hexes.map((p, i) => (
          <Polygon key={i} points={p} fill="none" stroke={color} strokeWidth={1.5} />
        ))}
      </Svg>
    </View>
  );
}
