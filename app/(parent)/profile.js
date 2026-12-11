import { useState } from 'react';
import { Alert, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import {
  Screen,
  Txt,
  Avatar,
  ListRow,
  ToggleSwitch,
  BottomSheet,
  Button,
  GuidanceSheet,
  FadeUp,
} from '../../src/components';
import { useAppStore } from '../../src/store/useAppStore';
import { BLOCKED_ITEMS } from '../../src/data/guidance';
import colors from '../../src/theme/colors';

export default function Profile() {
  const router = useRouter();
  const parent = useAppStore((s) => s.parent);
  const children = useAppStore((s) => s.children);
  const signOut = useAppStore((s) => s.signOut);

  const [sheet, setSheet] = useState(null); // 'children' | 'guardians' | 'control' | 'settings' | 'guidance'
  const [notify, setNotify] = useState(true);
  const [haptics, setHaptics] = useState(true);
  const [weekly, setWeekly] = useState(true);

  const confirmSignOut = () =>
    Alert.alert('Sign out?', 'You can sign back in any time.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign out',
        style: 'destructive',
        onPress: () => {
          signOut();
          router.replace('/');
        },
      },
    ]);

  const close = () => setSheet(null);
  const name = parent.name || 'Parent';

  return (
    <Screen variant="parent" right="bell">
      <View className="px-5 pt-3">
        <FadeUp index={0}>
          <Txt accessibilityRole="header" className="font-nunito-xbold text-title text-teal-900">
            Profile
          </Txt>
          <View className="mb-4 mt-4 flex-row items-center">
            <Avatar initial={name.charAt(0)} size={64} />
            <View className="ml-4 flex-1">
              <Txt className="font-nunito-xbold text-heading text-ink-900">{name}</Txt>
              <Txt className="text-caption text-ink-700">{parent.email || 'Not signed in'}</Txt>
            </View>
          </View>
        </FadeUp>

        <FadeUp index={1}>
          <View className="border-t border-ink-200">
            <ListRow
              icon="people-outline"
              title="Children"
              subtitle={`${children.length} in your family`}
              onPress={() => setSheet('children')}
            />
            <ListRow icon="book-outline" title="Guidance" subtitle="What to say" onPress={() => setSheet('guidance')} />
            <ListRow icon="person-outline" title="Family guardians" onPress={() => setSheet('guardians')} />
            <ListRow
              icon="shield-checkmark-outline"
              title="Parental control"
              subtitle="What's blocked"
              onPress={() => setSheet('control')}
            />
            <ListRow icon="settings-outline" title="Settings" onPress={() => setSheet('settings')} />
          </View>
        </FadeUp>

        <FadeUp index={2}>
          <View className="mt-6">
            <ListRow icon="log-out-outline" title="Sign out" danger chevron={false} last onPress={confirmSignOut} />
          </View>
        </FadeUp>
      </View>

      <BottomSheet visible={sheet === 'children'} onClose={close} title="Children">
        {children.map((c, i) => (
          <ListRow
            key={c.id}
            icon="happy-outline"
            title={c.name}
            subtitle={`Age ${c.age}`}
            last={i === children.length - 1}
          />
        ))}
        <View className="mt-4">
          <Button title="Done" variant="secondary" onPress={close} />
        </View>
      </BottomSheet>

      <GuidanceSheet visible={sheet === 'guidance'} onClose={close} />

      <BottomSheet visible={sheet === 'guardians'} onClose={close} title="Family guardians">
        <Txt className="mb-2 text-body text-ink-700">
          Guardians can see the same calm summaries you do. Invite another trusted adult.
        </Txt>
        <ListRow icon="person" title={`${name} (you)`} subtitle={parent.email} chevron={false} />
        <ListRow
          icon="person-add-outline"
          title="Invite a guardian"
          subtitle="Share an invite link"
          last
          onPress={() => Alert.alert('Invite sent', 'Invites will be available once accounts are connected.')}
        />
      </BottomSheet>

      <BottomSheet visible={sheet === 'control'} onClose={close} title="What's blocked">
        <Txt className="mb-2 text-body text-ink-700">
          Tarbee protects quietly in the background. You only hear about real, age-matched risk.
        </Txt>
        {BLOCKED_ITEMS.map((b, i) => (
          <ListRow
            key={b.id}
            icon="shield-checkmark"
            title={b.title}
            subtitle={b.subtitle}
            chevron={false}
            last={i === BLOCKED_ITEMS.length - 1}
            trailing={<Ionicons name="checkmark-circle" size={22} color={colors.success.text} />}
          />
        ))}
      </BottomSheet>

      <BottomSheet visible={sheet === 'settings'} onClose={close} title="Settings">
        <ListRow
          icon="notifications-outline"
          title="Notifications"
          subtitle="Only real, age-matched risk"
          chevron={false}
          trailing={<ToggleSwitch value={notify} onValueChange={setNotify} accessibilityLabel="Notifications" />}
        />
        <ListRow
          icon="mail-outline"
          title="Weekly summary"
          subtitle="A gentle recap every Sunday"
          chevron={false}
          trailing={<ToggleSwitch value={weekly} onValueChange={setWeekly} accessibilityLabel="Weekly summary" />}
        />
        <ListRow
          icon="phone-portrait-outline"
          title="Haptic feedback"
          chevron={false}
          last
          trailing={<ToggleSwitch value={haptics} onValueChange={setHaptics} accessibilityLabel="Haptic feedback" />}
        />
      </BottomSheet>
    </Screen>
  );
}
