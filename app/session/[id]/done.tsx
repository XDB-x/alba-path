import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Check } from 'lucide-react-native';
import { Button } from '../../../src/components/Button';
import { ScreenShell } from '../../../src/components/ScreenShell';
import { Colors, Fonts, Radii, Typography } from '../../../src/theme/tokens';

// O4e · Done
export default function SessionDoneScreen() {
  const router = useRouter();

  return (
    <ScreenShell edges={['top', 'bottom']}>
      <View style={styles.container}>
        <View style={styles.heroCard}>
          <View style={styles.checkBadge}>
            <Check size={28} color={Colors.ink} strokeWidth={2.8} />
          </View>
          <Text style={styles.bigDisplay}>感谢你的评价</Text>
          <Text style={[Typography.bodyM, { color: Colors.ink70, textAlign: 'center' }]}>
            你的真实反馈能帮助更多学生和家长找到靠谱的在校学长学姐。
          </Text>
        </View>

        <View style={styles.actions}>
          <Button
            label="查看我的预约"
            variant="primaryLArrow"
            fullWidth
            onPress={() => router.replace('/(tabs)/bookings')}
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
    backgroundColor: Colors.lemon,
    borderRadius: Radii.hero,
    padding: 28,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  checkBadge: {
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
    gap: 6,
  },
});
