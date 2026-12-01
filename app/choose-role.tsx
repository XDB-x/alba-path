import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowUpRight, Info } from 'lucide-react-native';
import { NavBar } from '../src/components/NavBar';
import { ScreenShell } from '../src/components/ScreenShell';
import { useAppStore } from '../src/store/useAppStore';
import { Colors, Radii, Typography } from '../src/theme/tokens';

// A3 · Choose a role
export default function ChooseRoleScreen() {
  const router = useRouter();
  const setRole = useAppStore((s) => s.setRole);

  const handleConsumer = () => {
    setRole('consumer');
    router.replace('/(tabs)/home');
  };

  const handleMentor = () => {
    setRole('mentor');
    router.push('/mentor-guide');
  };

  return (
    <ScreenShell edges={['top', 'bottom']}>
      <NavBar title="选择身份" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.titleBlock}>
          <Text style={[Typography.displayL, { color: Colors.ink }]}>
            你想如何使用 Alba Path？
          </Text>
          <Text style={[Typography.bodyM, { color: Colors.textSecondary }]}>
            之后随时可以在「我的」里切换身份。
          </Text>
        </View>

        {/* Consumer card */}
        <Pressable
          onPress={handleConsumer}
          style={({ pressed }) => [
            styles.roleCard,
            { backgroundColor: Colors.lavender },
            pressed && styles.pressed,
          ]}
        >
          <View style={styles.artSphereApricot} />
          <View style={styles.artDonutLemon} />
          <View style={styles.artPillPink} />

          <View style={styles.goCircle}>
            <ArrowUpRight size={20} color={Colors.white} strokeWidth={2} />
          </View>
          <View style={styles.cardCopy}>
            <Text style={[Typography.displayL, { color: Colors.ink }]}>我要找人咨询</Text>
            <Text style={[Typography.bodyS, { color: Colors.ink70 }]}>
              面向学生与家长：发布求助问题，预约在读学长 1对1 答疑。
            </Text>
          </View>
        </Pressable>

        {/* Mentor card */}
        <Pressable
          onPress={handleMentor}
          style={({ pressed }) => [
            styles.roleCard,
            { backgroundColor: Colors.apricot },
            pressed && styles.pressed,
          ]}
        >
          <View style={styles.artCylSky} />
          <View style={styles.artCubeMint} />
          <View style={styles.artSphereLav} />

          <View style={styles.goCircle}>
            <ArrowUpRight size={20} color={Colors.white} strokeWidth={2} />
          </View>
          <View style={styles.cardCopy}>
            <Text style={[Typography.displayL, { color: Colors.ink }]}>我是认证导师</Text>
            <Text style={[Typography.bodyS, { color: Colors.ink70 }]}>
              面向在读大学生：分享真实校园经验，接单赚取咨询收益。
            </Text>
          </View>
        </Pressable>

        <View style={{ flex: 1, minHeight: 12 }} />

        {/* Browse without an account notice */}
        <View style={styles.noticeCard}>
          <View style={styles.noticeIcon}>
            <Info size={17} color={Colors.ink} strokeWidth={2} />
          </View>
          <View style={styles.noticeCopy}>
            <Text style={[Typography.bodySSemiBold, { color: Colors.ink }]}>
              免登录自由浏览
            </Text>
            <Text style={[Typography.bodyS, { color: Colors.ink70 }]}>
              仅在发帖、预约、关注、评论或发私信时才需要登录账号。
            </Text>
          </View>
        </View>
      </ScrollView>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 16,
    gap: 14,
  },
  titleBlock: {
    paddingHorizontal: 4,
    gap: 6,
  },
  roleCard: {
    height: 212,
    borderRadius: Radii.hero,
    padding: 20,
    justifyContent: 'space-between',
    overflow: 'hidden',
  },
  goCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardCopy: {
    width: '74%',
    gap: 4,
  },
  artSphereApricot: {
    position: 'absolute',
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: Colors.apricot,
    right: 26,
    top: 18,
  },
  artDonutLemon: {
    position: 'absolute',
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 16,
    borderColor: Colors.lemon,
    right: 76,
    top: 46,
  },
  artPillPink: {
    position: 'absolute',
    width: 58,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.pink,
    right: 12,
    top: 96,
    transform: [{ rotate: '30deg' }],
  },
  artCylSky: {
    position: 'absolute',
    width: 84,
    height: 84,
    borderRadius: 26,
    backgroundColor: Colors.sky,
    right: 22,
    top: 18,
  },
  artCubeMint: {
    position: 'absolute',
    width: 58,
    height: 58,
    borderRadius: 16,
    backgroundColor: Colors.mint,
    right: 78,
    top: 62,
    transform: [{ rotate: '-12deg' }],
  },
  artSphereLav: {
    position: 'absolute',
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: Colors.lavender,
    right: 18,
    top: 106,
  },
  noticeCard: {
    backgroundColor: Colors.white,
    borderRadius: Radii.notice,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  noticeIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.page,
    alignItems: 'center',
    justifyContent: 'center',
  },
  noticeCopy: {
    flex: 1,
    gap: 2,
  },
  pressed: {
    opacity: 0.92,
    transform: [{ scale: 0.99 }],
  },
});
