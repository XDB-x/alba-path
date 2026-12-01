import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { CalendarCheck2 } from 'lucide-react-native';
import { Button } from '../../src/components/Button';
import { NavBar } from '../../src/components/NavBar';
import { ScreenShell } from '../../src/components/ScreenShell';
import { useAppStore } from '../../src/store/useAppStore';
import { AvatarToneColors, Colors, Radii, Typography } from '../../src/theme/tokens';

// M2 · Booking notices
export default function BookingNoticesScreen() {
  const router = useRouter();
  const notices = useAppStore((s) => s.notices.filter((n) => n.type === 'booking'));
  const markAllNoticesRead = useAppStore((s) => s.markAllNoticesRead);

  return (
    <ScreenShell backgroundColor={Colors.skySoft} edges={['top', 'bottom']}>
      <NavBar
        title="预约通知"
        rightSlot={
          <Button
            label="全部已读"
            variant="tonalS"
            onPress={() => markAllNoticesRead('booking')}
          />
        }
      />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {notices.map((n) => (
          <Pressable
            key={n.id}
            onPress={() => n.targetRoute && router.push(n.targetRoute as any)}
            style={styles.card}
          >
            <View style={[styles.iconBox, { backgroundColor: AvatarToneColors[n.tone] }]}>
              <CalendarCheck2 size={18} color={Colors.ink} />
            </View>
            <View style={{ flex: 1, gap: 4 }}>
              <View style={styles.titleRow}>
                <Text style={[Typography.titleM, { color: Colors.ink, flex: 1 }]}>{n.title}</Text>
                {n.unread ? <View style={styles.unreadDot} /> : null}
              </View>
              <Text style={[Typography.bodyS, { color: Colors.textSecondary }]}>{n.body}</Text>
              <Text style={[Typography.captionRegular, { color: Colors.textTertiary }]}>
                {n.timeAgo}
              </Text>
            </View>
          </Pressable>
        ))}
      </ScrollView>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 24,
    gap: 10,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.ink,
  },
});
