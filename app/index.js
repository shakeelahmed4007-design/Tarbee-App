import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen, Title, Txt, Button, HeroArt, FooterLinks, FadeUp } from '../src/components';

function RoleCard({ kind, title, cta, variant, onPress }) {
  return (
    <View
      style={{
        flex: 1,
        marginHorizontal: 16,
        marginBottom: 14,
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        overflow: 'hidden',
        shadowColor: '#0F2A33',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 4,
      }}
    >
      <View style={{ flex: 1, overflow: 'hidden' }}>
        <HeroArt kind={kind} />
      </View>
      <View style={{ paddingHorizontal: 16, paddingTop: 12, paddingBottom: 16, backgroundColor: '#FFFFFF' }}>
        <Txt accessibilityRole="header" className="mb-2.5 font-nunito-xbold text-title text-ink-900">
          {title}
        </Txt>
        <Button title={cta} variant={variant} icon="arrow-forward" onPress={onPress} />
      </View>
    </View>
  );
}

export default function RoleSelect() {
  const router = useRouter();

  return (
    <Screen variant="auth" scroll={false} edges={['top', 'bottom']}>
      <FadeUp index={0}>
        <View className="px-5 pb-3 pt-1">
          <Title before="Who's here" accent="today?" />
        </View>
      </FadeUp>

      <RoleCard
        kind="parent"
        title="Parent"
        cta="Explore parent space"
        variant="primary"
        onPress={() => router.push('/(auth)/create-account')}
      />
      <RoleCard
        kind="child"
        title="Child"
        cta="Explore child space"
        variant="secondary"
        onPress={() => router.push('/(auth)/pairing')}
      />

      <View className="items-center pb-1">
        <FooterLinks />
      </View>
    </Screen>
  );
}
