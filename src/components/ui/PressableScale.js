import { Pressable } from 'react-native';
import { tap } from '../../utils/haptics';

// Every tappable thing uses this: NativeWind's `active:` variant gives the 0.97 press-scale.
export default function PressableScale({
  children,
  onPress,
  haptic = false,
  disabled = false,
  className = '',
  accessibilityRole = 'button',
  ...rest
}) {
  return (
    <Pressable
      accessibilityRole={accessibilityRole}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={(e) => {
        if (haptic) tap();
        if (onPress) onPress(e);
      }}
      className={`active:scale-[0.97] ${disabled ? 'opacity-50' : ''} ${className}`}
      {...rest}
    >
      {children}
    </Pressable>
  );
}
