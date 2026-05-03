# Functionality Document — Rituals App

## Overview

The app consists of a single dashboard screen that displays all tasks organised by status. All interactions happen via bottom sheet modals layered on top of the dashboard. The app works fully offline — no internet connection is required.

---

## Dashboard Screen

### Header

Displays the app title "Rituals" and today's full date (e.g. Saturday, May 2). A theme toggle button sits in the top-right corner.

### Summary Cards

Three cards displayed horizontally at the top of the screen:

| Card | Description |
|------|-------------|
| Today | Count of incomplete tasks due today |
| Upcoming | Count of incomplete tasks with a future due date |
| Done | Count of completed tasks |

Counts update automatically whenever a task is added, edited, deleted, or marked complete/incomplete.

---

### Task List

Tasks are grouped into three sections displayed vertically:

**Today**
- Tasks whose due date matches the current date and are not completed.

**Upcoming**
- Tasks whose due date is in the future and are not completed.

**Completed**
- Tasks that have been marked as done, regardless of due date.

Sections with no tasks are hidden entirely. When no tasks exist at all, an empty state message is shown.

---

### Task Card (SwipeableTaskRow)

Each task is displayed as a swipeable card. The card is the primary interaction surface.

**Tap anywhere on the card** — toggles the task's completion status immediately:
- Marks an incomplete task as complete (title gets strikethrough, card moves to Completed section)
- Marks a completed task as incomplete (card moves back to Today or Upcoming)

**Swipe left** — reveals two action buttons behind the card:
- **Edit** (blue) — opens the Task Detail modal in edit mode directly
- **Delete** (red) — removes the task permanently

Tapping the card while the swipe actions are revealed closes the actions without toggling completion.

Each card displays:
- A circular checkbox on the left (filled green when complete, empty border when incomplete)
- Task title (with strikethrough when completed)
- Due date below the title ("Today" for today's date, "May 3" format for other dates)
- A colored priority dot on the right

---

### Priority Dots

| Color | Priority |
|-------|----------|
| Red (`#FF3B30`) | High |
| Orange (`#FF9500`) | Medium |
| Blue (`#007AFF`) | Low |

---

### Theme Toggle (Top Right)

- A **moon icon** button is shown in light mode. Tapping it switches the app to dark theme.
- A **sun icon** button is shown in dark mode. Tapping it switches the app back to light theme.
- The theme applies globally across the entire screen and all modals.
- Theme preference is persisted via AsyncStorage and restored on next launch.

---

## Haptic Feedback

Haptic feedback is triggered at key interaction points using `expo-haptics`:

| Action | Haptic Style |
|--------|-------------|
| Tap the + FAB to open Add Task | `ImpactFeedbackStyle.Medium` |
| Save a new task (Add Task modal) | `NotificationFeedbackType.Success` |
| Save edited task (Edit Task modal) | `NotificationFeedbackType.Success` |
| Mark a task as complete | `NotificationFeedbackType.Success` |
| Mark a task as incomplete (uncheck) | `ImpactFeedbackStyle.Light` |

---

## Confetti Animation

When a task is marked as complete, a confetti burst animation plays over the screen.

- Particles launch from the bottom-left and bottom-right corners in a popper/cannon pattern
- Physics-based arc: particles rise with deceleration then fall with acceleration (gravity)
- Each burst is independent — completing multiple tasks in quick succession spawns multiple simultaneous bursts without cancelling previous ones
- Particles fade out smoothly in the final portion of the animation (~400ms fade)
- The confetti overlay uses `pointerEvents="none"` so it never blocks any UI interaction
- Animation runs entirely on the native thread via `Animated.timing` with `useNativeDriver: true`
- Each burst auto-removes itself when its animation completes

---

## Add Task — Plus Button (FAB)

A floating **+** button is fixed at the bottom center of the screen, positioned outside the safe area so its touch target is never clipped.

**On tap:** Fires a medium haptic impact and opens the Add Task bottom sheet.

### Add Task Modal

A bottom sheet that slides up from the bottom with a spring animation. Can be dismissed by:
- Tapping the Cancel button
- Tapping the backdrop
- Dragging the handle downward past 80px or with a fast flick

Fields:
- **Title** — required text input
- **Description** — optional multiline text input
- **Due Date** — horizontal scrollable date picker showing the next 14 days (today pre-selected)
- **Priority** — three-option chip selector: High, Medium, Low (Medium pre-selected)

Actions:
- **Save Task** — validates title (required), fires success haptic, creates the task, closes the modal. Task appears in the correct section immediately.
- **Cancel** — discards all inputs and closes the modal.

Validation: if Title is empty, an inline error message is shown and the save is blocked.

---

## Task Detail — Tap on a Task

Tapping a task card (when swipe actions are not open) opens the Task Detail bottom sheet in read-only mode.

### Task Detail Modal (Read Mode)

Displays:
- Completion badge (green pill) if the task is completed
- Task title (with strikethrough if completed)
- Description in a bordered box ("No description added." in italic if empty)
- Due date with calendar icon
- Priority label with colored dot

Actions:
- **Edit icon** (pencil) — switches to edit mode
- **Close** — dismisses the modal, no changes made
- Dragging the handle down — dismisses the modal

### Edit Mode

Triggered by tapping the Edit icon in the detail modal, or directly via the swipe-left Edit action on the task card.

When opened via swipe Edit, Cancel and backdrop dismiss close the modal entirely (back to dashboard). When opened via the Edit icon inside the detail view, Cancel returns to read-only detail view.

All fields become editable:
- **Title** — text input (required)
- **Description** — multiline text input
- **Due Date** — 14-day horizontal date picker
- **Priority** — chip selector

Actions:
- **Save Changes** — validates title, fires success haptic, updates the task, closes the modal. Dashboard reflects changes immediately (task may move sections if date changed).
- **Cancel** — behaviour depends on how edit mode was entered (see above).

---

## Delete Task

Tasks can be deleted by swiping left on the task card and tapping the **Delete** (red) button. The task is removed immediately from all sections and the summary card counts update. Deletion is permanent (no undo).

---

## Data Persistence

All task data and theme preference are saved locally on the device using `@react-native-async-storage/async-storage`. Changes (add, edit, complete, delete) are persisted immediately. Data survives app restarts with no internet connection required.

| Data | Storage Key |
|------|-------------|
| Tasks array | `@mytasks:tasks` |
| Theme preference | `@mytasks:theme` |
