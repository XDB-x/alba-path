import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Star } from 'lucide-react-native';
import { Avatar } from '../../../src/components/Avatar';
import { Button } from '../../../src/components/Button';
import { Chip } from '../../../src/components/Chip';
import { NavBar } from '../../../src/components/NavBar';
import { ScreenShell } from '../../../src/components/ScreenShell';
import { useAppStore } from '../../../src/store/useAppStore';
import { Colors, Radii, Typography } from '../../../src/theme/tokens';

const QUICK_TAGS = ['建议真实客观', '准备非常充分', '亲切有耐心', '选课干货满满'];

// O4a · After the session
export default function AfterSessionScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const booking = useAppStore((s) => s.bookings.find((b) => b.id === id) || s.bookings[0]);
  const mentor = useAppStore((s) => s.mentors.find((m) => m.id === booking?.mentorId));
  const submitReview = useAppStore((s) => s.submitReview);

  const [rating, setRating] = useState(5);
  const [selectedTags, setSelectedTags] = useState<string[]>(['建议真实客观']);
  const [reviewText, setReviewText] = useState('');

  const toggleTag = (t: string) =>
    setSelectedTags((prev) => (prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]));

  const handleSubmit = () => {
    if (booking) {
      submitReview(booking.id, rating, reviewText.trim() || selectedTags.join(' · '));
    }
    router.replace(`/session/${booking?.id || 'bk1'}/done` as any);
  };

  return (
    <ScreenShell edges={['top', 'bottom']}>
      <NavBar title="课后评价" leftType="close" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.heroCard}>
          <Avatar
            initials={mentor?.initials || '思'}
            tone={mentor?.avatarTone || 'sky'}
            size={56}
            ring
          />
          <Text style={[Typography.headingM, { color: Colors.ink, textAlign: 'center' }]}>
            和 {mentor?.name || '陈思琪'} 的这次交流怎么样？
          </Text>

          <View style={styles.starsRow}>
            {[1, 2, 3, 4, 5].map((n) => (
              <Pressable key={n} onPress={() => setRating(n)} style={styles.starBtn}>
                <Star
                  size={34}
                  color={Colors.ink}
                  fill={n <= rating ? Colors.lemon : 'transparent'}
                  strokeWidth={1.8}
                />
              </Pressable>
            ))}
          </View>
        </View>

        <View style={styles.field}>
          <Text style={[Typography.bodySSemiBold, { color: Colors.textSecondary }]}>
            本次咨询的亮点
          </Text>
          <View style={styles.chipsWrap}>
            {QUICK_TAGS.map((t) => (
              <Chip
                key={t}
                label={t}
                selected={selectedTags.includes(t)}
                surface="white"
                onPress={() => toggleTag(t)}
              />
            ))}
          </View>
        </View>

        <View style={styles.field}>
          <Text style={[Typography.bodySSemiBold, { color: Colors.textSecondary }]}>
            写一句简短评价（选填）
          </Text>
          <TextInput
            value={reviewText}
            onChangeText={setReviewText}
            multiline
            placeholder="帮助其他学生和家长更了解这位导师..."
            placeholderTextColor={Colors.textTertiary}
            style={[Typography.bodyM, styles.textArea]}
          />
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button label="提交评价" variant="primaryLArrow" fullWidth onPress={handleSubmit} />
        <Button
          label="体验不满意？申请退款或换导师"
          variant="ghostM"
          fullWidth
          onPress={() => router.push(`/session/${booking?.id || 'bk1'}/refund` as any)}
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
  heroCard: {
    backgroundColor: Colors.white,
    borderRadius: Radii.hero,
    padding: 24,
    alignItems: 'center',
    gap: 12,
  },
  starsRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 4,
  },
  starBtn: {
    padding: 4,
  },
  field: {
    gap: 8,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  textArea: {
    minHeight: 110,
    borderRadius: 24,
    backgroundColor: Colors.white,
    padding: 16,
    textAlignVertical: 'top',
    color: Colors.ink,
  },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 2,
  },
});
