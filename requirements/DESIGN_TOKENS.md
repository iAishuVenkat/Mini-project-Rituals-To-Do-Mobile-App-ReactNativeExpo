# Design Tokens — Rituals App

Derived from the app UI reference. Tokens are defined for both light and dark themes.

---

## Color

Raw color values only. No text/usage associations here.

### Primary

| Token | Light | Dark |
|-------|-------|------|
| `color.primary.100` | `#1C1C1E` | `#FFFFFF` |
| `color.primary.200` | `#3A3A3C` | `#E5E5EA` |
| `color.primary.300` | `#48484A` | `#D1D1D6` |

### Secondary

| Token | Light | Dark |
|-------|-------|------|
| `color.secondary.100` | `#F2F2F7` | `#1C1C1E` |
| `color.secondary.200` | `#FFFFFF` | `#2C2C2E` |
| `color.secondary.300` | `#E5E5EA` | `#3A3A3C` |

### Neutral

| Token | Value |
|-------|-------|
| `color.neutral.100` | `#8E8E93` |
| `color.neutral.200` | `#C7C7CC` |
| `color.neutral.300` | `#636366` |

### Priority

| Token | Value |
|-------|-------|
| `color.priority.high` | `#FF3B30` |
| `color.priority.medium` | `#FF9500` |
| `color.priority.low` | `#007AFF` |

### Accent

| Token | Light | Dark |
|-------|-------|------|
| `color.accent.blue` | `#007AFF` | `#0A84FF` |
| `color.accent.green` | `#34C759` | `#30D158` |
| `color.accent.blue.bg` | `#EEF3FF` | `#2C3A5C` |
| `color.accent.green.bg` | `#EDFAF3` | `#1C3A2C` |

### Swipe Action Colors

| Usage | Value |
|-------|-------|
| Edit action background | `color.accent.blue` (theme-resolved) |
| Delete action background | `#FF3B30` |
| Action label text | `#FFFFFF` |

---

## Typography

Font family: System default — SF Pro (iOS) / Roboto (Android)

| Token | Size | Weight | Line Height |
|-------|------|--------|-------------|
| `typography.heading.xl` | `22` | `700` | `28` |
| `typography.heading.sm` | `13` | `400` | `18` |
| `typography.section` | `17` | `700` | `22` |
| `typography.body.md` | `15` | `500` | `20` |
| `typography.body.sm` | `13` | `400` | `18` |
| `typography.count` | `22` | `700` | `28` |
| `typography.label` | `13` | `400` | `18` |

Strikethrough (`textDecorationLine: line-through`) applied to `body.md` for completed task titles.

---

## Iconography

Package: `@hugeicons/react-native` + `@hugeicons/core-free-icons`

```bash
npm install @hugeicons/react-native @hugeicons/core-free-icons react-native-svg
```

| Token | Icon Name | Usage |
|-------|-----------|-------|
| `icon.theme.light` | `Sun01Icon` | Theme toggle — light mode |
| `icon.theme.dark` | `Moon01Icon` | Theme toggle — dark mode |
| `icon.task.today` | `Clock01Icon` | Summary card — Today |
| `icon.task.upcoming` | `Calendar01Icon` | Summary card — Upcoming |
| `icon.task.done` | `CheckmarkCircle01Icon` | Summary card — Done |
| `icon.checkbox.checked` | `CheckmarkCircle01Icon` | Completed task checkbox |
| `icon.fab` | `PlusSignIcon` | Floating action button |
| `icon.edit` | `PencilEdit01Icon` | Edit task (detail modal + swipe action) |
| `icon.delete` | `Delete01Icon` | Delete task (swipe action) |
| `icon.calendar` | `Calendar01Icon` | Due date field label |

Sizes: `20` (`IconSize.sm`) for rows/cards/modals, `24` (`IconSize.md`) for FAB and theme toggle. Stroke width: `1.5`.

---

## Spacing

| Token | Value |
|-------|-------|
| `spacing.xs` | `4` |
| `spacing.sm` | `8` |
| `spacing.md` | `12` |
| `spacing.lg` | `16` |
| `spacing.xl` | `20` |
| `spacing.2xl` | `24` |
| `spacing.3xl` | `32` |

