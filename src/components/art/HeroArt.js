import { View } from 'react-native';
import { Image } from 'expo-image';
import Svg, { Circle, Ellipse, G, Path, Polygon, Rect } from 'react-native-svg';
import colors from '../../theme/colors';
import { heroImages } from '../../data/heroImages';

const C = colors;

function Face({ x, y, r }) {
  return (
    <>
      <Circle cx={x - r * 0.36} cy={y + r * 0.05} r={r * 0.09} fill={C.ink[900]} />
      <Circle cx={x + r * 0.36} cy={y + r * 0.05} r={r * 0.09} fill={C.ink[900]} />
      <Path
        d={`M${x - r * 0.3} ${y + r * 0.38} Q${x} ${y + r * 0.7} ${x + r * 0.3} ${y + r * 0.38}`}
        stroke={C.ink[900]}
        strokeWidth={r * 0.08}
        fill="none"
        strokeLinecap="round"
      />
    </>
  );
}

function ParentArt() {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 360 220" preserveAspectRatio="xMidYMid slice">
      <Rect width="360" height="220" fill={C.sky[200]} />
      <Circle cx="305" cy="46" r="58" fill={C.honey[200]} />
      <Rect y="178" width="360" height="42" fill={C.honey[300]} />
      {/* parent */}
      <Path d="M62 220 Q62 140 126 140 Q190 140 190 220 Z" fill={C.teal[500]} />
      <Circle cx="126" cy="100" r="34" fill={C.honey[300]} />
      <Path d="M92 98 Q96 62 128 64 Q160 66 160 98 Q146 80 126 82 Q106 82 92 98 Z" fill={C.ink[700]} />
      <Face x={126} y={102} r={34} />
      {/* child */}
      <Path d="M196 220 Q196 166 232 166 Q268 166 268 220 Z" fill={C.honey[500]} />
      <Circle cx="232" cy="138" r="25" fill={C.honey[300]} />
      <Path d="M207 136 Q208 112 233 112 Q258 112 257 136 Q246 124 232 125 Q218 124 207 136 Z" fill={C.honey[700]} />
      <Face x={232} y={140} r={25} />
      {/* piggy bank */}
      <Ellipse cx="304" cy="192" rx="36" ry="26" fill={C.teal[400]} />
      <Polygon points="282,172 290,158 298,172" fill={C.teal[500]} />
      <Ellipse cx="338" cy="194" rx="9" ry="8" fill={C.teal[500]} />
      <Rect x="296" y="166" width="22" height="4" rx="2" fill={C.teal[900]} />
      <Rect x="284" y="210" width="8" height="10" rx="3" fill={C.teal[500]} />
      <Rect x="314" y="210" width="8" height="10" rx="3" fill={C.teal[500]} />
    </Svg>
  );
}

function ChildArt() {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 360 220" preserveAspectRatio="xMidYMid slice">
      <Rect width="360" height="220" fill={C.honey[200]} />
      <Circle cx="50" cy="48" r="38" fill={C.sky[200]} />
      <Circle cx="318" cy="38" r="26" fill={C.teal[100]} />
      <Circle cx="290" cy="96" r="14" fill={C.honey[400]} />
      <Rect y="184" width="360" height="36" fill={C.sky[300]} />
      <Path d="M108 220 Q108 150 180 150 Q252 150 252 220 Z" fill={C.teal[500]} />
      <Circle cx="180" cy="106" r="38" fill={C.honey[300]} />
      <Path d="M142 100 Q144 62 182 62 Q220 62 218 100 Q204 80 180 82 Q156 80 142 100 Z" fill={C.ink[700]} />
      <Circle cx="166" cy="106" r="4" fill={C.ink[900]} />
      <Circle cx="194" cy="106" r="4" fill={C.ink[900]} />
      <Path d="M162 120 Q180 140 198 120 Z" fill={C.ink[900]} />
      <Circle cx="152" cy="118" r="6" fill={C.honey[500]} opacity="0.5" />
      <Circle cx="208" cy="118" r="6" fill={C.honey[500]} opacity="0.5" />
      {/* drawing */}
      <G transform="rotate(-6 288 168)">
        <Rect x="254" y="136" width="76" height="56" rx="6" fill={C.cream[50]} />
        <Path d="M264 176 Q276 150 288 170 T314 156" stroke={C.teal[400]} strokeWidth="4" fill="none" strokeLinecap="round" />
        <Circle cx="306" cy="148" r="6" fill={C.honey[500]} />
      </G>
      {/* pencils */}
      <Rect x="40" y="150" width="12" height="52" rx="3" fill={C.honey[500]} />
      <Rect x="58" y="158" width="12" height="44" rx="3" fill={C.teal[600]} />
      <Rect x="76" y="146" width="12" height="56" rx="3" fill={C.teal[400]} />
    </Svg>
  );
}

// Role Select hero. Drop real photos into assets/images and register them in
// src/data/heroImages.js — until then these illustrations are used.
export default function HeroArt({ kind }) {
  const photo = heroImages[kind];
  if (photo) {
    return <Image source={photo} style={{ width: '100%', height: '100%' }} contentFit="cover" />;
  }
  return <View style={{ width: '100%', height: '100%' }}>{kind === 'parent' ? <ParentArt /> : <ChildArt />}</View>;
}
