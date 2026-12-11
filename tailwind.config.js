const colors = require('./src/theme/colors');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './src/**/*.{js,jsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    // `colors` is replaced (not extended) so only palette tokens exist.
    colors,
    extend: {
      fontFamily: {
        nunito: ['Nunito_400Regular'],
        'nunito-semibold': ['Nunito_600SemiBold'],
        'nunito-bold': ['Nunito_700Bold'],
        'nunito-xbold': ['Nunito_800ExtraBold'],
        'fraunces-italic': ['Fraunces_600SemiBold_Italic'],
      },
      fontSize: {
        display: ['34px', { lineHeight: '40px' }],
        title: ['26px', { lineHeight: '32px' }],
        heading: ['20px', { lineHeight: '26px' }],
        body: ['16px', { lineHeight: '24px' }],
        caption: ['13px', { lineHeight: '18px' }],
        micro: ['11px', { lineHeight: '14px' }],
      },
    },
  },
  plugins: [],
};
