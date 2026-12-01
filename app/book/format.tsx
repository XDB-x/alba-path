import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Check, Headphones, Sparkles, Video } from 'lucide-react-native';
import { Button } from '../../src/components/Button';
import { NavBar } from '../../src/components/NavBar';
import { ScreenShell } from '../../src/components/ScreenShell';
import { StepHeader } from '../../src/components/StepHeader';
import { useAppStore } from '../../src/store/useAppStore';
import { Colors, Radii, Typography } from '../../src/theme/tokens';

// K4 · 1 Choose a format
export default function BookFormatScreen() {
  const router = useRouter();
  const bookingDraft = useAppStore((s) => s.bookingDraft);
  const mentor = useAppStore((s) => s.mentors.find((m) => m.id === bookingDraft.mentorId) || s.mentors[0]);
  const updateBookingDraft = useAppStore((s) => s.updateBookingDraft);

  const options = [
    {
      format: '30分钟视频' as const,
      title: '30 分钟视频通话',
      desc: '面对面 1对1 交流，适合聊选课、专业选择与校园真实生活。',
      price: mentor?.price30 ?? 268,
      icon: Video,
      tone: Colors.lavenderSoft,
    },
    {
      format: '30分钟语音' as const,
      title: '30 分钟语音通话',
      desc: '纯语音轻松沟通，适合家长连线或快速答疑。',
      price: Math.max(198, (mentor?.price30 ?? 268) - 30),
      icon: Headphones,
      tone: Colors.skySoft,
    },
    {
      format: '60分钟深度咨询' as const,
      title: '60 分钟深度咨询',
      desc: '完整拆解四年修课计划、校园文化、住宿及申请匹配度。',
      price: mentor?.price60 ?? 488,
      icon: Sparkles,
      tone: Colors.mintSoft,
    },
  ];

  return (
    <ScreenShell edges={['top', 'bottom']}>
      <NavBar title="预约 1对1" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <StepHeader
          step={1}
          total={4}
          title="选择咨询形式"
          subtitle={`预约导师：${mentor?.name || '认证导师'} · ${mentor?.school || ''}`}
        />

        {options.map((opt) => {
          const selected = bookingDraft.format === opt.format;
          return (
            <Pressable
              key={opt.format}
              onPress={() => updateBookingDraft({ format: opt.format, price: opt.price })}
              style={[styles.optionCard, selected && styles.optionCardSelected]}
            >
              <View style={[styles.iconBox, { backgroundColor: opt.tone }]}>
                <opt.icon size={20} color={Colors.ink} strokeWidth={2} />
              </View>
              <View style={{ flex: 1, gap: 3 }}>
                <Text style={[Typography.titleM, { color: Colors.ink }]}>{opt.title}</Text>
                <Text style={[Typography.bodyS, { color: Colors.textSecondary }]}>{opt.desc}</Text>
              </View>
              <View style={{ alignItems: 'flex-end', gap: 6 }}>
                <Text style={[Typography.titleL, { color: Colors.ink }]}>¥{opt.price}</Text>
                {selected ? (
                  <View style={styles.checkDot}>
                    <Check size={14} color={Colors.ink} strokeWidth={3} />
                  </View>
                ) : null}
              </View>
            </Pressable>
          );
        })}
      </ScrollView>

      <View style={styles.footer}>
        <Button
          label="下一步：选择时间"
          variant="primaryLArrow"
          fullWidth
          onPress={() => router.push('/book/time')}
        />
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 24,
    gap: 12,
  },
  optionCard: {
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  optionCardSelected: {
    borderColor: Colors.ink,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.lemon,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
});
