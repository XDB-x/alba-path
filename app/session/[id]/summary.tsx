import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Button } from '../../../src/components/Button';
import { NavBar } from '../../../src/components/NavBar';
import { ScreenShell } from '../../../src/components/ScreenShell';
import { Tag } from '../../../src/components/Tag';
import { useAppStore } from '../../../src/store/useAppStore';
import { Colors, Fonts, Radii, Typography } from '../../../src/theme/tokens';

// O4b · Summary and earnings (mentor post-session)
export default function MentorSessionSummaryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const booking = useAppStore((s) => s.bookings.find((b) => b.id === id) || s.bookings[0]);
  const saveSessionSummary = useAppStore((s) => s.saveSessionSummary);
  const [summary, setSummary] = useState(
    '已分享经济+应用数学四年修课表、大一隐藏成绩制注意事项以及宿舍推荐清单。'
  );

  const handleSave = () => {
    if (booking && summary.trim()) {
      saveSessionSummary(booking.id, summary.trim());
    }
    router.replace('/(tabs)/bookings');
  };

  return (
    <ScreenShell edges={['top', 'bottom']}>
      <NavBar title="课后总结与收益" leftType="close" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.earningsCard}>
          <Tag label="已计入可提现收益" tone="white" />
          <Text style={styles.bigAmount}>
            +¥{(booking?.mentorEarnings ?? 235.84).toFixed(2)}
          </Text>
          <Text style={[Typography.bodyS, { color: Colors.ink70 }]}>
            本次咨询费 ¥{(booking?.price ?? 268).toFixed(2)} 的 88% · 随时可在「我的 › 收益账单」提现
          </Text>
        </View>

        <View style={styles.field}>
          <Text style={[Typography.bodySSemiBold, { color: Colors.textSecondary }]}>
            给 {booking?.studentName || '同学'} 的课后小结（选填）
          </Text>
          <TextInput
            value={summary}
            onChangeText={setSummary}
            multiline
            placeholder="补充刚才提到的课程编号、资料链接或核心建议..."
            placeholderTextColor={Colors.textTertiary}
            style={[Typography.bodyM, styles.textArea]}
          />
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button label="保存并完成" variant="primaryLArrow" fullWidth onPress={handleSave} />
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
  earningsCard: {
    backgroundColor: Colors.mint,
    borderRadius: Radii.hero,
    padding: 24,
    gap: 10,
  },
  bigAmount: {
    fontFamily: Fonts.bold,
    fontSize: 54,
    lineHeight: 58,
    letterSpacing: -2,
    color: Colors.ink,
  },
  field: {
    gap: 8,
  },
  textArea: {
    minHeight: 140,
    borderRadius: Radii.cardSm,
    backgroundColor: Colors.white,
    padding: 16,
    textAlignVertical: 'top',
    color: Colors.ink,
  },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
});
