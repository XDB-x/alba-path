import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Check, Clock, SlidersHorizontal, Star } from 'lucide-react-native';
import { Avatar } from '../../src/components/Avatar';
import { Button } from '../../src/components/Button';
import { NavBar } from '../../src/components/NavBar';
import { ScreenShell } from '../../src/components/ScreenShell';
import { Tag } from '../../src/components/Tag';
import { useAppStore } from '../../src/store/useAppStore';
import { Colors, Radii, Typography } from '../../src/theme/tokens';

// R1 · Offer list
export default function OfferListScreen() {
  const { requestId } = useLocalSearchParams<{ requestId: string }>();
  const router = useRouter();
  const request = useAppStore((s) => s.requests.find((r) => r.id === requestId) || s.requests[0]);
  const mentors = useAppStore((s) => s.mentors);
  const updateBookingDraft = useAppStore((s) => s.updateBookingDraft);

  if (!request) return null;

  const handleBookOffer = (mentorId: string, price: number) => {
    updateBookingDraft({ mentorId, price });
    router.push('/book/format');
  };

  return (
    <ScreenShell edges={['top', 'bottom']}>
      <NavBar
        title="导师接单列表"
        rightSlot={
          <Pressable
            onPress={() => router.push(`/offers/${request.id}/edit` as any)}
            style={styles.iconBtn}
          >
            <SlidersHorizontal size={18} color={Colors.ink} />
          </Pressable>
        }
      />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.reqBanner}>
          <Tag label={request.school} tone="white" />
          <Text style={[Typography.titleM, { color: Colors.ink }]}>{request.question}</Text>
          <Text style={[Typography.captionRegular, { color: Colors.ink70 }]}>
            已有 {request.offers.length} 位导师举手接单
          </Text>
        </View>

        {request.offers.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={[Typography.headingS, { color: Colors.ink }]}>
              正在等待导师接单
            </Text>
            <Text style={[Typography.bodyS, { color: Colors.textSecondary }]}>
              已通知 {request.school} 的认证在读导师。你可以补充问题细节以更快获得匹配。
            </Text>
            <Button
              label="补充细节或继续等待"
              variant="primaryM"
              onPress={() => router.push(`/offers/${request.id}/edit` as any)}
            />
          </View>
        ) : (
          request.offers.map((offer) => {
            const mentor = mentors.find((m) => m.id === offer.mentorId);
            if (!mentor) return null;
            return (
              <View key={offer.id} style={styles.offerCard}>
                <Pressable
                  onPress={() => router.push(`/mentor/${mentor.id}` as any)}
                  style={styles.mentorRow}
                >
                  <Avatar initials={mentor.initials} tone={mentor.avatarTone} size={44} />
                  <View style={{ flex: 1, gap: 2 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                      <Text style={[Typography.titleM, { color: Colors.ink }]}>{mentor.name}</Text>
                      <View style={styles.verifiedBadge}>
                        <Check size={11} color={Colors.ink} strokeWidth={3} />
                      </View>
                    </View>
                    <Text style={[Typography.captionRegular, { color: Colors.textSecondary }]}>
                      {mentor.school} · {mentor.major}
                    </Text>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                      <Star size={12} color={Colors.ink} fill={Colors.lemon} />
                      <Text style={[Typography.captionSemiBold, { color: Colors.ink }]}>
                        {mentor.rating.toFixed(1)}
                      </Text>
                      <Text style={[Typography.captionRegular, { color: Colors.textTertiary }]}>
                        （{mentor.sessionsCount} 次咨询）
                      </Text>
                    </View>
                  </View>
                  <Tag label={`¥${offer.price}`} tone="lemon" />
                </Pressable>

                <Text style={[Typography.bodyS, { color: Colors.textSecondary }]}>
                  「{offer.note}」
                </Text>

                <View style={styles.timeRow}>
                  <Clock size={14} color={Colors.textSecondary} />
                  <Text style={[Typography.captionMedium, { color: Colors.textSecondary }]}>
                    建议时段：{offer.proposedTime}
                  </Text>
                </View>

                <View style={styles.btnRow}>
                  <Button
                    label="查看主页"
                    variant="tonalM"
                    style={{ flex: 1 }}
                    onPress={() => router.push(`/mentor/${mentor.id}` as any)}
                  />
                  <Button
                    label="预约 1对1"
                    variant="primaryM"
                    style={{ flex: 1 }}
                    onPress={() => handleBookOffer(mentor.id, offer.price)}
                  />
                </View>
              </View>
            );
          })
        )}

        <Button
          label="没找到合适的？修改问题或继续等待"
          variant="ghostM"
          fullWidth
          onPress={() => router.push(`/offers/${request.id}/edit` as any)}
        />
      </ScrollView>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  iconBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 28,
    gap: 12,
  },
  reqBanner: {
    backgroundColor: Colors.lavender,
    borderRadius: Radii.card,
    padding: 18,
    gap: 8,
  },
  offerCard: {
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    padding: 18,
    gap: 12,
  },
  mentorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  verifiedBadge: {
    width: 17,
    height: 17,
    borderRadius: 9,
    backgroundColor: Colors.lemon,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.page,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 14,
    alignSelf: 'flex-start',
  },
  btnRow: {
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
