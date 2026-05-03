import AsyncStorage from '@react-native-async-storage/async-storage';

const TASKS_KEY = '@mytasks:tasks';
const THEME_KEY = '@mytasks:theme';

export type Priority = 'high' | 'medium' | 'low';

export interface Task {
  id: string;
  title: string;
  description: string;
  dueDate: string; // ISO date string YYYY-MM-DD
  priority: Priority;
  completed: boolean;
  createdAt: string;
}

// ---------------------------------------------------------------------------
// Persistence helpers
// ---------------------------------------------------------------------------

export async function loadTasks(): Promise<Task[]> {
  try {
    const raw = await AsyncStorage.getItem(TASKS_KEY);
    return raw ? (JSON.parse(raw) as Task[]) : [];
  } catch {
    return [];
  }
}

export async function saveTasks(tasks: Task[]): Promise<void> {
  try {
    await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
  } catch {
    // silently fail — data will be in memory
  }
}

export async function loadTheme(): Promise<'light' | 'dark'> {
  try {
    const raw = await AsyncStorage.getItem(THEME_KEY);
    return raw === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export async function saveTheme(theme: 'light' | 'dark'): Promise<void> {
  try {
    await AsyncStorage.setItem(THEME_KEY, theme);
  } catch {
    // silently fail
  }
}

// ---------------------------------------------------------------------------
// Task helpers
// ---------------------------------------------------------------------------

export function todayString(): string {
  return new Date().toISOString().split('T')[0];
}

export function isTodayTask(task: Task): boolean {
  return !task.completed && task.dueDate === todayString();
}

export function isUpcomingTask(task: Task): boolean {
  return !task.completed && task.dueDate > todayString();
}

export function isCompletedTask(task: Task): boolean {
  return task.completed;
}

export function deleteTask(tasks: Task[], id: string): Task[] {
  return tasks.filter((t) => t.id !== id);
}

export function createTask(
  title: string,
  description: string,
  dueDate: string,
  priority: Priority,
): Task {
  return {
    id: Date.now().toString() + Math.random().toString(36).slice(2),
    title,
    description,
    dueDate,
    priority,
    completed: false,
    createdAt: new Date().toISOString(),
  };
}
