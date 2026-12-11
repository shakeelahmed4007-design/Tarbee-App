import { Alert, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Logo from './Logo';
import Txt from './ui/Txt';
import PressableScale from './ui/PressableScale';
import colors from '../theme/colors';

// Identical on every screen: same height (56), same padding, logo + wordmark on the left,
// a fixed 44px slot on the right (bell on parent screens, empty on child screens).
export default function AppHeader({ right = 'none', hasUnread = false }) {
  return (
    <View className="h-14 flex-row items-center justify-between px-5">
      <View className="flex-row items-center">
        <Logo size={36} />
        <View className="ml-3">
          <Txt className="font-nunito-xbold text-heading text-teal-700" style={{ lineHeight: 22 }}>
            Tarbee
          </Txt>
          <Txt className="text-micro text-ink-500" style={{ marginTop: -1 }}>
            Care · Guide · Grow
          </Txt>
        </View>
      </View>
      <View className="h-11 w-11 items-center justify-center">
        {right === 'bell' ? (
          <PressableScale
            haptic
            onPress={() => Alert.alert('Notifications', 'You are all caught up. Tarbee only flags real, age-matched risk.')}
            accessibilityLabel="Notifications"
            className="h-11 w-11 items-center justify-center"
          >
            <Ionicons name="notifications" size={24} color={colors.teal[600]} />
            {hasUnread ? (
              <View className="absolute right-2 top-2 h-3 w-3 rounded-full border-2 border-cream-50 bg-honey-400" />
            ) : null}
          </PressableScale>
        ) : null}
      </View>
    </View>
  );
}
