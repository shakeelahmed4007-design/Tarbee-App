import { KeyboardAvoidingView, Platform, ScrollView, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenBackground from './ScreenBackground';
import AppHeader from './AppHeader';

/**
 * Standard screen frame: gradient background + safe area + the shared AppHeader + body.
 * Tabbed screens use edges=['top'] (the shared AppTabBar handles the bottom inset);
 * auth screens use ['top','bottom'].
 */
export default function Screen({
  variant = 'parent',
  right = 'none',
  hasUnread = false,
  scroll = true,
  edges = ['top'],
  watermark = false,
  keyboard = false,
  subHeader = null,
  children,
}) {
  const { width } = useWindowDimensions();
  const isWide = width > 560;
  const containerStyle = isWide ? { maxWidth: 540, width: '100%', alignSelf: 'center' } : { width: '100%' };
  const bottomPad = variant === 'child' ? 104 : 32;

  const body = scroll ? (
    <ScrollView
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={[{ paddingBottom: bottomPad }, containerStyle]}
    >
      {children}
    </ScrollView>
  ) : (
    <View style={[{ flex: 1 }, containerStyle]}>{children}</View>
  );

  return (
    <ScreenBackground variant={variant} watermark={watermark}>
      <SafeAreaView style={{ flex: 1 }} edges={edges}>
        <AppHeader right={right} hasUnread={hasUnread} />
        {subHeader}
        {keyboard ? (
          <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
            {body}
          </KeyboardAvoidingView>
        ) : (
          body
        )}
      </SafeAreaView>
    </ScreenBackground>
  );
}
