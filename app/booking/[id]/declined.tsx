import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { RefreshCcw } from 'lucide-react-native';
import { Button } from '../../../src/components/Button';
import { ScreenShell } from '../../../src/components/ScreenShell';
import { Colors, Fonts, Radii, Typography } from '../../../src/theme/tokens';

// O8 · Automatic full refund
export default function BookingDeclinedScreen() {
  const router = useRouter();

  return (
    <ScreenShell edges={['top', 'bottom']}>
      <View style={styles.container}>
        <View style={styles.heroCard}>
          <View style={styles.iconCircle}>
            <RefreshCcw size={26} color={Colors.ink} strokeWidth={2.2} />
          </View>
          <Text style={styles.bigDisplay}>已拒绝预约</Text>
          <Text style={[Typography.bodyM, { color: Colors.ink70, textAlign: 'center' }]}>
            已通知学生，系统已自动将 100% 费用原路退回其支付账户。
          </Text>
        </View>

        <Button
          label="返回预约列表"
          variant="primaryLArrow"
          fullWidth
          onPress={() => router.replace('/(tabs)/bookings')}
        />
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
    backgroundColor: Colors.pinkSoft,
    borderRadius: Radii.hero,
    padding: 28,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  iconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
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
});
