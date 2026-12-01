import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Banknote, Eye, Wallet } from 'lucide-react-native';
import { Button } from '../src/components/Button';
import { NavBar } from '../src/components/NavBar';
import { ScreenShell } from '../src/components/ScreenShell';
import { useAppStore } from '../src/store/useAppStore';
import { Colors, Radii, Typography } from '../src/theme/tokens';

// A4 · Mentor guide
export default function MentorGuideScreen() {
  const router = useRouter();
  const setRole = useAppStore((s) => s.setRole);
  const setVerificationStatus = useAppStore((s) => s.setVerificationStatus);

  const handleStartVerification = () => {
    setRole('mentor');
    router.push('/verify/step1');
  };

  const handleExploreFirst = () => {
    setRole('mentor');
    setVerificationStatus('none');
    router.replace('/(tabs)/home');
  };

  return (
    <ScreenShell edges={['top', 'bottom']}>
      <NavBar title="导师须知" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.titleBlock}>
          <Text style={[Typography.displayL, { color: Colors.ink }]}>开始前先了解</Text>
          <Text style={[Typography.bodyM, { color: Colors.textSecondary }]}>
            每位认证导师需要知道的三件事。
          </Text>
        </View>

        {/* 88% Mint card */}
        <View style={styles.mintCard}>
          <View style={styles.mintTopRow}>
            <Text style={[Typography.numberXL, { color: Colors.ink }]}>88%</Text>
            <View style={{ flex: 1, paddingBottom: 14 }}>
              <Text style={[Typography.bodySSemiBold, { color: Colors.ink }]}>归你所有</Text>
            </View>
            <View style={styles.iconCircleWhite}>
              <Banknote size={20} color={Colors.ink} strokeWidth={2} />
            </View>
          </View>
          <View style={{ gap: 2 }}>
            <Text style={[Typography.titleM, { color: Colors.ink }]}>自主定价与分成</Text>
            <Text style={[Typography.bodyS, { color: Colors.ink70 }]}>
              每次咨询价格由你自主设定，平台收取 12% 服务费，88% 归你所有。
            </Text>
          </View>
        </View>

        {/* Two white cards */}
        <View style={styles.twoCol}>
          <View style={styles.infoCard}>
            <View style={[styles.smallCircle, { backgroundColor: Colors.apricot }]}>
              <Wallet size={19} color={Colors.ink} strokeWidth={2} />
            </View>
            <View style={{ gap: 2 }}>
              <Text style={[Typography.titleM, { color: Colors.ink }]}>结算与提现</Text>
              <Text style={[Typography.bodyS, { color: Colors.textSecondary }]}>
                每次通话结束后收益自动入账，随时可在「我的 › 收益账单」提现。
              </Text>
            </View>
          </View>

          <View style={styles.infoCard}>
            <View style={[styles.smallCircle, { backgroundColor: Colors.sky }]}>
              <Eye size={19} color={Colors.ink} strokeWidth={2} />
            </View>
            <View style={{ gap: 2 }}>
              <Text style={[Typography.titleM, { color: Colors.ink }]}>
                隐私展示规则
              </Text>
              <Text style={[Typography.bodyS, { color: Colors.textSecondary }]}>
                主页仅展示昵称、学校、专业和年级，绝不公开你的真实证件或联系方式。
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <Button
          label="开始在读认证"
          variant="primaryLArrow"
          fullWidth
          onPress={handleStartVerification}
        />
        <Button
          label="先逛逛看"
          variant="ghostM"
          fullWidth
          onPress={handleExploreFirst}
        />
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    gap: 12,
  },
  titleBlock: {
    paddingHorizontal: 4,
    gap: 6,
  },
  mintCard: {
    backgroundColor: Colors.mint,
    borderRadius: Radii.card,
    padding: 20,
    gap: 8,
  },
  mintTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
  },
  iconCircleWhite: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.white60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  twoCol: {
    flexDirection: 'row',
    gap: 10,
  },
  infoCard: {
    flex: 1,
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    padding: 16,
    gap: 10,
  },
  smallCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomBar: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 8,
    gap: 2,
  },
});
