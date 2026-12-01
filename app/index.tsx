import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ArrowRight, Bird, Check, GraduationCap } from 'lucide-react-native';
import { ScreenShell } from '../src/components/ScreenShell';
import { Colors, Fonts, Typography } from '../src/theme/tokens';

// A0 · Launch
export default function LaunchScreen() {
  const router = useRouter();

  return (
    <ScreenShell backgroundColor={Colors.posterViolet} edges={['top', 'bottom']}>
      <StatusBar style="light" />
      <Pressable style={styles.container} onPress={() => router.push('/welcome')}>
        {/* Ambient pastel blobs */}
        <View style={styles.blobPink} />
        <View style={styles.blobSky} />
        <View style={styles.blobApricot} />

        {/* Top brand bar */}
        <View style={styles.topRow}>
          <View style={styles.logoBadge}>
            <Bird size={20} color={Colors.lemon} strokeWidth={2.2} />
          </View>
          <Text style={[Typography.titleL, { color: Colors.white }]}>Alba Path</Text>
          <View style={{ flex: 1 }} />
          <View style={styles.pillGlass}>
            <Text style={[Typography.captionSemiBold, { color: Colors.white }]}>
              校园 1对1
            </Text>
          </View>
        </View>

        {/* Center poster art */}
        <View style={styles.posterBody}>
          <View style={styles.floatingChipsRow}>
            <View style={[styles.floatChip, { backgroundColor: Colors.mint, transform: [{ rotate: '6deg' }] }]}>
              <Text style={[Typography.bodySSemiBold, { color: Colors.ink }]}>课业压力</Text>
            </View>
            <View style={[styles.floatChip, { backgroundColor: Colors.pink, transform: [{ rotate: '-8deg' }] }]}>
              <Text style={[Typography.bodySSemiBold, { color: Colors.ink }]}>宿舍生活</Text>
            </View>
          </View>

          <View style={styles.headlineBlock}>
            <Text style={styles.posterText}>做决定前</Text>
            <View style={styles.posterInlineRow}>
              <Text style={styles.posterText}>先看真实</Text>
              <View style={styles.lemonPill}>
                <GraduationCap size={18} color={Colors.ink} strokeWidth={2.2} />
                <Text style={[Typography.bodySSemiBold, { color: Colors.ink }]}>1对1</Text>
              </View>
            </View>
            <View style={styles.posterInlineRow}>
              <Text style={styles.posterText}>大学校园</Text>
              <View style={styles.verifiedCircle}>
                <Check size={20} color={Colors.ink} strokeWidth={2.8} />
              </View>
            </View>
          </View>

          <View style={styles.floatingChipsRowBottom}>
            <View style={[styles.floatChip, { backgroundColor: Colors.apricot, transform: [{ rotate: '-5deg' }] }]}>
              <Text style={[Typography.bodySSemiBold, { color: Colors.ink }]}>在读学长姐</Text>
            </View>
            <View style={[styles.floatChip, { backgroundColor: Colors.sky, transform: [{ rotate: '7deg' }] }]}>
              <Text style={[Typography.bodySSemiBold, { color: Colors.ink }]}>.edu 认证</Text>
            </View>
          </View>
        </View>

        {/* Bottom tap CTA */}
        <View style={styles.bottomCta}>
          <View style={styles.tapBar}>
            <Text style={[Typography.buttonL, { color: Colors.white, flex: 1 }]}>
              点击进入 Alba Path
            </Text>
            <View style={styles.arrowCircle}>
              <ArrowRight size={20} color={Colors.ink} strokeWidth={2.2} />
            </View>
          </View>
        </View>
      </Pressable>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 20,
    justifyContent: 'space-between',
    overflow: 'hidden',
  },
  blobPink: {
    position: 'absolute',
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: Colors.pink,
    opacity: 0.45,
    top: -80,
    right: -80,
  },
  blobSky: {
    position: 'absolute',
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: Colors.sky,
    opacity: 0.4,
    top: 220,
    left: -120,
  },
  blobApricot: {
    position: 'absolute',
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: Colors.apricot,
    opacity: 0.45,
    bottom: -60,
    right: -70,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logoBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillGlass: {
    height: 28,
    paddingHorizontal: 12,
    borderRadius: 14,
    backgroundColor: Colors.white25,
    alignItems: 'center',
    justifyContent: 'center',
  },
  posterBody: {
    gap: 24,
  },
  floatingChipsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 4,
  },
  floatingChipsRowBottom: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  floatChip: {
    height: 40,
    paddingHorizontal: 16,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headlineBlock: {
    gap: 2,
  },
  posterInlineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  posterText: {
    fontFamily: Fonts.displayBlack,
    fontSize: 66,
    lineHeight: 64,
    color: Colors.white,
    letterSpacing: -0.5,
  },
  lemonPill: {
    height: 36,
    paddingHorizontal: 14,
    borderRadius: 18,
    backgroundColor: Colors.lemon,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  verifiedCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: Colors.lemon,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomCta: {
    paddingTop: 12,
  },
  tapBar: {
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.ink,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 24,
    paddingRight: 6,
  },
  arrowCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.lemon,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
