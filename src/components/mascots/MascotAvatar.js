import { View } from 'react-native';
import Svg, { Circle, Ellipse, Path, Polygon, Rect, Line } from 'react-native-svg';
import Hexagon from '../ui/Hexagon';
import colors from '../../theme/colors';

// Flat SVG mascots in palette colours. Each draws in a 0..100 viewBox, so real artwork
// can replace any one of them by changing only its entry in ART below.
const C = colors;

const Buzzy = () => (
  <>
    <Ellipse cx="26" cy="40" rx="17" ry="11" fill={C.sky[200]} stroke={C.teal[500]} strokeWidth="2" />
    <Ellipse cx="74" cy="40" rx="17" ry="11" fill={C.sky[200]} stroke={C.teal[500]} strokeWidth="2" />
    <Line x1="40" y1="30" x2="34" y2="14" stroke={C.teal[600]} strokeWidth="3" strokeLinecap="round" />
    <Line x1="60" y1="30" x2="66" y2="14" stroke={C.teal[600]} strokeWidth="3" strokeLinecap="round" />
    <Circle cx="33" cy="13" r="4" fill={C.honey[500]} />
    <Circle cx="67" cy="13" r="4" fill={C.honey[500]} />
    <Circle cx="50" cy="56" r="30" fill={C.honey[400]} stroke={C.teal[600]} strokeWidth="3" />
    <Path d="M23 60 Q50 70 77 60" stroke={C.teal[600]} strokeWidth="6" fill="none" strokeLinecap="round" />
    <Path d="M28 74 Q50 83 72 74" stroke={C.teal[600]} strokeWidth="5" fill="none" strokeLinecap="round" />
    <Circle cx="41" cy="48" r="3.4" fill={C.ink[900]} />
    <Circle cx="59" cy="48" r="3.4" fill={C.ink[900]} />
    <Circle cx="35" cy="54" r="4" fill={C.honey[500]} opacity="0.6" />
    <Circle cx="65" cy="54" r="4" fill={C.honey[500]} opacity="0.6" />
    <Path d="M43 55 Q50 62 57 55" stroke={C.ink[900]} strokeWidth="2.5" fill="none" strokeLinecap="round" />
  </>
);

const Birbal = () => (
  <>
    <Polygon points="24,36 32,14 46,28" fill={C.teal[600]} />
    <Polygon points="76,36 68,14 54,28" fill={C.teal[600]} />
    <Ellipse cx="50" cy="58" rx="30" ry="34" fill={C.teal[500]} />
    <Ellipse cx="50" cy="76" rx="16" ry="14" fill={C.sky[200]} />
    <Circle cx="38" cy="50" r="13" fill={C.cream[50]} />
    <Circle cx="62" cy="50" r="13" fill={C.cream[50]} />
    <Circle cx="38" cy="50" r="5.5" fill={C.ink[900]} />
    <Circle cx="62" cy="50" r="5.5" fill={C.ink[900]} />
    <Circle cx="40" cy="48" r="1.8" fill={C.white} />
    <Circle cx="64" cy="48" r="1.8" fill={C.white} />
    <Polygon points="45,58 55,58 50,67" fill={C.honey[400]} />
    <Path d="M24 30 Q50 8 76 30 Z" fill={C.teal[700]} />
    <Rect x="22" y="29" width="56" height="5" rx="2.5" fill={C.teal[900]} />
    <Circle cx="50" cy="22" r="3" fill={C.honey[400]} />
  </>
);

const Kiko = () => (
  <>
    <Polygon points="50,86 12,50 18,14 40,32 60,32 82,14 88,50" fill={C.honey[500]} />
    <Polygon points="24,26 34,38 24,46" fill={C.honey[100]} />
    <Polygon points="76,26 66,38 76,46" fill={C.honey[100]} />
    <Polygon points="50,86 30,58 70,58" fill={C.cream[50]} />
    <Circle cx="36" cy="50" r="3.6" fill={C.ink[900]} />
    <Circle cx="64" cy="50" r="3.6" fill={C.ink[900]} />
    <Circle cx="50" cy="72" r="4.5" fill={C.ink[900]} />
    <Path d="M42 78 Q50 84 58 78" stroke={C.ink[900]} strokeWidth="2" fill="none" strokeLinecap="round" />
  </>
);

const Mochi = () => (
  <>
    <Circle cx="24" cy="26" r="12" fill={C.ink[900]} />
    <Circle cx="76" cy="26" r="12" fill={C.ink[900]} />
    <Circle cx="50" cy="56" r="34" fill={C.cream[50]} stroke={C.ink[200]} strokeWidth="2" />
    <Ellipse cx="35" cy="52" rx="9" ry="12" fill={C.ink[900]} transform="rotate(20 35 52)" />
    <Ellipse cx="65" cy="52" rx="9" ry="12" fill={C.ink[900]} transform="rotate(-20 65 52)" />
    <Circle cx="36" cy="51" r="3" fill={C.white} />
    <Circle cx="64" cy="51" r="3" fill={C.white} />
    <Ellipse cx="50" cy="66" rx="5.5" ry="4" fill={C.ink[900]} />
    <Path d="M44 73 Q50 79 56 73" stroke={C.ink[900]} strokeWidth="2.2" fill="none" strokeLinecap="round" />
  </>
);

const Pip = () => (
  <>
    <Circle cx="20" cy="70" r="8" fill={C.sky[300]} stroke={C.teal[500]} strokeWidth="1.5" />
    <Circle cx="80" cy="70" r="8" fill={C.sky[300]} stroke={C.teal[500]} strokeWidth="1.5" />
    <Circle cx="34" cy="84" r="8" fill={C.sky[300]} stroke={C.teal[500]} strokeWidth="1.5" />
    <Circle cx="66" cy="84" r="8" fill={C.sky[300]} stroke={C.teal[500]} strokeWidth="1.5" />
    <Ellipse cx="50" cy="62" rx="34" ry="26" fill={C.teal[400]} stroke={C.teal[600]} strokeWidth="3" />
    <Path d="M36 52 L64 52 M30 64 L70 64 M42 52 L36 76 M58 52 L64 76" stroke={C.teal[600]} strokeWidth="2.5" strokeLinecap="round" />
    <Circle cx="50" cy="30" r="15" fill={C.sky[300]} stroke={C.teal[500]} strokeWidth="2" />
    <Circle cx="44" cy="28" r="2.8" fill={C.ink[900]} />
    <Circle cx="56" cy="28" r="2.8" fill={C.ink[900]} />
    <Path d="M44 35 Q50 40 56 35" stroke={C.ink[900]} strokeWidth="2" fill="none" strokeLinecap="round" />
  </>
);

const ART = { buzzy: Buzzy, birbal: Birbal, kiko: Kiko, mochi: Mochi, pip: Pip };

export function MascotArt({ id, size = 56 }) {
  const Art = ART[id] || Buzzy;
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Art />
    </Svg>
  );
}

// Mascot on a hexagon tile (default) or bare. `ring` adds the selection ring colour.
export default function MascotAvatar({ id, size = 56, hex = true, ring, fill = colors.sky[100] }) {
  if (!hex) return <MascotArt id={id} size={size} />;
  return (
    <Hexagon size={size} fill={fill} ring={ring}>
      <View>
        <MascotArt id={id} size={size * 0.7} />
      </View>
    </Hexagon>
  );
}
