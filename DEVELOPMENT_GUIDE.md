# Development Guide — Rituals App

This guide walks you through building the Rituals to-do app from scratch. It is written for someone who is new to React Native and Expo. Follow every step in order and you will have a working app by the end.

---

## What You Will Build

A mobile to-do app called **Rituals** with:
- Tasks organised into Today, Upcoming, and Completed sections
- Swipe left on a task to edit or delete it
- Tap anywhere on a task card to mark it complete
- Confetti animation when a task is completed
- Light and dark theme support
- All data saved locally on the device (no internet needed)

---

## Part 1 — Set Up Your Computer

Before writing any code, you need to install the right tools. Do this once.

---

### Step 1 — Install Node.js

Node.js lets you run JavaScript on your computer and is required for everything else.

1. Go to [nodejs.org](https://nodejs.org)
2. Download the **LTS** version (the one labelled "Recommended for most users")
3. Run the installer and follow the prompts — keep all default settings
4. When done, open a terminal (Command Prompt or PowerShell on Windows) and verify:

```bash
node --version
```

You should see something like `v20.x.x`. If you do, Node is installed correctly.

---

### Step 2 — Install Android Studio

Android Studio gives you the Android emulator so you can test the app on your computer without a physical phone.

1. Go to [developer.android.com/studio](https://developer.android.com/studio)
2. Click **Download Android Studio** and run the installer
3. During installation, when asked which components to install, make sure all of these are checked:
   - ✅ Android SDK
   - ✅ Android SDK Platform
   - ✅ Android Virtual Device
4. Complete the installation and open Android Studio

> **Note:** Android Studio also installs Java (JDK) automatically. You do not need to install Java separately.

---

### Step 3 — Install the Android SDK

Android Studio needs the Android SDK to build and run apps.

1. Open Android Studio
2. On the welcome screen, click **More Actions** → **SDK Manager**
   - If you already have a project open, go to **File** → **Settings** → **Appearance & Behavior** → **System Settings** → **Android SDK**
3. Under the **SDK Platforms** tab:
   - Check ✅ **Android 14.0 (API Level 34)**
4. Under the **SDK Tools** tab, make sure these are checked:
   - ✅ Android SDK Build-Tools
   - ✅ Android Emulator
   - ✅ Android SDK Platform-Tools
   - ✅ Intel x86 Emulator Accelerator (HAXM installer) — only on Intel processors, makes the emulator much faster
5. Click **Apply**, then **OK** to download everything

---

### Step 4 — Set Environment Variables (Windows)

This tells your terminal where the Android SDK is installed so commands like `adb` work.

1. Press **Windows key**, search for **"Environment Variables"**, and open **"Edit the system environment variables"**
2. Click **Environment Variables** at the bottom
3. Under **System variables**, click **New** and add:

   | Variable Name | Variable Value |
   |---------------|----------------|
   | `ANDROID_HOME` | `C:\Users\YourUsername\AppData\Local\Android\Sdk` |
   | `ANDROID_SDK_ROOT` | `C:\Users\YourUsername\AppData\Local\Android\Sdk` |

   > Replace `YourUsername` with your actual Windows username (e.g. `C:\Users\john\AppData\Local\Android\Sdk`)

4. Find the **Path** variable under System variables, click **Edit**, then click **New** and add these two lines:
   ```
   C:\Users\YourUsername\AppData\Local\Android\Sdk\platform-tools
   C:\Users\YourUsername\AppData\Local\Android\Sdk\emulator
   ```

5. Click **OK** on all windows to save

6. **Close and reopen your terminal**, then verify it worked:
   ```bash
   adb --version
   ```
   You should see something like `Android Debug Bridge version 1.0.41`. If you see an error, double-check the paths above.

---

### Step 5 — Create an Android Emulator (Virtual Device)

This creates a virtual Android phone on your computer.

1. Open Android Studio
2. On the welcome screen, click **More Actions** → **Virtual Device Manager**
   - Or from the menu: **Tools** → **Device Manager**
3. Click **Create Device** (or the **+** button)
4. Under **Phone**, select **Pixel 8** and click **Next**
5. On the System Image screen:
   - Select **API Level 34** (Android 14)
   - If it shows a download arrow next to it, click the arrow to download it first, then select it
   - Click **Next**
6. On the final screen, leave everything as default and click **Finish**

Your virtual device is now created and will appear in the Device Manager list.

---

### Step 6 — Start the Emulator

1. In the Device Manager, click the **▶ Play** button next to your Pixel 8 device
2. Wait for the emulator to fully boot — you will see the Android home screen
3. Leave it running in the background while you develop

> **Tip:** The first boot takes 1–2 minutes. Subsequent starts are faster.

> **If the emulator is very slow:** Go to the AVD settings (pencil icon) → **Show Advanced Settings** → set **Graphics** to **Hardware - GLES 2.0** and increase RAM to 4096 MB.

---

## Part 2 — Set Up the Project

---

### Step 7 — Create the Expo Project

Open a terminal, navigate to the folder where you want to create the project, and run:

```bash
npx create-expo-app@latest rituals --template blank-typescript
```

This creates a new folder called `rituals` with a basic Expo + TypeScript project inside.

Now go into that folder:

```bash
cd rituals
```

> **What is Expo?** Expo is a framework built on top of React Native that makes it much easier to build mobile apps. It handles a lot of the complex native setup for you.

---

### Step 8 — Install All Dependencies

Run this command to install all the packages the app needs:

```bash
npm install @hugeicons/react-native @hugeicons/core-free-icons @react-native-async-storage/async-storage expo-haptics expo-system-ui react-native-safe-area-context react-native-svg
```

Then install the development tools:

```bash
npm install --save-dev babel-preset-expo
```

> **What are these packages?**
> - `@hugeicons/react-native` + `@hugeicons/core-free-icons` — the icon library used throughout the app
> - `@react-native-async-storage/async-storage` — saves task data locally on the device
> - `expo-haptics` — triggers vibration feedback when you tap things
> - `expo-system-ui` — enables dark mode support
> - `react-native-safe-area-context` — makes sure content doesn't go behind the phone's notch or home bar
> - `react-native-svg` — needed to draw the confetti shapes

---

### Step 9 — Create the Babel Config File

Create a new file called `babel.config.js` in the root of your project (same level as `package.json`) with this content:

```js
module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
  };
};
```

> **Why?** This tells the JavaScript compiler how to process your code. Without it, the app won't build.

---

### Step 10 — Create the Folder Structure

Inside the `rituals` folder, create a `src` folder. Inside `src`, create these folders and empty files:

```
src/
├── components/
│   ├── AddTaskModal.tsx        ← form to add a new task
│   ├── BottomSheet.tsx         ← reusable sliding panel
│   ├── Button.tsx              ← reusable button component
│   ├── ConfettiOverlay.tsx     ← celebration animation
│   ├── SwipeableTaskRow.tsx    ← task card with swipe actions
│   └── TaskDetailModal.tsx     ← view and edit a task
├── screens/
│   └── DashboardScreen.tsx     ← the main screen
├── store/
│   └── taskStore.ts            ← data model and storage
└── theme/
    ├── tokens.ts               ← all colors, sizes, fonts
    └── useThemeTokens.ts       ← helper to use the right theme colors
```

You can create folders and empty `.tsx` files in VS Code by right-clicking in the Explorer panel.

---

## Part 3 — Build the App

Now you will fill in each file. Build them in this order — each one depends on the previous ones.

---

### Step 11 — Design Tokens (`src/theme/tokens.ts`)

This file stores every color, font size, spacing value, and shadow used in the app. Think of it as a style dictionary.

**What to define:**
- Colors for light and dark themes (backgrounds, text, borders)
- Priority colors: red for High, orange for Medium, blue for Low
- Accent colors: blue for buttons, green for completed items
- Font sizes and weights for headings, body text, labels
- Spacing values from 4px (xs) to 32px (3xl)
- Border radius values
- Shadow definitions for cards and modals
- Icon sizes: 20px for small, 24px for large

> See `requirements/DESIGN_TOKENS.md` for the exact values of every token.

---

### Step 12 — Theme Hook (`src/theme/useThemeTokens.ts`)

This is a small helper function that takes the current theme (`'light'` or `'dark'`) and returns a `resolve()` function. You call `resolve(token)` to get the right color for the current theme.

```ts
export function useThemeTokens(theme: 'light' | 'dark') {
  function resolve(token: { light: string; dark: string }): string {
    return token[theme];
  }
  return { theme, resolve };
}
```

**How you use it in a component:**
```ts
const { resolve } = useThemeTokens(theme);
const backgroundColor = resolve(ColorSecondary[200]);
// Returns '#FFFFFF' in light mode, '#2C2C2E' in dark mode
```

---

### Step 13 — Task Store (`src/store/taskStore.ts`)

This file is the brain of the app's data. It defines what a task looks like and handles saving/loading from the device.

**The Task type:**
```ts
interface Task {
  id: string;           // unique ID generated when task is created
  title: string;        // the task name
  description: string;  // optional notes
  dueDate: string;      // date in YYYY-MM-DD format
  priority: 'high' | 'medium' | 'low';
  completed: boolean;
  createdAt: string;    // when the task was created
}
```

**Functions to write:**

| Function | What it does |
|----------|-------------|
| `loadTasks()` | Reads the saved tasks from the device on app start |
| `saveTasks(tasks)` | Saves the tasks array to the device whenever it changes |
| `loadTheme()` | Reads the saved theme preference |
| `saveTheme(theme)` | Saves the theme preference |
| `createTask(title, description, dueDate, priority)` | Creates a new task object with a unique ID |
| `deleteTask(tasks, id)` | Returns a new array with the matching task removed |
| `isTodayTask(task)` | Returns `true` if the task is incomplete and due today |
| `isUpcomingTask(task)` | Returns `true` if the task is incomplete and due in the future |
| `isCompletedTask(task)` | Returns `true` if the task is marked complete |

Data is stored using AsyncStorage with these keys:
- `@mytasks:tasks` — the tasks array
- `@mytasks:theme` — the theme preference

---

### Step 14 — App Entry Point (`App.tsx`)

This is the root of the app. It loads saved data, holds all state, and passes everything down to the dashboard.

**What it does:**
1. On first load, reads tasks and theme from AsyncStorage
2. Stores `tasks` (array) and `theme` (`'light'` or `'dark'`) in React state
3. Whenever `tasks` changes, automatically saves to AsyncStorage
4. Defines these handler functions and passes them as props to `DashboardScreen`:
   - `handleAddTask` — creates a new task and adds it to the list
   - `handleUpdateTask` — replaces a task with an updated version
   - `handleToggleComplete` — flips a task's `completed` status
   - `handleDeleteTask` — removes a task from the list
   - `handleToggleTheme` — switches between light and dark, saves preference
5. Wraps everything in `<SafeAreaProvider>` from `react-native-safe-area-context`

---

### Step 15 — Bottom Sheet (`src/components/BottomSheet.tsx`)

This is a reusable sliding panel that appears from the bottom of the screen. All three modals (Add Task, Task Detail, Edit Task) use it.

**How it works:**
- When `visible` becomes `true`, the sheet springs up from the bottom with a smooth animation
- When `visible` becomes `false`, it slides back down and disappears
- There is a drag handle (small pill) at the top — the user can drag it downward to dismiss the sheet
- If the user drags more than 80px down, or flicks quickly, the sheet closes
- The dark backdrop behind the sheet fades in when the sheet opens and dims as you drag it down
- Tapping the backdrop also closes the sheet

**Props it accepts:**
- `visible` — whether to show the sheet
- `onClose` — function to call when the sheet is dismissed
- `children` — the content to show inside the sheet
- `backgroundColor` — the sheet's background color (changes with theme)

> This component uses only React Native's built-in `Animated` and `PanResponder` — no extra libraries needed.

---

### Step 16 — Swipeable Task Row (`src/components/SwipeableTaskRow.tsx`)

Each task in the list is displayed as a swipeable card. This component handles both the tap-to-complete and swipe-to-reveal-actions behaviour.

**Visual layout:**
```
[ Edit button ][ Delete button ]   ← hidden behind the card
[         Task card              ] ← slides left to reveal buttons
```

**Tap behaviour:**
- If the card is in its normal position: tapping it toggles the task complete/incomplete
- If the card is swiped open: tapping it closes the swipe actions (does not toggle)

**Swipe behaviour:**
- Swipe left → card slides left 140px, revealing Edit (blue) and Delete (red) buttons
- The gesture only activates when horizontal movement is greater than vertical (so it doesn't interfere with scrolling)
- Releasing before 60px snaps the card back; releasing after 60px snaps it open

**Edit button:** closes the swipe, then opens the task in edit mode after a short delay
**Delete button:** closes the swipe, then permanently removes the task

**Each card shows:**
- A circular checkbox (empty = incomplete, green checkmark = complete)
- Task title (with strikethrough when complete)
- Due date below the title
- A colored priority dot on the right

---

### Step 17 — Add Task Modal (`src/components/AddTaskModal.tsx`)

This is the form that appears when the user taps the + button. It wraps the `BottomSheet` component.

**Form fields:**
1. **Title** — text input, required. Shows a red error message if empty when Save is tapped
2. **Description** — multiline text input, optional
3. **Due Date** — a horizontal scrollable row of 14 day chips. Today is pre-selected. Tapping a chip selects that date and highlights it in blue
4. **Priority** — three buttons: High, Medium, Low. Medium is pre-selected. The selected button shows a colored tint

**When Save is tapped:**
1. Check that title is not empty — if it is, show error and stop
2. Fire a success haptic vibration
3. Call the `onSave` function with the form values
4. Reset all fields back to defaults

**When Cancel is tapped:** reset all fields and close the sheet

---

### Step 18 — Task Detail Modal (`src/components/TaskDetailModal.tsx`)

This modal has two modes: read-only view and edit mode. It also wraps `BottomSheet`.

**Read mode** (shown when you tap a task card):
- Shows a green "Completed" badge if the task is done
- Task title (with strikethrough if completed)
- Description in a bordered box (shows "No description added." in italic if empty)
- Due date with a calendar icon
- Priority dot and label (e.g. "High Priority")
- A pencil icon button in the header to enter edit mode
- A "Close" button to dismiss

**Edit mode** (entered via pencil icon, or directly from swipe Edit action):
- All fields become editable — same fields as Add Task
- A "Save Changes" button saves and closes
- A "Cancel" button behaviour depends on how edit mode was entered:
  - Entered via pencil icon → Cancel goes back to read mode
  - Entered via swipe Edit → Cancel closes the modal entirely (goes back to dashboard)

**When Save Changes is tapped:**
1. Validate title is not empty
2. Fire success haptic
3. Call `onSave` with the updated task

---

### Step 19 — Confetti Overlay (`src/components/ConfettiOverlay.tsx`)

This component shows a burst of confetti particles when a task is marked complete. It is designed so that multiple bursts can play at the same time (one per task completed).

**How it works:**
- The parent passes a `burstKey` number prop. Every time a task is completed, `burstKey` is incremented by 1
- Each new value of `burstKey` spawns a new independent `ConfettiBurst` component
- Each `ConfettiBurst` creates its own particles, runs its own animation, and removes itself when done
- Multiple bursts can be on screen simultaneously — completing 3 tasks quickly shows 3 overlapping bursts

**Particle behaviour:**
- Particles launch from the bottom-left and bottom-right corners like party poppers
- They rise up (slowing down like a real object thrown upward) then fall back down (speeding up like gravity)
- Each particle spins and fades out at the end
- The whole animation takes about 2 seconds

**Important:** The overlay has `pointerEvents="none"` — this means the confetti is purely visual and never blocks the user from tapping buttons or scrolling while it plays.

---

### Step 20 — Dashboard Screen (`src/screens/DashboardScreen.tsx`)

This is the only screen in the app. Everything else is a modal on top of it.

**Layout (top to bottom):**
1. **Header** — app name "Rituals" on the left, theme toggle button on the right
2. **Summary cards** — three cards in a row: Today count, Upcoming count, Done count
3. **Task sections** — Today, Upcoming, Completed (each section is hidden if it has no tasks)
4. **Empty state** — shown when there are no tasks at all
5. **FAB** — the blue + button fixed at the bottom center

**Important layout detail:** The + button (FAB) must be placed *outside* the `SafeAreaView` as a sibling element. If it's inside, the safe area boundary can clip its touch area on some phones, making it unresponsive.

```
<View>                          ← root, fills the whole screen
  <SafeAreaView>                ← handles notch/status bar
    Header
    ScrollView with task lists
    AddTaskModal
    TaskDetailModal
  </SafeAreaView>
  <FAB />                       ← outside SafeAreaView, always tappable
  <ConfettiOverlay />           ← outside SafeAreaView, never blocks touches
</View>
```

**State the screen manages:**
- `addModalVisible` — whether the Add Task sheet is open
- `selectedTask` — the task the user tapped (opens detail view)
- `editModeTask` — a task opened directly in edit mode via swipe
- `confettiBurst` — a number that increments each time a task is completed, triggering a new confetti burst

**When a task is marked complete:**
```ts
// Fire success haptic + trigger confetti
Haptics.notificationAsync(NotificationFeedbackType.Success);
setConfettiBurst(n => n + 1);
```

**When a task is marked incomplete:**
```ts
// Fire light haptic, no confetti
Haptics.impactAsync(ImpactFeedbackStyle.Light);
```

**When the + button is tapped:**
```ts
Haptics.impactAsync(ImpactFeedbackStyle.Medium);
setAddModalVisible(true);
```

---

## Part 4 — Configure and Run

---

### Step 21 — Configure app.json

Open `app.json` and replace its contents with:

```json
{
  "expo": {
    "name": "Rituals",
    "slug": "rituals",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/icon.png",
    "userInterfaceStyle": "automatic",
    "newArchEnabled": true,
    "splash": {
      "image": "./assets/logo.png",
      "resizeMode": "contain",
      "backgroundColor": "#ffffff"
    },
    "ios": {
      "supportsTablet": true,
      "bundleIdentifier": "com.rituals.app"
    },
    "android": {
      "adaptiveIcon": {
        "foregroundImage": "./assets/adaptive-icon.png",
        "backgroundColor": "#ffffff"
      },
      "package": "com.rituals.app",
      "edgeToEdgeEnabled": true
    }
  }
}
```

**About the icons:**
- `icon.png` — the main app icon (1024×1024px, white background)
- `adaptive-icon.png` — Android-specific icon. Android crops the outer 33% of this image, so add ~20% padding around your logo so it doesn't look zoomed in
- `logo.png` — used for the splash screen (shown while the app loads)

Place all three image files in the `assets/` folder.

---

### Step 22 — Run the App in the Emulator

Make sure your Android emulator is running (you started it in Step 6). Then in your terminal:

```bash
npx expo start --clear
```

You will see a menu in the terminal. Press **`a`** to open the app on the Android emulator.

The first time this runs, Expo will install the Expo Go app on the emulator automatically. The app will then open.

> **`--clear` flag:** This clears the build cache. Always use it after installing new packages or changing `babel.config.js`.

**What you should see:**
- The Rituals app opens in the emulator
- The dashboard shows "No tasks yet. Tap + to add your first task."
- Tapping the + button opens the Add Task sheet
- Adding a task shows it in the correct section

**Useful keyboard shortcuts while developing:**
- **`r`** in the terminal — reload the app
- **`Ctrl+M`** in the emulator — open the developer menu (reload, inspect, etc.)
- **Save a file** — the app hot-reloads automatically (changes appear in ~1 second)

---

## Part 5 — Build a Release APK

When you are happy with the app and want to install it as a proper APK on an Android device:

---

### Step 23 — Generate the Native Android Project

```bash
npx expo prebuild --platform android
```

This creates an `android/` folder with the full native Android project. You only need to run this once (or again if you add new native packages).

---

### Step 24 — Build the APK

```bash
cd android
.\gradlew.bat assembleRelease
```

> On macOS/Linux use `./gradlew assembleRelease` instead.

This will take **5–15 minutes** the first time as it downloads the Android build tools. Subsequent builds are faster (2–5 minutes).

When it finishes you will see:
```
BUILD SUCCESSFUL in Xm Xs
```

The APK file is at:
```
android/app/build/outputs/apk/release/app-release.apk
```

---

### Step 25 — Install the APK on a Device

**Option A — via USB (recommended):**
1. Connect your Android phone via USB
2. On your phone, go to **Settings** → **Developer Options** → enable **USB Debugging**
   - To enable Developer Options: **Settings** → **About Phone** → tap **Build Number** 7 times
3. Run:
```bash
adb install android\app\build\outputs\apk\release\app-release.apk
```

**Option B — copy the file:**
1. Copy `app-release.apk` to your phone (via USB, Google Drive, email, etc.)
2. Open the file on your phone
3. If prompted, allow installation from unknown sources in Settings → Security

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| `adb: command not found` | Environment variables not set correctly — redo Step 4 and restart terminal |
| Emulator is very slow | Enable HAXM (Intel) or WHPX (AMD) in AVD settings, increase RAM to 4096 MB |
| App not updating after code change | Press `r` in the terminal to force reload |
| `Cannot find module 'babel-preset-expo'` | Run `npm install --save-dev babel-preset-expo` |
| `BUILD FAILED` during APK build | Run `npx expo prebuild --platform android --clean` then try building again |
| Emulator shows `offline` in `adb devices` | Restart the emulator and run `adb kill-server` then `adb start-server` |
| App crashes on launch | Run `npx expo start --clear` and check the terminal for error messages |

---

## Quick Reference

| What you want to do | Command |
|---------------------|---------|
| Start development server | `npx expo start --clear` |
| Open on Android emulator | Press `a` in the Expo terminal |
| Reload the app | Press `r` in the Expo terminal |
| Build release APK | `cd android && .\gradlew.bat assembleRelease` |
| Install APK on device | `adb install android\app\build\outputs\apk\release\app-release.apk` |
| Regenerate native project | `npx expo prebuild --platform android --clean` |

---

## File Reference

| File | Purpose |
|------|---------|
| `App.tsx` | App entry point — state management and providers |
| `src/store/taskStore.ts` | Task data model, AsyncStorage, helper functions |
| `src/theme/tokens.ts` | All design tokens (colors, spacing, typography) |
| `src/theme/useThemeTokens.ts` | Theme color resolver hook |
| `src/screens/DashboardScreen.tsx` | The main dashboard screen |
| `src/components/SwipeableTaskRow.tsx` | Task card with swipe-to-edit/delete |
| `src/components/AddTaskModal.tsx` | Add new task form |
| `src/components/TaskDetailModal.tsx` | View and edit task details |
| `src/components/Button.tsx` | Reusable button component |
| `src/components/BottomSheet.tsx` | Reusable animated bottom sheet |
| `src/components/ConfettiOverlay.tsx` | Confetti burst animation |
| `app.json` | App name, icon, splash screen, bundle ID |
| `babel.config.js` | JavaScript compiler configuration |
