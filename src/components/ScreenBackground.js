import { StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Path } from 'react-native-svg';
import HoneycombPattern from './ui/HoneycombPattern';
import colors from '../theme/colors';

// Diagonal logo gradient (top-left cream -> bottom-right sky) + soft organic blobs (<= 10% opacity).
// Parent screens lean warm, child screens lean cool, auth sits in between.
const GRADIENTS = {
  parent: [colors.cream[100], colors.cream[50], colors.sky[100]],
  child: [colors.sky[100], colors.sky[200], colors.cream[50]],
  auth: [colors.cream[100], colors.cream[50], colors.sky[200]],
};

const BLOB_A =
  'M60 10 C110 -10 190 20 195 80 C200 140 150 190 90 185 C30 180 -10 120 10 70 C20 40 35 22 60 10 Z';
const BLOB_B =
  'M40 30 C90 0 170 10 190 70 C205 125 160 180 100 185 C40 190 0 140 5 90 C8 62 20 42 40 30 Z';

export default function ScreenBackground({ variant = 'parent', watermark = false, children }) {
  const warm = variant !== 'child';
  return (
    <View style={{ flex: 1 }}>
      <LinearGradient
        colors={GRADIENTS[variant]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <View pointerEvents="none" style={[StyleSheet.absoluteFill, { overflow: 'hidden' }]}>
        <Svg width={260} height={260} viewBox="0 0 200 200" style={{ position: 'absolute', top: -80, right: -90, opacity: 0.1 }}>
          <Path d={BLOB_A} fill={warm ? colors.honey[400] : colors.teal[400]} />
        </Svg>
        <Svg width={340} height={340} viewBox="0 0 200 200" style={{ position: 'absolute', bottom: -120, left: -110, opacity: 0.1 }}>
          <Path d={BLOB_B} fill={warm ? colors.teal[400] : colors.honey[400]} />
        </Svg>
        {watermark ? (
          <HoneycombPattern
            width={300}
            height={220}
            size={40}
            style={{ position: 'absolute', bottom: 40, right: -20 }}
          />
        ) : null}
      </View>
      {children}
    </View>
  );
}
