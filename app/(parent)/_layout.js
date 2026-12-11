import { Redirect, Tabs } from 'expo-router';
import { AppTabBar } from '../../src/components';
import { useAppStore } from '../../src/store/useAppStore';

export default function ParentLayout() {
  const allowed = useAppStore((s) => s.signedIn && s.role === 'parent');
  if (!allowed) return <Redirect href="/" />;

  return (
    <Tabs tabBar={(props) => <AppTabBar {...props} role="parent" />} screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="home" />
      <Tabs.Screen name="reports" />
      <Tabs.Screen name="schedule" />
      <Tabs.Screen name="profile" />
    </Tabs>
  );
}
