import { useEffect, useState } from 'react';
import { View } from 'react-native';
import Svg, { Line, Rect, Text as SvgText } from 'react-native-svg';
import Animated, {
  useSharedValue,
  useAnimatedProps,
  withDelay,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import colors from '../../theme/colors';

const ARect = Animated.createAnimatedComponent(Rect);

function Bar({ x, width, baseY, targetH, fill, delay }) {
  const p = useSharedValue(0);
  useEffect(() => {
    p.value = 0;
    p.value = withDelay(delay, withTiming(1, { duration: 650, easing: Easing.out(Easing.cubic) }));
  }, [targetH, delay, p]);
  const props = useAnimatedProps(() => ({
    y: baseY - targetH * p.value,
    height: Math.max(targetH * p.value, 0),
  }));
  return (
    <ARect x={x} y={baseY} width={width} height={0} rx={Math.min(width / 2.6, 10)} fill={fill} animatedProps={props} />
  );
}

/**
 * Custom SVG bar chart drawn straight onto the background (no box).
 * data: [{label, value}]. The tallest bar is highlighted honey-400, the rest teal-400.
 */
export default function BarChart({ data, height = 170 }) {
  const [w, setW] = useState(0);
  const labelH = 24;
  const top = 8;
  const plotH = height - labelH - top;
  const max = Math.max(...data.map((d) => d.value), 1);
  const scaleMax = Math.ceil(max / 30) * 30;
  const baseY = top + plotH;
  const slot = w / data.length;
  const barW = Math.min(slot * 0.56, 34);
  const hiIndex = data.reduce((best, d, i) => (d.value > data[best].value ? i : best), 0);

  return (
    <View
      onLayout={(e) => setW(e.nativeEvent.layout.width)}
      accessible
      accessibilityLabel={`Bar chart. ${data.map((d) => `${d.label} ${d.value} minutes`).join(', ')}`}
      style={{ height }}
    >
      {w > 0 && (
        <Svg width={w} height={height}>
          {[0, 1, 2, 3].map((i) => {
            const y = top + (plotH * i) / 3;
            return <Line key={i} x1={0} x2={w} y1={y} y2={y} stroke={colors.ink[200]} strokeWidth={1} />;
          })}
          {data.map((d, i) => {
            const cx = slot * i + slot / 2;
            const h = (d.value / scaleMax) * plotH;
            return (
              <Bar
                key={`${d.label}-${d.value}`}
                x={cx - barW / 2}
                width={barW}
                baseY={baseY}
                targetH={h}
                fill={i === hiIndex ? colors.honey[400] : colors.teal[400]}
                delay={i * 60}
              />
            );
          })}
          {data.map((d, i) => (
            <SvgText
              key={d.label}
              x={slot * i + slot / 2}
              y={height - 6}
              fontSize={12}
              fontFamily="Nunito_600SemiBold"
              fill={colors.ink[700]}
              textAnchor="middle"
            >
              {d.label}
            </SvgText>
          ))}
        </Svg>
      )}
    </View>
  );
}
