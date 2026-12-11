import { View } from 'react-native';
import Txt from './Txt';

// Circle avatar with an initial. `ring` adds a honey ring with a soft glow behind it.
export default function Avatar({ initial, size = 64, tone = 'teal' }) {
  const bg = tone === 'teal' ? 'bg-teal-600' : 'bg-honey-400';
  const fg = tone === 'teal' ? 'text-white' : 'text-teal-700';
  return (
    <View
      accessibilityLabel={`Avatar ${initial}`}
      className={`items-center justify-center rounded-full ${bg}`}
      style={{ width: size, height: size }}
    >
      <Txt className={`font-nunito-xbold ${fg}`} style={{ fontSize: size * 0.42 }}>
        {(initial || '?').toUpperCase()}
      </Txt>
    </View>
  );
}
