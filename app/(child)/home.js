import { useEffect, useRef } from 'react';
import { View, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import {
  Screen,
  Txt,
  MascotAvatar,
  ProgressBar,
  ProgressRing,
  Button,
  FadeUp,
} from '../../src/components';
import { useAppStore, selectedChild } from '../../src/store/useAppStore';
import { formatDuration } from '../../src/utils/format';
import { tap, success } from '../../src/utils/haptics';
import colors from '../../src/theme/colors';

// Tappable circle: bounce + a subtle honey burst ring when it becomes done.
function QuestCheck({ done, onPress, label }) {
  const scale = useSharedValue(1);
  const burst = useSharedValue(1);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (done) {
      scale.value = withSequence(withSpring(1.28, { damping: 8 }), withSpring(1, { damping: 10 }));
      burst.value = 0;
      burst.value = withTiming(1, { duration: 520 });
    }
  }, [done, scale, burst]);

  const bounce = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  const ring = useAnimatedStyle(() => ({
    opacity: done ? (1 - burst.value) * 0.9 : 0,
    transform: [{ scale: 0.8 + burst.value * 1.0 }],
  }));

  return (
    <Pressable
      onPress={() => {
        if (done) tap();
        else success();
        onPress();
      }}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: done }}
      accessibilityLabel={label}
      hitSlop={4}
      style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}
    >
      <Animated.View
        pointerEvents="none"
        style={[
          {
            position: 'absolute',
            width: 36,
            height: 36,
            borderRadius: 18,
            borderWidth: 3,
            borderColor: colors.honey[400],
          },
          ring,
        ]}
      />
      <Animated.View style={bounce}>
        <View
          className={`h-8 w-8 items-center justify-center rounded-full border-2 ${
            done ? 'border-honey-400 bg-honey-400' : 'border-teal-500 bg-white/60'
          }`}
        >
          {done ? <Ionicons name="checkmark" size={18} color={colors.teal[700]} /> : null}
        </View>
      </Animated.View>
    </Pressable>
  );
}

export default function ChildHome() {
  const router = useRouter();
  const child = useAppStore(selectedChild);
  const buddy = useAppStore((s) => s.buddy);
  const quests = useAppStore((s) => s.quests);
  const toggleQuest = useAppStore((s) => s.toggleQuest);
  const screenTime = useAppStore((s) => s.screenTime);

  const doneCount = quests.filter((q) => q.done).length;
  const left = Math.max(screenTime.limitMin - screenTime.usedMin, 0);

  return (
    <Screen variant="child">
      <FadeUp index={0}>
        <View className="flex-row items-center justify-between px-5 pt-3">
          <Txt accessibilityRole="header" className="font-nunito-xbold text-display text-teal-900">
            Hi {child.name}!
          </Txt>
          <MascotAvatar id={buddy} size={64} />
        </View>
      </FadeUp>

      {/* Growth quest */}
      <FadeUp index={1}>
        <View className="mt-5 px-5">
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center">
              <Ionicons name="trophy" size={20} color={colors.honey[600]} />
              <Txt accessibilityRole="header" className="ml-2 font-nunito-xbold text-heading text-teal-900">
                Today's Growth Quest
              </Txt>
            </View>
            <Txt className="font-nunito-xbold text-body text-teal-700" accessibilityLabel={`${doneCount} of ${quests.length} done`}>
              {doneCount}/{quests.length}
            </Txt>
          </View>
          <View className="mb-1 mt-3">
            <ProgressBar value={(doneCount / quests.length) * 100} />
          </View>
          {quests.map((q, i) => (
            <View key={q.id} className={`min-h-[56px] flex-row items-center ${i < quests.length - 1 ? 'border-b border-ink-200' : ''}`}>
              <QuestCheck done={q.done} label={q.title} onPress={() => toggleQuest(q.id)} />
              <Pressable
                onPress={() => {
                  tap();
                  if (q.id === 'ask') router.navigate('/(child)/ask-birbal');
                  else toggleQuest(q.id);
                }}
                accessibilityRole="button"
                accessibilityLabel={q.id === 'ask' ? `${q.title}. Opens Ask Birbal` : q.title}
                className="ml-1 min-h-[44px] flex-1 flex-row items-center"
              >
                <View className="mr-2">
                  <Ionicons name={q.icon} size={18} color={colors.teal[600]} />
                </View>
                <Txt className={`flex-1 font-nunito-bold text-body ${q.done ? 'text-ink-500' : 'text-ink-900'}`}>
                  {q.title}
                </Txt>
              </Pressable>
              <Ionicons
                name={q.done ? 'star' : 'star-outline'}
                size={22}
                color={q.done ? colors.honey[500] : colors.ink[300]}
              />
            </View>
          ))}
        </View>
      </FadeUp>

      {/* Screen time */}
      <FadeUp index={2}>
        <View className="mt-7 flex-row items-center px-5">
          <ProgressRing progress={screenTime.usedMin / screenTime.limitMin} size={112} stroke={14}>
            <Txt className="font-nunito-xbold text-heading text-teal-900">{formatDuration(screenTime.usedMin)}</Txt>
            <Txt className="text-micro text-ink-700">today</Txt>
          </ProgressRing>
          <View className="ml-4 flex-1">
            <Txt className="font-nunito-xbold text-heading text-ink-900">Screen time</Txt>
            <Txt className="mt-1 text-body text-ink-700">{left} minutes of play left. Great balance!</Txt>
          </View>
          <MascotAvatar id="pip" size={56} hex={false} />
        </View>
      </FadeUp>

      {/* Better pick: full-bleed honey band */}
      <FadeUp index={3}>
        <View className="mt-7 flex-row items-center bg-honey-100 px-5 py-4">
          <MascotAvatar id="kiko" size={64} />
          <View className="ml-3 flex-1">
            <Txt className="font-nunito-xbold text-micro uppercase tracking-widest text-honey-700">
              Better pick for you
            </Txt>
            <Txt className="mt-0.5 font-nunito-xbold text-body text-ink-900">How do volcanoes work?</Txt>
          </View>
          <Button
            title="Try it"
            size="sm"
            variant="secondary"
            fullWidth={false}
            onPress={() =>
              router.navigate({ pathname: '/(child)/explore', params: { open: 'volcanoes', t: String(Date.now()) } })
            }
          />
        </View>
      </FadeUp>

      <FadeUp index={4}>
        <View className="mt-5 flex-row items-center justify-center px-5">
          <Ionicons name="shield-checkmark-outline" size={18} color={colors.teal[600]} />
          <Txt className="ml-2 text-caption text-ink-700">Tarbee is your helper, not a spy.</Txt>
        </View>
      </FadeUp>
    </Screen>
  );
}
