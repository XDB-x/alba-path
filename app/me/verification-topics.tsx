import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '../../src/components/Button';
import { Chip } from '../../src/components/Chip';
import { NavBar } from '../../src/components/NavBar';
import { ScreenShell } from '../../src/components/ScreenShell';
import { Tag } from '../../src/components/Tag';
import { MentorVerificationStatus } from '../../src/data/mockData';
import { useAppStore } from '../../src/store/useAppStore';
import { Colors, Radii, Typography } from '../../src/theme/tokens';

const ALL_TOPICS = ['学业选课', '课程压力', '宿舍生活', '科研项目', '申请季', '实习求职', '双专业'];

const STATUS_LABEL: Record<MentorVerificationStatus, string> = {
  none: '未认证',
  submitted: '审核中',
  verified: '已认证',
  rejected: '需修改',
};

// U2b · Verification and topics
export default function VerificationAndTopicsScreen() {
  const router = useRouter();
  const verificationStatus = useAppStore((s) => s.verificationStatus);
  const setVerificationStatus = useAppStore((s) => s.setVerificationStatus);
  const draft = useAppStore((s) => s.verificationDraft);
  const updateVerificationDraft = useAppStore((s) => s.updateVerificationDraft);

  const toggleTopic = (t: string) => {
    const exists = draft.topics.includes(t);
    updateVerificationDraft({
      topics: exists ? draft.topics.filter((x) => x !== t) : [...draft.topics, t],
    });
  };

  const statuses: MentorVerificationStatus[] = ['none', 'submitted', 'verified', 'rejected'];

  return (
    <ScreenShell edges={['top', 'bottom']}>
      <NavBar title="认证与擅长话题" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <View style={styles.rowBetween}>
            <Text style={[Typography.titleM, { color: Colors.ink }]}>在读认证状态</Text>
            <Tag
              label={STATUS_LABEL[verificationStatus]}
              tone={verificationStatus === 'verified' ? 'lemon' : verificationStatus === 'rejected' ? 'danger' : 'sky'}
            />
          </View>
          <Text style={[Typography.bodyS, { color: Colors.textSecondary }]}>
            {draft.school} · {draft.major}（{draft.gradYear}）
          </Text>
          <Button
            label="进入 5 步认证向导"
            variant="primaryM"
            onPress={() => router.push('/verify/step1')}
          />
        </View>

        <View style={styles.card}>
          <Text style={[Typography.titleM, { color: Colors.ink }]}>我擅长解答的话题</Text>
          <View style={styles.chipsWrap}>
            {ALL_TOPICS.map((t) => (
              <Chip
                key={t}
                label={t}
                selected={draft.topics.includes(t)}
                surface="page"
                onPress={() => toggleTopic(t)}
              />
            ))}
          </View>
        </View>

        <View style={styles.card}>
          <Text style={[Typography.captionSemiBold, { color: Colors.textSecondary }]}>
            原型演示 · 快速切换认证状态
          </Text>
          <View style={styles.chipsWrap}>
            {statuses.map((st) => (
              <Chip
                key={st}
                label={STATUS_LABEL[st]}
                selected={verificationStatus === st}
                surface="page"
                onPress={() => setVerificationStatus(st)}
              />
            ))}
          </View>
        </View>
      </ScrollView>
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
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    padding: 18,
    gap: 12,
  },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
});
