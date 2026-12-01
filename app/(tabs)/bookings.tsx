import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Calendar, Clock, Video } from 'lucide-react-native';
import { Avatar } from '../../src/components/Avatar';
import { Button } from '../../src/components/Button';
import { Chip } from '../../src/components/Chip';
import { ScreenShell } from '../../src/components/ScreenShell';
import { FloatingTabBar } from '../../src/components/TabBar';
import { Tag, TagTone } from '../../src/components/Tag';
import { BookingItem } from '../../src/data/mockData';
import { useAppStore } from '../../src/store/useAppStore';
import { Colors, Radii, Typography } from '../../src/theme/tokens';

// O1 / O1u / O1d (Consumer) & O5 / O7 (Mentor)
export default function BookingsScreen() {
  const router = useRouter();
  const role = useAppStore((s) => s.role);
  const bookings = useAppStore((s) => s.bookings);
  const mentors = useAppStore((s) => s.mentors);

  const [filter, setFilter] = useState<'all' | 'pending' | 'upcoming' | 'done'>(
    role === 'mentor' ? 'pending' : 'upcoming'
  );

  const filtered = useMemo(() => {
    if (filter === 'all') return bookings;
    if (filter === 'pending') return bookings.filter((b) => b.status === 'pending_mentor');
    if (filter === 'upcoming')
      return bookings.filter((b) => b.status === 'upcoming' || b.status === 'in_session');
    return bookings.filter(
      (b) => b.status === 'completed' || b.status === 'declined' || b.status === 'refunded'
    );
  }, [bookings, filter]);

  const statusMeta = (status: BookingItem['status']): { label: string; tone: TagTone; cardBg: string } => {
    switch (status) {
      case 'pending_mentor':
        return { label: '待导师确认', tone: 'apricot', cardBg: Colors.apricotSoft };
      case 'upcoming':
        return { label: '即将开始', tone: 'lemon', cardBg: Colors.white };
      case 'in_session':
        return { label: '通话进行中', tone: 'mint', cardBg: Colors.mintSoft };
      case 'completed':
        return { label: '已完成', tone: 'mint', cardBg: Colors.white };
      case 'declined':
        return { label: '已拒绝 · 已退款', tone: 'danger', cardBg: Colors.white };
      case 'refunded':
        return { label: '已退款', tone: 'line', cardBg: Colors.white };
    }
  };

  return (
    <ScreenShell edges={['top']}>
      <View style={styles.header}>
        <Text style={[Typography.displayL, { color: Colors.ink }]}>
          {role === 'mentor' ? '咨询排期' : '我的预约'}
        </Text>
        <Tag label={role === 'mentor' ? '导师视角' : '学生 / 家长'} tone="white" />
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.chipsBar}
        contentContainerStyle={styles.chipsRow}
      >
        {role === 'mentor' ? (
          <Chip
            label={`待接单 (${bookings.filter((b) => b.status === 'pending_mentor').length})`}
            selected={filter === 'pending'}
            surface="white"
            onPress={() => setFilter('pending')}
          />
        ) : null}
        <Chip
          label={`即将开始 (${bookings.filter((b) => b.status === 'upcoming' || b.status === 'in_session').length})`}
          selected={filter === 'upcoming'}
          surface="white"
          onPress={() => setFilter('upcoming')}
        />
        <Chip
          label={`已完成 (${bookings.filter((b) => b.status === 'completed' || b.status === 'declined' || b.status === 'refunded').length})`}
          selected={filter === 'done'}
          surface="white"
          onPress={() => setFilter('done')}
        />
        <Chip
          label={`全部 (${bookings.length})`}
          selected={filter === 'all'}
          surface="white"
          onPress={() => setFilter('all')}
        />
      </ScrollView>

      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {filtered.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={[Typography.headingS, { color: Colors.ink }]}>
              当前分类暂无预约
            </Text>
            <Text style={[Typography.bodyS, { color: Colors.textSecondary }]}>
              {role === 'mentor'
                ? '有学生向你发起预约申请时会显示在这里。'
                : '去首页逛逛认证学长学姐，预约你的第一次 1对1 咨询吧。'}
            </Text>
            {role === 'consumer' ? (
              <Button
                label="去逛认证导师"
                variant="primaryM"
                onPress={() => router.replace('/(tabs)/home')}
              />
            ) : null}
          </View>
        ) : (
          filtered.map((bk) => {
            const mentor = mentors.find((m) => m.id === bk.mentorId);
            const meta = statusMeta(bk.status);
            const isMentor = role === 'mentor';
            const peerName = isMentor ? bk.studentName : mentor?.name || '认证导师';
            const peerInitials = isMentor ? bk.studentInitials : mentor?.initials || '导';
            const peerTone = isMentor ? bk.studentTone : mentor?.avatarTone || 'sky';
            const peerSub = isMentor
              ? `发起于 ${bk.createdAt}`
              : `${mentor?.school || ''} · ${mentor?.major || ''}`;

            return (
              <Pressable
                key={bk.id}
                onPress={() => router.push(`/booking/${bk.id}` as any)}
                style={[styles.card, { backgroundColor: meta.cardBg }]}
              >
                <View style={styles.cardTop}>
                  <Tag label={meta.label} tone={meta.tone} />
                  <Text style={[Typography.titleM, { color: Colors.ink }]}>
                    {isMentor ? `+¥${bk.mentorEarnings.toFixed(2)}` : `¥${bk.price}`}
                  </Text>
                </View>

                <View style={styles.peerRow}>
                  <Avatar initials={peerInitials} tone={peerTone} size={44} />
                  <View style={{ flex: 1 }}>
                    <Text style={[Typography.titleM, { color: Colors.ink }]}>{peerName}</Text>
                    <Text numberOfLines={1} style={[Typography.captionRegular, { color: Colors.textSecondary }]}>
                      {peerSub}
                    </Text>
                  </View>
                </View>

                <View style={styles.timeStrip}>
                  <View style={styles.timeItem}>
                    <Calendar size={14} color={Colors.ink} />
                    <Text style={[Typography.captionSemiBold, { color: Colors.ink }]}>
                      {bk.dateLabel}
                    </Text>
                  </View>
                  <View style={styles.timeItem}>
                    <Clock size={14} color={Colors.ink} />
                    <Text style={[Typography.captionSemiBold, { color: Colors.ink }]}>
                      {bk.timeLabel}
                    </Text>
                  </View>
                  <View style={styles.timeItem}>
                    <Video size={14} color={Colors.ink} />
                    <Text style={[Typography.captionMedium, { color: Colors.textSecondary }]}>
                      {bk.format}
                    </Text>
                  </View>
                </View>

                <View style={styles.actionsRow}>
                  {bk.status === 'upcoming' || bk.status === 'in_session' ? (
                    <Button
                      label="进入通话房间"
                      variant="primaryM"
                      fullWidth
                      onPress={() => router.push(`/session/${bk.id}` as any)}
                    />
                  ) : bk.status === 'pending_mentor' && isMentor ? (
                    <Button
                      label="查看并处理"
                      variant="primaryM"
                      fullWidth
                      onPress={() => router.push(`/booking/${bk.id}` as any)}
                    />
                  ) : (
                    <Button
                      label="查看详情"
                      variant="tonalM"
                      fullWidth
                      onPress={() => router.push(`/booking/${bk.id}` as any)}
                    />
                  )}
                </View>
              </Pressable>
            );
          })
        )}
      </ScrollView>

      <FloatingTabBar activeTab="bookings" />
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  chipsBar: {
    flexGrow: 0,
    marginBottom: 8,
  },
  chipsRow: {
    paddingHorizontal: 16,
    gap: 8,
  },
  list: {
    paddingHorizontal: 16,
    paddingTop: 4,
    paddingBottom: 120,
    gap: 12,
  },
  card: {
    borderRadius: Radii.card,
    padding: 18,
    gap: 14,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  peerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  timeStrip: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    backgroundColor: Colors.page,
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  timeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  emptyCard: {
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    padding: 20,
    gap: 10,
    alignItems: 'flex-start',
  },
});
