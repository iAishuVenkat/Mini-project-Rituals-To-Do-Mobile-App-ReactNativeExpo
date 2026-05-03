import React, { useEffect, useState, useCallback } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {
  Task,
  Priority,
  loadTasks,
  saveTasks,
  loadTheme,
  saveTheme,
  createTask,
  deleteTask,
} from './src/store/taskStore';
import DashboardScreen from './src/screens/DashboardScreen';

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [ready, setReady] = useState(false);

  // Load persisted data on mount
  useEffect(() => {
    async function init() {
      const [storedTasks, storedTheme] = await Promise.all([loadTasks(), loadTheme()]);
      setTasks(storedTasks);
      setTheme(storedTheme);
      setReady(true);
    }
    init();
  }, []);

  // Persist tasks whenever they change (after initial load)
  useEffect(() => {
    if (ready) {
      saveTasks(tasks);
    }
  }, [tasks, ready]);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'light' ? 'dark' : 'light';
      saveTheme(next);
      return next;
    });
  }, []);

  const handleAddTask = useCallback(
    (title: string, description: string, dueDate: string, priority: Priority) => {
      const task = createTask(title, description, dueDate, priority);
      setTasks((prev) => [task, ...prev]);
    },
    [],
  );

  const handleUpdateTask = useCallback((updated: Task) => {
    setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
  }, []);

  const handleToggleComplete = useCallback((id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    );
  }, []);

  const handleDeleteTask = useCallback((id: string) => {
    setTasks((prev) => deleteTask(prev, id));
  }, []);

  if (!ready) return null;

  return (
    <SafeAreaProvider>
      <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />
      <DashboardScreen
        tasks={tasks}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onAddTask={handleAddTask}
        onUpdateTask={handleUpdateTask}
        onToggleComplete={handleToggleComplete}
        onDeleteTask={handleDeleteTask}
      />
    </SafeAreaProvider>
  );
}
