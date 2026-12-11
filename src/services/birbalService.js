// Mock "Ask Birbal" engine. Swap the body of `askBirbal` for a real API call later —
// the UI only depends on: askBirbal(text, context) -> Promise<string>.

const WORRY = /(worr|sad|scare|afraid|frighten|bully|bullied|lonely|alone|angry|upset|cry|nervous|anxious|hate myself)/i;
const URGENT = /(hurt myself|hurting myself|want to die|kill myself|don'?t want to be here|someone hurt me|touched me)/i;
const GREET = /^(hi|hello|hey|salam|hola)\b/i;
const HOW_ARE_YOU = /how are you/i;
const FUN_FACT = /(fun fact|tell me something|did you know)/i;
const HOMEWORK = /(homework|assignment|math|maths|spelling|essay|study)/i;

const FUN_FACTS = [
  "Honey never spoils! Bees make it so well that jars found in ancient tombs were still good to eat. 🐝",
  'Octopuses have three hearts and blue blood. Imagine that!',
  "A group of owls is called a parliament. That's a very wise name! 🦉",
  'Bananas are berries, but strawberries are not. Nature is full of surprises!',
  'Your brain makes new connections every time you learn something new, like building tiny bridges.',
];

const BREATHING =
  "It's okay to feel that way — even owls get nervous sometimes. Take a slow breath with me: in for 4, out for 4. Want to tell me what is on your mind? You can also tell a grown-up you trust, and that is always a brave thing to do.";

const URGENT_REPLY =
  "I'm really glad you told me. That sounds important, and you deserve help right now. Please tell a grown-up you trust — a parent, teacher or relative — and tell them just what you told me. You are not in trouble, and you are not alone.";

const DEFAULTS = [
  "Thank you for telling me! I'm here to help, not to spy — what you share here stays kind and private. Tell me a little more?",
  "That's a great thing to think about! What made you curious about it today?",
  'I like how you think! Want to explore it together, one small step at a time?',
];

let defaultIndex = 0;

export async function askBirbal(text, context = {}) {
  const name = context.name || 'friend';
  await new Promise((resolve) => setTimeout(resolve, 900));
  const msg = (text || '').trim();

  if (URGENT.test(msg)) return URGENT_REPLY;
  if (WORRY.test(msg)) return BREATHING;
  if (FUN_FACT.test(msg)) return FUN_FACTS[Math.floor(Math.random() * FUN_FACTS.length)];
  if (HOMEWORK.test(msg)) {
    return `Happy to help with homework, ${name}! Tell me the subject and the question, and we'll break it into small steps. I'll guide you, but you do the thinking — that's how it sticks!`;
  }
  if (HOW_ARE_YOU.test(msg)) return "I'm feeling cheerful, thank you for asking! How are you feeling today?";
  if (GREET.test(msg)) return `Hello, ${name}! 🦉 I'm Birbal. What would you like to chat about today?`;

  const reply = DEFAULTS[defaultIndex % DEFAULTS.length];
  defaultIndex += 1;
  return reply;
}
