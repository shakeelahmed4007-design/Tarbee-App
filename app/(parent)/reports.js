import { useState } from 'react';
import { View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  Screen,
  Title,
  Txt,
  SegmentedToggle,
  BarChart,
  SegmentedBar,
  GuidanceSheet,
  FadeUp,
  PressableScale,
  Hexagon,
} from '../../src/components';
import { useAppStore, selectedChild } from '../../src/store/useAppStore';
import { REPORTS } from '../../src/data/reports';
import { formatDuration } from '../../src/utils/format';
import colors from '../../src/theme/colors';

const RANGES = [
  { label: 'Week', value: 'week' },
  { label: 'Month', value: 'month' },
];

export default function Reports() {
  const child = useAppStore(selectedChild);
  const [range, setRange] = useState('week');
  const [guidance, setGuidance] = useState(false);

  const data = REPORTS[range];
  const avg = data.bars.reduce((sum, b) => sum + b.value, 0) / data.bars.length;
  const nudged = 100 - data.safePct;

  return (
    <Screen variant="parent" right="bell">
      <FadeUp index={0}>
        <View className="px-5 pt-3">
          <Title before="Weekly" accent="trends" size="title" />
        </View>
      </FadeUp>

      <FadeUp index={1}>
        {/* full-bleed info band (no rounded box) */}
        <View className="mt-3 bg-honey-100 px-5 py-3 flex-row items-start">
          <Ionicons name="information-circle" size={18} color={colors.honey[700]} style={{ marginTop: 2 }} />
          <Txt className="ml-2 flex-1 text-caption text-honey-700">
            Sample data — real trends appear once a device is connected.
          </Txt>
        </View>
      </FadeUp>

      <View className="px-5">
        <FadeUp index={2}>
          <View className="mt-5">
            <SegmentedToggle options={RANGES} value={range} onChange={setRange} />
          </View>
        </FadeUp>

        <FadeUp index={3}>
          <View className="mt-7">
            <Txt className="font-nunito-xbold text-caption uppercase tracking-widest text-ink-700">Screen time</Txt>
            <View className="mt-1 flex-row items-end">
              <Txt className="font-nunito-xbold text-teal-900" style={{ fontSize: 44, lineHeight: 50 }}>
                {formatDuration(avg)}
              </Txt>
              <Txt className="mb-2 ml-2 text-caption text-ink-500">average {data.label}</Txt>
            </View>
            <View className="mt-3">
              <BarChart data={data.bars} />
            </View>
          </View>
        </FadeUp>

        <FadeUp index={4}>
          <View className="mt-8">
            <Txt className="font-nunito-xbold text-caption uppercase tracking-widest text-ink-700">
              Safe vs nudged content
            </Txt>
            <View className="mb-3 mt-2 flex-row items-end justify-between">
              <View className="flex-row items-end">
                <Txt className="font-nunito-xbold text-teal-600" style={{ fontSize: 40, lineHeight: 46 }}>
                  {data.safePct}%
                </Txt>
                <Txt className="mb-1.5 ml-2 text-caption text-ink-500">safe picks</Txt>
              </View>
              <View className="flex-row items-end">
                <Txt className="font-nunito-xbold text-honey-700" style={{ fontSize: 28, lineHeight: 34 }}>
                  {nudged}%
                </Txt>
                <Txt className="mb-1 ml-2 text-caption text-ink-500">gently redirected</Txt>
              </View>
            </View>
            <SegmentedBar
              key={range}
              segments={[
                { label: 'safe', pct: data.safePct, className: 'bg-teal-600' },
                { label: 'nudged', pct: nudged, className: 'bg-honey-400' },
              ]}
            />
            <Txt className="mt-3 text-body text-ink-700">
              {child.name} is mostly choosing well. Praise the good picks — it works better than any rule.
            </Txt>
          </View>
        </FadeUp>

        <FadeUp index={5}>
          <View className="mt-5 border-t border-ink-200">
            <PressableScale
              onPress={() => setGuidance(true)}
              haptic
              accessibilityLabel="What to say"
              className="min-h-[64px] flex-row items-center py-3"
            >
              <Hexagon size={38} fill={colors.honey[200]}>
                <Ionicons name="chatbubbles" size={18} color={colors.honey[700]} />
              </Hexagon>
              <View className="ml-4 flex-1">
                <Txt className="font-nunito-bold text-body text-ink-900">What to say</Txt>
                <Txt className="text-caption text-ink-500">Calm words for the next conversation</Txt>
              </View>
              <Ionicons name="chevron-forward" size={18} color={colors.ink[500]} />
            </PressableScale>
          </View>
        </FadeUp>
      </View>

      <GuidanceSheet visible={guidance} onClose={() => setGuidance(false)} />
    </Screen>
  );
}
