import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { AlertCircle } from 'lucide-react-native';
import { Button } from '../../src/components/Button';
import { ScreenShell } from '../../src/components/ScreenShell';
import { Colors, Fonts, Radii, Typography } from '../../src/theme/tokens';

// V4 · Reason given (verification rejected)
export default function VerifyRejectedScreen() {
  const router = useRouter();

  return (
    <ScreenShell edges={['top', 'bottom']}>
      <View style={styles.container}>
        <View style={styles.heroCard}>
          <View style={styles.iconCircle}>
            <AlertCircle size={28} color={Colors.danger} strokeWidth={2.2} />
          </View>
          <Text style={styles.bigDisplay}>暂未通过认证</Text>
          <View style={styles.reasonBox}>
            <Text style={[Typography.captionSemiBold, { color: Colors.danger }]}>
              驳回原因说明
            </Text>
            <Text style={[Typography.bodyS, { color: Colors.ink }]}>
              上传的在读证明截图边缘被裁切，未清晰显示 2026 秋季学期日期。请重新上传完整清晰的在读证明或学生证照片。
            </Text>
          </View>
        </View>

        <View style={styles.actions}>
          <Button
            label="重新上传材料"
            variant="primaryLArrow"
            fullWidth
            onPress={() => router.replace('/verify/step3')}
          />
          <Button
            label="返回首页"
            variant="ghostM"
            fullWidth
            onPress={() => router.replace('/(tabs)/home')}
          />
        </View>
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 24,
    justifyContent: 'space-between',
    gap: 16,
  },
  heroCard: {
    flex: 1,
    backgroundColor: Colors.white,
    borderRadius: Radii.hero,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.dangerSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bigDisplay: {
    fontFamily: Fonts.displayBlack,
    fontSize: 44,
    lineHeight: 44,
    color: Colors.ink,
    textAlign: 'center',
  },
  reasonBox: {
    width: '100%',
    backgroundColor: Colors.dangerSoft,
    borderRadius: 20,
    padding: 16,
    gap: 4,
  },
  actions: {
    gap: 6,
  },
});
