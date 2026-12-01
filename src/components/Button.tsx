import React from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import { ArrowRight } from 'lucide-react-native';
import { Colors, Typography } from '../theme/tokens';

export type ButtonVariant =
  | 'primaryLArrow'
  | 'primaryL'
  | 'primaryM'
  | 'primaryS'
  | 'whiteL'
  | 'whiteM'
  | 'tonalM'
  | 'tonalS'
  | 'ghostM'
  | 'onDarkM'
  | 'lemonL'
  | 'dangerM';

interface ButtonProps {
  label: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  leftIcon?: React.ReactNode;
  disabled?: boolean;
  fullWidth?: boolean;
  style?: ViewStyle;
}

export function Button({
  label,
  onPress,
  variant = 'primaryL',
  leftIcon,
  disabled = false,
  fullWidth = false,
  style,
}: ButtonProps) {
  if (variant === 'primaryLArrow') {
    return (
      <Pressable
        onPress={onPress}
        disabled={disabled}
        style={({ pressed }) => [
          styles.primaryLArrow,
          fullWidth && styles.fullWidth,
          pressed && styles.pressed,
          disabled && styles.disabled,
          style,
        ]}
      >
        <Text style={styles.primaryLArrowText}>{label}</Text>
        <View style={styles.arrowCircle}>
          <ArrowRight size={20} color={Colors.ink} strokeWidth={2.2} />
        </View>
      </Pressable>
    );
  }

  const containerStyleMap: Record<Exclude<ButtonVariant, 'primaryLArrow'>, ViewStyle> = {
    primaryL: { height: 60, borderRadius: 30, backgroundColor: Colors.ink, paddingHorizontal: 24 },
    primaryM: { height: 46, borderRadius: 23, backgroundColor: Colors.ink, paddingHorizontal: 20 },
    primaryS: { height: 36, borderRadius: 18, backgroundColor: Colors.ink, paddingHorizontal: 14 },
    whiteL: { height: 60, borderRadius: 30, backgroundColor: Colors.white, paddingHorizontal: 24 },
    whiteM: { height: 46, borderRadius: 23, backgroundColor: Colors.white, paddingHorizontal: 20 },
    tonalM: { height: 46, borderRadius: 23, backgroundColor: Colors.fog, paddingHorizontal: 18 },
    tonalS: { height: 36, borderRadius: 18, backgroundColor: Colors.fog, paddingHorizontal: 14 },
    ghostM: { height: 46, borderRadius: 23, backgroundColor: 'transparent', paddingHorizontal: 20 },
    onDarkM: { height: 46, borderRadius: 23, backgroundColor: Colors.white14, paddingHorizontal: 18 },
    lemonL: { height: 60, borderRadius: 30, backgroundColor: Colors.lemon, paddingHorizontal: 24 },
    dangerM: { height: 46, borderRadius: 23, backgroundColor: Colors.dangerSoft, paddingHorizontal: 18 },
  };

  const textColor =
    variant === 'primaryL' || variant === 'primaryM' || variant === 'primaryS' || variant === 'onDarkM'
      ? Colors.white
      : variant === 'dangerM'
      ? Colors.danger
      : Colors.ink;

  const isLarge = variant === 'primaryL' || variant === 'whiteL' || variant === 'lemonL';

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.base,
        containerStyleMap[variant],
        fullWidth && styles.fullWidth,
        pressed && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
    >
      {leftIcon ? <View style={styles.iconSlot}>{leftIcon}</View> : null}
      <Text
        style={[
          isLarge ? Typography.buttonL : Typography.buttonM,
          { color: textColor },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  fullWidth: {
    width: '100%',
  },
  primaryLArrow: {
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.ink,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 26,
    paddingRight: 6,
    gap: 8,
  },
  primaryLArrowText: {
    ...Typography.buttonL,
    color: Colors.white,
    flex: 1,
  },
  arrowCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.lemon,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconSlot: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.99 }],
  },
  disabled: {
    opacity: 0.45,
  },
});
