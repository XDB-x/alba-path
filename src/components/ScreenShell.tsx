import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { usePathname, useRouter } from 'expo-router';
import { ArrowLeft, ArrowLeftRight, Home } from 'lucide-react-native';
import { useAppStore } from '../store/useAppStore';
import { Colors, Typography } from '../theme/tokens';

interface ScreenShellProps {
  children: React.ReactNode;
  backgroundColor?: string;
  edges?: ('top' | 'bottom' | 'left' | 'right')[];
  style?: ViewStyle;
}

export function ScreenShell({
  children,
  backgroundColor = Colors.page,
  edges = ['top'],
  style,
}: ScreenShellProps) {
  const router = useRouter();
  const pathname = usePathname();
  const role = useAppStore((s) => s.role);
  const setRole = useAppStore((s) => s.setRole);

  const inner = (
    <SafeAreaView
      edges={edges}
      style={[styles.safe, { backgroundColor }, style]}
    >
      {children}
    </SafeAreaView>
  );

  if (Platform.OS === 'web') {
    const handleBack = () => {
      if (router.canGoBack()) {
        router.back();
      } else if (typeof window !== 'undefined' && window.history.length > 1) {
        window.history.back();
      } else if (pathname !== '/home') {
        router.replace('/(tabs)/home');
      }
    };

    return (
      <View style={styles.webOuter}>
        {/* Persistent Web Preview Toolbar */}
        <View style={styles.webToolbar}>
          <Pressable
            onPress={handleBack}
            style={({ pressed }) => [styles.toolBtn, pressed && styles.toolBtnPressed]}
          >
            <ArrowLeft size={15} color={Colors.white} strokeWidth={2.2} />
            <Text style={[Typography.captionSemiBold, { color: Colors.white }]}>返回</Text>
          </Pressable>

          <Pressable
            onPress={() => router.replace('/(tabs)/home')}
            style={({ pressed }) => [styles.toolBtn, pressed && styles.toolBtnPressed]}
          >
            <Home size={15} color={Colors.white} strokeWidth={2} />
            <Text style={[Typography.captionSemiBold, { color: Colors.white }]}>首页</Text>
          </Pressable>

          <View style={{ flex: 1 }} />

          <Pressable
            onPress={() => setRole(role === 'mentor' ? 'consumer' : 'mentor')}
            style={({ pressed }) => [styles.roleBtn, pressed && styles.toolBtnPressed]}
          >
            <ArrowLeftRight size={13} color={Colors.ink} strokeWidth={2.2} />
            <Text style={[Typography.captionSemiBold, { color: Colors.ink }]}>
              {role === 'mentor' ? '当前：导师' : '当前：学生/家长'}
            </Text>
          </Pressable>
        </View>

        <View style={[styles.webFrame, { backgroundColor }]}>{inner}</View>
      </View>
    );
  }

  return inner;
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  webOuter: {
    flex: 1,
    backgroundColor: '#1c1c1a',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 12,
    gap: 10,
  },
  webToolbar: {
    width: '100%',
    maxWidth: 412,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  toolBtn: {
    height: 34,
    paddingHorizontal: 12,
    borderRadius: 17,
    backgroundColor: 'rgba(255,255,255,0.12)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  roleBtn: {
    height: 34,
    paddingHorizontal: 12,
    borderRadius: 17,
    backgroundColor: Colors.lemon,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  toolBtnPressed: {
    opacity: 0.78,
  },
  webFrame: {
    width: '100%',
    maxWidth: 412,
    flex: 1,
    maxHeight: 830,
    borderRadius: 36,
    overflow: 'hidden',
    // @ts-ignore web shadow
    boxShadow: '0 24px 64px rgba(0,0,0,0.45)',
  },
});
