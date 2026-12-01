import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronRight } from 'lucide-react-native';
import { Button } from '../../src/components/Button';
import { NavBar } from '../../src/components/NavBar';
import { ScreenShell } from '../../src/components/ScreenShell';
import { useAppStore } from '../../src/store/useAppStore';
import { Colors, Radii, Typography } from '../../src/theme/tokens';

// U3 · General
export default function GeneralSettingsScreen() {
  const router = useRouter();
  const logout = useAppStore((s) => s.logout);
  const [pushEnabled, setPushEnabled] = useState(true);
  const [emailEnabled, setEmailEnabled] = useState(true);

  const handleLogout = () => {
    logout();
    router.replace('/welcome');
  };

  return (
    <ScreenShell edges={['top', 'bottom']}>
      <NavBar title="通用设置" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <Text style={[Typography.captionSemiBold, { color: Colors.textSecondary }]}>
            消息提醒
          </Text>
          <View style={styles.row}>
            <Text style={[Typography.bodyM, { color: Colors.ink, flex: 1 }]}>
              预约与开课提醒
            </Text>
            <Switch
              value={pushEnabled}
              onValueChange={setPushEnabled}
              trackColor={{ false: Colors.line, true: Colors.ink }}
              thumbColor={Colors.white}
            />
          </View>
          <View style={styles.divider} />
          <View style={styles.row}>
            <Text style={[Typography.bodyM, { color: Colors.ink, flex: 1 }]}>
              导师接单与评论回复
            </Text>
            <Switch
              value={emailEnabled}
              onValueChange={setEmailEnabled}
              trackColor={{ false: Colors.line, true: Colors.ink }}
              thumbColor={Colors.white}
            />
          </View>
        </View>

        <View style={styles.card}>
          <Text style={[Typography.captionSemiBold, { color: Colors.textSecondary }]}>
            快捷入口
          </Text>
          <Pressable onPress={() => router.push('/')} style={styles.row}>
            <Text style={[Typography.bodyM, { color: Colors.ink, flex: 1 }]}>
              重温启动页与引导流程 (A0–A4)
            </Text>
            <ChevronRight size={18} color={Colors.textTertiary} />
          </Pressable>
          <View style={styles.divider} />
          <Pressable onPress={() => router.push('/login')} style={styles.row}>
            <Text style={[Typography.bodyM, { color: Colors.ink, flex: 1 }]}>
              登录 / 注册页面 (L2)
            </Text>
            <ChevronRight size={18} color={Colors.textTertiary} />
          </Pressable>
        </View>

        <Button label="退出登录" variant="dangerM" fullWidth onPress={handleLogout} />
      </ScrollView>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 24,
    gap: 14,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    padding: 18,
    gap: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.fog,
  },
});
