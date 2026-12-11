import { View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Hexagon from './Hexagon';
import PressableScale from './PressableScale';
import Txt from './Txt';
import colors from '../../theme/colors';

// Hairline-divided row: hex icon, title, optional subtitle, trailing chevron/custom node.
export default function ListRow({
  icon,
  title,
  subtitle,
  onPress,
  trailing,
  danger = false,
  hexFill = colors.teal[100],
  iconColor = colors.teal[600],
  last = false,
  chevron = true,
}) {
  const titleColor = danger ? 'text-danger' : 'text-ink-900';
  const content = (
    <View className={`min-h-[64px] flex-row items-center py-3 ${last ? '' : 'border-b border-ink-200'}`}>
      {icon ? (
        <View className="mr-4">
          <Hexagon size={38} fill={danger ? colors.danger.soft : hexFill}>
            <Ionicons name={icon} size={18} color={danger ? colors.danger.DEFAULT : iconColor} />
          </Hexagon>
        </View>
      ) : null}
      <View className="flex-1">
        <Txt className={`font-nunito-bold text-body ${titleColor}`}>{title}</Txt>
        {subtitle ? <Txt className="text-caption text-ink-500">{subtitle}</Txt> : null}
      </View>
      {trailing ||
        (onPress && chevron ? <Ionicons name="chevron-forward" size={18} color={colors.ink[500]} /> : null)}
    </View>
  );

  if (!onPress) return content;
  return (
    <PressableScale onPress={onPress} haptic accessibilityLabel={subtitle ? `${title}, ${subtitle}` : title}>
      {content}
    </PressableScale>
  );
}
