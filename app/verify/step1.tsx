import React from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { BookOpen, School } from 'lucide-react-native';
import { Button } from '../../src/components/Button';
import { Chip } from '../../src/components/Chip';
import { NavBar } from '../../src/components/NavBar';
import { ScreenShell } from '../../src/components/ScreenShell';
import { StepHeader } from '../../src/components/StepHeader';
import { useAppStore } from '../../src/store/useAppStore';
import { Colors, Typography } from '../../src/theme/tokens';

const STATUS_OPTIONS = ['在读本科生', '在读研究生', '应届毕业生 (2026)'];
const YEARS = ['2026届', '2027届', '2028届', '2029届'];

// V1 · 1 School and status
export default function VerifyStep1Screen() {
  const router = useRouter();
  const draft = useAppStore((s) => s.verificationDraft);
  const updateVerificationDraft = useAppStore((s) => s.updateVerificationDraft);

  return (
    <ScreenShell edges={['top', 'bottom']}>
      <NavBar title="导师认证" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <StepHeader
          step={1}
          total={5}
          title="院校与就读身份"
          subtitle="告诉我们你目前就读的大学与专业。"
        />

        <View style={styles.field}>
          <Text style={[Typography.bodySSemiBold, { color: Colors.textSecondary }]}>就读学校</Text>
          <View style={styles.inputBox}>
            <School size={18} color={Colors.ink} />
            <TextInput
              value={draft.school}
              onChangeText={(school) => updateVerificationDraft({ school })}
              style={[Typography.bodyM, styles.input]}
              placeholder="输入大学名称"
              placeholderTextColor={Colors.textTertiary}
            />
          </View>
        </View>

        <View style={styles.field}>
          <Text style={[Typography.bodySSemiBold, { color: Colors.textSecondary }]}>所学专业</Text>
          <View style={styles.inputBox}>
            <BookOpen size={18} color={Colors.ink} />
            <TextInput
              value={draft.major}
              onChangeText={(major) => updateVerificationDraft({ major })}
              style={[Typography.bodyM, styles.input]}
              placeholder="例如：经济学"
              placeholderTextColor={Colors.textTertiary}
            />
          </View>
        </View>

        <View style={styles.field}>
          <Text style={[Typography.bodySSemiBold, { color: Colors.textSecondary }]}>当前身份</Text>
          <View style={styles.chipsWrap}>
            {STATUS_OPTIONS.map((st) => (
              <Chip
                key={st}
                label={st}
                selected={draft.status === st}
                surface="white"
                onPress={() => updateVerificationDraft({ status: st })}
              />
            ))}
          </View>
        </View>

        <View style={styles.field}>
          <Text style={[Typography.bodySSemiBold, { color: Colors.textSecondary }]}>
            毕业届数
          </Text>
          <View style={styles.chipsWrap}>
            {YEARS.map((y) => (
              <Chip
                key={y}
                label={y}
                selected={draft.gradYear === y}
                surface="white"
                onPress={() => updateVerificationDraft({ gradYear: y })}
              />
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          label="下一步：擅长话题"
          variant="primaryLArrow"
          fullWidth
          onPress={() => router.push('/verify/step2')}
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
  field: {
    gap: 8,
  },
  inputBox: {
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.white,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  input: {
    flex: 1,
    color: Colors.ink,
    paddingVertical: 0,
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
