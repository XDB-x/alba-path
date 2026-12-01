import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Calendar, Clock, MessageCircle, Video } from 'lucide-react-native';
import { Avatar } from '../../src/components/Avatar';
import { Button } from '../../src/components/Button';
import { NavBar } from '../../src/components/NavBar';
import { ScreenShell } from '../../src/components/ScreenShell';
import { Tag } from '../../src/components/Tag';
import { useAppStore } from '../../src/store/useAppStore';
import { Colors, Radii, Typography } from '../../src/theme/tokens';

// O2 · Booking detail (consumer) & O6 · Accept the booking? (mentor)
export default function BookingDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const role = useAppStore((s) => s.role);
  const booking = useAppStore((s) => s.bookings.find((b) => b.id === id) || s.bookings[0]);
  const mentor = useAppStore((s) => s.mentors.find((m) => m.id === booking?.mentorId));
  const acceptBooking = useAppStore((s) => s.acceptBooking);
  const declineBooking = useAppStore((s) => s.declineBooking);
  const startSession = useAppStore((s) => s.startSession);

  if (!booking) return null;

  const isMentor = role === 'mentor';
  const isPendingMentor = isMentor && booking.status === 'pending_mentor';

  const handleAccept = () => {
    acceptBooking(booking.id);
  };

  const handleDecline = () => {
    declineBooking(booking.id);
    router.replace(`/booking/${booking.id}/declined` as any);
  };

  const handleJoin = () => {
    startSession(booking.id);
    router.push(`/session/${booking.id}` as any);
  };

  return (
    <ScreenShell edges={['top', 'bottom']}>
      <NavBar title={isPendingMentor ? '是否接受此预约？' : '预约详情'} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Status hero */}
        <View
          style={[
            styles.heroCard,
            {
              backgroundColor:
                booking.status === 'pending_mentor'
                  ? Colors.apricot
                  : booking.status === 'upcoming' || booking.status === 'in_session'
                  ? Colors.mint
                  : Colors.lavenderSoft,
            },
          ]}
        >
          <Tag
            label={
              booking.status === 'pending_mentor'
                ? '等待导师确认'
                : booking.status === 'upcoming'
                ? '已确认 · 即将开始'
                : booking.status === 'completed'
                ? '咨询已完成'
                : booking.status === 'declined'
                ? '已拒绝并退款'
                : '已退款'
            }
            tone="white"
          />
          <Text style={[Typography.displayL, { color: Colors.ink }]}>
            {booking.dateLabel} · {booking.timeLabel}
          </Text>
          <View style={styles.metaRow}>
            <Video size={15} color={Colors.ink} />
            <Text style={[Typography.bodySMedium, { color: Colors.ink }]}>
              {booking.format}
            </Text>
            <Text style={[Typography.bodySMedium, { color: Colors.ink70 }]}>
              · {isMentor ? `预计实得 ¥${booking.mentorEarnings.toFixed(2)}` : `已支付 ¥${booking.price}.00`}
            </Text>
          </View>
        </View>

        {/* Participant */}
        <View style={styles.card}>
          <Text style={[Typography.captionSemiBold, { color: Colors.textSecondary }]}>
            {isMentor ? '预约学生 / 家长' : '认证导师'}
          </Text>
          <View style={styles.peerRow}>
            <Avatar
              initials={isMentor ? booking.studentInitials : mentor?.initials || '导'}
              tone={isMentor ? booking.studentTone : mentor?.avatarTone || 'sky'}
              size={48}
            />
            <View style={{ flex: 1 }}>
              <Text style={[Typography.titleM, { color: Colors.ink }]}>
                {isMentor ? booking.studentName : mentor?.name}
              </Text>
              <Text style={[Typography.captionRegular, { color: Colors.textSecondary }]}>
                {isMentor ? '申请季学生 / 家长' : `${mentor?.school} · ${mentor?.major}`}
              </Text>
            </View>
            <Button
              label="发私信"
              variant="tonalS"
              leftIcon={<MessageCircle size={14} color={Colors.ink} />}
              onPress={() => router.push('/messages/ch1')}
            />
          </View>
        </View>

        {/* Questions */}
        <View style={styles.card}>
          <Text style={[Typography.captionSemiBold, { color: Colors.textSecondary }]}>
            预约咨询问题
          </Text>
          <Text style={[Typography.bodyM, { color: Colors.ink }]}>{booking.questions}</Text>
        </View>

        {/* Session summary / review if completed */}
        {booking.sessionSummary ? (
          <View style={styles.card}>
            <Text style={[Typography.captionSemiBold, { color: Colors.textSecondary }]}>
              导师课后总结
            </Text>
            <Text style={[Typography.bodyS, { color: Colors.textSecondary }]}>
              {booking.sessionSummary}
            </Text>
          </View>
        ) : null}

        {/* Info strip */}
        <View style={styles.infoCard}>
          <Calendar size={16} color={Colors.textSecondary} />
          <Clock size={16} color={Colors.textSecondary} />
          <Text style={[Typography.captionRegular, { color: Colors.textSecondary, flex: 1 }]}>
            {isMentor
              ? '若拒绝预约，系统会自动向学生退还 100% 费用。'
              : '开课前 6 小时以上可免费改期或申请全额退款。'}
          </Text>
        </View>
      </ScrollView>

      {/* Bottom CTAs */}
      <View style={styles.footer}>
        {isPendingMentor ? (
          <View style={{ gap: 8 }}>
            <Button
              label={`接受预约 · 实得 ¥${booking.mentorEarnings.toFixed(2)}`}
              variant="primaryLArrow"
              fullWidth
              onPress={handleAccept}
            />
            <Button
              label="拒绝预约（自动全额退款）"
              variant="dangerM"
              fullWidth
              onPress={handleDecline}
            />
          </View>
        ) : booking.status === 'upcoming' || booking.status === 'in_session' ? (
          <View style={{ gap: 6 }}>
            <Button
              label="进入通话房间"
              variant="primaryLArrow"
              fullWidth
              onPress={handleJoin}
            />
            {!isMentor ? (
              <Button
                label="遇到问题？申请退款或换导师"
                variant="ghostM"
                fullWidth
                onPress={() => router.push(`/session/${booking.id}/refund` as any)}
              />
            ) : null}
          </View>
        ) : booking.status === 'completed' && !isMentor && !booking.rating ? (
          <Button
            label="去评价本次咨询"
            variant="primaryLArrow"
            fullWidth
            onPress={() => router.push(`/session/${booking.id}/after` as any)}
          />
        ) : null}
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 24,
    gap: 12,
  },
  heroCard: {
    borderRadius: Radii.hero,
    padding: 20,
    gap: 10,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    padding: 18,
    gap: 10,
  },
  peerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  infoCard: {
    backgroundColor: Colors.fog,
    borderRadius: Radii.notice,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
});
