import { useState } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Circle, Path, Polyline, Rect } from 'react-native-svg';
import {
  Screen,
  Txt,
  ChildFace,
  HexIconTile,
  BottomSheet,
  Button,
  TextField,
  ListRow,
  FadeUp,
  PressableScale,
} from '../../src/components';
import { useAppStore, selectedChild } from '../../src/store/useAppStore';
import { greeting } from '../../src/utils/format';
import colors from '../../src/theme/colors';

const TILES = [
  {
    key: 'nutrition',
    label: 'Nutrition',
    icon: 'nutrition',
    fill: colors.honey[200],
    iconColor: colors.honey[700],
    blurb: 'Gentle, age-matched food ideas and meal-time conversation starters.',
    items: [
      { icon: 'sunny-outline', title: 'Breakfast idea', detail: 'Oatmeal with sliced banana & honey' },
      { icon: 'water-outline', title: 'Hydration goal', detail: '5 of 6 glasses of water today' },
      { icon: 'leaf-outline', title: 'Snack pick', detail: 'Apple slices with peanut butter' },
    ],
  },
  {
    key: 'growth',
    label: 'Growth',
    icon: 'trending-up',
    fill: colors.teal[100],
    iconColor: colors.teal[600],
    blurb: 'Track the small wins — reading, play and curiosity — not just screen time.',
    items: [
      { icon: 'book-outline', title: 'Reading streak', detail: '4 days in a row (15 min/day)' },
      { icon: 'bicycle-outline', title: 'Outdoor play', detail: '35 mins active play today' },
      { icon: 'sparkles-outline', title: 'Curiosity score', detail: '94% positive learning picks' },
    ],
    actionLabel: 'View full reports',
    actionRoute: '/(parent)/reports',
  },
  {
    key: 'chatbot',
    label: 'AI Chatbot',
    icon: 'chatbubble-ellipses',
    fill: colors.sky[200],
    iconColor: colors.teal[600],
    blurb: 'Birbal, your child’s friendly guide. Kids can ask anything; you only hear about real risk.',
    items: [
      { icon: 'shield-checkmark-outline', title: 'Privacy first', detail: 'Private chats stay between child & Birbal' },
      { icon: 'chatbubbles-outline', title: 'Recent topic', detail: 'Asked about how volcanoes work' },
      { icon: 'alert-circle-outline', title: 'Safety alerts', detail: '0 flagged concerns this week' },
    ],
  },
  {
    key: 'therapy',
    label: 'Therapy',
    icon: 'heart',
    fill: colors.honey[300],
    iconColor: colors.teal[700],
    blurb: 'Find a trusted child counsellor and get calm scripts for hard conversations.',
    items: [
      { icon: 'chatbox-ellipses-outline', title: 'Calm script', detail: '“I noticed you seemed worried — want to talk?”' },
      { icon: 'heart-outline', title: 'Emotional check-in', detail: 'Weekly mood & confidence tips' },
      { icon: 'people-outline', title: 'Expert support', detail: 'Verified child psychologists available' },
    ],
  },
  {
    key: 'control',
    label: 'Parental Control',
    icon: 'lock-closed',
    fill: colors.teal[200],
    iconColor: colors.teal[700],
    blurb: 'Harm is blocked quietly in the background — your child is nudged to better content.',
    items: [
      { icon: 'eye-off-outline', title: 'Safe content filter', detail: 'Active — blocks mature & violent content' },
      { icon: 'moon-outline', title: 'Bedtime lock', detail: 'Scheduled for 8:30 PM daily' },
      { icon: 'time-outline', title: 'Daily screen limit', detail: '2h 00m limit (25m remaining)' },
    ],
    actionLabel: 'Manage schedule',
    actionRoute: '/(parent)/schedule',
  },
  { key: 'settings', label: 'Settings', icon: 'settings', fill: colors.sky[300], iconColor: colors.teal[700], blurb: '' },
];

const BLUE = '#176277';
const YELLOW = '#F6B93B';

