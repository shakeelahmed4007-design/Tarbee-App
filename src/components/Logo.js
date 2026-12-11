import { Image } from 'expo-image';

// The ONLY way the logo is rendered in the app. Always the original assets/images/logo.png,
// same proportions and corner radius everywhere (radius scales with size).
const source = require('../../assets/images/logo.png');

export default function Logo({ size = 36 }) {
  return (
    <Image
      source={source}
      accessibilityLabel="Tarbee logo"
      contentFit="contain"
      style={{ width: size, height: size, borderRadius: size * 0.22 }}
    />
  );
}
