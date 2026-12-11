import { forwardRef, useState } from 'react';
import { TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Txt from './Txt';
import PressableScale from './PressableScale';
import colors from '../../theme/colors';

const TextField = forwardRef(function TextField(
  {
    icon,
    label,
    value,
    onChangeText,
    error,
    helper,
    secure = false,
    placeholder,
    keyboardType,
    autoCapitalize = 'none',
    returnKeyType,
    onSubmitEditing,
    blurOnSubmit,
    maxLength,
  },
  ref
) {
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(secure);

  const border = error ? 'border-danger' : focused ? 'border-teal-500' : 'border-ink-200';

  return (
    <View>
      <View className={`h-14 flex-row items-center rounded-2xl border bg-white/80 px-4 ${border}`}>
        {icon ? (
          <View className="mr-3">
            <Ionicons name={icon} size={20} color={colors.ink[500]} />
          </View>
        ) : null}
        <TextInput
          ref={ref}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder || label}
          placeholderTextColor={colors.ink[500]}
          accessibilityLabel={label || placeholder}
          secureTextEntry={hidden}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          autoCorrect={false}
          returnKeyType={returnKeyType}
          onSubmitEditing={onSubmitEditing}
          blurOnSubmit={blurOnSubmit}
          maxLength={maxLength}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="flex-1 font-nunito text-body text-ink-900"
          style={{ paddingVertical: 0 }}
          allowFontScaling
          maxFontSizeMultiplier={1.3}
        />
        {secure ? (
          <PressableScale
            onPress={() => setHidden((h) => !h)}
            accessibilityLabel={hidden ? 'Show password' : 'Hide password'}
            className="h-11 w-11 items-center justify-center"
            hitSlop={4}
          >
            <Ionicons name={hidden ? 'eye-outline' : 'eye-off-outline'} size={20} color={colors.ink[500]} />
          </PressableScale>
        ) : null}
      </View>
      {error ? (
        <Txt className="mt-1 text-caption font-nunito-semibold text-danger" accessibilityLiveRegion="polite">
          {error}
        </Txt>
      ) : helper ? (
        <Txt className="mt-1 text-caption text-ink-500">{helper}</Txt>
      ) : null}
    </View>
  );
});

export default TextField;
