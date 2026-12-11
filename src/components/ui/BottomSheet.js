import { useEffect, useState } from 'react';
import { Modal, Pressable, View, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Txt from './Txt';

// Bottom sheet (28px top radius). A control, not a card. Mounted only while visible/animating.
export default function BottomSheet({ visible, onClose, title, children }) {
  const insets = useSafeAreaInsets();
  const [mounted, setMounted] = useState(visible);
  const ty = useSharedValue(700);
  const fade = useSharedValue(0);

  useEffect(() => {
    if (visible) {
      setMounted(true);
      ty.value = withSpring(0, { damping: 20, stiffness: 200 });
      fade.value = withTiming(1, { duration: 200 });
    } else {
      fade.value = withTiming(0, { duration: 180 });
      ty.value = withTiming(700, { duration: 220 }, (finished) => {
        if (finished) runOnJS(setMounted)(false);
      });
    }
  }, [visible, ty, fade]);

  const sheetStyle = useAnimatedStyle(() => ({ transform: [{ translateY: ty.value }] }));
  const scrimStyle = useAnimatedStyle(() => ({ opacity: fade.value }));

  if (!mounted) return null;

  return (
    <Modal transparent visible animationType="none" onRequestClose={onClose} statusBarTranslucent>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1, justifyContent: 'flex-end' }}>
        <Animated.View style={[{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }, scrimStyle]}>
          <Pressable
            accessibilityLabel="Close"
            onPress={onClose}
            className="flex-1 bg-ink-900/40"
          />
        </Animated.View>
        <Animated.View style={[{ maxHeight: '88%' }, sheetStyle]}>
          <View
            className="rounded-t-[28px] bg-cream-50 px-5 pt-3"
            style={{ paddingBottom: Math.max(insets.bottom, 16) + 8 }}
          >
            <View className="mb-3 h-1 w-10 self-center rounded-full bg-ink-200" />
            {title ? (
              <Txt accessibilityRole="header" className="mb-3 font-nunito-xbold text-heading text-teal-900">
                {title}
              </Txt>
            ) : null}
            <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
              {children}
            </ScrollView>
          </View>
        </Animated.View>
      </KeyboardAvoidingView>
    </Modal>
  );
}
