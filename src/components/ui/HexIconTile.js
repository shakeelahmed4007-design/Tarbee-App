import { View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Hexagon from './Hexagon';
import PressableScale from './PressableScale';
import Txt from './Txt';

// Free-floating hexagon quick action: hex + icon with the label beneath (no container).
export default function HexIconTile({ icon, fill, iconColor, label, size = 78, onPress }) {
  return (
    <PressableScale
      onPress={onPress}
      haptic
      accessibilityLabel={label}
      className="items-center"
      style={{ width: size + 14 }}
    >
      <Hexagon size={size} fill={fill}>
        <Ionicons name={icon} size={size * 0.38} color={iconColor} />
      </Hexagon>
      <View className="mt-2">
        <Txt className="font-nunito-bold text-caption text-ink-900 text-center">{label}</Txt>
      </View>
    </PressableScale>
  );
}
