import { ScrollView, View } from 'react-native';
import PressableScale from './PressableScale';
import Txt from './Txt';

export function Chip({ label, selected = false, onPress, icon }) {
  return (
    <PressableScale
      onPress={onPress}
      haptic
      accessibilityRole="button"
      accessibilityState={{ selected }}
      accessibilityLabel={label}
      className={`h-11 flex-row items-center justify-center rounded-full px-5 ${
        selected ? 'bg-teal-600' : 'border border-ink-200 bg-white/70'
      }`}
    >
      {icon}
      <Txt className={`font-nunito-bold text-caption ${selected ? 'text-white' : 'text-ink-700'}`}>{label}</Txt>
    </PressableScale>
  );
}

// Single-select horizontal chips.
export function FilterChips({ options, value, onChange }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20 }}>
      {options.map((o, i) => (
        <View key={o} style={{ marginRight: i === options.length - 1 ? 0 : 8 }}>
          <Chip label={o} selected={value === o} onPress={() => onChange(o)} />
        </View>
      ))}
    </ScrollView>
  );
}
