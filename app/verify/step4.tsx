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

const DAYS = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];
const PRICES = [198, 248, 268, 298, 368];

// V1d · 4 Availability and price
export default function VerifyStep4Screen() {
  const router = useRouter();
  const draft = useAppStore((s) => s.verificationDraft);
  const updateVerificationDraft = useAppStore((s) => s.updateVerificationDraft);

  const toggleDay = (d: string) => {
    const exists = draft.availabilityDays.includes(d);
    updateVerificationDraft({
      availabilityDays: exists
        ? draft.availabilityDays.filter((x) => x !== d)
        : [...draft.availabilityDays, d],
    });
  };

  return (
    <ScreenShell edges={['top', 'bottom']}>
      <NavBar title="导师认证" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <StepHeader
          step={4}
          total={5}
          title="可约时间与定价"
          subtitle="之后随时可以在个人中心调整每周排期和单次定价。"
        />

        <View style={styles.card}>
          <Text style={[Typography.titleM, { color: Colors.ink }]}>每周常规可约日期</Text>
          <View style={styles.chipsWrap}>
            {DAYS.map((d) => (
              <Chip
                key={d}
                label={d}
                selected={draft.availabilityDays.includes(d)}
                surface="page"
                onPress={() => toggleDay(d)}
              />
            ))}
          </View>
        </View>

        <View style={styles.card}>
          <Text style={[Typography.titleM, { color: Colors.ink }]}>30 分钟咨询定价</Text>
          <View style={styles.chipsWrap}>
            {PRICES.map((p) => (
              <Chip
                key={p}
                label={`¥${p}`}
                selected={draft.price30 === p}
                surface="page"
                onPress={() => updateVerificationDraft({ price30: p })}
              />
            ))}
          </View>
          <View style={styles.payoutStrip}>
            <Text style={[Typography.bodySSemiBold, { color: Colors.ink }]}>
              每次咨询你实得 ¥{(draft.price30 * 0.88).toFixed(2)}（88%）
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          label="下一步：预览并提交"
          variant="primaryLArrow"
          fullWidth
          onPress={() => router.push('/verify/step5')}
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
    gap: 12,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  payoutStrip: {
    backgroundColor: Colors.mintSoft,
    borderRadius: 16,
    padding: 12,
  },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
});
