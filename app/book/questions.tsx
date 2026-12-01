import React from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '../../src/components/Button';
import { Chip } from '../../src/components/Chip';
import { NavBar } from '../../src/components/NavBar';
import { ScreenShell } from '../../src/components/ScreenShell';
import { StepHeader } from '../../src/components/StepHeader';
import { useAppStore } from '../../src/store/useAppStore';
import { Colors, Typography } from '../../src/theme/tokens';

const QUICK_PROMPTS = [
  '大一课业压力',
  '双专业现实吗？',
  '宿舍与食堂推荐',
  '本科科研怎么进组',
  '校园周边安全',
];

// K6 · 3 Write questions
export default function BookQuestionsScreen() {
  const router = useRouter();
  const bookingDraft = useAppStore((s) => s.bookingDraft);
  const updateBookingDraft = useAppStore((s) => s.updateBookingDraft);

  const appendPrompt = (p: string) => {
    const next = bookingDraft.questions
      ? `${bookingDraft.questions}\n• ${p}`
      : `• ${p}`;
    updateBookingDraft({ questions: next });
  };

  return (
    <ScreenShell edges={['top', 'bottom']}>
      <NavBar title="预约 1对1" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <StepHeader
          step={3}
          total={4}
          title="填写你想问的问题"
          subtitle="提前告诉导师你最关心的重点，让通话效率翻倍。"
        />

        <TextInput
          value={bookingDraft.questions}
          onChangeText={(questions) => updateBookingDraft({ questions })}
          multiline
          placeholder="列出 2–3 个最想请教的问题..."
          placeholderTextColor={Colors.textTertiary}
          style={[Typography.bodyM, styles.textArea]}
        />

        <View style={{ gap: 8 }}>
          <Text style={[Typography.bodySSemiBold, { color: Colors.textSecondary }]}>
            点击快速添加常见问题
          </Text>
          <View style={styles.chipsWrap}>
            {QUICK_PROMPTS.map((p) => (
              <Chip key={p} label={`+ ${p}`} surface="white" onPress={() => appendPrompt(p)} />
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          label="下一步：确认并支付"
          variant="primaryLArrow"
          fullWidth
          onPress={() => router.push('/book/confirm')}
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
  textArea: {
    minHeight: 150,
    borderRadius: 24,
    backgroundColor: Colors.white,
    padding: 18,
    textAlignVertical: 'top',
    color: Colors.ink,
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
