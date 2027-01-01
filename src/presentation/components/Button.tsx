import React from 'react';
import {
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  ViewStyle,
} from 'react-native';
import { theme } from '../theme/theme';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'text';
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}

export const Button = ({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
  style,
}: ButtonProps) => (
  <Pressable
    accessibilityRole="button"
    disabled={disabled}
    onPress={onPress}
    style={({ pressed }) => [
      styles.base,
      variant === 'primary'
        ? styles.primary
        : variant === 'secondary'
        ? styles.secondary
        : styles.textButton,
      pressed && styles.pressed,
      disabled && styles.disabled,
      style,
    ]}
  >
    <Text
      style={[
        styles.text,
        variant === 'primary' && styles.primaryText,
        variant === 'text' && styles.textVariant,
      ]}
    >
      {title}
    </Text>
  </Pressable>
);

const styles = StyleSheet.create({
  base: {
    minHeight: 44,
    borderRadius: theme.radius,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
  },
  primary: {
    backgroundColor: theme.colors.primary,
  },
  secondary: {
    backgroundColor: theme.colors.card,
    borderColor: theme.colors.border,
    borderWidth: 1,
  },
  textButton: {
    backgroundColor: 'transparent',
  },
  text: {
    color: theme.colors.text,
    fontSize: 16,
    fontWeight: '600',
  },
  primaryText: {
    color: '#FFFFFF',
  },
  textVariant: {
    color: theme.colors.primary,
  },
  pressed: {
    opacity: 0.75,
  },
  disabled: {
    opacity: 0.5,
  },
});
