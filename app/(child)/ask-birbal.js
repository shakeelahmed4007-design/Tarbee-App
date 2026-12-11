import { useEffect, useRef, useState } from 'react';
import { FlatList, ScrollView, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { Screen, Txt, MascotAvatar, ChatBubble, Chip, PressableScale } from '../../src/components';
import { useAppStore, selectedChild } from '../../src/store/useAppStore';
import { askBirbal } from '../../src/services/birbalService';
import { tap } from '../../src/utils/haptics';
import colors from '../../src/theme/colors';

const QUICK_REPLIES = ['I feel worried…', 'Tell me a fun fact', 'Help with homework'];

function Dot({ delay }) {
  const v = useSharedValue(0);
  useEffect(() => {
    v.value = withDelay(
      delay,
      withRepeat(withSequence(withTiming(1, { duration: 350 }), withTiming(0, { duration: 350 })), -1)
    );
  }, [delay, v]);
  const a = useAnimatedStyle(() => ({
    opacity: 0.35 + v.value * 0.65,
    transform: [{ translateY: -v.value * 4 }],
  }));
  return (
    <Animated.View
      style={[
        { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.teal[500], marginHorizontal: 3 },
        a,
      ]}
    />
  );
}

function TypingBubble() {
  return (
    <View className="mb-3 flex-row items-end" accessibilityLabel="Birbal is typing">
      <View className="mr-2">
        <MascotAvatar id="birbal" size={36} />
      </View>
      <View className="flex-row rounded-3xl rounded-bl-md bg-white px-4 py-4">
        <Dot delay={0} />
        <Dot delay={150} />
        <Dot delay={300} />
      </View>
    </View>
  );
}

export default function AskBirbal() {
  const child = useAppStore(selectedChild);
  const chat = useAppStore((s) => s.chat);
  const addChatMessage = useAppStore((s) => s.addChatMessage);
  const setQuestDone = useAppStore((s) => s.setQuestDone);

  const [text, setText] = useState('');
  const [typing, setTyping] = useState(false);
  const [fav, setFav] = useState(false);
  const listRef = useRef(null);

  const data = typing ? [...chat, { id: '__typing', typing: true }] : chat;

  const send = async (raw) => {
    const t = (raw ?? text).trim();
    if (!t || typing) return;
    setText('');
    addChatMessage('child', t);
    setQuestDone('ask');
    setTyping(true);
    try {
      const reply = await askBirbal(t, { name: child.name });
      addChatMessage('birbal', reply);
    } finally {
      setTyping(false);
    }
  };

  return (
    <Screen variant="child" scroll={false} keyboard>
      {/* chat header variant */}
      <View className="flex-row items-center px-5 pb-2 pt-1">
        <MascotAvatar id="birbal" size={52} />
        <View className="ml-3 flex-1">
          <Txt accessibilityRole="header" className="font-nunito-xbold text-heading text-teal-900">
            Ask Birbal
          </Txt>
          <View className="flex-row items-center">
            <Ionicons name="lock-closed" size={12} color={colors.teal[600]} />
            <Txt className="ml-1 text-caption text-teal-600">Tarbee is here to help, not to spy</Txt>
          </View>
        </View>
        <PressableScale
          onPress={() => setFav((f) => !f)}
          haptic
          accessibilityLabel={fav ? 'Remove from favourites' : 'Add to favourites'}
          accessibilityState={{ selected: fav }}
          className="h-11 w-11 items-center justify-center"
        >
          <Ionicons name={fav ? 'heart' : 'heart-outline'} size={26} color={colors.teal[600]} />
        </PressableScale>
      </View>

      <FlatList
        ref={listRef}
        data={data}
        keyExtractor={(m) => m.id}
        renderItem={({ item }) => (item.typing ? <TypingBubble /> : <ChatBubble from={item.from} text={item.text} />)}
        contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 8, paddingBottom: 8 }}
        onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: true })}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        style={{ flex: 1 }}
      />

      <View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, paddingVertical: 6 }}>
          {QUICK_REPLIES.map((q, i) => (
            <View key={q} style={{ marginRight: i === QUICK_REPLIES.length - 1 ? 0 : 8 }}>
              <Chip label={q} onPress={() => send(q)} />
            </View>
          ))}
        </ScrollView>
        <View className="flex-row items-center px-5 pt-1" style={{ paddingBottom: 88 }}>
          <TextInput
            value={text}
            onChangeText={setText}
            placeholder="Ask me anything…"
            placeholderTextColor={colors.ink[500]}
            accessibilityLabel="Message Birbal"
            returnKeyType="send"
            onSubmitEditing={() => send()}
            maxFontSizeMultiplier={1.3}
            className="h-12 flex-1 rounded-full border border-ink-200 bg-white px-5 font-nunito text-body text-ink-900"
          />
          <PressableScale
            onPress={() => {
              tap();
              send();
            }}
            disabled={!text.trim() || typing}
            accessibilityLabel="Send message"
            className="ml-2 h-12 w-12 items-center justify-center rounded-full bg-honey-400"
          >
            <Ionicons name="send" size={20} color={colors.teal[700]} />
          </PressableScale>
        </View>
      </View>
    </Screen>
  );
}
