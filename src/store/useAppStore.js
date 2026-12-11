import { useEffect, useState } from 'react';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { INITIAL_QUESTS } from '../data/quests';
import { INITIAL_SCHEDULE } from '../data/schedule';
import { makeId, generatePairingCode } from '../utils/format';

const WELCOME = {
  id: 'welcome',
  from: 'birbal',
  text: "Hello! I'm Birbal. Ask me anything — I'm here to help, not to spy.",
};

export const useAppStore = create(
  persist(
    (set, get) => ({
      // session
      role: null, // 'parent' | 'child' | null
      signedIn: false,
      parent: { name: '', email: '' },
      pairingCode: generatePairingCode(),

      // family
      children: [{ id: 'ali', name: 'Ali', age: 8 }],
      selectedChildId: 'ali',
      buddy: 'buzzy',

      // content
      schedule: INITIAL_SCHEDULE,
      quests: INITIAL_QUESTS,
      picks: [],
      chat: [WELCOME],
      screenTime: { usedMin: 95, limitMin: 120 },

      // --- session actions ---
      signInParent: (parent) => set({ role: 'parent', signedIn: true, parent }),
      connectChild: () => set({ role: 'child', signedIn: true }),
      signOut: () => set({ role: null, signedIn: false }),

      // --- family ---
      selectChild: (id) => set({ selectedChildId: id }),
      addChild: ({ name, age }) =>
        set((s) => {
          const child = { id: makeId('child'), name: name.trim(), age };
          return { children: [...s.children, child], selectedChildId: child.id };
        }),
      setBuddy: (buddy) => set({ buddy }),

      // --- schedule ---
      toggleScheduleItem: (id) =>
        set((s) => ({
          schedule: s.schedule.map((i) => (i.id === id ? { ...i, done: !i.done } : i)),
        })),
      addScheduleItem: ({ title, minutes }) =>
        set((s) => ({
          schedule: [...s.schedule, { id: makeId('s'), title: title.trim(), minutes, done: false }].sort(
            (a, b) => a.minutes - b.minutes
          ),
        })),
      removeScheduleItem: (id) => set((s) => ({ schedule: s.schedule.filter((i) => i.id !== id) })),

      // --- quests ---
      toggleQuest: (id) =>
        set((s) => ({ quests: s.quests.map((q) => (q.id === id ? { ...q, done: !q.done } : q)) })),
      setQuestDone: (id) =>
        set((s) => ({ quests: s.quests.map((q) => (q.id === id ? { ...q, done: true } : q)) })),

      // --- explore ---
      addPick: (id) => set((s) => (s.picks.includes(id) ? s : { picks: [...s.picks, id] })),

      // --- chat ---
      addChatMessage: (from, text) =>
        set((s) => ({ chat: [...s.chat, { id: makeId('m'), from, text }] })),
      resetChat: () => set({ chat: [WELCOME] }),
    }),
    {
      name: 'tarbee-store-v1',
      storage: createJSONStorage(() => AsyncStorage),
      version: 1,
      partialize: (state) => {
        const { signedIn, role, ...rest } = state;
        return rest;
      },
    }
  )
);

// True once AsyncStorage state has been restored (used to hold the splash screen).
export function useHydrated() {
  const [hydrated, setHydrated] = useState(useAppStore.persist.hasHydrated());
  useEffect(() => {
    const unsub = useAppStore.persist.onFinishHydration(() => setHydrated(true));
    setHydrated(useAppStore.persist.hasHydrated());
    return unsub;
  }, []);
  return hydrated;
}

export const selectedChild = (s) => s.children.find((c) => c.id === s.selectedChildId) || s.children[0];
