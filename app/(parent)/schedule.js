import { useState } from 'react';
import { Alert, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  Screen,
  Txt,
  Button,
  Hexagon,
  ToggleSwitch,
  BottomSheet,
  TextField,
  EmptyState,
  FadeUp,
  PressableScale,
} from '../../src/components';
import { useAppStore } from '../../src/store/useAppStore';
import { formatMinutesOfDay } from '../../src/utils/format';
import colors from '../../src/theme/colors';

function Stepper({ label, value, onMinus, onPlus }) {
  return (
    <View className="flex-1 items-center">
      <Txt className="mb-1 text-caption text-ink-500">{label}</Txt>
      <View className="flex-row items-center">
        <PressableScale
          onPress={onMinus}
          haptic
          accessibilityLabel={`Decrease ${label}`}
          className="h-11 w-11 items-center justify-center rounded-full border border-ink-200 bg-white/80"
        >
          <Ionicons name="remove" size={20} color={colors.teal[600]} />
        </PressableScale>
        <Txt className="mx-3 w-12 text-center font-nunito-xbold text-heading text-teal-900">{value}</Txt>
        <PressableScale
          onPress={onPlus}
          haptic
          accessibilityLabel={`Increase ${label}`}
          className="h-11 w-11 items-center justify-center rounded-full border border-ink-200 bg-white/80"
        >
          <Ionicons name="add" size={20} color={colors.teal[600]} />
        </PressableScale>
      </View>
    </View>
  );
}

export default function Schedule() {
  const schedule = useAppStore((s) => s.schedule);
  const toggle = useAppStore((s) => s.toggleScheduleItem);
  const remove = useAppStore((s) => s.removeScheduleItem);
  const add = useAppStore((s) => s.addScheduleItem);

  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [hour, setHour] = useState(6); // 1..12
  const [minute, setMinute] = useState(0); // 0,5,..55
  const [pm, setPm] = useState(true);

  const confirmDelete = (item) =>
    Alert.alert('Delete this item?', item.title, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => remove(item.id) },
    ]);

  const save = () => {
    if (!title.trim()) return;
    const h24 = (hour % 12) + (pm ? 12 : 0);
    add({ title, minutes: h24 * 60 + minute });
    setTitle('');
    setOpen(false);
  };

  return (
    <Screen variant="parent" right="bell">
      <View className="px-5 pt-3">
        <FadeUp index={0}>
          <View className="flex-row items-center justify-between">
            <Txt accessibilityRole="header" className="font-nunito-xbold text-title text-teal-900">
              Schedule
            </Txt>
            <Button
              title="Add"
              leftIcon="add"
              variant="secondary"
              size="sm"
              fullWidth={false}
              onPress={() => setOpen(true)}
              accessibilityLabel="Add schedule item"
            />
          </View>
          <Txt className="mb-4 mt-2 text-caption text-ink-700">Today's routine. Tick things off as the day goes.</Txt>
        </FadeUp>

        {schedule.length === 0 ? (
          <EmptyState title="A clear day" message="Tap Add to plan the day's routine together." />
        ) : (
          schedule.map((item, i) => {
            const first = i === 0;
            const last = i === schedule.length - 1;
            return (
              <FadeUp key={item.id} index={i + 1}>
                <View className="min-h-[64px] flex-row items-center">
                  {/* timeline rail */}
                  <View className="w-8 items-center self-stretch justify-center">
                    <View
                      className="absolute w-0.5 bg-teal-200"
                      style={{ top: first ? '50%' : 0, bottom: last ? '50%' : 0 }}
                    />
                    <Hexagon size={22} fill={item.done ? colors.honey[400] : colors.teal[600]} />
                  </View>
                  <View className={`ml-3 flex-1 flex-row items-center py-2 ${item.done ? 'opacity-60' : ''}`}>
                    <View className="flex-1 pr-2">
                      <Txt className="font-nunito-bold text-caption text-teal-600">
                        {formatMinutesOfDay(item.minutes)}
                      </Txt>
                      <Txt className="font-nunito-bold text-body text-ink-900">{item.title}</Txt>
                    </View>
                    <ToggleSwitch
                      value={item.done}
                      onValueChange={() => toggle(item.id)}
                      accessibilityLabel={`${item.title} done`}
                    />
                    <PressableScale
                      onPress={() => confirmDelete(item)}
                      haptic
                      accessibilityLabel={`Delete ${item.title}`}
                      className="ml-1 h-11 w-11 items-center justify-center"
                    >
                      <Ionicons name="trash-outline" size={20} color={colors.ink[500]} />
                    </PressableScale>
                  </View>
                </View>
              </FadeUp>
            );
          })
        )}
      </View>

      <BottomSheet visible={open} onClose={() => setOpen(false)} title="Add to the routine">
        <TextField
          icon="create-outline"
          label="What's happening?"
          value={title}
          onChangeText={setTitle}
          autoCapitalize="sentences"
          returnKeyType="done"
        />
        <Txt className="mb-2 mt-5 font-nunito-bold text-caption uppercase tracking-widest text-ink-700">Time</Txt>
        <View className="flex-row">
          <Stepper
            label="Hour"
            value={String(hour)}
            onMinus={() => setHour((h) => (h === 1 ? 12 : h - 1))}
            onPlus={() => setHour((h) => (h === 12 ? 1 : h + 1))}
          />
          <Stepper
            label="Minute"
            value={String(minute).padStart(2, '0')}
            onMinus={() => setMinute((m) => (m === 0 ? 55 : m - 5))}
            onPlus={() => setMinute((m) => (m === 55 ? 0 : m + 5))}
          />
        </View>
        <View className="mt-4 flex-row justify-center">
          {['AM', 'PM'].map((label) => {
            const selected = (label === 'PM') === pm;
            return (
              <PressableScale
                key={label}
                onPress={() => setPm(label === 'PM')}
                haptic
                accessibilityState={{ selected }}
                accessibilityLabel={label}
                className={`mx-1 h-11 w-20 items-center justify-center rounded-full ${
                  selected ? 'bg-teal-600' : 'border border-ink-200 bg-white/70'
                }`}
              >
                <Txt className={`font-nunito-bold text-caption ${selected ? 'text-white' : 'text-ink-700'}`}>{label}</Txt>
              </PressableScale>
            );
          })}
        </View>
        <View className="mb-2 mt-6">
          <Button title="Save" onPress={save} disabled={!title.trim()} />
        </View>
      </BottomSheet>
    </Screen>
  );
}
