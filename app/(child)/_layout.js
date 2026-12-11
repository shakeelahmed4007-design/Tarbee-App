import { Redirect, Tabs } from 'expo-router';
import { AppTabBar } from '../../src/components';
import { useAppStore } from '../../src/store/useAppStore';

export default function ChildLayout() {
  const allowed = useAppStore((s) => s.signedIn && s.role === 'child');
  if (!allowed) return <Redirect href="/" />;

  return (
    <Tabs tabBar={(props) => <AppTabBar {...props} role="child" />} screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="home" />
      <Tabs.Screen name="explore" />
      <Tabs.Screen name="ask-birbal" />
      <Tabs.Screen name="me" />
    </Tabs>
  );
}
