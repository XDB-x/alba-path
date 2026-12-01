import React from 'react';
import { Pressable, StyleSheet, Text, ViewStyle } from 'react-native';
import { Colors, Typography } from '../theme/tokens';

interface ChipProps {
  label: string;
  selected?: boolean;
  surface?: 'white' | 'surface60' | 'page';
  onPress?: () => void;
  leftIcon?: React.ReactNode;
  style?: ViewStyle;
}

export function Chip({
  label,
  selected = false,
  surface = 'white',
  onPress,
  leftIcon,
  style,
}: ChipProps) {
  const bg = selected
    ? Colors.ink
    : surface === 'surface60'
    ? Colors.white60
    : surface === 'page'
    ? Colors.page
    : Colors.white;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.chip,
        { backgroundColor: bg },
        pressed && styles.pressed,
        style,
      ]}
    >
      {leftIcon}
      <Text
        style={[
          selected ? Typography.bodySSemiBold : Typography.bodySMedium,
          { color: selected ? Colors.white : Colors.ink },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    height: 40,
    borderRadius: 20,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  pressed: {
    opacity: 0.8,
  },
});
