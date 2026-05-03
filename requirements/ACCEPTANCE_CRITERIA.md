# Acceptance Criteria — Rituals App

---

## 1. Dashboard Screen

### 1.1 Summary Cards

- [x] Three cards are displayed: Today, Upcoming, Done
- [x] Today card shows the correct count of incomplete tasks due today
- [x] Upcoming card shows the correct count of incomplete tasks with a future due date
- [x] Done card shows the correct count of completed tasks
- [x] All counts update immediately after any task is added, edited, completed, or deleted

### 1.2 Task List Sections

- [x] Tasks due today (incomplete) appear only under the "Today" section
- [x] Tasks with a future due date (incomplete) appear only under the "Upcoming" section
- [x] Completed tasks appear only under the "Completed" section
- [x] A task does not appear in more than one section at the same time
- [x] Sections with no tasks are hidden entirely
- [x] When no tasks exist, an empty state message is shown

### 1.3 Task Card

- [x] Each task card displays the task title
- [x] Each task card displays the due date below the title ("Today" or formatted date)
- [x] Each task card displays a colored priority dot on the right
- [x] Red dot is shown for High priority tasks
- [x] Orange dot is shown for Medium priority tasks
- [x] Blue dot is shown for Low priority tasks
- [x] Tapping anywhere on the card marks the task as complete (or incomplete if already complete)
- [x] The task title renders with a strikethrough style immediately after being marked complete
- [x] A completed task moves to the Completed section immediately without a page reload
- [x] The checkbox appears visually checked/filled (green) when the task is completed
- [x] Tapping the card while swipe actions are open closes the actions without toggling completion

### 1.4 Swipe Actions

- [x] Swiping a task card left reveals two action buttons: Edit and Delete
- [x] The Edit button (blue) opens the Task Detail modal in edit mode directly
- [x] The Delete button (red) permanently removes the task immediately
- [x] Summary card counts update immediately after deletion
- [x] The swipe gesture only activates when horizontal movement dominates vertical movement (does not interfere with vertical scrolling)
- [x] The card snaps open when dragged past the threshold and snaps closed when released short of it

---

## 2. Theme Toggle

- [x] A moon icon button is visible in the top right corner in light mode
- [x] Tapping the moon icon switches the entire app to dark theme
- [x] A sun icon button is visible in the top right corner in dark theme
- [x] Tapping the sun icon switches the entire app back to light theme
- [x] Theme change applies to the dashboard and all modals
- [x] Theme preference persists after closing and reopening the app

---

## 3. Add Task

### 3.1 Plus Button (FAB)

- [x] A floating + button is visible and fixed at the bottom center of the screen
- [x] Tapping the + button fires a medium haptic impact
- [x] Tapping the + button opens the Add Task bottom sheet modal

### 3.2 Add Task Modal

- [x] Modal slides up from the bottom with a spring animation
- [x] A drag handle is visible at the top of the sheet
- [x] Modal contains a Title text input
- [x] Modal contains a Description text input (optional)
- [x] Modal contains a Due Date picker showing the next 14 days (today pre-selected)
- [x] Modal contains a Priority selector with three options: High, Medium, Low (Medium pre-selected)
- [x] Save button is present
- [x] Cancel button is present in the header

### 3.3 Save Behaviour

- [x] Tapping Save with a valid title creates the task, fires a success haptic, and closes the modal
- [x] The new task appears in the correct section (Today or Upcoming) immediately
- [x] Summary card counts update to reflect the new task
- [x] Tapping Save with the Title field empty shows an inline validation error and does not save
- [x] Tapping Cancel discards all inputs and closes the modal
- [x] Tapping the backdrop dismisses the modal without saving
- [x] Dragging the handle downward past 80px dismisses the modal without saving
- [x] A fast downward flick on the handle dismisses the modal without saving

---

## 4. Task Detail

### 4.1 Opening the Modal

