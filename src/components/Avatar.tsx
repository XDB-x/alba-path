import React from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';
import { AvatarTone, AvatarToneColors, Colors, Fonts } from '../theme/tokens';

interface AvatarProps {
  initials: string;
  tone?: AvatarTone;
  size?: 28 | 36 | 40 | 44 | 48 | 52 | 56 | 64;
  ring?: boolean;
  style?: ViewStyle;
}

export function Avatar({
  initials,
  tone = 'apricot',
  size = 36,
  ring = false,
  style,
}: AvatarProps) {
  const fontSize =
    size <= 28 ? 10 : size <= 36 ? 12 : size <= 44 ? 14 : size <= 52 ? 17 : 20;

  return (
    <View
      style={[
        styles.base,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: AvatarToneColors[tone],
        },
        ring && styles.ring,
        style,
      ]}
    >
      <Text style={[styles.label, { fontSize }]}>{initials}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  ring: {
    borderWidth: 2,
    borderColor: Colors.white,
  },
  label: {
    fontFamily: Fonts.semiBold,
    color: Colors.ink,
  },
});
