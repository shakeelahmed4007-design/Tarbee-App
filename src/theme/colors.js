// "Honeycomb Dawn" palette — the ONLY place hex values live.
// tailwind.config.js imports this file, and SVG / gradient props read from it,
// so className tokens (bg-honey-400) and SVG fills can never drift apart.
module.exports = {
  transparent: 'transparent',
  white: '#FFFFFF',
  cream: { 50: '#FFFBF0', 100: '#FEF3D7', 200: '#FDEBC0' },
  honey: {
    100: '#FFF1CC',
    200: '#FFE6A8',
    300: '#FFDB8A',
    400: '#FFD06D', // THE brand yellow
    500: '#FAAA4A', // small accent only
    600: '#E58A1F',
    700: '#995507', // amber text on light backgrounds
  },
  teal: {
    50: '#E6F4F7',
    100: '#CBE9F0',
    200: '#B2E3EA',
    400: '#4A9BB0',
    500: '#246C84',
    600: '#176277',
    700: '#0C546C',
    900: '#073847',
  },
  sky: { 100: '#E3F5FD', 200: '#C9ECFA', 300: '#9FDEF6' },
  ink: {
    900: '#0F2A33',
    700: '#2F4A54',
    500: '#4F666F',
    300: '#A8BAC0',
    200: '#D7E2E5',
    100: '#EDF2F3',
  },
  success: { DEFAULT: '#2F9E73', text: '#1F7F5A' },
  danger: { DEFAULT: '#D9503F', soft: '#FCE3DE' },
};
