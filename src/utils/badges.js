// Badges and stars are derived from real app state — never stored.
export function getProgress({ quests, picks, chat }) {
  const questsDone = quests.filter((q) => q.done).length;
  const asked = chat.some((m) => m.from === 'child');
  const stars = questsDone + picks.length + (asked ? 1 : 0);

  const badges = [
    { id: 'star', title: 'Star collector', desc: 'Earn 5 stars', unlocked: stars >= 5 },
    { id: 'explorer', title: 'Explorer', desc: 'Finish 2 explore picks', unlocked: picks.length >= 2 },
    { id: 'brave', title: 'Brave talker', desc: 'Ask Birbal something', unlocked: asked },
    {
      id: 'champion',
      title: 'Quest champion',
      desc: 'Finish all quests',
      unlocked: quests.length > 0 && questsDone === quests.length,
    },
  ];

  return { stars, questsDone, badges, unlockedCount: badges.filter((b) => b.unlocked).length };
}
