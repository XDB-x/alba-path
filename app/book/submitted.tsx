import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Check } from 'lucide-react-native';
import { Button } from '../../src/components/Button';
import { ScreenShell } from '../../src/components/ScreenShell';
import { useAppStore } from '../../src/store/useAppStore';
import { Colors, Fonts, Radii, Typography } from '../../src/theme/tokens';

// K9 · Submitted
export default function BookingSubmittedScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const booking = useAppStore((s) => s.bookings.find((b) => b.id === id) || s.bookings[0]);
  const mentor = useAppStore((s) => s.mentors.find((m) => m.id === booking?.mentorId));

  return (
    <ScreenShell backgroundColor={Colors.posterViolet} edges={['top', 'bottom']}>
      <StatusBar style="light" />
      <View style={styles.container}>
        <View style={styles.topBlock}>
          <View style={styles.checkBadge}>
            <Check size={24} color={Colors.ink} strokeWidth={3} />
          </View>
          <Text style={styles.posterTitle}>预约申请已发送</Text>
          <Text style={[Typography.bodyM, { color: Colors.white60, textAlign: 'center' }]}>
            {mentor?.name || '导师'}将在 24 小时内确认，确认后我们会第一时间通知你。
          </Text>
        </View>

        <View style={styles.timeTicket}>
          <Text style={[Typography.captionSemiBold, { color: Colors.textSecondary }]}>
            {booking?.dateLabel || '周四 · 12月3日'} · {booking?.format || '30分钟视频'}
          </Text>
          <Text style={styles.bigTime}>{booking?.timeLabel || '21:00'}</Text>
          <Text style={[Typography.bodySMedium, { color: Colors.ink }]}>
            预约导师：{mentor?.name || '陈思琪'}（{mentor?.school || '约翰霍普金斯大学'}）
          </Text>
        </View>

        <View style={styles.actions}>
          <Button
            label="查看预约详情"
            variant="lemonL"
            fullWidth
            onPress={() => router.replace(`/booking/${booking?.id || 'bk1'}` as any)}
          />
          <Button
            label="返回首页"
            variant="onDarkM"
            fullWidth
            onPress={() => router.replace('/(tabs)/home')}
          />
        </View>
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 24,
    justifyContent: 'space-between',
    gap: 20,
  },
  topBlock: {
    alignItems: 'center',
    gap: 12,
    paddingTop: 12,
  },
  checkBadge: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.lemon,
    alignItems: 'center',
    justifyContent: 'center',
  },
  posterTitle: {
    fontFamily: Fonts.displayBlack,
    fontSize: 52,
    lineHeight: 50,
    color: Colors.white,
    textAlign: 'center',
  },
  timeTicket: {
    backgroundColor: Colors.white,
    borderRadius: Radii.hero,
    padding: 24,
    alignItems: 'center',
    gap: 6,
  },
  bigTime: {
    fontFamily: Fonts.bold,
    fontSize: 48,
    lineHeight: 52,
    letterSpacing: -1.5,
    color: Colors.ink,
  },
  actions: {
    gap: 10,
  },
});
