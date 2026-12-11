import colors from '../theme/colors';

// fill = hexagon artwork tint, iconColor = glyph colour (both palette tokens)
const tint = {
  honey: { fill: colors.honey[200], iconColor: colors.honey[700] },
  honey3: { fill: colors.honey[300], iconColor: colors.teal[700] },
  teal: { fill: colors.teal[100], iconColor: colors.teal[600] },
  teal2: { fill: colors.teal[200], iconColor: colors.teal[700] },
  sky: { fill: colors.sky[200], iconColor: colors.teal[600] },
  sky3: { fill: colors.sky[300], iconColor: colors.teal[700] },
};

export const EXPLORE_CATEGORIES = [
  {
    id: 'Learning',
    items: [
      { id: 'volcanoes', title: 'How do volcanoes work?', minutes: 6, icon: 'flame', ...tint.honey },
      { id: 'stars', title: 'Count the stars with Mochi', minutes: 5, icon: 'star', ...tint.sky },
      { id: 'fractions', title: 'Fun fractions for kids', minutes: 8, icon: 'pie-chart', ...tint.teal },
    ],
  },
  {
    id: 'Creativity',
    items: [
      { id: 'dragon', title: 'Draw a dragon in 5 steps', minutes: 5, icon: 'color-palette', ...tint.honey3 },
      { id: 'kitchen', title: 'Make music with kitchen sounds', minutes: 7, icon: 'musical-notes', ...tint.teal2 },
      { id: 'planes', title: 'Paper planes that really fly', minutes: 6, icon: 'paper-plane', ...tint.sky3 },
    ],
  },
  {
    id: 'Sports',
    items: [
      { id: 'hoop', title: 'Hula hoop basics', minutes: 5, icon: 'basketball', ...tint.honey },
      { id: 'yoga', title: 'Yoga with animals', minutes: 8, icon: 'body', ...tint.sky },
      { id: 'obstacle', title: 'Backyard obstacle course', minutes: 10, icon: 'trophy', ...tint.teal },
    ],
  },
  {
    id: 'Music',
    items: [
      { id: 'clap', title: 'Clap the rhythm', minutes: 4, icon: 'hand-left', ...tint.teal2 },
      { id: 'drum', title: 'Make a drum from a pot', minutes: 6, icon: 'musical-note', ...tint.honey3 },
      { id: 'animals', title: 'Sing along: animal sounds', minutes: 5, icon: 'mic', ...tint.sky3 },
    ],
  },
  {
    id: 'Nature',
    items: [
      { id: 'bugs', title: 'Bug hunt in the garden', minutes: 7, icon: 'bug', ...tint.honey },
      { id: 'leaves', title: 'Why do leaves change colour?', minutes: 6, icon: 'leaf', ...tint.teal },
      { id: 'clouds', title: 'Cloud spotting', minutes: 4, icon: 'cloud', ...tint.sky },
    ],
  },
];

export const EXPLORE_FILTERS = ['All', ...EXPLORE_CATEGORIES.map((c) => c.id)];

export const findExploreItem = (id) =>
  EXPLORE_CATEGORIES.flatMap((c) => c.items).find((i) => i.id === id);
