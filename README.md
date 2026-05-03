# Rituals — Daily To-Do App

A React Native (Expo) app for managing daily tasks, named **Rituals**. Organised by status, fully offline, and built with a clean iOS-inspired design that supports light and dark themes.

---

## Features

### Task Management
- **Today** — view and manage tasks due today
- **Upcoming** — tasks scheduled for future dates
- **Completed** — tasks you've finished, regardless of due date
- **Summary cards** — live counts of today's, upcoming, and done tasks at the top of the screen
- **Add tasks** — floating `+` button opens a bottom sheet with title, description, due date picker, and priority selector
- **Edit tasks** — tap any task card to view details, then tap the edit icon to modify all fields
- **Delete tasks** — swipe a task card left to reveal the Delete action
- **Priority indicators** — color-coded dots: red (High), orange (Medium), blue (Low)

### Task Card Interactions
- **Tap anywhere on the card** — toggles the task complete/incomplete instantly
- **Swipe left** — reveals two action buttons:
  - **Edit** (blue) — opens the task directly in edit mode
  - **Delete** (red) — permanently removes the task
- Completed tasks show a strikethrough title and move to the Completed section immediately

### Haptic Feedback
Every key action has a corresponding haptic response:

| Action | Haptic |
|--------|--------|
| Tap the + button | Medium impact |
| Save a new task | Success notification |
| Save an edited task | Success notification |
| Mark a task complete | Success notification |
| Mark a task incomplete | Light impact |

### Confetti Animation
Completing a task triggers a confetti burst animation:
- Particles launch from the bottom corners in a popper/cannon pattern
- Physics-based arc — particles rise then fall with gravity
- Multiple tasks completed in quick succession each get their own independent burst
- Runs entirely on the native thread — never blocks UI interaction

### Bottom Sheet Modals
All modals (Add Task, Task Detail, Edit Task) use a custom animated bottom sheet:
- Spring slide-up animation on open
- Drag the handle downward to dismiss
- Fast flick also dismisses
- Backdrop dims as you drag and taps to close

### Theme & Persistence
- **Dark mode toggle** — moon/sun icon in the top-right corner
- Theme preference and all task data persist across app restarts via AsyncStorage
- No internet connection required

---

## App Screens

| Home (Light) | New Task (Dark) |
|---|---|
| ![Home screen - light theme](./requirements/Home%20screen%20-%20light%20theme.jpg) | ![New task screen - dark theme](./requirements/New%20task%20screen%20-%20dark%20theme.jpg) |

| Options / Swipe Actions | Task Completed |
|---|---|
| ![Options screen](./requirements/Options%20screen.jpg) | ![Task completed screen](./requirements/task%20completed%20screen.jpg) |

---

## Project Structure

```
src/
├── components/
│   ├── AddTaskModal.tsx       # Add task bottom sheet
│   ├── BottomSheet.tsx        # Custom animated bottom sheet (Animated + PanResponder)
│   ├── Button.tsx             # Reusable button component (primary, secondary, danger variants)
│   ├── ConfettiOverlay.tsx    # Physics-based confetti burst animation
│   ├── SwipeableTaskRow.tsx   # Swipeable task card with Edit/Delete actions
│   └── TaskDetailModal.tsx    # Task detail + edit bottom sheet
├── screens/
│   └── DashboardScreen.tsx    # Main dashboard screen
├── store/
│   └── taskStore.ts           # Task model, AsyncStorage helpers, pure task functions
└── theme/
    ├── tokens.ts              # Design tokens (colors, spacing, typography, shadows)
    └── useThemeTokens.ts      # Theme resolver hook
requirements/
├── ACCEPTANCE_CRITERIA.md     # Full acceptance criteria (all implemented)
├── DESIGN_TOKENS.md           # Design token reference + component specs
└── FUNCTIONALITY.md           # Detailed functionality specification
```

---

## Task Model

```ts
interface Task {
  id: string;
  title: string;
  description: string;   // optional notes
  dueDate: string;       // YYYY-MM-DD
  priority: 'high' | 'medium' | 'low';
  completed: boolean;
  createdAt: string;     // ISO timestamp
}
```

---

## Tech Stack

| Package | Version | Purpose |
|---------|---------|---------|
| `expo` | `~54.0.33` | Framework |
| `react-native` | `0.81.5` | Core |
| `expo-haptics` | `^55.0.14` | Haptic feedback |
| `expo-status-bar` | `~3.0.9` | Status bar |
| `@react-native-async-storage/async-storage` | `^2.2.0` | Local persistence |
| `react-native-safe-area-context` | `^5.7.0` | Safe area insets |
| `react-native-svg` | `^15.15.4` | Confetti particle rendering |
| `@hugeicons/react-native` | `^1.0.13` | Icon renderer |
| `@hugeicons/core-free-icons` | `^4.1.1` | Icon definitions |
| `expo-system-ui` | `~6.0.9` | System UI / dark mode support |

---

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server
npx expo start --clear
```

Then press `a` for Android or `i` for iOS in the terminal, or scan the QR code with Expo Go.

---

## Requirements

Full specification is in the `requirements/` folder:

- [`FUNCTIONALITY.md`](./requirements/FUNCTIONALITY.md) — detailed behaviour spec for every feature
- [`ACCEPTANCE_CRITERIA.md`](./requirements/ACCEPTANCE_CRITERIA.md) — testable criteria for every feature
- [`DESIGN_TOKENS.md`](./requirements/DESIGN_TOKENS.md) — colors, typography, spacing, animation values, and dependencies

## Building from Scratch

See [`DEVELOPMENT_GUIDE.md`](./DEVELOPMENT_GUIDE.md) for a complete step-by-step guide to rebuilding this app from a blank Expo project.
