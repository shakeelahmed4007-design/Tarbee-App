import { Text } from 'react-native';

// Brand signature: Nunito title with ONE Fraunces-italic accent word in teal-600.
// Used the same way on every screen title.
export default function Title({ before, accent, size = 'display', className = '' }) {
  const sizeClass = size === 'display' ? 'text-display' : 'text-title';
  return (
    <Text
      maxFontSizeMultiplier={1.3}
      accessibilityRole="header"
      className={`font-nunito-xbold text-teal-900 ${sizeClass} ${className}`}
    >
      {before ? `${before} ` : ''}
      <Text className="font-fraunces-italic text-teal-600">{accent}</Text>
    </Text>
  );
}
