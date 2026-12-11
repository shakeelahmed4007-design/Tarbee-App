import { View } from 'react-native';
import Txt from './Txt';
import MascotAvatar from '../mascots/MascotAvatar';

export default function ChatBubble({ from, text }) {
  const mine = from === 'child';
  if (mine) {
    return (
      <View className="mb-3 items-end pl-12">
        <View className="rounded-3xl rounded-br-md bg-teal-600 px-4 py-3">
          <Txt className="text-body text-white">{text}</Txt>
        </View>
      </View>
    );
  }
  return (
    <View className="mb-3 flex-row items-end pr-12">
      <View className="mr-2">
        <MascotAvatar id="birbal" size={36} />
      </View>
      <View className="shrink rounded-3xl rounded-bl-md bg-white px-4 py-3">
        <Txt className="text-body text-ink-900">{text}</Txt>
      </View>
    </View>
  );
}
