import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Clock } from 'lucide-react-native';
import { Button } from '../../src/components/Button';
import { ScreenShell } from '../../src/components/ScreenShell';
import { useAppStore } from '../../src/store/useAppStore';
import { Colors, Fonts, Radii, Typography } from '../../src/theme/tokens';

// V2 · Submitted for review
export default function VerifySubmittedScreen() {
  const router = useRouter();
  const setVerificationStatus = useAppStore((s) => s.setVerificationStatus);

  return (
    <ScreenShell edges={['top', 'bottom']}>
      <View style={styles.container}>
        <View style={styles.heroCard}>
          <View style={styles.iconCircle}>
            <Clock size={28} color={Colors.ink} strokeWidth={2.2} />
          </View>
          <Text style={styles.bigDisplay}>已提交人工审核</Text>
          <Text style={[Typography.bodyM, { color: Colors.ink70, textAlign: 'center' }]}>
            我们通常在 24 小时内完成在读证明审核，通过后将第一时间为你点亮认证徽章。
          </Text>
        </View>

        <View style={styles.actions}>
          <Button
            label="返回首页"
            variant="primaryLArrow"
            fullWidth
            onPress={() => router.replace('/(tabs)/home')}
          />
          <View style={styles.demoRow}>
            <Button
              label="预览：审核通过 (V5)"
              variant="tonalM"
              style={{ flex: 1 }}
              onPress={() => {
                setVerificationStatus('verified');
                router.replace('/verify/verified');
              }}
            />
            <Button
              label="预览：审核驳回 (V4)"
              variant="dangerM"
              style={{ flex: 1 }}
              onPress={() => {
                setVerificationStatus('rejected');
                router.replace('/verify/rejected');
              }}
            />
          </View>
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
    backgroundColor: Colors.apricotSoft,
    borderRadius: Radii.hero,
    padding: 28,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bigDisplay: {
    fontFamily: Fonts.displayBlack,
    fontSize: 50,
    lineHeight: 50,
    color: Colors.ink,
    textAlign: 'center',
  },
  actions: {
    gap: 10,
  },
  demoRow: {
    flexDirection: 'row',
    gap: 8,
  },
});
