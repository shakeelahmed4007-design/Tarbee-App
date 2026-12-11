import { ActivityIndicator, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import PressableScale from './PressableScale';
import Txt from './Txt';
import colors from '../../theme/colors';

const VARIANTS = {
  primary: { box: 'bg-[#C26B0A]', text: 'text-white', icon: colors.white },
  secondary: { box: 'bg-[#0A6B70]', text: 'text-white', icon: colors.white },
  ghost: { box: 'bg-transparent', text: 'text-teal-600', icon: colors.teal[600] },
  outline: { box: 'bg-white border border-ink-200', text: 'text-ink-900', icon: colors.ink[900] },
  dark: { box: 'bg-ink-900', text: 'text-white', icon: colors.white },
};

const SIZES = { sm: 'h-11 px-5', md: 'h-[52px] px-6' };

export default function Button({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  icon, // trailing Ionicons name
  leftIcon, // leading Ionicons name
  loading = false,
  disabled = false,
  fullWidth = true,
  haptic = true,
  accessibilityLabel,
}) {
  const v = VARIANTS[variant];
  return (
    <PressableScale
      onPress={onPress}
      haptic={haptic}
      disabled={disabled || loading}
      accessibilityLabel={accessibilityLabel || title}
      className={`flex-row items-center justify-center rounded-full ${v.box} ${SIZES[size]} ${
        fullWidth ? 'self-stretch' : 'self-start'
      }`}
    >
      {loading ? (
        <ActivityIndicator color={v.icon} />
      ) : (
        <View className="flex-row items-center justify-center">
          {leftIcon ? (
            <View className="mr-2">
              <Ionicons name={leftIcon} size={20} color={v.icon} />
            </View>
          ) : null}
          <Txt className={`font-nunito-xbold text-body ${v.text}`}>{title}</Txt>
          {icon ? (
            <View className="ml-2">
              <Ionicons name={icon} size={20} color={v.icon} />
            </View>
          ) : null}
        </View>
      )}
    </PressableScale>
  );
}
