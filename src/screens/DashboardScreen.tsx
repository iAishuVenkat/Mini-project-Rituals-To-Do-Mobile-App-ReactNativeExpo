import React, { useCallback, useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import ConfettiOverlay from '../components/ConfettiOverlay';
import { HugeiconsIcon } from '@hugeicons/react-native';
import {
  Moon01Icon,
  Sun01Icon,
  Clock01Icon,
  Calendar01Icon,
  CheckmarkCircle01Icon,
  PlusSignIcon,
} from '@hugeicons/core-free-icons';import {
  Task,
  Priority,
  isTodayTask,
  isUpcomingTask,
  isCompletedTask,
} from '../store/taskStore';
import { useThemeTokens } from '../theme/useThemeTokens';
import {
  ColorPrimary,
  ColorSecondary,
  ColorNeutral,
  ColorAccent,
  ColorPriority,
  Typography,
  Spacing,
  Radius,
  Shadow,
  IconSize,
  IconStrokeWidth,
} from '../theme/tokens';
import AddTaskModal from '../components/AddTaskModal';
import TaskDetailModal from '../components/TaskDetailModal';
import SwipeableTaskRow from '../components/SwipeableTaskRow';

interface Props {
  tasks: Task[];
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onAddTask: (title: string, description: string, dueDate: string, priority: Priority) => void;
  onUpdateTask: (updated: Task) => void;
  onToggleComplete: (id: string) => void;
  onDeleteTask: (id: string) => void;
}

function formatDate(iso: string): string {
  const d = new Date(iso + 'T00:00:00');
  const today = new Date().toISOString().split('T')[0];
  if (iso === today) return 'Today';
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

// ---------------------------------------------------------------------------
// Summary Card
// ---------------------------------------------------------------------------
interface SummaryCardProps {
  label: string;
  count: number;
  icon: React.ComponentType<any>;
  accentColor: string;
  accentBg: string;
  theme: 'light' | 'dark';
}

function SummaryCard({ label, count, icon, accentColor, accentBg, theme }: SummaryCardProps) {
  const { resolve } = useThemeTokens(theme);
  const bg = resolve(ColorSecondary[200]);
  const textColor = resolve(ColorPrimary[100]);

  return (
    <View
      style={[
        styles.summaryCard,
        { backgroundColor: bg },
        theme === 'light' ? Shadow.card : {},
      ]}
    >
      <View style={[styles.summaryIconWrap, { backgroundColor: accentBg }]}>
        <HugeiconsIcon
          icon={icon}
          size={IconSize.sm}
          color={accentColor}
          strokeWidth={IconStrokeWidth}
        />
      </View>
      <Text style={[Typography.count, { color: textColor, marginTop: Spacing.sm }]}>{count}</Text>
      <Text style={[Typography.label, { color: ColorNeutral[100], marginTop: Spacing.xs }]}>
        {label}
      </Text>
    </View>
  );
}

// ---------------------------------------------------------------------------
// Section
// ---------------------------------------------------------------------------
interface SectionProps {
  title: string;
  tasks: Task[];
  theme: 'light' | 'dark';
  onToggle: (id: string, currentlyCompleted: boolean) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

function Section({ title, tasks, theme, onToggle, onEdit, onDelete }: SectionProps) {
  const { resolve } = useThemeTokens(theme);
  const textColor = resolve(ColorPrimary[100]);

  if (tasks.length === 0) return null;

  return (
    <View style={styles.section}>
      <Text style={[Typography.section, { color: textColor, marginBottom: Spacing.md }]}>
        {title}
      </Text>
      {tasks.map((task) => (
        <SwipeableTaskRow
          key={task.id}
          task={task}
          theme={theme}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </View>
  );
}

// ---------------------------------------------------------------------------
// Dashboard Screen
// ---------------------------------------------------------------------------
export default function DashboardScreen({
  tasks,
  theme,
  onToggleTheme,
  onAddTask,
  onUpdateTask,
  onToggleComplete,
  onDeleteTask,
}: Props) {
  const { resolve } = useThemeTokens(theme);
  const insets = useSafeAreaInsets();
  const [addModalVisible, setAddModalVisible] = React.useState(false);
  const [selectedTask, setSelectedTask] = React.useState<Task | null>(null);
  const [editModeTask, setEditModeTask] = React.useState<Task | null>(null);
  const [confettiBurst, setConfettiBurst] = React.useState(0);

  const screenBg = resolve(ColorSecondary[100]);
  const textColor = resolve(ColorPrimary[100]);

  const todayTasks = useMemo(() => tasks.filter(isTodayTask), [tasks]);
  const upcomingTasks = useMemo(() => tasks.filter(isUpcomingTask), [tasks]);
  const completedTasks = useMemo(() => tasks.filter(isCompletedTask), [tasks]);

  const handlePressTask = useCallback((task: Task) => {
    setSelectedTask(task);
  }, []);

  const handleEditTask = useCallback((task: Task) => {
    setEditModeTask(task);
  }, []);

  const handleToggleComplete = useCallback(
    (id: string, currentlyCompleted: boolean) => {
      if (!currentlyCompleted) {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        setConfettiBurst((n) => n + 1);
      } else {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }
      onToggleComplete(id);
    },
    [onToggleComplete],
  );

  const handleDetailClose = useCallback(() => {
    setSelectedTask(null);
    setEditModeTask(null);
  }, []);

  const handleDetailSave = useCallback(
    (updated: Task) => {
      onUpdateTask(updated);
      setSelectedTask(null);
      setEditModeTask(null);
    },
    [onUpdateTask],
  );

  return (
    // Root view fills the screen — SafeAreaView + confetti are siblings so
    // confetti can never block touches on the dashboard or FAB
    <View style={[styles.root, { backgroundColor: screenBg }]}>
      <SafeAreaView
        style={styles.safeArea}
        edges={['top', 'left', 'right']}
      >
        {/* Header */}
        <View style={[styles.header, { backgroundColor: screenBg }]}>
          <View>
            <Text style={[Typography.headingXl, { color: textColor }]}>Rituals</Text>
            <Text style={[Typography.headingSm, { color: ColorNeutral[100] }]}>
              {new Date().toLocaleDateString('en-US', {
                weekday: 'long',
                month: 'long',
                day: 'numeric',
              })}
            </Text>
          </View>
          <TouchableOpacity
            onPress={onToggleTheme}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            style={[styles.themeBtn, { backgroundColor: resolve(ColorSecondary[200]) }]}
          >
            <HugeiconsIcon
              icon={theme === 'light' ? Moon01Icon : Sun01Icon}
              size={IconSize.md}
              color={resolve(ColorPrimary[100])}
              strokeWidth={IconStrokeWidth}
            />
          </TouchableOpacity>
        </View>

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Summary Cards */}
          <View style={styles.summaryRow}>
            <SummaryCard
              label="Today"
              count={todayTasks.length}
              icon={Clock01Icon}
              accentColor={resolve(ColorAccent.blue)}
              accentBg={resolve(ColorAccent.blueBg)}
              theme={theme}
            />
            <SummaryCard
              label="Upcoming"
              count={upcomingTasks.length}
              icon={Calendar01Icon}
              accentColor={ColorPriority.medium}
              accentBg={ColorPriority.medium + '22'}
              theme={theme}
            />
            <SummaryCard
              label="Done"
              count={completedTasks.length}
              icon={CheckmarkCircle01Icon}
              accentColor={resolve(ColorAccent.green)}
              accentBg={resolve(ColorAccent.greenBg)}
              theme={theme}
            />
          </View>

          {/* Task Sections */}
          <Section
            title="Today"
            tasks={todayTasks}
            theme={theme}
            onToggle={handleToggleComplete}
            onEdit={handleEditTask}
            onDelete={onDeleteTask}
          />
          <Section
            title="Upcoming"
            tasks={upcomingTasks}
            theme={theme}
            onToggle={handleToggleComplete}
            onEdit={handleEditTask}
            onDelete={onDeleteTask}
          />
          <Section
            title="Completed"
            tasks={completedTasks}
            theme={theme}
            onToggle={handleToggleComplete}
            onEdit={handleEditTask}
            onDelete={onDeleteTask}
          />

          {/* Empty state */}
          {tasks.length === 0 && (
            <View style={styles.emptyState}>
              <Text style={[Typography.bodyMd, { color: ColorNeutral[100], textAlign: 'center' }]}>
                No tasks yet.{'\n'}Tap + to add your first task.
              </Text>
            </View>
          )}

          {/* Bottom padding so content clears the FAB */}
          <View style={{ height: 100 + insets.bottom }} />
        </ScrollView>

        {/* Modals */}
        <AddTaskModal
          visible={addModalVisible}
          theme={theme}
          onSave={(title, description, dueDate, priority) => {
            onAddTask(title, description, dueDate, priority);
            setAddModalVisible(false);
          }}
          onCancel={() => setAddModalVisible(false)}
        />

        <TaskDetailModal
          task={selectedTask ?? editModeTask}
          visible={!!selectedTask || !!editModeTask}
          initialEditMode={!!editModeTask}
          theme={theme}
          onClose={handleDetailClose}
          onSave={handleDetailSave}
        />
      </SafeAreaView>

      {/* FAB lives outside SafeAreaView so its touch area is never clipped */}
      <TouchableOpacity
        style={[
          styles.fab,
          {
            backgroundColor: resolve(ColorAccent.blue),
            bottom: Spacing['3xl'] + insets.bottom,
          },
          Shadow.fab,
        ]}
        onPress={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          setAddModalVisible(true);
        }}
        activeOpacity={0.85}
      >
        <HugeiconsIcon
          icon={PlusSignIcon}
          size={IconSize.md}
          color="#FFFFFF"
          strokeWidth={IconStrokeWidth}
        />
      </TouchableOpacity>

      {/* Confetti is a sibling of SafeAreaView — sits above everything,
          returns null when not visible so it never intercepts touches */}
      <ConfettiOverlay burstKey={confettiBurst} count={80} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  themeBtn: {
    width: 40,
    height: 40,
    borderRadius: Radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
  },
  summaryRow: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  summaryCard: {
    flex: 1,
    borderRadius: Radius.md,
    padding: Spacing.md,
    alignItems: 'flex-start',
  },
  summaryIconWrap: {
    width: 36,
    height: 36,
    borderRadius: Radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  section: {
    marginBottom: Spacing.xl,
  },
  emptyState: {
    marginTop: Spacing['3xl'],
    alignItems: 'center',
  },
  fab: {
    position: 'absolute',
    alignSelf: 'center',
    width: 56,
    height: 56,
    borderRadius: Radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
