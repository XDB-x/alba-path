import React from 'react';
import { ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Avatar } from '../../src/components/Avatar';
import { Button } from '../../src/components/Button';
import { NavBar } from '../../src/components/NavBar';
import { ScreenShell } from '../../src/components/ScreenShell';
import { StepHeader } from '../../src/components/StepHeader';
import { Tag } from '../../src/components/Tag';
import { useAppStore } from '../../src/store/useAppStore';
import { Colors, Radii, Typography } from '../../src/theme/tokens';

// V1e · 5 Preview and accept
export default function VerifyStep5Screen() {
  const router = useRouter();
  const draft = useAppStore((s) => s.verificationDraft);
  const updateVerificationDraft = useAppStore((s) => s.updateVerificationDraft);
  const submitVerification = useAppStore((s) => s.submitVerification);

  const handleSubmit = () => {
    submitVerification();
    router.replace('/verify/submitted');
  };

  return (
    <ScreenShell edges={['top', 'bottom']}>
      <NavBar title="导师认证" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <StepHeader
          step={5}
          total={5}
          title="预览并确认提交"
          subtitle="以下是学生和家长看到的导师名片预览。"
        />

        {/* Public preview card */}
        <View style={styles.previewCard}>
          <View style={styles.topRow}>
            <Avatar initials="思" tone="sky" size={52} />
            <View style={{ flex: 1 }}>
              <Text style={[Typography.titleL, { color: Colors.ink }]}>陈思琪</Text>
              <Text style={[Typography.bodyS, { color: Colors.textSecondary }]}>
                {draft.school}
              </Text>
              <Text style={[Typography.captionRegular, { color: Colors.textTertiary }]}>
                {draft.major} · {draft.gradYear}
              </Text>
            </View>
            <Tag label={`¥${draft.price30}/30分`} tone="lemon" />
          </View>

          <View style={styles.tagsWrap}>
            {draft.topics.map((t) => (
              <Tag key={t} label={t} tone="page" />
            ))}
          </View>

          <Text style={[Typography.captionRegular, { color: Colors.textSecondary }]}>
            已附材料：{draft.proofFileName}（{draft.eduEmail}）
          </Text>
        </View>

        <View style={styles.agreeRow}>
          <View style={{ flex: 1, gap: 2 }}>
            <Text style={[Typography.bodySSemiBold, { color: Colors.ink }]}>
              同意《导师服务规范》
            </Text>
            <Text style={[Typography.captionRegular, { color: Colors.textSecondary }]}>
              确认本人为在读学生，同意平台 12% 服务费规则并提供真诚客观的校园经验。
            </Text>
          </View>
          <Switch
            value={draft.agreedToTerms}
            onValueChange={(agreedToTerms) => updateVerificationDraft({ agreedToTerms })}
            trackColor={{ false: Colors.line, true: Colors.ink }}
            thumbColor={Colors.white}
          />
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          label="提交审核"
          variant="primaryLArrow"
          fullWidth
          disabled={!draft.agreedToTerms}
          onPress={handleSubmit}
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
  previewCard: {
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    padding: 18,
    gap: 12,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  tagsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  agreeRow: {
    backgroundColor: Colors.white,
    borderRadius: Radii.cardSm,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
});
