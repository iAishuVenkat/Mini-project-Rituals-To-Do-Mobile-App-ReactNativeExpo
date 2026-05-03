import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { HugeiconsIcon } from '@hugeicons/react-native';
import { Calendar01Icon } from '@hugeicons/core-free-icons';
import { Priority } from '../store/taskStore';
import { useThemeTokens } from '../theme/useThemeTokens';
import {
  ColorPrimary,
  ColorSecondary,
  ColorNeutral,
  ColorPriority,
  ColorAccent,
  Typography,
  Spacing,
  Radius,
  IconSize,
  IconStrokeWidth,
} from '../theme/tokens';
import BottomSheet from './BottomSheet';
import Button from './Button';

interface Props {
  visible: boolean;
  theme: 'light' | 'dark';
  onSave: (title: string, description: string, dueDate: string, priority: Priority) => void;
  onCancel: () => void;
}

const PRIORITIES: { label: string; value: Priority }[] = [
  { label: 'High', value: 'high' },
  { label: 'Medium', value: 'medium' },
  { label: 'Low', value: 'low' },
];

function todayString(): string {
  return new Date().toISOString().split('T')[0];
}

function i18nDay(date: Date): string {
  return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][date.getDay()];
}

function DatePicker({
  value,
  onChange,
  theme,
}: {
  value: string;
  onChange: (d: string) => void;
  theme: 'light' | 'dark';
}) {
  const { resolve } = useThemeTokens(theme);
  const days: string[] = [];
  for (let i = 0; i < 14; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    days.push(d.toISOString().split('T')[0]);
  }

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: Spacing.sm }}>
      {days.map((day) => {
        const selected = day === value;
        const date = new Date(day + 'T00:00:00');
        return (
          <TouchableOpacity
            key={day}
            onPress={() => onChange(day)}
            style={[
              styles.dayChip,
              {
                backgroundColor: selected ? resolve(ColorAccent.blue) : resolve(ColorSecondary[200]),
                borderColor: selected ? resolve(ColorAccent.blue) : resolve(ColorSecondary[300]),
              },
            ]}
          >
            <Text style={[styles.dayChipLabel, { color: selected ? '#FFF' : resolve(ColorPrimary[200]) }]}>
              {i18nDay(date)}
            </Text>
            <Text style={[styles.dayChipDate, { color: selected ? '#FFF' : resolve(ColorPrimary[100]) }]}>
              {date.getDate()}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

export default function AddTaskModal({ visible, theme, onSave, onCancel }: Props) {
  const { resolve } = useThemeTokens(theme);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState(todayString());
  const [priority, setPriority] = useState<Priority>('medium');
  const [titleError, setTitleError] = useState('');

  function handleSave() {
    if (!title.trim()) {
      setTitleError('Title is required.');
      return;
    }
    setTitleError('');
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    onSave(title.trim(), description.trim(), dueDate, priority);
    resetForm();
  }

  function handleCancel() {
    resetForm();
    onCancel();
  }

  function resetForm() {
    setTitle('');
    setDescription('');
    setDueDate(todayString());
    setPriority('medium');
    setTitleError('');
  }

  const textColor = resolve(ColorPrimary[100]);
  const subTextColor = ColorNeutral[100];
  const inputBg = resolve(ColorSecondary[100]);
  const borderColor = resolve(ColorSecondary[300]);

  return (
    <BottomSheet
      visible={visible}
      onClose={handleCancel}
      backgroundColor={resolve(ColorSecondary[200])}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.content}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={[Typography.section, { color: textColor }]}>New Task</Text>
          <TouchableOpacity onPress={handleCancel} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
            <Text style={[Typography.bodyMd, { color: resolve(ColorAccent.blue) }]}>Cancel</Text>
          </TouchableOpacity>
        </View>

        {/* Title */}
        <Text style={[styles.fieldLabel, { color: subTextColor }]}>TITLE</Text>
        <TextInput
          style={[
            styles.input,
            { backgroundColor: inputBg, borderColor, color: textColor },
            titleError ? { borderColor: ColorPriority.high } : {},
          ]}
          placeholder="Task title"
          placeholderTextColor={ColorNeutral[200]}
          value={title}
          onChangeText={(t) => {
            setTitle(t);
            if (t.trim()) setTitleError('');
          }}
          returnKeyType="next"
        />
        {!!titleError && (
          <Text style={[styles.errorText, { color: ColorPriority.high }]}>{titleError}</Text>
        )}

        {/* Description */}
        <Text style={[styles.fieldLabel, { color: subTextColor }]}>DESCRIPTION</Text>
        <TextInput
          style={[
            styles.input,
            styles.textArea,
            { backgroundColor: inputBg, borderColor, color: textColor },
          ]}
          placeholder="Add notes or details (optional)"
          placeholderTextColor={ColorNeutral[200]}
          value={description}
          onChangeText={setDescription}
          multiline
          numberOfLines={3}
          textAlignVertical="top"
        />

        {/* Due Date */}
        <View style={styles.fieldRow}>
          <HugeiconsIcon
            icon={Calendar01Icon}
            size={IconSize.sm}
            color={subTextColor}
            strokeWidth={IconStrokeWidth}
          />
          <Text style={[styles.fieldLabel, { color: subTextColor, marginBottom: 0, marginLeft: Spacing.xs }]}>
            DUE DATE
          </Text>
        </View>
        <DatePicker value={dueDate} onChange={setDueDate} theme={theme} />

        {/* Priority */}
        <Text style={[styles.fieldLabel, { color: subTextColor, marginTop: Spacing.lg }]}>
          PRIORITY
        </Text>
        <View style={styles.priorityRow}>
          {PRIORITIES.map((p) => {
            const selected = priority === p.value;
            const dotColor = ColorPriority[p.value];
            return (
              <TouchableOpacity
                key={p.value}
                onPress={() => setPriority(p.value)}
                style={[
                  styles.priorityChip,
                  {
                    backgroundColor: selected ? dotColor + '22' : inputBg,
                    borderColor: selected ? dotColor : borderColor,
                  },
                ]}
              >
                <View style={[styles.priorityDot, { backgroundColor: dotColor }]} />
                <Text style={[Typography.bodyMd, { color: selected ? dotColor : textColor }]}>
                  {p.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Save */}
        <Button
          label="Save Task"
          onPress={handleSave}
          color={resolve(ColorAccent.blue)}
        />
      </ScrollView>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: Spacing['2xl'],
    paddingBottom: Spacing.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  fieldLabel: {
    ...Typography.label,
    letterSpacing: 0.5,
    marginBottom: Spacing.sm,
    marginTop: Spacing.lg,
  },
  fieldRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.lg,
    marginBottom: Spacing.sm,
  },
  input: {
    borderWidth: 1,
    borderRadius: Radius.sm,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    ...Typography.bodyMd,
  },
  textArea: {
    minHeight: 80,
  },
  errorText: {
    ...Typography.label,
    marginTop: Spacing.xs,
  },
  priorityRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  priorityChip: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.xs,
    paddingVertical: Spacing.md,
    borderRadius: Radius.sm,
    borderWidth: 1,
  },
  priorityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  dayChip: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 48,
    height: 60,
    borderRadius: Radius.sm,
    borderWidth: 1,
    marginRight: Spacing.sm,
  },
  dayChipLabel: {
    ...Typography.label,
  },
  dayChipDate: {
    ...Typography.bodyMd,
    marginTop: 2,
  },
});
