import { Alert, View } from 'react-native';
import PressableScale from './PressableScale';
import Txt from './Txt';

const show = (title) =>
  Alert.alert(
    title,
    `${title} for Tarbee will appear here. Tarbee never spies on children — it guides families with care.`
  );

export default function FooterLinks() {
  return (
    <View className="flex-row items-center justify-center py-3">
      <PressableScale onPress={() => show('Terms')} accessibilityLabel="Terms" className="min-h-[44px] justify-center px-2">
        <Txt className="text-caption text-ink-500">Terms</Txt>
      </PressableScale>
      <Txt className="text-caption text-ink-500">·</Txt>
      <PressableScale onPress={() => show('Privacy')} accessibilityLabel="Privacy" className="min-h-[44px] justify-center px-2">
        <Txt className="text-caption text-ink-500">Privacy</Txt>
      </PressableScale>
    </View>
  );
}
