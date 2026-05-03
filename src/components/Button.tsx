import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, ViewStyle, TextStyle } from 'react-native';
import { Typography, Spacing, Radius } from '../theme/tokens';

type Variant = 'primary' | 'secondary' | 'danger';

interface Props {
  label: string;
  onPress: () => void;
  variant?: Variant;
  /** Override the background color (e.g. pass a theme-resolved color) */
  color?: string;
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
  activeOpacity?: number;
}

const VARIANT_COLORS: Record<Variant, string> = {
  primary: '#007AFF',
  secondary: '#636366',
  danger: '#FF3B30',
};

export default function Button({
  label,
  onPress,
  variant = 'primary',
  color,
  disabled = false,
  loading = false,
  style,
  textStyle,
  activeOpacity = 0.85,
}: Props) {
  const bgColor = color ?? VARIANT_COLORS[variant];

  return (
    <TouchableOpacity
      style={[
        styles.btn,
        { backgroundColor: bgColor },
        disabled && styles.disabled,
        style,
      ]}
      onPress={onPress}
      activeOpacity={activeOpacity}
      disabled={disabled || loading}
    >
      {loading ? (
        <ActivityIndicator color="#FFFFFF" />
      ) : (
        <Text style={[styles.label, textStyle]}>{label}</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: {
    marginTop: Spacing.xl,
    borderRadius: Radius.md,
    paddingVertical: Spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    ...Typography.bodyMd,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  disabled: {
    opacity: 0.5,
  },
});
