export const MASCOTS = [
  { id: 'buzzy', name: 'Buzzy', bio: 'The Tarbee bee' },
  { id: 'birbal', name: 'Birbal', bio: 'The wise owl' },
  { id: 'kiko', name: 'Kiko', bio: 'The curious fox' },
  { id: 'mochi', name: 'Mochi', bio: 'The sleepy panda' },
  { id: 'pip', name: 'Pip', bio: 'The brave turtle' },
];

export const getMascot = (id) => MASCOTS.find((m) => m.id === id) || MASCOTS[0];