---

## Corner Radius

| Token | Value |
|-------|-------|
| `radius.sm` | `8` |
| `radius.md` | `12` |
| `radius.lg` | `16` |
| `radius.full` | `9999` |

Bottom sheet corner radius: `24` (top-left and top-right only).

---

## Shadow

| Token | offsetX | offsetY | blur | color |
|-------|---------|---------|------|-------|
| `shadow.card` | `0` | `1` | `4` | `rgba(0,0,0,0.06)` |
| `shadow.task` | `0` | `1` | `3` | `rgba(0,0,0,0.05)` |
| `shadow.fab` | `0` | `4` | `12` | `rgba(0,0,0,0.20)` |
| `shadow.modal` | `0` | `8` | `24` | `rgba(0,0,0,0.12)` |

Shadows are removed in dark mode.

---

## Bottom Sheet

| Property | Value |
|----------|-------|
| Border radius (top) | `24` |
| Max height | `92%` of screen |
| Backdrop color | `#000000` at `0.5` opacity |
| Backdrop dims to `0` as sheet is dragged down |
| Drag handle width | `36` |
| Drag handle height | `4` |
| Drag handle color | `rgba(120,120,128,0.3)` |
| Dismiss threshold (drag distance) | `80px` |
| Dismiss threshold (flick velocity) | `1.2` |
| Enter animation | Spring (`damping: 22, stiffness: 220, mass: 0.8`) |
| Exit animation | `220ms` timing slide down |

---

## Swipe Actions

| Property | Value |
|----------|-------|
| Total revealed width | `140px` (2 × 70px buttons) |
| Swipe open threshold | `60px` horizontal drag |
| Snap animation | Spring (`damping: 20, stiffness: 200`) |
| Edit button color | `color.accent.blue` (theme-resolved) |
| Delete button color | `#FF3B30` |

---

## Confetti

| Property | Value |
|----------|-------|
| Particle count per burst | `80` |
| Particle shapes | Rectangle, Circle, Triangle |
| Particle size range | `4–8px` |
| Colors | `#FF3B30`, `#FF9500`, `#34C759`, `#007AFF`, `#AF52DE`, `#FFD60A`, `#FF2D55`, `#5AC8FA` |
| Spawn positions | Bottom-left (`5–30%` width) and bottom-right (`70–95%` width) |
| Launch angle (left cannon) | `45–75°` from horizontal |
| Launch angle (right cannon) | `105–135°` from horizontal |
| Rise duration | `500–750ms` |
| Fall duration | `900–1300ms` |
| Stagger delay per particle | `0–180ms` |
| Fade-in duration | `120ms` |
| Fade-out duration | `400ms` |
| Rise easing | `Easing.out(Easing.cubic)` |
| Fall easing | `Easing.in(Easing.quad)` |
| Rotation | `0–720°` over full duration, linear |

---

## Haptic Feedback

Package: `expo-haptics`

| Trigger | Type |
|---------|------|
| FAB tap (open Add Task) | `ImpactFeedbackStyle.Medium` |
| Save new task | `NotificationFeedbackType.Success` |
| Save edited task | `NotificationFeedbackType.Success` |
| Mark task complete | `NotificationFeedbackType.Success` |
| Mark task incomplete | `ImpactFeedbackStyle.Light` |

---

## Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `expo` | `~54.0.33` | Framework |
| `react-native` | `0.81.5` | Core |
| `expo-status-bar` | `~3.0.9` | Status bar control |
| `expo-haptics` | `^55.0.14` | Haptic feedback |
| `@react-native-async-storage/async-storage` | `^2.2.0` | Local persistence |
| `react-native-safe-area-context` | `^5.7.0` | Safe area insets |
| `react-native-svg` | `^15.15.4` | Confetti particle rendering |
| `@hugeicons/react-native` | `^1.0.13` | Icon renderer |
| `@hugeicons/core-free-icons` | `^4.1.1` | Icon definitions |
| `expo-system-ui` | `~6.0.9` | System UI / dark mode support |
| `babel-preset-expo` | `^55.0.19` | Babel preset (dev) |
