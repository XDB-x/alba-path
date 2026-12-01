import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Check } from 'lucide-react-native';
import { Button } from '../../src/components/Button';
import { ScreenShell } from '../../src/components/ScreenShell';
import { Colors, Fonts, Radii, Typography } from '../../src/theme/tokens';

// E5 · Request published
export default function RequestPublishedScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  return (
    <ScreenShell edges={['top', 'bottom']}>
      <View style={styles.container}>
        <View style={styles.heroCard}>
          <View style={styles.checkBadge}>
            <Check size={28} color={Colors.ink} strokeWidth={2.8} />
          </View>
          <Text style={styles.bigDisplay}>求助已发布</Text>
          <Text style={[Typography.bodyM, { color: Colors.ink70, textAlign: 'center' }]}>
            已为你推送给目标院校的认证学长学姐，通常 2 小时内就会收到首批接单回复。
          </Text>
        </View>

        <View style={styles.actions}>
          <Button
            label="查看我的求助"
            variant="primaryLArrow"
            fullWidth
            onPress={() => router.replace(`/request/${id || 'req1'}` as any)}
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
  },
  heroCard: {
    flex: 1,
    backgroundColor: Colors.mint,
    borderRadius: Radii.hero,
    padding: 28,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    marginBottom: 20,
  },
  checkBadge: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.lemon,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bigDisplay: {
    fontFamily: Fonts.displayBlack,
    fontSize: 52,
    lineHeight: 52,
    color: Colors.ink,
    textAlign: 'center',
  },
  actions: {
    gap: 6,
  },
});
