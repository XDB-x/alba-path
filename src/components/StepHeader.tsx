import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Colors, Typography } from '../theme/tokens';

interface StepHeaderProps {
  step: number;
  total: number;
  title: string;
  subtitle: string;
}

export function StepHeader({ step, total, title, subtitle }: StepHeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.progressRow}>
        <View style={styles.stepPill}>
          <Text style={[Typography.captionSemiBold, { color: Colors.ink }]}>
            第 {step} / {total} 步
          </Text>
        </View>
        <View style={styles.segments}>
          {Array.from({ length: total }).map((_, idx) => (
            <View
              key={idx}
              style={[
                styles.segment,
                idx < step ? styles.segmentActive : styles.segmentIdle,
              ]}
            />
          ))}
        </View>
      </View>
      <Text style={[Typography.displayL, { color: Colors.ink }]}>{title}</Text>
      <Text style={[Typography.bodyM, { color: Colors.textSecondary }]}>{subtitle}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 8,
    paddingHorizontal: 4,
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 4,
  },
  stepPill: {
    height: 28,
    paddingHorizontal: 12,
    borderRadius: 14,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segments: {
    flex: 1,
    flexDirection: 'row',
    gap: 4,
  },
  segment: {
    flex: 1,
    height: 6,
    borderRadius: 3,
  },
  segmentActive: {
    backgroundColor: Colors.ink,
  },
  segmentIdle: {
    backgroundColor: Colors.line,
  },
});
