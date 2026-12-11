import { View } from 'react-native';
import Logo from '../Logo';
import Txt from './Txt';

export default function EmptyState({ title, message }) {
  return (
    <View className="items-center px-8 py-10">
      <Logo size={56} />
      <Txt className="mt-4 text-center font-nunito-xbold text-heading text-teal-900">{title}</Txt>
      {message ? <Txt className="mt-1 text-center text-body text-ink-700">{message}</Txt> : null}
    </View>
  );
}
