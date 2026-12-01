import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Bell, CalendarCheck2, ChevronRight } from 'lucide-react-native';
import { Avatar } from '../../src/components/Avatar';
import { ScreenShell } from '../../src/components/ScreenShell';
import { FloatingTabBar } from '../../src/components/TabBar';
import { Tag } from '../../src/components/Tag';
import { useAppStore } from '../../src/store/useAppStore';
import { Colors, Radii, Typography } from '../../src/theme/tokens';

// M1 · Messages & M1m · Messages (mentor)
export default function MessagesScreen() {
  const router = useRouter();
  const role = useAppStore((s) => s.role);
  const chats = useAppStore((s) => s.chats);
  const notices = useAppStore((s) => s.notices);

  const unreadBooking = notices.filter((n) => n.type === 'booking' && n.unread).length;
  const unreadActivity = notices.filter((n) => n.type === 'activity' && n.unread).length;

  return (
    <ScreenShell edges={['top']}>
      <View style={styles.header}>
        <Text style={[Typography.displayL, { color: Colors.ink }]}>消息</Text>
        <Tag label={role === 'mentor' ? '导师收件箱' : '收件箱'} tone="white" />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Notice shortcuts */}
        <View style={styles.noticeRow}>
          <Pressable
            onPress={() => router.push('/messages/booking-notices')}
            style={[styles.noticeCard, { backgroundColor: Colors.skySoft }]}
          >
            <View style={styles.noticeTop}>
              <View style={styles.noticeIcon}>
                <CalendarCheck2 size={18} color={Colors.ink} />
              </View>
              {unreadBooking > 0 ? <Tag label={`${unreadBooking} 条未读`} tone="lemon" /> : null}
            </View>
            <Text style={[Typography.titleM, { color: Colors.ink }]}>预约通知</Text>
            <Text style={[Typography.captionRegular, { color: Colors.ink70 }]}>
              预约确认、开课提醒与退款动态
            </Text>
          </Pressable>

          <Pressable
            onPress={() => router.push('/messages/activity-notices')}
            style={[styles.noticeCard, { backgroundColor: Colors.lavenderSoft }]}
          >
            <View style={styles.noticeTop}>
              <View style={styles.noticeIcon}>
                <Bell size={18} color={Colors.ink} />
              </View>
              {unreadActivity > 0 ? <Tag label={`${unreadActivity} 条未读`} tone="lemon" /> : null}
            </View>
            <Text style={[Typography.titleM, { color: Colors.ink }]}>互动消息</Text>
            <Text style={[Typography.captionRegular, { color: Colors.ink70 }]}>
              导师接单、评论回复与点赞
            </Text>
          </Pressable>
        </View>

        <Text style={[Typography.bodySSemiBold, { color: Colors.textSecondary, paddingHorizontal: 4 }]}>
          私信对话
        </Text>

        {chats.map((thread) => {
          const lastMsg = thread.messages[thread.messages.length - 1];
          return (
            <Pressable
              key={thread.id}
              onPress={() => router.push(`/messages/${thread.id}` as any)}
              style={styles.chatRow}
            >
              <Avatar initials={thread.peerInitials} tone={thread.peerTone} size={48} />
              <View style={{ flex: 1, gap: 3 }}>
                <View style={styles.chatTop}>
                  <Text style={[Typography.titleM, { color: Colors.ink }]}>{thread.peerName}</Text>
                  <Text style={[Typography.captionRegular, { color: Colors.textTertiary }]}>
                    {thread.lastTime}
                  </Text>
                </View>
                <Text numberOfLines={1} style={[Typography.captionMedium, { color: Colors.textSecondary }]}>
                  {thread.peerSubtitle}
                </Text>
                <Text numberOfLines={1} style={[Typography.bodyS, { color: Colors.textTertiary }]}>
                  {lastMsg?.text}
                </Text>
              </View>
              {thread.unreadCount > 0 ? (
                <View style={styles.unreadDot}>
                  <Text style={[Typography.microSemiBold, { color: Colors.ink }]}>
                    {thread.unreadCount}
                  </Text>
                </View>
              ) : (
                <ChevronRight size={18} color={Colors.textTertiary} />
              )}
            </Pressable>
          );
        })}
      </ScrollView>

      <FloatingTabBar activeTab="messages" />
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 120,
    gap: 12,
  },
  noticeRow: {
    flexDirection: 'row',
    gap: 10,
  },
  noticeCard: {
    flex: 1,
    borderRadius: Radii.card,
    padding: 16,
    gap: 8,
  },
  noticeTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  noticeIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chatRow: {
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  chatTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  unreadDot: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: Colors.lemon,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
