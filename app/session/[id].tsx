import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import {
  FileText,
  Mic,
  MicOff,
  PhoneOff,
  Video,
  VideoOff,
  Volume2,
} from 'lucide-react-native';
import { Avatar } from '../../src/components/Avatar';
import { ScreenShell } from '../../src/components/ScreenShell';
import { Tag } from '../../src/components/Tag';
import { useAppStore } from '../../src/store/useAppStore';
import { Colors, Fonts, Radii, Typography } from '../../src/theme/tokens';

// O3 · In session & O3m · In session (mentor)
export default function InSessionScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const role = useAppStore((s) => s.role);
  const booking = useAppStore((s) => s.bookings.find((b) => b.id === id) || s.bookings[0]);
  const mentor = useAppStore((s) => s.mentors.find((m) => m.id === booking?.mentorId));
  const endSession = useAppStore((s) => s.endSession);

  const [seconds, setSeconds] = useState(12 * 60 + 48); // 12:48 matching design
  const [muted, setMuted] = useState(false);
  const [camOff, setCamOff] = useState(false);
  const [showQuestions, setShowQuestions] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  const mm = String(Math.floor(seconds / 60)).padStart(2, '0');
  const ss = String(seconds % 60).padStart(2, '0');

  const isMentor = role === 'mentor';
  const peerName = isMentor ? booking?.studentName || '林子轩' : mentor?.name || '陈思琪';
  const peerInitials = isMentor ? booking?.studentInitials || '林' : mentor?.initials || '思';
  const peerTone = isMentor ? booking?.studentTone || 'apricot' : mentor?.avatarTone || 'sky';

  const handleEndCall = () => {
    if (booking) endSession(booking.id);
    if (isMentor) {
      router.replace(`/session/${booking?.id || 'bk1'}/summary` as any);
    } else {
      router.replace(`/session/${booking?.id || 'bk1'}/after` as any);
    }
  };

  return (
    <ScreenShell backgroundColor={Colors.darkBg} edges={['top', 'bottom']}>
      <StatusBar style="light" />
      <View style={styles.container}>
        {/* Top bar */}
        <View style={styles.topRow}>
          <View style={styles.liveBadge}>
            <View style={styles.liveDot} />
            <Text style={[Typography.captionSemiBold, { color: Colors.white }]}>通话中</Text>
          </View>
          <Tag label={booking?.format || '30分钟视频'} tone="lemon" />
        </View>

        {/* Center stage */}
        <View style={styles.stage}>
          <Text style={styles.timer}>{mm}:{ss}</Text>
          <View style={styles.avatarRing}>
            <Avatar initials={peerInitials} tone={peerTone} size={64} />
          </View>
          <Text style={[Typography.headingM, { color: Colors.white }]}>{peerName}</Text>
          <Text style={[Typography.bodyS, { color: Colors.white60 }]}>
            {isMentor ? '学生 · 已连线' : `${mentor?.school || 'JHU'} · 认证导师`}
          </Text>

          {showQuestions && booking?.questions ? (
            <View style={styles.questionsDrawer}>
              <Text style={[Typography.captionSemiBold, { color: Colors.lemon }]}>
                本次咨询问题清单
              </Text>
              <Text style={[Typography.bodyS, { color: Colors.white }]}>
                {booking.questions}
              </Text>
            </View>
          ) : null}
        </View>

        {/* Bottom controls */}
        <View style={styles.controlsBar}>
          <Pressable
            onPress={() => setMuted((v) => !v)}
            style={[styles.ctrlBtn, muted && styles.ctrlBtnActive]}
          >
            {muted ? (
              <MicOff size={22} color={Colors.ink} />
            ) : (
              <Mic size={22} color={Colors.white} />
            )}
          </Pressable>

          <Pressable
            onPress={() => setCamOff((v) => !v)}
            style={[styles.ctrlBtn, camOff && styles.ctrlBtnActive]}
          >
            {camOff ? (
              <VideoOff size={22} color={Colors.ink} />
            ) : (
              <Video size={22} color={Colors.white} />
            )}
          </Pressable>

          <Pressable
            onPress={() => setShowQuestions((v) => !v)}
            style={[styles.ctrlBtn, showQuestions && styles.ctrlBtnActive]}
          >
            <FileText size={22} color={showQuestions ? Colors.ink : Colors.white} />
          </Pressable>

          <Pressable style={styles.ctrlBtn}>
            <Volume2 size={22} color={Colors.white} />
          </Pressable>

          <Pressable onPress={handleEndCall} style={styles.endBtn}>
            <PhoneOff size={22} color={Colors.white} />
          </Pressable>
        </View>
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 16,
    justifyContent: 'space-between',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  liveBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Colors.white14,
    paddingHorizontal: 14,
    height: 32,
    borderRadius: 16,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.mint,
  },
  stage: {
    alignItems: 'center',
    gap: 12,
  },
  timer: {
    fontFamily: Fonts.light,
    fontSize: 64,
    lineHeight: 68,
    letterSpacing: -2,
    color: Colors.white,
    marginBottom: 8,
  },
  avatarRing: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: Colors.darkSurface,
    borderWidth: 2,
    borderColor: Colors.lemon,
    alignItems: 'center',
    justifyContent: 'center',
  },
  questionsDrawer: {
    marginTop: 12,
    width: '100%',
    backgroundColor: Colors.darkSurface,
    borderRadius: Radii.cardSm,
    padding: 16,
    gap: 6,
    borderWidth: 1,
    borderColor: Colors.darkBorder,
  },
  controlsBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.darkSurface,
    borderRadius: 36,
    padding: 10,
  },
  ctrlBtn: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: Colors.white14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctrlBtnActive: {
    backgroundColor: Colors.white,
  },
  endBtn: {
    width: 56,
    height: 52,
    borderRadius: 26,
    backgroundColor: Colors.danger,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
