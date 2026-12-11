# Tarbee — Care · Guide · Grow

Birbal for every family: an AI Family Co-Pilot. Real native app (iOS + Android) built with
**Expo + Expo Router + NativeWind (Tailwind) + plain JavaScript**. Design system: **"Honeycomb Dawn"**.

## Install & run

```bash
npm install            # or: npx expo install --fix   (aligns versions to your Expo SDK)
npx expo start         # scan the QR with Expo Go, or press i / a for a simulator
```

Requires Node 18+ and the latest Expo Go (SDK 54). If Expo Go asks for a different SDK, run
`npx expo install expo@latest --fix` and then `npx expo install --fix`.

## Flow

- Role Select → **Parent** → Create account (or "Sign in") → Parent tabs (Home, Reports, Schedule, Profile)
- Role Select → **Child** → Pairing code (any 6 digits; `000000` shakes as invalid) → Child tabs (Home, Explore, Ask Birbal, Me)
- Profile → Sign out returns to Role Select. Role + session + all data are persisted (zustand + AsyncStorage).

## Folder map

```
app/                         Expo Router screens (file-based)
  index.js                   S1 Role Select (homepage 1)
  (auth)/create-account.js   S2   (auth)/pairing.js   S3
  (parent)/                  S4 home (homepage 2) · S5 reports · S6 schedule · S7 profile
  (child)/                   S8 home (homepage 3) · S9 explore · S10 ask-birbal · S11 me
assets/images/               logo.png (original, untouched) + icon / adaptive-icon / splash
src/components/              Logo, AppHeader, AppTabBar, Screen, ScreenBackground, GuidanceSheet
src/components/ui/           Button, TextField, OtpInput, Chip, ListRow, BottomSheet, Hexagon, ...
src/components/charts/       BarChart (SVG)
src/components/mascots/      MascotAvatar (Buzzy, Birbal, Kiko, Mochi, Pip), ChildFace
src/components/art/          HeroArt (role bands), PhonesIllustration
src/theme/colors.js          the ONE palette file (tailwind.config.js imports it)
src/store/useAppStore.js     zustand store (persisted)
src/services/                birbalService.js, authService.js (mock, swap-ready)
src/data/                    mock content: explore, quests, schedule, reports, guidance
src/utils/                   format, haptics, badges (derived from state)
```

## Design tokens

All colours live in `src/theme/colors.js` and are exposed as Tailwind classes (`bg-honey-400`,
`text-teal-700`, `border-ink-200`, ...). The same file feeds SVG fills and gradients, so a token
can never drift between className and SVG. No other file contains a hex value.

- 60% soft neutrals: `cream` / `sky` diagonal gradient
- 30% deep teal: headings, icons, secondary buttons, chart series
- 10% honey: the single brand yellow `honey-400` (CTA, active tab pill, progress), `honey-500` as a tiny accent
- Pairings: text on honey-400 = teal-700; text on teal = white; amber text on light = honey-700
- Fonts: Nunito (UI) + Fraunces Italic (one accent word per title). Classes: `font-nunito`, `font-nunito-bold`,
  `font-nunito-xbold`, `font-fraunces-italic`. Scale: `text-display|title|heading|body|caption|micro`.

## Shared pieces (never re-implemented per screen)

- `<Logo />` — the only place `logo.png` is used. Same shape on every screen, splash and icon.
- `<AppTabBar role="parent|child" />` — one component for all 8 tabbed screens; only items differ by role.
- `<AppHeader />` — identical height/position on every screen. `<Screen />` composes background + header + body.
- No cards: content sits on the gradient, grouped by whitespace, hairlines, full-bleed bands and hexagon tiles.

## How to swap things

- **Real API instead of mocks:** keep the function signatures in `src/services/birbalService.js`
  (`askBirbal(text, {name}) -> Promise<string>`) and `authService.js`; the UI does not change.
- **Hero photos on Role Select:** put `role-parent.jpg` / `role-child.jpg` in `assets/images/` and set them in
  `src/data/heroImages.js`. Until then, built-in illustrations are shown.
- **Mascot artwork:** each mascot is one small SVG function in `src/components/mascots/MascotAvatar.js`; replace
  an entry in `ART` (or render an `<Image>` there) and every screen picks it up.
- **App icon / splash:** replace the files in `assets/images/` (names are referenced from `app.json`).
- **Dark theme later:** add a second palette in `colors.js` and switch tokens; no screen hard-codes colours.
