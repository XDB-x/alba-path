import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Check, ChevronRight, Clock, ShieldCheck, Star } from 'lucide-react-native';
import { Avatar } from '../../src/components/Avatar';
import { Button } from '../../src/components/Button';
import { NavBar } from '../../src/components/NavBar';
import { ScreenShell } from '../../src/components/ScreenShell';
import { Tag } from '../../src/components/Tag';
import { useAppStore } from '../../src/store/useAppStore';
import { Colors, Radii, Typography } from '../../src/theme/tokens';

// K1 · Mentor profile
export default function MentorProfileScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const mentor = useAppStore((s) => s.mentors.find((m) => m.id === id) || s.mentors[0]);
  const followedMentorIds = useAppStore((s) => s.followedMentorIds);
  const toggleFollowMentor = useAppStore((s) => s.toggleFollowMentor);
  const updateBookingDraft = useAppStore((s) => s.updateBookingDraft);

  if (!mentor) return null;
  const isFollowing = followedMentorIds.includes(mentor.id);

  const handleBook = () => {
    updateBookingDraft({ mentorId: mentor.id, price: mentor.price30, format: '30分钟视频' });
    router.push('/book/format');
  };

  return (
    <ScreenShell edges={['top', 'bottom']}>
      <NavBar
        title="导师主页"
        rightSlot={
          <Button
            label={isFollowing ? '已关注' : '关注'}
            variant={isFollowing ? 'tonalS' : 'primaryS'}
            onPress={() => toggleFollowMentor(mentor.id)}
          />
        }
      />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Hero profile card */}
        <View style={styles.heroCard}>
          <View style={styles.heroTop}>
            <Avatar initials={mentor.initials} tone={mentor.avatarTone} size={64} ring />
            <View style={{ flex: 1, gap: 4 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <Text style={[Typography.headingM, { color: Colors.ink }]}>{mentor.name}</Text>
                <View style={styles.verifiedBadge}>
                  <Check size={13} color={Colors.ink} strokeWidth={3} />
                </View>
              </View>
              <Text style={[Typography.bodySMedium, { color: Colors.ink }]}>{mentor.school}</Text>
              <Text style={[Typography.captionRegular, { color: Colors.ink70 }]}>
                {mentor.major} · {mentor.year}
              </Text>
            </View>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                <Star size={14} color={Colors.ink} fill={Colors.lemon} />
                <Text style={[Typography.titleM, { color: Colors.ink }]}>{mentor.rating.toFixed(1)}</Text>
              </View>
              <Text style={[Typography.captionRegular, { color: Colors.ink70 }]}>综合评分</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={[Typography.titleM, { color: Colors.ink }]}>{mentor.sessionsCount}</Text>
              <Text style={[Typography.captionRegular, { color: Colors.ink70 }]}>咨询次数</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={[Typography.titleM, { color: Colors.ink }]}>¥{mentor.price30}</Text>
              <Text style={[Typography.captionRegular, { color: Colors.ink70 }]}>每30分钟</Text>
            </View>
          </View>
        </View>

        {/* Verification pill link -> K1a */}
        <Pressable
          onPress={() => router.push(`/mentor/${mentor.id}/verification` as any)}
          style={styles.verifyRow}
        >
          <View style={styles.verifyIcon}>
            <ShieldCheck size={18} color={Colors.ink} />
          </View>
          <View style={{ flex: 1, gap: 2 }}>
            <Text style={[Typography.bodySSemiBold, { color: Colors.ink }]}>
              已通过在校生实名认证
            </Text>
            <Text style={[Typography.captionRegular, { color: Colors.textSecondary }]}>
              {mentor.verifiedMethod}
            </Text>
          </View>
          <ChevronRight size={18} color={Colors.textTertiary} />
        </Pressable>

        {/* About */}
        <View style={styles.card}>
          <Text style={[Typography.titleM, { color: Colors.ink }]}>个人简介</Text>
          <Text style={[Typography.bodyM, { color: Colors.textSecondary }]}>{mentor.bio}</Text>
          <View style={styles.tagsWrap}>
            {mentor.topics.map((t) => (
              <Tag key={t} label={t} tone="lavender" />
            ))}
          </View>
          <View style={styles.replyRow}>
            <Clock size={14} color={Colors.textSecondary} />
            <Text style={[Typography.captionMedium, { color: Colors.textSecondary }]}>
              {mentor.responseTime}
            </Text>
          </View>
        </View>

        {/* Reviews */}
        <View style={styles.card}>
          <Text style={[Typography.titleM, { color: Colors.ink }]}>
            学生与家长评价（{mentor.reviews.length}）
          </Text>
          {mentor.reviews.length === 0 ? (
            <Text style={[Typography.bodyS, { color: Colors.textTertiary }]}>
              新认证导师，欢迎成为第一位预约评价的同学。
            </Text>
          ) : (
            mentor.reviews.map((rev) => (
              <View key={rev.id} style={styles.reviewItem}>
                <View style={styles.reviewTop}>
                  <Avatar initials={rev.initials} tone={rev.avatarTone} size={36} />
                  <View style={{ flex: 1 }}>
                    <Text style={[Typography.bodySSemiBold, { color: Colors.ink }]}>{rev.author}</Text>
                    <Text style={[Typography.captionRegular, { color: Colors.textTertiary }]}>
                      {rev.date}
                    </Text>
                  </View>
                  <Tag label={`${rev.rating}.0 ★`} tone="lemon" />
                </View>
                <Text style={[Typography.bodyS, { color: Colors.textSecondary }]}>{rev.text}</Text>
              </View>
            ))
          )}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          label={`预约 1对1 · ¥${mentor.price30} 起`}
          variant="primaryLArrow"
          fullWidth
          onPress={handleBook}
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
    gap: 12,
  },
  heroCard: {
    backgroundColor: Colors.sky,
    borderRadius: Radii.hero,
    padding: 20,
    gap: 16,
  },
  heroTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  verifiedBadge: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: Colors.lemon,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  statBox: {
    flex: 1,
    backgroundColor: Colors.white60,
    borderRadius: 20,
    paddingVertical: 10,
    alignItems: 'center',
    gap: 2,
  },
  verifyRow: {
    backgroundColor: Colors.white,
    borderRadius: Radii.cardSm,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  verifyIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.mintSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    padding: 18,
    gap: 12,
  },
  tagsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  replyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  reviewItem: {
    backgroundColor: Colors.page,
    borderRadius: 20,
    padding: 14,
    gap: 8,
  },
  reviewTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
});
