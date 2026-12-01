import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Check, FileCheck2, Mail, Upload } from 'lucide-react-native';
import { Button } from '../../src/components/Button';
import { NavBar } from '../../src/components/NavBar';
import { ScreenShell } from '../../src/components/ScreenShell';
import { StepHeader } from '../../src/components/StepHeader';
import { useAppStore } from '../../src/store/useAppStore';
import { Colors, Radii, Typography } from '../../src/theme/tokens';

// V1c · 3 Proof of enrollment
export default function VerifyStep3Screen() {
  const router = useRouter();
  const draft = useAppStore((s) => s.verificationDraft);
  const updateVerificationDraft = useAppStore((s) => s.updateVerificationDraft);

  const cycleMockFile = () => {
    const next =
      draft.proofFileName === 'jhu_2026秋季在读证明.pdf'
        ? '学生证正面照片_2026.jpg'
        : 'jhu_2026秋季在读证明.pdf';
    updateVerificationDraft({ proofFileName: next });
  };

  return (
    <ScreenShell edges={['top', 'bottom']}>
      <NavBar title="导师认证" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <StepHeader
          step={3}
          total={5}
          title="在读证明材料"
          subtitle="仅用于平台人工核验在校生身份，绝不对外展示。"
        />

        <View style={styles.field}>
          <Text style={[Typography.bodySSemiBold, { color: Colors.textSecondary }]}>
            学校 .edu 邮箱
          </Text>
          <View style={styles.inputBox}>
            <Mail size={18} color={Colors.ink} />
            <TextInput
              value={draft.eduEmail}
              onChangeText={(eduEmail) => updateVerificationDraft({ eduEmail })}
              keyboardType="email-address"
              autoCapitalize="none"
              style={[Typography.bodyM, styles.input]}
              placeholder="name@university.edu"
              placeholderTextColor={Colors.textTertiary}
            />
          </View>
        </View>

        <View style={styles.field}>
          <Text style={[Typography.bodySSemiBold, { color: Colors.textSecondary }]}>
            学生证或在读证明文件
          </Text>
          <Pressable onPress={cycleMockFile} style={styles.uploadBox}>
            <View style={styles.uploadIcon}>
              {draft.proofFileName ? (
                <FileCheck2 size={22} color={Colors.ink} />
              ) : (
                <Upload size={22} color={Colors.ink} />
              )}
            </View>
            <View style={{ flex: 1, gap: 2 }}>
              <Text style={[Typography.titleM, { color: Colors.ink }]}>
                {draft.proofFileName || '点击上传文件'}
              </Text>
              <Text style={[Typography.captionRegular, { color: Colors.textSecondary }]}>
                点击更换 · 支持 PDF、PNG 或 JPG
              </Text>
            </View>
            {draft.proofFileName ? (
              <View style={styles.checkBadge}>
                <Check size={14} color={Colors.ink} strokeWidth={3} />
              </View>
            ) : null}
          </Pressable>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          label="下一步：可约时间与定价"
          variant="primaryLArrow"
          fullWidth
          onPress={() => router.push('/verify/step4')}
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
  uploadBox: {
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1.5,
    borderColor: Colors.line,
    borderStyle: 'dashed',
  },
  uploadIcon: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: Colors.mintSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.lemon,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
});
