import { View } from 'react-native';
import PressableScale from './PressableScale';
import Txt from './Txt';

// Week | Month style toggle.
export default function SegmentedToggle({ options, value, onChange }) {
  return (
    <View className="flex-row" accessibilityRole="tablist">
      {options.map((o, i) => {
        const selected = o.value === value;
        return (
          <PressableScale
            key={o.value}
            onPress={() => onChange(o.value)}
            haptic
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            accessibilityLabel={o.label}
            className={`h-11 items-center justify-center rounded-full px-6 ${i > 0 ? 'ml-2' : ''} ${
              selected ? 'bg-teal-600' : 'border border-ink-200 bg-white/70'
            }`}
          >
            <Txt className={`font-nunito-bold text-caption ${selected ? 'text-white' : 'text-ink-700'}`}>
              {o.label}
            </Txt>
          </PressableScale>
        );
      })}
    </View>
  );
}
