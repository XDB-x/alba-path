import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Check, FileCheck2, MailCheck, ShieldCheck } from 'lucide-react-native';
import { NavBar } from '../../../src/components/NavBar';
import { ScreenShell } from '../../../src/components/ScreenShell';
import { useAppStore } from '../../../src/store/useAppStore';
import { Colors, Radii, Typography } from '../../../src/theme/tokens';

// K1a · Verification details
export default function VerificationDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const mentor = useAppStore((s) => s.mentors.find((m) => m.id === id) || s.mentors[0]);

  if (!mentor) return null;

  const checks = [
    {
      icon: MailCheck,
      title: '学校 .edu 邮箱已验证',
      desc: `已确认属于 ${mentor.school} 的有效在校邮箱。`,
    },
    {
      icon: FileCheck2,
      title: '在读证明审核通过',
      desc: `Alba Path 审核团队已人工核验：${mentor.verifiedMethod}。`,
    },
    {
      icon: ShieldCheck,
      title: '隐私安全保护',
      desc: '所有学籍证件仅用于内部核验，对外仅展示昵称、学校、专业和年级。',
    },
  ];

  return (
    <ScreenShell edges={['top', 'bottom']}>
      <NavBar title="认证详情" leftType="close" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.heroCard}>
          <View style={styles.checkBadge}>
            <Check size={24} color={Colors.ink} strokeWidth={2.8} />
          </View>
          <Text style={[Typography.headingM, { color: Colors.ink }]}>
            {mentor.name} 已通过认证
          </Text>
          <Text style={[Typography.bodyS, { color: Colors.ink70, textAlign: 'center' }]}>
            {mentor.school} · {mentor.major}（{mentor.verifiedDate}）
          </Text>
        </View>

        {checks.map((c) => (
          <View key={c.title} style={styles.itemCard}>
            <View style={styles.itemIcon}>
              <c.icon size={19} color={Colors.ink} strokeWidth={2} />
            </View>
            <View style={{ flex: 1, gap: 2 }}>
              <Text style={[Typography.titleM, { color: Colors.ink }]}>{c.title}</Text>
              <Text style={[Typography.bodyS, { color: Colors.textSecondary }]}>{c.desc}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 24,
    gap: 12,
  },
  heroCard: {
    backgroundColor: Colors.mint,
    borderRadius: Radii.hero,
    padding: 24,
    alignItems: 'center',
    gap: 8,
  },
  checkBadge: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: Colors.lemon,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemCard: {
    backgroundColor: Colors.white,
    borderRadius: Radii.cardSm,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  itemIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.page,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
