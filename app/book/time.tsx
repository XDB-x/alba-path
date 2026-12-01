import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '../../src/components/Button';
import { Chip } from '../../src/components/Chip';
import { NavBar } from '../../src/components/NavBar';
import { ScreenShell } from '../../src/components/ScreenShell';
import { StepHeader } from '../../src/components/StepHeader';
import { useAppStore } from '../../src/store/useAppStore';
import { Colors, Radii, Typography } from '../../src/theme/tokens';

// K5 · 2 Pick a time
export default function BookTimeScreen() {
  const router = useRouter();
  const bookingDraft = useAppStore((s) => s.bookingDraft);
  const mentor = useAppStore((s) => s.mentors.find((m) => m.id === bookingDraft.mentorId) || s.mentors[0]);
  const updateBookingDraft = useAppStore((s) => s.updateBookingDraft);

  const days = mentor?.availableDays || [];
  const [selectedDayIdx, setSelectedDayIdx] = useState(0);
  const activeDay = days[selectedDayIdx] || days[0];

  const handleSelectSlot = (slot: string) => {
    if (!activeDay) return;
    updateBookingDraft({
      dateLabel: `${activeDay.day}, ${activeDay.date}`,
      timeLabel: slot,
    });
  };

  return (
    <ScreenShell edges={['top', 'bottom']}>
      <NavBar title="预约 1对1" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <StepHeader
          step={2}
          total={4}
          title="选择通话时间"
          subtitle="以下时间均已自动换算为你所在的本地时区。"
        />

        {/* Day selector */}
        <View style={styles.daysRow}>
          {days.map((d, idx) => {
            const active = idx === selectedDayIdx;
            return (
              <Pressable
                key={d.date}
                onPress={() => {
                  setSelectedDayIdx(idx);
                  updateBookingDraft({
                    dateLabel: `${d.day} · ${d.date}`,
                    timeLabel: d.slots[0],
                  });
                }}
                style={[styles.dayPill, active && styles.dayPillActive]}
              >
                <Text
                  style={[
                    Typography.captionMedium,
                    { color: active ? Colors.lemon : Colors.textSecondary },
                  ]}
                >
                  {d.day}
                </Text>
                <Text
                  style={[
                    Typography.titleM,
                    { color: active ? Colors.white : Colors.ink },
                  ]}
                >
                  {d.date}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* Time slots */}
        <View style={styles.card}>
          <Text style={[Typography.bodySSemiBold, { color: Colors.textSecondary }]}>
            {activeDay?.day} {activeDay?.date} 可预约时段
          </Text>
          <View style={styles.slotsWrap}>
            {(activeDay?.slots || []).map((slot) => (
              <Chip
                key={slot}
                label={slot}
                selected={bookingDraft.timeLabel === slot}
                surface="page"
                onPress={() => handleSelectSlot(slot)}
              />
            ))}
          </View>
        </View>

        {/* Selected summary */}
        <View style={styles.summaryPill}>
          <Text style={[Typography.captionMedium, { color: Colors.ink70 }]}>已选时间</Text>
          <Text style={[Typography.headingM, { color: Colors.ink }]}>
            {bookingDraft.dateLabel} · {bookingDraft.timeLabel}
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          label="下一步：填写想问的问题"
          variant="primaryLArrow"
          fullWidth
          onPress={() => router.push('/book/questions')}
        />
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 24,
    gap: 16,
  },
  daysRow: {
    flexDirection: 'row',
    gap: 8,
  },
  dayPill: {
    flex: 1,
    backgroundColor: Colors.white,
    borderRadius: 22,
    paddingVertical: 14,
    alignItems: 'center',
    gap: 2,
  },
  dayPillActive: {
    backgroundColor: Colors.ink,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    padding: 18,
    gap: 12,
  },
  slotsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  summaryPill: {
    backgroundColor: Colors.lavenderSoft,
    borderRadius: Radii.cardSm,
    padding: 18,
    gap: 4,
  },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
});
