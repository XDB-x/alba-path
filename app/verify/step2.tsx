import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '../../src/components/Button';
import { Chip } from '../../src/components/Chip';
import { NavBar } from '../../src/components/NavBar';
import { ScreenShell } from '../../src/components/ScreenShell';
import { StepHeader } from '../../src/components/StepHeader';
import { useAppStore } from '../../src/store/useAppStore';
import { Colors, Radii, Typography } from '../../src/theme/tokens';

const TOPIC_OPTIONS = [
  '学业选课',
  '课程压力',
  '双专业',
  '宿舍生活',
  '申请季',
  '科研项目',
  '实习求职',
  '奖学金',
  '医学预科',
  '转学经验',
];

// V1b · 2 Topics
export default function VerifyStep2Screen() {
  const router = useRouter();
  const draft = useAppStore((s) => s.verificationDraft);
  const updateVerificationDraft = useAppStore((s) => s.updateVerificationDraft);

  const toggle = (t: string) => {
    const exists = draft.topics.includes(t);
    updateVerificationDraft({
      topics: exists ? draft.topics.filter((x) => x !== t) : [...draft.topics, t],
    });
  };

  return (
    <ScreenShell edges={['top', 'bottom']}>
      <NavBar title="导师认证" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <StepHeader
          step={2}
          total={5}
          title="选择擅长话题"
          subtitle="至少选择 2 个你有亲身经历、可以真实解答的方向。"
        />

        <View style={styles.card}>
          <Text style={[Typography.bodySSemiBold, { color: Colors.textSecondary }]}>
            已选话题（{draft.topics.length}）
          </Text>
          <View style={styles.chipsWrap}>
            {TOPIC_OPTIONS.map((t) => (
              <Chip
                key={t}
                label={t}
                selected={draft.topics.includes(t)}
                surface="page"
                onPress={() => toggle(t)}
              />
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          label="下一步：上传在读证明"
          variant="primaryLArrow"
          fullWidth
          disabled={draft.topics.length < 1}
          onPress={() => router.push('/verify/step3')}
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
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    padding: 18,
    gap: 12,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
});
