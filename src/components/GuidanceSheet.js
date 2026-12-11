import { View } from 'react-native';
import BottomSheet from './ui/BottomSheet';
import Txt from './ui/Txt';
import { GUIDANCE } from '../data/guidance';

// "What to say": calm, blame-free scripts. Shared by Reports and Profile.
export default function GuidanceSheet({ visible, onClose }) {
  return (
    <BottomSheet visible={visible} onClose={onClose} title="What to say">
      <Txt className="mb-2 text-body text-ink-700">
        Calm, blame-free words you can use tonight. Praise the good picks — it works better than any rule.
      </Txt>
      {GUIDANCE.map((g, i) => (
        <View key={g.id} className={`py-4 ${i < GUIDANCE.length - 1 ? 'border-b border-ink-200' : ''}`}>
          <Txt className="font-nunito-bold text-caption uppercase tracking-widest text-honey-700">{g.situation}</Txt>
          <Txt className="mt-2 font-nunito-semibold text-body text-ink-900">“{g.script}”</Txt>
        </View>
      ))}
    </BottomSheet>
  );
}
