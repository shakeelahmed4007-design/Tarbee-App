import { View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import PressableScale from './PressableScale';
import Txt from './Txt';
import colors from '../../theme/colors';

// Sub-screen row under the shared AppHeader: Back on the left, optional step text on the right.
export default function BackRow({ step }) {
  const router = useRouter();
  const goBack = () => (router.canGoBack() ? router.back() : router.replace('/'));
  return (
    <View className="h-11 flex-row items-center justify-between px-5">
      <PressableScale onPress={goBack} haptic accessibilityLabel="Back" className="min-h-[44px] flex-row items-center pr-4">
        <Ionicons name="arrow-back" size={18} color={colors.ink[700]} />
        <Txt className="ml-1 font-nunito-semibold text-caption text-ink-700">Back</Txt>
      </PressableScale>
      {step ? <Txt className="font-nunito-bold text-caption text-ink-700">{step}</Txt> : null}
    </View>
  );
}
