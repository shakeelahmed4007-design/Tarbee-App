import { useEffect, useState } from 'react';
import { Keyboard, Pressable, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Txt from './ui/Txt';
import { tap } from '../utils/haptics';
import colors from '../theme/colors';

const TABS = {
  parent: {
    home: { label: 'Home', icon: 'home' },
    reports: { label: 'Reports', icon: 'bar-chart' },
    schedule: { label: 'Schedule', icon: 'calendar' },
    profile: { label: 'Profile', icon: 'person' },
  },
  child: {
    home: { label: 'Home', icon: 'home' },
    explore: { label: 'Explore', icon: 'compass' },
    'ask-birbal': { label: 'Ask Birbal', icon: 'chatbubble-ellipses' },
    me: { label: 'Me', icon: 'happy' },
  },
};

const BAR_HEIGHT = 64;

export default function AppTabBar({ state, navigation, role }) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const items = TABS[role];
  const [keyboardUp, setKeyboardUp] = useState(false);

  useEffect(() => {
    const show = Keyboard.addListener('keyboardDidShow', () => setKeyboardUp(true));
    const hide = Keyboard.addListener('keyboardDidHide', () => setKeyboardUp(false));
    return () => {
      show.remove();
      hide.remove();
    };
  }, []);

  if (keyboardUp) return null;

  return (
    <View
      style={{
        backgroundColor: colors.white,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        paddingBottom: insets.bottom,
        shadowColor: '#0F2A33',
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.06,
        shadowRadius: 12,
        elevation: 8,
      }}
      accessibilityRole="tablist"
    >
      <View style={{ height: BAR_HEIGHT, flexDirection: 'row', alignItems: 'center' }}>
        {state.routes.map((route, index) => {
          const cfg = items[route.name];
          if (!cfg) return null;
          const focused = state.index === index;
          const showDivider = index < state.routes.length - 1;
          const onPress = () => {
            const event = navigation?.emit?.({ type: 'tabPress', target: route.key, canPreventDefault: true });
            if (!focused && !event?.defaultPrevented) {
              tap();
              if (navigation?.navigate) {
                navigation.navigate(route.name, route.params);
              } else {
                router.navigate(`/(${role})/${route.name}`);
              }
            }
          };
          return (
            <Pressable
              key={route.key}
              accessibilityRole="tab"
              accessibilityState={{ selected: focused }}
              accessibilityLabel={cfg.label}
              onPress={onPress}
              style={{
                flex: 1,
                height: BAR_HEIGHT,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {showDivider && (
                <View
                  style={{
                    position: 'absolute',
                    right: 0,
                    top: 16,
                    bottom: 16,
                    width: 1,
                    backgroundColor: '#E5EDF0',
                  }}
                />
              )}
              <Ionicons
                name={cfg.icon}
                size={21}
                color={focused ? colors.teal[600] : '#8A9BA3'}
              />
              <Txt
                className={`mt-1 text-[11px] ${focused ? 'font-nunito-bold text-teal-600' : 'font-nunito-semibold'}`}
                style={!focused ? { color: '#8A9BA3' } : undefined}
                numberOfLines={1}
              >
                {cfg.label}
              </Txt>
              {focused && (
                <View
                  style={{
                    position: 'absolute',
                    bottom: 4,
                    width: 48,
                    height: 2.5,
                    borderRadius: 2,
                    backgroundColor: colors.teal[600],
                  }}
                />
              )}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