- [x] Tapping a task card (when swipe actions are closed) opens the Task Detail modal in read mode
- [x] Modal displays the task title (with strikethrough if completed)
- [x] Modal displays a "Completed" badge if the task is done
- [x] Modal displays the task description in a bordered box ("No description added." if empty)
- [x] Modal displays the due date with a calendar icon
- [x] Modal displays the priority with its corresponding colored dot and label

### 4.2 Close Behaviour

- [x] Tapping Close dismisses the modal without making any changes
- [x] Tapping the backdrop dismisses the modal without making any changes
- [x] Dragging the handle downward dismisses the modal without making any changes
- [x] The dashboard remains unchanged after dismissing without editing

---

## 5. Edit Task

### 5.1 Entering Edit Mode

- [x] A pencil (Edit) icon button is visible inside the Task Detail modal in read mode
- [x] Tapping the Edit icon switches the modal into edit mode
- [x] Swiping a task card left and tapping Edit opens the modal directly in edit mode
- [x] All fields (Title, Description, Due Date, Priority) become editable in edit mode

### 5.2 Save Behaviour

- [x] Tapping Save Changes with a valid title updates the task, fires a success haptic, and closes the modal
- [x] The dashboard reflects the updated task details immediately
- [x] If the due date is changed to today, the task moves to the Today section
- [x] If the due date is changed to a future date, the task moves to the Upcoming section
- [x] Tapping Save with the Title field empty shows a validation error and does not save

### 5.3 Cancel Behaviour

- [x] When edit mode was entered via the Edit icon inside the detail view, tapping Cancel returns to the read-only Task Detail view
- [x] When edit mode was entered via the swipe Edit action, tapping Cancel closes the modal entirely (returns to dashboard)
- [x] When edit mode was entered via the swipe Edit action, tapping the backdrop closes the modal entirely
- [x] When edit mode was entered via the swipe Edit action, dragging the handle down closes the modal entirely

---

## 6. Delete Task

- [x] Swiping a task card left reveals a red Delete button
- [x] Tapping Delete removes the task immediately from the list
- [x] All summary card counts update immediately after deletion
- [x] Deletion is permanent — there is no undo

---

## 7. Haptic Feedback

- [x] Tapping the + FAB fires a medium impact haptic
- [x] Successfully saving a new task fires a success notification haptic
- [x] Successfully saving an edited task fires a success notification haptic
- [x] Marking a task as complete fires a success notification haptic
- [x] Marking a task as incomplete fires a light impact haptic

---

## 8. Confetti Animation

- [x] A confetti burst animation plays when a task is marked as complete
- [x] Confetti particles launch from the bottom corners in a popper/cannon pattern
- [x] Particles follow a physics-based arc (rise then fall with gravity)
- [x] Completing multiple tasks in quick succession spawns multiple independent simultaneous bursts
- [x] Each burst plays to completion independently — a new burst does not cancel an existing one
- [x] Particles fade out smoothly at the end of the animation
- [x] The confetti overlay never blocks any UI interaction (taps, swipes, scrolling all work normally during animation)
- [x] No confetti plays when a task is marked as incomplete

---

## 9. Bottom Sheet Modals

- [x] All modals (Add Task, Task Detail, Edit Task) use a bottom sheet that slides up from the bottom
- [x] A drag handle pill is visible at the top of every sheet
- [x] Dragging the handle downward past 80px dismisses the sheet
- [x] A fast downward flick on the handle dismisses the sheet
- [x] The backdrop dims as the sheet is dragged down
- [x] Tapping the backdrop dismisses the sheet
- [x] The sheet respects the device's bottom safe area inset

---

## 10. Data Persistence

- [x] All tasks are saved locally on the device using AsyncStorage
- [x] Tasks are still present after closing and reopening the app
- [x] Completed status persists after app restart
- [x] Deleted tasks do not reappear after app restart
- [x] Theme preference persists after app restart
- [x] No internet connection is required for any functionality
