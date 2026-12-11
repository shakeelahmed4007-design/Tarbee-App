import { useState } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import {
  Screen,
  BackRow,
  Title,
  Txt,
  OtpInput,
  Button,
  FooterLinks,
  FadeUp,
  PhonesIllustration,
  PressableScale,
  Hexagon,
} from '../../src/components';
import { useAppStore } from '../../src/store/useAppStore';
import { connectDevice } from '../../src/services/authService';
import { success, warning } from '../../src/utils/haptics';
import colors from '../../src/theme/colors';

export default function Pairing() {
  const router = useRouter();
  const connectChild = useAppStore((s) => s.connectChild);
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [shake, setShake] = useState(0);
  const [error, setError] = useState('');
  const [help, setHelp] = useState(false);

  const connect = async () => {
    if (code.length !== 6) return;
    setLoading(true);
    setError('');
    const ok = await connectDevice(code);
    setLoading(false);
    if (!ok) {
      warning();
      setShake((s) => s + 1);
      setError("That code didn't work. Check it with your parent and try again.");
      return;
    }
    success();
    connectChild();
    router.replace('/(child)/home');
  };

  return (
    <Screen variant="auth" edges={['top', 'bottom']} keyboard subHeader={<BackRow />}>
      <View className="px-5 pt-2">
        <FadeUp index={0}>
          <Title before="Join your" accent="family" />
        </FadeUp>

        <FadeUp index={1}>
          <View className="items-center py-4">
            <PhonesIllustration />
          </View>
        </FadeUp>

        <FadeUp index={2}>
          <Txt accessibilityRole="header" className="font-nunito-xbold text-title text-teal-900">
            Pairing code
          </Txt>
          <Txt className="mb-4 mt-1 text-body text-ink-700">
            Ask your parent for the 6-digit code from their Tarbee app.
          </Txt>
          <OtpInput
            value={code}
            onChange={(v) => {
              setCode(v);
              if (error) setError('');
            }}
            shake={shake}
          />
          {error ? (
            <Txt className="mt-2 text-caption font-nunito-semibold text-danger" accessibilityLiveRegion="polite">
              {error}
            </Txt>
          ) : null}
          <View className="mt-5">
            <Button
              title="Connect my device"
              icon="arrow-forward"
              disabled={code.length !== 6}
              loading={loading}
              onPress={connect}
            />
          </View>
        </FadeUp>

        <FadeUp index={3}>
          <View className="mt-4 border-t border-ink-200">
            <PressableScale
              onPress={() => setHelp((h) => !h)}
              haptic
              accessibilityLabel="Where's my code?"
              accessibilityState={{ expanded: help }}
              className="min-h-[64px] flex-row items-center py-3"
            >
              <Hexagon size={38} fill={colors.honey[200]}>
                <Ionicons name="key" size={18} color={colors.honey[700]} />
              </Hexagon>
              <Txt className="ml-4 flex-1 font-nunito-bold text-body text-ink-900">Where's my code?</Txt>
              <Ionicons name={help ? 'chevron-up' : 'chevron-down'} size={18} color={colors.ink[500]} />
            </PressableScale>
            {help ? (
              <Txt className="pb-3 pl-[54px] text-body text-ink-700">
                On your parent's phone, open Children, select your name and tap Set up device.
              </Txt>
            ) : null}
          </View>
          <FooterLinks />
        </FadeUp>
      </View>
    </Screen>
  );
}
