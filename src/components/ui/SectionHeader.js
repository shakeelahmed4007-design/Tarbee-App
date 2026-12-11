import { View } from 'react-native';
import Txt from './Txt';
import PressableScale from './PressableScale';

// Groups content by whitespace + a heading — never by a box.
export default function SectionHeader({ title, caption, action, onActionPress, right, tone = 'heading' }) {
  return (
    <View className="flex-row items-end justify-between">
      <View className="flex-1 pr-3">
        {tone === 'caps' ? (
          <Txt accessibilityRole="header" className="font-nunito-xbold text-caption uppercase tracking-widest text-ink-700">
            {title}
          </Txt>
        ) : (
          <Txt accessibilityRole="header" className="font-nunito-xbold text-heading text-teal-900">
            {title}
          </Txt>
        )}
        {caption ? <Txt className="mt-1 text-caption text-ink-500">{caption}</Txt> : null}
      </View>
      {right}
      {action ? (
        <PressableScale onPress={onActionPress} className="min-h-[44px] justify-center" accessibilityLabel={action}>
          <Txt className="font-nunito-bold text-caption text-teal-600">{action}</Txt>
        </PressableScale>
      ) : null}
    </View>
  );
}
