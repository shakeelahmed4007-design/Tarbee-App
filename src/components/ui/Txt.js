import { Text } from 'react-native';

// Single Text primitive. Applies defaults (font, colour, size) ONLY when the caller
// did not pass its own, so Tailwind class-order conflicts can never happen.
const HAS_FONT = /(^|\s)font-/;
const HAS_COLOR = /(^|\s)text-(ink|teal|honey|white|danger|success|cream|sky)/;
const HAS_SIZE = /(^|\s)text-(display|title|heading|body|caption|micro|\[)/;

export default function Txt({ className = '', ...props }) {
  const cls = [
    HAS_FONT.test(className) ? '' : 'font-nunito',
    HAS_COLOR.test(className) ? '' : 'text-ink-900',
    HAS_SIZE.test(className) ? '' : 'text-body',
    className,
  ]
    .filter(Boolean)
    .join(' ');
  return <Text maxFontSizeMultiplier={1.3} className={cls} {...props} />;
}
