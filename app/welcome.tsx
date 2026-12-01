import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Bird, BookOpen, Check, GraduationCap, House } from 'lucide-react-native';
import { Avatar } from '../src/components/Avatar';
import { Button } from '../src/components/Button';
import { ScreenShell } from '../src/components/ScreenShell';
import { Tag } from '../src/components/Tag';
import { Colors, Radii, Typography } from '../src/theme/tokens';

// A2 · Welcome
export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <ScreenShell edges={['top', 'bottom']}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Brand header */}
        <View style={styles.headerRow}>
          <View style={styles.logoRow}>
            <View style={styles.logoCircle}>
              <Bird size={19} color={Colors.white} strokeWidth={2} />
            </View>
            <Text style={[Typography.titleL, { color: Colors.ink }]}>Alba Path</Text>
          </View>
          <Tag label="面向学生与家长" tone="white" />
        </View>

        {/* Lavender hero art card */}
        <View style={styles.heroCard}>
          <View style={styles.heroArchApricot} />
          <View style={styles.heroSpherePink} />
          <View style={styles.heroCylSky} />
          <View style={styles.heroDonutMint} />
          <View style={styles.heroSphereLemon} />

          <View style={styles.heroChipsRow}>
            <View style={styles.glassPill}>
              <BookOpen size={14} color={Colors.ink} strokeWidth={2} />
              <Text style={[Typography.captionMedium, { color: Colors.ink }]}>课业压力</Text>
            </View>
            <View style={styles.glassPill}>
              <House size={14} color={Colors.ink} strokeWidth={2} />
              <Text style={[Typography.captionMedium, { color: Colors.ink }]}>宿舍生活</Text>
            </View>
          </View>
        </View>

        {/* Headline */}
        <View style={styles.headline}>
          <View style={styles.inlineRow}>
            <Text style={styles.heroText}>做选择前</Text>
            <View style={styles.badge1on1}>
              <GraduationCap size={15} color={Colors.white} strokeWidth={2} />
              <Text style={[Typography.bodySSemiBold, { color: Colors.white }]}>1对1</Text>
            </View>
          </View>
          <View style={styles.inlineRow}>
            <Text style={styles.heroText}>先听真实校园</Text>
            <View style={styles.checkBadge}>
              <Check size={18} color={Colors.ink} strokeWidth={2.8} />
            </View>
          </View>
        </View>

        <Text style={[Typography.bodyM, { color: Colors.textSecondary }]}>
          与经认证的在读学长学姐 1对1 交流，深入了解选课、专业与真实日常。
        </Text>

        {/* Two feature cards */}
        <View style={styles.cardsRow}>
          <View style={styles.featureCard}>
            <View style={styles.smallCheck}>
              <Check size={16} color={Colors.ink} strokeWidth={2.6} />
            </View>
            <View style={styles.featureText}>
              <Text style={[Typography.bodySSemiBold, { color: Colors.ink }]}>
                在读实名认证
              </Text>
              <Text style={[Typography.captionRegular, { color: Colors.textSecondary }]}>
                每位导师均通过学校邮箱与在读证明审核。
              </Text>
            </View>
          </View>

          <View style={styles.featureCard}>
            <View style={styles.avatarPair}>
              <Avatar initials="林" tone="apricot" size={28} ring />
              <Avatar initials="家" tone="pink" size={28} ring style={{ marginLeft: -8 }} />
            </View>
            <View style={styles.featureText}>
              <Text style={[Typography.bodySSemiBold, { color: Colors.ink }]}>
                学生与家长通用
              </Text>
              <Text style={[Typography.captionRegular, { color: Colors.textSecondary }]}>
                同一账号支持独自参与或家长共同连线。
              </Text>
            </View>
          </View>
        </View>

        <View style={{ flex: 1, minHeight: 16 }} />

        <Button
          label="立即开始"
          variant="primaryLArrow"
          fullWidth
          onPress={() => router.push('/choose-role')}
        />

        <View style={styles.loginRow}>
          <Text style={[Typography.bodyS, { color: Colors.textSecondary }]}>
            已有账号？
          </Text>
          <Pressable onPress={() => router.push('/login')}>
            <Text style={[Typography.bodySSemiBold, { color: Colors.ink }]}>去登录</Text>
          </Pressable>
        </View>
      </ScrollView>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 6,
    paddingBottom: 16,
    gap: 14,
  },
  headerRow: {
    height: 40,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logoCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: Colors.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroCard: {
    height: 196,
    borderRadius: Radii.hero,
    backgroundColor: Colors.lavender,
    overflow: 'hidden',
    padding: 16,
  },
  heroChipsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  glassPill: {
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.white45,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  heroArchApricot: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderTopLeftRadius: 60,
    borderTopRightRadius: 60,
    backgroundColor: Colors.apricot,
    left: 20,
    bottom: -16,
  },
  heroSpherePink: {
    position: 'absolute',
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.pink,
    left: 52,
    bottom: -10,
  },
  heroCylSky: {
    position: 'absolute',
    width: 92,
    height: 92,
    borderRadius: 28,
    backgroundColor: Colors.sky,
    left: 158,
    bottom: -14,
  },
  heroDonutMint: {
    position: 'absolute',
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 20,
    borderColor: Colors.mint,
    left: 166,
    top: 40,
  },
  heroSphereLemon: {
    position: 'absolute',
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.lemon,
    right: 26,
    top: 66,
  },
  headline: {
    gap: 2,
  },
  inlineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  heroText: {
    ...Typography.displayHero,
    color: Colors.ink,
    fontSize: 40,
    lineHeight: 42,
  },
  badge1on1: {
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.ink,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  checkBadge: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: Colors.lemon,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  featureCard: {
    flex: 1,
    minHeight: 124,
    backgroundColor: Colors.white,
    borderRadius: Radii.cardSm,
    padding: 14,
    justifyContent: 'space-between',
    gap: 12,
  },
  smallCheck: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.lemon,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarPair: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  featureText: {
    gap: 2,
  },
  loginRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 4,
  },
});
