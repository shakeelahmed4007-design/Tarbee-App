import { useMemo } from 'react';
import { View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  Screen,
  Txt,
  MascotAvatar,
  Hexagon,
  FadeUp,
  PressableScale,
} from '../../src/components';
import { useAppStore, selectedChild } from '../../src/store/useAppStore';
import { MASCOTS, getMascot } from '../../src/data/mascots';
import { getProgress } from '../../src/utils/badges';
import colors from '../../src/theme/colors';

const HELPS = [
  { icon: 'shield-checkmark', text: 'Hides the yucky stuff so you never have to see it.' },
  { icon: 'sparkles', text: 'Nudges you toward fun, kind and clever things to do.' },
  { icon: 'chatbubbles', text: 'Lets you talk to Birbal about anything, safely.' },
];

export default function Me() {
  const child = useAppStore(selectedChild);
  const buddy = useAppStore((s) => s.buddy);
  const setBuddy = useAppStore((s) => s.setBuddy);
  const quests = useAppStore((s) => s.quests);
  const picks = useAppStore((s) => s.picks);
  const chat = useAppStore((s) => s.chat);

  const progress = useMemo(() => getProgress({ quests, picks, chat }), [quests, picks, chat]);
  const current = getMascot(buddy);

  return (
    <Screen variant="child">
      <View className="px-5 pt-3">
        <FadeUp index={0}>
          <Txt accessibilityRole="header" className="font-nunito-xbold text-title text-teal-900">
            All about me
          </Txt>
          <Txt className="mt-1 text-body text-ink-700">
            {child.name}, age {child.age}
          </Txt>
        </FadeUp>

        {/* buddies */}
        <FadeUp index={1}>
          <Txt accessibilityRole="header" className="mb-3 mt-6 font-nunito-xbold text-heading text-teal-900">
            Choose your buddy
          </Txt>
          <View className="flex-row justify-between">
            {MASCOTS.map((m) => {
              const selected = m.id === buddy;
              return (
                <PressableScale
                  key={m.id}
                  onPress={() => setBuddy(m.id)}
                  haptic
                  accessibilityRole="radio"
                  accessibilityState={{ selected }}
                  accessibilityLabel={`${m.name}, ${m.bio}`}
                  className="items-center"
                  style={{ width: 62 }}
                >
                  <MascotAvatar id={m.id} size={58} ring={selected ? colors.honey[400] : undefined} />
                  <Txt
                    className={`mt-1 text-caption ${selected ? 'font-nunito-xbold text-teal-700' : 'font-nunito-semibold text-ink-700'}`}
                  >
                    {m.name}
                  </Txt>
                </PressableScale>
              );
            })}
          </View>
          <Txt className="mt-2 text-center text-caption text-ink-700">
            {current.name} — {current.bio}
          </Txt>
        </FadeUp>

        {/* badges */}
        <FadeUp index={2}>
          <View className="mb-1 mt-7 flex-row items-center justify-between">
            <Txt accessibilityRole="header" className="font-nunito-xbold text-heading text-teal-900">
              My badges
            </Txt>
            <View
              accessibilityLabel={`${progress.stars} stars`}
              className="h-9 flex-row items-center rounded-full bg-honey-100 px-3"
            >
              <Ionicons name="star" size={16} color={colors.honey[500]} />
              <Txt className="ml-1 font-nunito-xbold text-body text-honey-700">{progress.stars}</Txt>
            </View>
          </View>
          {progress.badges.map((b, i) => (
            <View
              key={b.id}
              accessibilityLabel={`${b.title}. ${b.desc}. ${b.unlocked ? 'Unlocked' : 'Locked'}`}
              className={`min-h-[64px] flex-row items-center py-3 ${i < progress.badges.length - 1 ? 'border-b border-ink-200' : ''}`}
            >
              <Hexagon size={40} fill={b.unlocked ? colors.honey[400] : colors.ink[100]}>
                <Ionicons
                  name={b.unlocked ? 'sparkles' : 'lock-closed'}
                  size={18}
                  color={b.unlocked ? colors.teal[700] : colors.ink[500]}
                />
              </Hexagon>
              <View className="ml-4 flex-1">
                <Txt className={`font-nunito-bold text-body ${b.unlocked ? 'text-ink-900' : 'text-ink-500'}`}>
                  {b.title}
                </Txt>
                <Txt className="text-caption text-ink-500">{b.desc}</Txt>
              </View>
              {b.unlocked ? <Ionicons name="sparkles" size={20} color={colors.honey[500]} /> : null}
            </View>
          ))}
        </FadeUp>

        {/* how tarbee helps */}
        <FadeUp index={3}>
          <Txt accessibilityRole="header" className="mb-1 mt-7 font-nunito-xbold text-heading text-teal-900">
            How Tarbee helps me
          </Txt>
          {HELPS.map((h, i) => (
            <View key={h.text} className={`flex-row items-center py-3 ${i < HELPS.length - 1 ? 'border-b border-ink-200' : ''}`}>
              <Ionicons name={h.icon} size={22} color={colors.teal[600]} />
              <Txt className="ml-3 flex-1 text-body text-ink-900">{h.text}</Txt>
            </View>
          ))}
        </FadeUp>
      </View>
    </Screen>
  );
}
