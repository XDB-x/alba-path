import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { AlertTriangle } from 'lucide-react-native';
import { Button } from '../../src/components/Button';
import { NavBar } from '../../src/components/NavBar';
import { ScreenShell } from '../../src/components/ScreenShell';
import { Colors, Fonts, Radii, Typography } from '../../src/theme/tokens';

// K8a · Payment failed
export default function PaymentFailedScreen() {
  const router = useRouter();

  return (
    <ScreenShell edges={['top', 'bottom']}>
      <NavBar title="支付结果" leftType="close" />
      <View style={styles.container}>
        <View style={styles.errorCard}>
          <View style={styles.iconCircle}>
            <AlertTriangle size={28} color={Colors.danger} strokeWidth={2.2} />
          </View>
          <Text style={styles.bigDisplay}>未完成扣款</Text>
          <Text style={[Typography.bodyM, { color: Colors.textSecondary, textAlign: 'center' }]}>
            支付授权未能通过，本次未扣除任何费用。你可以重试或更换其他支付方式。
          </Text>
        </View>

        <View style={styles.actions}>
          <Button
            label="重新支付"
            variant="primaryLArrow"
            fullWidth
            onPress={() => router.back()}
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
    paddingBottom: 20,
    justifyContent: 'space-between',
  },
  errorCard: {
    flex: 1,
    backgroundColor: Colors.white,
    borderRadius: Radii.hero,
    padding: 28,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    marginBottom: 20,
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
    fontSize: 48,
    lineHeight: 48,
    color: Colors.ink,
    textAlign: 'center',
  },
  actions: {
    gap: 6,
  },
});