function ParentTileIcon({ type }) {
  switch (type) {
    case 'nutrition':
      return (
        <Svg width={48} height={48} viewBox="0 0 40 40">
          <Path d="M20 9 C20 6, 23 4, 25 4 C25 7, 22 9, 20 9 Z" fill={BLUE} />
          <Path d="M20 11 C15 10, 10 14, 10 21 C10 29, 15 34, 19 34 C19.5 34, 20 33.8, 20 33.5 Z" fill={BLUE} />
          <Path d="M20 11 C25 10, 30 14, 30 21 C30 29, 25 34, 21 34 C20.5 34, 20 33.8, 20 33.5 Z" fill={YELLOW} />
        </Svg>
      );
    case 'growth':
      return (
        <Svg width={48} height={48} viewBox="0 0 40 40">
          <Rect x="8" y="24" width="6" height="10" rx="1.5" fill={BLUE} />
          <Rect x="17" y="19" width="6" height="15" rx="1.5" fill={BLUE} />
          <Rect x="26" y="14" width="6" height="20" rx="1.5" fill={BLUE} />
          <Polyline points="9,17 18,11 23,13 31,6" fill="none" stroke={YELLOW} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <Polyline points="26,6 31,6 31,11" fill="none" stroke={YELLOW} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'chatbot':
      return (
        <Svg width={48} height={48} viewBox="0 0 40 40">
          <Path d="M20 6 L20 10" stroke={BLUE} strokeWidth="2.4" strokeLinecap="round" />
          <Circle cx="20" cy="5" r="2" fill={YELLOW} />
          <Rect x="9" y="11" width="22" height="18" rx="9" fill="none" stroke={BLUE} strokeWidth="2.6" />
          <Circle cx="15.5" cy="19" r="2" fill={BLUE} />
          <Circle cx="24.5" cy="19" r="2" fill={BLUE} />
          <Path d="M16 23.5 Q20 26.5 24 23.5" fill="none" stroke={BLUE} strokeWidth="2.2" strokeLinecap="round" />
          <Rect x="6" y="17" width="3" height="6" rx="1.5" fill={YELLOW} />
          <Rect x="31" y="17" width="3" height="6" rx="1.5" fill={YELLOW} />
        </Svg>
      );
    case 'therapy':
      return (
        <Svg width={48} height={48} viewBox="0 0 40 40">
          <Path d="M20 34 C20 34, 7 25.5, 7 16.5 C7 11.5, 11 8.5, 15 8.5 C17.6 8.5, 19.3 10, 20 11.5 C20.7 10, 22.4 8.5, 25 8.5 C29 8.5, 33 11.5, 33 16.5 C33 25.5, 20 34, 20 34 Z" fill={BLUE} />
          <Circle cx="20" cy="16.5" r="3" fill={YELLOW} />
          <Path d="M14.5 25 C14.5 21.8, 17 20, 20 20 C23 20, 25.5 21.8, 25.5 25" fill={YELLOW} />
        </Svg>
      );
    case 'control':
      return (
        <Svg width={48} height={48} viewBox="0 0 40 40">
          <Path d="M20 5 L32 10 V19 C32 27, 26.8 32.5, 20 35 C13.2 32.5, 8 27, 8 19 V10 Z" fill={BLUE} />
          <Path d="M16.5 18 V15.5 C16.5 13.5, 18 12, 20 12 C22 12, 23.5 13.5, 23.5 15.5 V18" fill="none" stroke={YELLOW} strokeWidth="2.4" strokeLinecap="round" />
          <Rect x="15" y="18" width="10" height="8.5" rx="2" fill={YELLOW} />
          <Circle cx="20" cy="22" r="1.2" fill={BLUE} />
        </Svg>
      );
    case 'settings':
    default:
      return (
        <Svg width={48} height={48} viewBox="0 0 40 40">
          <Path
            d="M17.5 6 H22.5 L23.4 9.5 C24.4 9.8, 25.3 10.3, 26.2 10.9 L29.4 9.3 L32.7 12.6 L31.1 15.8 C31.7 16.7, 32.2 17.6, 32.5 18.6 L36 19.5 V24.5 L32.5 25.4 C32.2 26.4, 31.7 27.3, 31.1 28.2 L32.7 31.4 L29.4 34.7 L26.2 33.1 C25.3 33.7, 24.4 34.2, 23.4 34.5 L22.5 38 H17.5 L16.6 34.5 C15.6 34.2, 14.7 33.7, 13.8 33.1 L10.6 34.7 L7.3 31.4 L8.9 28.2 C8.3 27.3, 7.8 26.4, 7.5 25.4 L4 24.5 V19.5 L7.5 18.6 C7.8 17.6, 8.3 16.7, 8.9 15.8 L7.3 12.6 L10.6 9.3 L13.8 10.9 C14.7 10.3, 15.6 9.8, 16.6 9.5 Z"
            fill={BLUE}
          />
          <Circle cx="20" cy="22" r="5" fill={YELLOW} />
        </Svg>
      );
  }
}

function TileRow({ tiles, onPress }) {
  return (
    <View className="mt-4 flex-row justify-between px-2">
      {tiles.map((t) => (
        <PressableScale
          key={t.key}
          onPress={() => onPress(t)}
          haptic
          accessibilityLabel={t.label}
          className="flex-1 items-center py-2"
        >
          <View style={{ width: 54, height: 54, alignItems: 'center', justifyContent: 'center' }}>
            <ParentTileIcon type={t.key} />
          </View>
          <Txt className="mt-1.5 text-center font-nunito-bold text-[12px] text-teal-700" numberOfLines={2}>
            {t.label}
          </Txt>
        </PressableScale>
      ))}
    </View>
  );
}

export default function ParentHome() {
  const router = useRouter();
  const parent = useAppStore((s) => s.parent);
  const children = useAppStore((s) => s.children);
  const child = useAppStore(selectedChild);
  const selectChild = useAppStore((s) => s.selectChild);
  const addChild = useAppStore((s) => s.addChild);
  const pairingCode = useAppStore((s) => s.pairingCode);

  const [sheet, setSheet] = useState(null); // 'switch' | 'device' | tile object
  const [adding, setAdding] = useState(false);
  const [newName, setNewName] = useState('');

  const openTile = (t) => {
    if (t.key === 'settings') router.navigate('/(parent)/profile');
    else setSheet(t);
  };

  const saveChild = () => {
    if (!newName.trim()) return;
    addChild({ name: newName, age: 8 });
    setNewName('');
    setAdding(false);
    setSheet(null);
  };

  const closeSheet = () => {
    setSheet(null);
    setAdding(false);
  };

  return (
    <Screen variant="parent" right="bell" hasUnread watermark>
      <View className="px-5 pt-3">
        <FadeUp index={0}>
          <Txt accessibilityRole="header" className="font-nunito-xbold text-title text-ink-900">
            {greeting()}
          </Txt>
          <View className="mt-1 flex-row items-center">
            <Txt className="font-nunito-xbold text-title text-teal-600">{parent.name || 'there'}</Txt>
            <View className="ml-2">
              <Ionicons name="checkmark-circle" size={20} color={colors.teal[400]} />
            </View>
          </View>
          <Txt className="mt-1 text-body text-ink-700">Here's what's happening with your child today.</Txt>
        </FadeUp>

        <FadeUp index={1}>
          <View className="items-center pt-6">
            <View className="items-center justify-center">
              <View
                className="absolute rounded-full bg-honey-200/60"
                style={{ width: 164, height: 164 }}
              />
              <View className="rounded-full p-[6px]" style={{ backgroundColor: '#E4EDF0' }}>
                <View className="rounded-full bg-white p-[4px]" style={{ overflow: 'hidden' }}>
                  <ChildFace size={118} />
                </View>
              </View>
            </View>
            <PressableScale
              onPress={() => setSheet('switch')}
              haptic
              accessibilityLabel={`Switch child, current ${child.name}`}
              className="mt-3 min-h-[44px] flex-row items-center px-3"
            >
              <Txt className="font-nunito-xbold text-heading text-teal-900">{child.name}</Txt>
              <View className="ml-1">
                <Ionicons name="chevron-down" size={18} color={colors.honey[700]} />
              </View>
            </PressableScale>

            <PressableScale
              onPress={() => setSheet('device')}
              haptic
              accessibilityLabel="Device needs setting up"
              className="mt-1 min-h-[44px] flex-row items-center rounded-full bg-honey-200 px-4"
            >
              <View className="mr-2 h-2.5 w-2.5 rounded-full bg-honey-600" />
              <Txt className="font-nunito-bold text-caption text-honey-700">Device needs setting up</Txt>
              <View className="ml-1">
                <Ionicons name="chevron-forward" size={14} color={colors.honey[700]} />
              </View>
            </PressableScale>
          </View>
        </FadeUp>

        <FadeUp index={2}>
          <View className="pb-2 pt-6" style={{ marginHorizontal: -20 }}>
            <TileRow tiles={TILES.slice(0, 3)} shift={-22} onPress={openTile} />
            <TileRow tiles={TILES.slice(3, 6)} shift={22} onPress={openTile} />
          </View>
        </FadeUp>
      </View>

      {/* Child switcher */}
      <BottomSheet visible={sheet === 'switch'} onClose={closeSheet} title="Your children">
        {children.map((c) => (
          <ListRow
            key={c.id}
            icon="happy"
            title={c.name}
            subtitle={`Age ${c.age}`}
            chevron={false}
            trailing={
              c.id === child.id ? <Ionicons name="checkmark-circle" size={22} color={colors.teal[600]} /> : null
            }
            onPress={() => {
              selectChild(c.id);
              closeSheet();
            }}
          />
        ))}
        {adding ? (
          <View className="py-4">
            <TextField label="Child's first name" value={newName} onChangeText={setNewName} autoCapitalize="words" />
            <View className="mt-3">
              <Button title="Add child" onPress={saveChild} disabled={!newName.trim()} />
            </View>
          </View>
        ) : (
          <ListRow icon="add" title="Add child" last onPress={() => setAdding(true)} />
        )}
      </BottomSheet>

      {/* Device setup */}
      <BottomSheet visible={sheet === 'device'} onClose={closeSheet} title="Set up your child's device">
        <Txt className="text-body text-ink-700">
          Open Tarbee on {child.name}'s phone, choose Child, and enter this pairing code:
        </Txt>
        <View className="my-5 flex-row justify-center">
          {pairingCode.split('').map((d, i) => (
            <View key={i} className="mx-1 h-14 w-11 items-center justify-center rounded-2xl bg-honey-200">
              <Txt className="font-nunito-xbold text-heading text-teal-700">{d}</Txt>
            </View>
          ))}
        </View>
        <Button title="Done" variant="secondary" onPress={closeSheet} />
      </BottomSheet>

      {/* Feature info */}
      <BottomSheet visible={sheet && typeof sheet === 'object'} onClose={closeSheet} title={sheet?.label}>
        <Txt className="mb-4 text-body text-ink-700">{sheet?.blurb}</Txt>
        {sheet?.items?.map((item, idx) => (
          <View
            key={idx}
            className="mb-2.5 flex-row items-center rounded-2xl bg-cream-50 px-3.5 py-3"
          >
            <View className="mr-3 h-10 w-10 items-center justify-center rounded-full bg-teal-50">
              <Ionicons name={item.icon} size={20} color={colors.teal[600]} />
            </View>
            <View className="flex-1">
              <Txt className="font-nunito-bold text-body text-ink-900">{item.title}</Txt>
              <Txt className="text-caption text-ink-500">{item.detail}</Txt>
            </View>
          </View>
        ))}
        <View className="mt-3">
          {sheet?.actionRoute ? (
            <Button
              title={sheet.actionLabel}
              variant="secondary"
              onPress={() => {
                const route = sheet.actionRoute;
                closeSheet();
                router.navigate(route);
              }}
            />
          ) : (
            <Button title="Got it" onPress={closeSheet} />
          )}
        </View>
      </BottomSheet>
    </Screen>
  );
}
