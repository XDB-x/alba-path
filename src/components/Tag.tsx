import React from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';
import { Colors, Typography } from '../theme/tokens';

export type TagTone =
  | 'white'
  | 'page'
  | 'lemon'
  | 'apricot'
  | 'lavender'
  | 'sky'
  | 'mint'
  | 'pink'
  | 'ink'
  | 'glass'
  | 'line'
  | 'danger';

interface TagProps {
  label: string;
  tone?: TagTone;
  icon?: React.ReactNode;
  style?: ViewStyle;
}

const TONE_MAP: Record<TagTone, { bg: string; color: string; border?: string }> = {
  white: { bg: Colors.white, color: Colors.ink },
  page: { bg: Colors.page, color: Colors.textSecondary },
  lemon: { bg: Colors.lemon, color: Colors.ink },
  apricot: { bg: Colors.apricotSoft, color: Colors.ink },
  lavender: { bg: Colors.lavenderSoft, color: Colors.ink },
  sky: { bg: Colors.skySoft, color: Colors.ink },
  mint: { bg: Colors.mintSoft, color: Colors.ink },
  pink: { bg: Colors.pinkSoft, color: Colors.ink },
  ink: { bg: Colors.ink, color: Colors.white },
  glass: { bg: Colors.white45, color: Colors.ink },
  line: { bg: 'transparent', color: Colors.textSecondary, border: Colors.line },
  danger: { bg: Colors.dangerSoft, color: Colors.danger },
};

export function Tag({ label, tone = 'page', icon, style }: TagProps) {
  const palette = TONE_MAP[tone];
  return (
    <View
      style={[
        styles.tag,
        { backgroundColor: palette.bg },
        palette.border ? { borderWidth: 1, borderColor: palette.border } : null,
        style,
      ]}
    >
      {icon}
      <Text style={[Typography.captionMedium, { color: palette.color }]}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tag: {
    height: 26,
    borderRadius: 13,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    alignSelf: 'flex-start',
  },
});
