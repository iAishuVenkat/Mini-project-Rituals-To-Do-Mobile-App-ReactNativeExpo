import React, { useRef } from 'react';
import {
  Animated,
  PanResponder,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { HugeiconsIcon } from '@hugeicons/react-native';
import {
  CheckmarkCircle01Icon,
  PencilEdit01Icon,
  Delete01Icon,
} from '@hugeicons/core-free-icons';
import { Task } from '../store/taskStore';
import { useThemeTokens } from '../theme/useThemeTokens';
import {
  ColorAccent,
  ColorNeutral,
  ColorPrimary,
  ColorPriority,
  ColorSecondary,
  IconSize,
  IconStrokeWidth,
  Radius,
  Shadow,
  Spacing,
  StrikethroughStyle,
  Typography,
} from '../theme/tokens';

// Width of the revealed action area
const ACTION_WIDTH = 140; // 2 buttons × 70px each
const SWIPE_THRESHOLD = 60; // how far to drag before snapping open

interface Props {
  task: Task;
  theme: 'light' | 'dark';
  onToggle: (id: string, currentlyCompleted: boolean) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

function formatDate(iso: string): string {
  const d = new Date(iso + 'T00:00:00');
  const today = new Date().toISOString().split('T')[0];
  if (iso === today) return 'Today';
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export default function SwipeableTaskRow({
  task,
  theme,
  onToggle,
  onEdit,
  onDelete,
}: Props) {
  const { resolve } = useThemeTokens(theme);
  const translateX = useRef(new Animated.Value(0)).current;
  const isOpen = useRef(false);

  const bg = resolve(ColorSecondary[200]);
  const textColor = resolve(ColorPrimary[100]);
  const subColor = ColorNeutral[100];
  const priorityColor = ColorPriority[task.priority];

  function snapOpen() {
    isOpen.current = true;
    Animated.spring(translateX, {
      toValue: -ACTION_WIDTH,
      useNativeDriver: true,
      damping: 20,
      stiffness: 200,
    }).start();
  }

  function snapClose() {
    isOpen.current = false;
    Animated.spring(translateX, {
      toValue: 0,
      useNativeDriver: true,
      damping: 20,
      stiffness: 200,
    }).start();
  }

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, g) => {
        // Only claim the gesture if horizontal movement dominates
        return Math.abs(g.dx) > 8 && Math.abs(g.dx) > Math.abs(g.dy) * 1.5;
      },
      onPanResponderGrant: () => {
        // Stop any running animation and set offset to current position
        translateX.stopAnimation();
        translateX.extractOffset();
      },
      onPanResponderMove: (_, g) => {
        // Only allow leftward swipe (negative dx)
        const clamped = Math.min(0, g.dx);
        translateX.setValue(clamped);
      },
      onPanResponderRelease: (_, g) => {
        translateX.flattenOffset();
        const currentVal: number = (translateX as any)._value;

        if (g.dx < -SWIPE_THRESHOLD || currentVal < -ACTION_WIDTH / 2) {
          snapOpen();
        } else {
          snapClose();
        }
      },
      onPanResponderTerminate: () => {
        translateX.flattenOffset();
        snapClose();
      },
    }),
  ).current;

  function handleCardPress() {
    if (isOpen.current) {
      snapClose();
      return;
    }
    onToggle(task.id, task.completed);
  }

  function handleEdit() {
    snapClose();
    // Small delay so the snap animation plays before the modal opens
    setTimeout(() => onEdit(task), 250);
  }

  function handleDelete() {
    snapClose();
    setTimeout(() => onDelete(task.id), 250);
  }

  return (
    <View style={styles.container}>
      {/* Action buttons revealed behind the card */}
      <View style={styles.actions}>
        {/* Edit */}
        <TouchableOpacity
          style={[styles.actionBtn, { backgroundColor: resolve(ColorAccent.blue) }]}
          onPress={handleEdit}
          activeOpacity={0.8}
        >
          <HugeiconsIcon
            icon={PencilEdit01Icon}
            size={IconSize.sm}
            color="#FFFFFF"
            strokeWidth={IconStrokeWidth}
          />
          <Text style={styles.actionLabel}>Edit</Text>
        </TouchableOpacity>

        {/* Delete */}
        <TouchableOpacity
          style={[styles.actionBtn, { backgroundColor: '#FF3B30' }]}
          onPress={handleDelete}
          activeOpacity={0.8}
        >
          <HugeiconsIcon
            icon={Delete01Icon}
            size={IconSize.sm}
            color="#FFFFFF"
            strokeWidth={IconStrokeWidth}
          />
          <Text style={styles.actionLabel}>Delete</Text>
        </TouchableOpacity>
      </View>

      {/* Swipeable card */}
      <Animated.View
        style={[
          styles.card,
          { backgroundColor: bg, transform: [{ translateX }] },
          theme === 'light' ? Shadow.task : {},
        ]}
        {...panResponder.panHandlers}
      >
        <TouchableOpacity
          style={styles.cardInner}
          onPress={handleCardPress}
          activeOpacity={0.7}
        >
          {/* Checkbox */}
          <View style={styles.checkboxWrap}>
            {task.completed ? (
              <HugeiconsIcon
                icon={CheckmarkCircle01Icon}
                size={IconSize.sm}
                color={resolve(ColorAccent.green)}
                strokeWidth={IconStrokeWidth}
              />
            ) : (
              <View
                style={[
                  styles.checkboxEmpty,
                  { borderColor: resolve(ColorSecondary[300]) },
                ]}
              />
            )}
          </View>

          {/* Text */}
          <View style={styles.taskContent}>
            <Text
              style={[
                Typography.bodyMd,
                { color: task.completed ? subColor : textColor },
                task.completed ? StrikethroughStyle : {},
              ]}
              numberOfLines={1}
            >
              {task.title}
            </Text>
            <Text style={[Typography.bodySm, { color: subColor, marginTop: 2 }]}>
              {formatDate(task.dueDate)}
            </Text>
          </View>

          {/* Priority dot */}
          <View style={[styles.priorityDot, { backgroundColor: priorityColor }]} />
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.sm,
    borderRadius: Radius.md,
    overflow: 'hidden',
  },
  // Action buttons sit in absolute position behind the card
  actions: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: ACTION_WIDTH,
    flexDirection: 'row',
  },
  actionBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  actionLabel: {
    ...Typography.label,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  card: {
    borderRadius: Radius.md,
  },
  cardInner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
  },
  checkboxWrap: {
    marginRight: Spacing.md,
  },
  checkboxEmpty: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.5,
  },
  taskContent: {
    flex: 1,
  },
  priorityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginLeft: Spacing.sm,
  },
});
