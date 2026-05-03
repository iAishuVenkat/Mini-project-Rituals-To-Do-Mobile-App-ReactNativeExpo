// Design Tokens — My Tasks App
// Source: DESIGN_TOKENS.md

// ---------------------------------------------------------------------------
// Color
// ---------------------------------------------------------------------------

export const ColorPrimary = {
  100: { light: '#1C1C1E', dark: '#FFFFFF' },
  200: { light: '#3A3A3C', dark: '#E5E5EA' },
  300: { light: '#48484A', dark: '#D1D1D6' },
} as const;

export const ColorSecondary = {
  100: { light: '#F2F2F7', dark: '#1C1C1E' },
  200: { light: '#FFFFFF', dark: '#2C2C2E' },
  300: { light: '#E5E5EA', dark: '#3A3A3C' },
} as const;

export const ColorNeutral = {
  100: '#8E8E93',
  200: '#C7C7CC',
  300: '#636366',
} as const;

export const ColorPriority = {
  high: '#FF3B30',
  medium: '#FF9500',
  low: '#007AFF',
} as const;

export const ColorAccent = {
  blue: { light: '#007AFF', dark: '#0A84FF' },
  green: { light: '#34C759', dark: '#30D158' },
  blueBg: { light: '#EEF3FF', dark: '#2C3A5C' },
  greenBg: { light: '#EDFAF3', dark: '#1C3A2C' },
} as const;

// ---------------------------------------------------------------------------
// Typography
// ---------------------------------------------------------------------------

export const FontFamily = {
  default: undefined, // uses system font: SF Pro on iOS, Roboto on Android
} as const;

export const Typography = {
  headingXl: { fontSize: 22, fontWeight: '700' as const, lineHeight: 28 },
  headingSm: { fontSize: 13, fontWeight: '400' as const, lineHeight: 18 },
  section:   { fontSize: 17, fontWeight: '700' as const, lineHeight: 22 },
  bodyMd:    { fontSize: 15, fontWeight: '500' as const, lineHeight: 20 },
  bodySm:    { fontSize: 13, fontWeight: '400' as const, lineHeight: 18 },
  count:     { fontSize: 22, fontWeight: '700' as const, lineHeight: 28 },
  label:     { fontSize: 13, fontWeight: '400' as const, lineHeight: 18 },
} as const;

// Applied to bodyMd for completed tasks
export const StrikethroughStyle = {
  textDecorationLine: 'line-through' as const,
} as const;

// ---------------------------------------------------------------------------
// Iconography — @hugeicons/react-native + @hugeicons/core-free-icons
// Install: npm install @hugeicons/react-native @hugeicons/core-free-icons react-native-svg
// ---------------------------------------------------------------------------

export const IconSize = {
  sm: 20, // task rows, summary cards
  md: 24, // FAB, theme toggle
} as const;

export const IconStrokeWidth = 1.5;

// Icon name map — import these from @hugeicons/core-free-icons
export const IconNames = {
  themeLight:       'Sun01Icon',
  themeDark:        'Moon01Icon',
  taskToday:        'Clock01Icon',
  taskUpcoming:     'Calendar01Icon',
  taskDone:         'CheckmarkCircle01Icon',
  checkboxChecked:  'CheckmarkCircle01Icon',
  fab:              'PlusSignIcon',
  edit:             'PencilEdit01Icon',
} as const;

// ---------------------------------------------------------------------------
// Spacing
// ---------------------------------------------------------------------------

export const Spacing = {
  xs:   4,
  sm:   8,
  md:   12,
  lg:   16,
  xl:   20,
  '2xl': 24,
  '3xl': 32,
} as const;

// ---------------------------------------------------------------------------
// Corner Radius
// ---------------------------------------------------------------------------

export const Radius = {
  sm:   8,
  md:   12,
  lg:   16,
  full: 9999,
} as const;

// ---------------------------------------------------------------------------
// Shadow
// ---------------------------------------------------------------------------

export const Shadow = {
  card: {
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 4,
    shadowColor: '#000000',
    shadowOpacity: 0.06,
    elevation: 2,
  },
  task: {
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 3,
    shadowColor: '#000000',
    shadowOpacity: 0.05,
    elevation: 1,
  },
  fab: {
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 12,
    shadowColor: '#000000',
    shadowOpacity: 0.20,
    elevation: 8,
  },
  modal: {
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 24,
    shadowColor: '#000000',
    shadowOpacity: 0.12,
    elevation: 12,
  },
} as const;
