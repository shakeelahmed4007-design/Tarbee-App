import { useEffect, useState } from 'react';
import { FlatList, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import {
  Screen,
  Txt,
  MascotAvatar,
  FilterChips,
  Hexagon,
  BottomSheet,
  Button,
  EmptyState,
  FadeUp,
  PressableScale,
} from '../../src/components';
import { useAppStore } from '../../src/store/useAppStore';
import { EXPLORE_CATEGORIES, EXPLORE_FILTERS, findExploreItem } from '../../src/data/explore';
import { success } from '../../src/utils/haptics';
import colors from '../../src/theme/colors';

// Borderless artwork (hexagon) with the title as plain text beneath it.
function ExploreTile({ item, picked, onPress }) {
  return (
    <PressableScale
      onPress={onPress}
      haptic
      accessibilityLabel={`${item.title}, ${item.minutes} minutes${picked ? ', safe pick' : ''}`}
      className="mr-3"
      style={{ width: 108 }}
    >
      <Hexagon size={96} fill={item.fill}>
        <Ionicons
          name={item.icon.endsWith('-outline') ? item.icon : `${item.icon}-outline`}
          size={34}
          color={item.iconColor}
        />
        {picked ? (
          <View className="absolute right-3 top-6">
            <Ionicons name="checkmark-circle" size={22} color={colors.success.text} />
          </View>
        ) : null}
      </Hexagon>
      <Txt className="mt-2 font-nunito-bold text-caption text-ink-900" numberOfLines={2}>
        {item.title}
      </Txt>
      <Txt className="text-micro text-ink-500">{item.minutes} min</Txt>
    </PressableScale>
  );
}

export default function Explore() {
  const params = useLocalSearchParams();
  const picks = useAppStore((s) => s.picks);
  const addPick = useAppStore((s) => s.addPick);

  const [filter, setFilter] = useState('All');
  const [active, setActive] = useState(null);

  // "Try it" on Child Home deep-links here with ?open=<id>
  useEffect(() => {
    if (params.open) {
      const item = findExploreItem(String(params.open));
      if (item) {
        setFilter('All');
        setActive(item);
      }
    }
  }, [params.open, params.t]);

  const categories = filter === 'All' ? EXPLORE_CATEGORIES : EXPLORE_CATEGORIES.filter((c) => c.id === filter);
  const activePicked = active ? picks.includes(active.id) : false;

  const start = () => {
    if (active && !activePicked) {
      addPick(active.id);
      success();
    }
    setActive(null);
  };

  return (
    <Screen variant="child">
      <View className="px-5 pt-3">
        <FadeUp index={0}>
          <Txt accessibilityRole="header" className="font-nunito-xbold text-title text-teal-900">
            Explore
          </Txt>
          <Txt className="mt-1 text-body text-ink-700">What shall we discover today?</Txt>
          <View className="mt-4 flex-row items-center">
            <MascotAvatar id="birbal" size={52} />
            <View className="ml-2 shrink rounded-3xl rounded-bl-md bg-white px-4 py-3">
              <Txt className="font-nunito-semibold text-body text-ink-900">
                Pick something fun — I'll show you the good stuff!
              </Txt>
            </View>
          </View>
        </FadeUp>
      </View>

      <FadeUp index={1}>
        <View className="mt-5">
          <FilterChips options={EXPLORE_FILTERS} value={filter} onChange={setFilter} />
        </View>
      </FadeUp>

      {categories.length === 0 ? (
        <EmptyState title="Nothing here yet" message="Try another topic." />
      ) : (
        categories.map((cat, i) => (
          <FadeUp key={cat.id} index={i + 2}>
            <View className="mt-6">
              <Txt accessibilityRole="header" className="mb-3 px-5 font-nunito-xbold text-heading text-teal-900">
                {cat.id}
              </Txt>
              <FlatList
                horizontal
                data={cat.items}
                keyExtractor={(it) => it.id}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ paddingHorizontal: 20 }}
                renderItem={({ item }) => (
                  <ExploreTile item={item} picked={picks.includes(item.id)} onPress={() => setActive(item)} />
                )}
              />
            </View>
          </FadeUp>
        ))
      )}

      <BottomSheet visible={!!active} onClose={() => setActive(null)} title={active?.title}>
        {active ? (
          <View className="items-center pb-2">
            <Hexagon size={128} fill={active.fill}>
              <Ionicons name={active.icon} size={52} color={active.iconColor} />
            </Hexagon>
            <Txt className="mt-3 text-body text-ink-700">{active.minutes} min · A safe pick, chosen by Tarbee</Txt>
            {activePicked ? (
              <View className="mt-3 flex-row items-center">
                <Ionicons name="checkmark-circle" size={20} color={colors.success.text} />
                <Txt className="ml-2 font-nunito-bold text-body text-success-text">Already one of your safe picks</Txt>
              </View>
            ) : null}
            <View className="mt-5 self-stretch">
              <Button
                title={activePicked ? 'Close' : 'Start'}
                icon={activePicked ? undefined : 'play'}
                onPress={start}
              />
            </View>
          </View>
        ) : null}
      </BottomSheet>
    </Screen>
  );
}
