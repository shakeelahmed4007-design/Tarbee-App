import { useEffect, useRef, useState } from 'react';
import { TextInput, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import Txt from './Txt';

const LENGTH = 6;

/**
 * 6-box code entry. One invisible TextInput captures typing, backspace and paste;
 * the boxes just render its value. `shake` is a counter — increment it to shake the row.
 */
export default function OtpInput({ value, onChange, shake = 0, autoFocus = false }) {
  const inputRef = useRef(null);
  const [focused, setFocused] = useState(autoFocus);
  const x = useSharedValue(0);

  useEffect(() => {
    if (!shake) return;
    x.value = withSequence(
      withTiming(-10, { duration: 50 }),
      withTiming(10, { duration: 80 }),
      withTiming(-8, { duration: 80 }),
      withTiming(8, { duration: 80 }),
      withTiming(0, { duration: 50 })
    );
  }, [shake, x]);

  const rowStyle = useAnimatedStyle(() => ({ transform: [{ translateX: x.value }] }));
  const activeIndex = Math.min(value.length, LENGTH - 1);

  return (
    <Animated.View style={rowStyle}>
      <View className="h-14 flex-row">
        {Array.from({ length: LENGTH }).map((_, i) => {
          const char = value[i] || '';
          const isActive = focused && i === activeIndex;
          const box = isActive
            ? 'border-2 border-teal-600 bg-white'
            : char
            ? 'border border-honey-400 bg-honey-200'
            : 'border border-ink-200 bg-white/80';
          return (
            <View key={i} className={`mr-2 flex-1 items-center justify-center rounded-2xl ${box} ${i === LENGTH - 1 ? 'mr-0' : ''}`}>
              <Txt className="font-nunito-xbold text-heading text-ink-900">{char}</Txt>
            </View>
          );
        })}
        <TextInput
          ref={inputRef}
          value={value}
          onChangeText={(t) => onChange(t.replace(/\D/g, '').slice(0, LENGTH))}
          keyboardType="number-pad"
          textContentType="oneTimeCode"
          autoComplete="sms-otp"
          maxLength={LENGTH}
          autoFocus={autoFocus}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          caretHidden
          accessibilityLabel="6-digit pairing code"
          style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, opacity: 0.02, color: 'transparent' }}
        />
      </View>
    </Animated.View>
  );
}
