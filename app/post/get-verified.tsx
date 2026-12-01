import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ShieldCheck } from 'lucide-react-native';
import { Button } from '../../src/components/Button';
import { NavBar } from '../../src/components/NavBar';
import { ScreenShell } from '../../src/components/ScreenShell';
import { Colors, Fonts, Radii, Typography } from '../../src/theme/tokens';

// E7 · Get verified first
export default function GetVerifiedFirstScreen() {
  const router = useRouter();

  return (
    <ScreenShell edges={['top', 'bottom']}>
      <NavBar title="导师认证" leftType="close" />
      <View style={styles.container}>
        <View style={styles.heroCard}>
          <View style={styles.iconBadge}>
            <ShieldCheck size={30} color={Colors.ink} strokeWidth={2.2} />
          </View>
          <Text style={styles.bigDisplay}>请先完成在读认证</Text>
          <Text style={[Typography.bodyM, { color: Colors.ink70, textAlign: 'center' }]}>
            发布学长笔记、抢答学生求助或承接付费 1对1 预约前，需先完成在校生身份验证。
          </Text>
        </View>

        <View style={styles.actions}>
          <Button
            label="立即去认证"
            variant="primaryLArrow"
            fullWidth
            onPress={() => router.replace('/verify/step1')}
          />
          <Button
            label="暂不认证"
            variant="ghostM"
            fullWidth
            onPress={() => router.back()}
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
  heroCard: {
    flex: 1,
    backgroundColor: Colors.sky,
    borderRadius: Radii.hero,
    padding: 28,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    marginBottom: 20,
  },
  iconBadge: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.lemon,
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
