// Team credits shown in Settings → About the developers.
//
// Edit this file to change what the app says about the people who built it.
// `role` is optional: leave it empty and only the name is shown.
// `url` is optional too: when present the row becomes a tappable link.
export const DEVELOPERS = [
  { name: 'Aleksis Ong', role: '', url: '' },
  { name: 'Ciara Fhe Mendoza', role: '', url: '' },
  { name: 'Eloisa Coralde', role: '', url: '' },
  { name: 'Florenzoe Estacion', role: '', url: '' },
  { name: 'Francisco Rashaun', role: '', url: '' },
  { name: 'Katrina Elise Encabo', role: '', url: '' },
  { name: 'Kevin John', role: '', url: '' },
];

export const PROJECT = {
  name: 'StudyPrep',
  course: 'DCIT 26',
  version: '1.0.0',
  stack: 'React Native · Expo · Express · MongoDB',
  repoUrl: 'https://github.com/aleksisong-ax/DCIT26-ReactNative-Project',
};

/** "Aleksis Ong" -> "AO"; single names fall back to one letter. */
export function developerInitials(name) {
  return String(name || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}
