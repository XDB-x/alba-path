import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Calendar, CreditCard, ShieldCheck } from 'lucide-react-native';
import { Avatar } from '../../src/components/Avatar';
import { Button } from '../../src/components/Button';
import { NavBar } from '../../src/components/NavBar';
import { ScreenShell } from '../../src/components/ScreenShell';
import { StepHeader } from '../../src/components/StepHeader';
import { useAppStore } from '../../src/store/useAppStore';
import { Colors, Radii, Typography } from '../../src/theme/tokens';

// K7 · 4 Confirm
export default function BookConfirmScreen() {
  const router = useRouter();
  const bookingDraft = useAppStore((s) => s.bookingDraft);
  const mentor = useAppStore((s) => s.mentors.find((m) => m.id === bookingDraft.mentorId) || s.mentors[0]);
  const createBookingFromDraft = useAppStore((s) => s.createBookingFromDraft);

  const handlePaySuccess = () => {
    const id = createBookingFromDraft();
    router.replace({ pathname: '/book/submitted', params: { id } } as any);
  };

  return (
    <ScreenShell edges={['top', 'bottom']}>
      <NavBar title="确认预约" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <StepHeader
          step={4}
          total={4}
          title="确认并支付"
          subtitle="如导师拒绝或 24 小时内未响应，系统将自动全额退款。"
        />

        {/* Summary card */}
        <View style={styles.card}>
          <View style={styles.mentorRow}>
            <Avatar
              initials={mentor?.initials || '导'}
              tone={mentor?.avatarTone || 'sky'}
              size={48}
            />
            <View style={{ flex: 1 }}>
              <Text style={[Typography.titleM, { color: Colors.ink }]}>{mentor?.name}</Text>
              <Text style={[Typography.captionRegular, { color: Colors.textSecondary }]}>
                {mentor?.school} · {mentor?.major}
              </Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.detailRow}>
            <Calendar size={16} color={Colors.textSecondary} />
            <Text style={[Typography.bodySMedium, { color: Colors.ink }]}>
              {bookingDraft.format} · {bookingDraft.dateLabel} {bookingDraft.timeLabel}
            </Text>
          </View>

          <View style={styles.detailRow}>
            <CreditCard size={16} color={Colors.textSecondary} />
            <Text style={[Typography.bodySMedium, { color: Colors.ink }]}>
              微信支付 / Apple Pay
            </Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.priceRow}>
            <Text style={[Typography.bodyM, { color: Colors.textSecondary }]}>应付总额</Text>
            <Text style={[Typography.numberM, { color: Colors.ink }]}>
              ¥{bookingDraft.price}.00
            </Text>
          </View>
        </View>

        <View style={styles.guaranteeCard}>
          <ShieldCheck size={18} color={Colors.ink} />
          <Text style={[Typography.captionMedium, { color: Colors.ink70, flex: 1 }]}>
            Alba Path 平台担保：若导师无法按时赴约，自动退还 100% 费用。
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          label={`确认支付 ¥${bookingDraft.price}.00`}
          variant="primaryLArrow"
          fullWidth
          onPress={handlePaySuccess}
        />
        <Button
          label="模拟支付失败页面 (K8a)"
          variant="ghostM"
          fullWidth
          onPress={() => router.push('/book/payment-failed')}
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
    gap: 14,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    padding: 18,
    gap: 14,
  },
  mentorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.fog,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  guaranteeCard: {
    backgroundColor: Colors.mintSoft,
    borderRadius: Radii.notice,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 2,
  },
});
