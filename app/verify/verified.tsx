import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Check } from 'lucide-react-native';
import { Button } from '../../src/components/Button';
import { ScreenShell } from '../../src/components/ScreenShell';
import { Colors, Fonts, Radii, Typography } from '../../src/theme/tokens';

// V5 · Verified
export default function VerifyApprovedScreen() {
  const router = useRouter();

  return (
    <ScreenShell edges={['top', 'bottom']}>
      <View style={styles.container}>
        <View style={styles.heroCard}>
          <View style={styles.checkBadge}>
            <Check size={30} color={Colors.ink} strokeWidth={3} />
          </View>
          <Text style={styles.bigDisplay}>认证已通过</Text>
          <Text style={[Typography.bodyM, { color: Colors.ink70, textAlign: 'center' }]}>
            你的导师认证徽章已点亮！现在可以发布校园笔记、抢答学生求助并承接 1对1 付费预约。
          </Text>
        </View>

        <View style={styles.actions}>
          <Button
            label="进入导师首页"
            variant="primaryLArrow"
            fullWidth
            onPress={() => router.replace('/(tabs)/home')}
          />
          <Button
            label="写下第一篇校园笔记"
            variant="whiteL"
            fullWidth
            onPress={() => router.replace('/post/write-post')}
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
    backgroundColor: Colors.mint,
    borderRadius: Radii.hero,
    padding: 28,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  checkBadge: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: Colors.lemon,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bigDisplay: {
    fontFamily: Fonts.displayBlack,
    fontSize: 54,
    lineHeight: 52,
    color: Colors.ink,
    textAlign: 'center',
  },
  actions: {
    gap: 8,
  },
});
