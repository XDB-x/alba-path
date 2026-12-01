import React, { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { MessageCircle, Phone } from 'lucide-react-native';
import { Button } from '../src/components/Button';
import { NavBar } from '../src/components/NavBar';
import { ScreenShell } from '../src/components/ScreenShell';
import { useAppStore } from '../src/store/useAppStore';
import { Colors, Typography } from '../src/theme/tokens';

// L2 · Log in or sign up
export default function LoginScreen() {
  const router = useRouter();
  const login = useAppStore((s) => s.login);
  const [phone, setPhone] = useState('+86 138 0000 0000');
  const [code, setCode] = useState('427915');
  const [countdown, setCountdown] = useState(52);

  useEffect(() => {
    if (countdown <= 0) return;
    const t = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [countdown]);

  const handleContinue = () => {
    login();
    router.replace('/(tabs)/home');
  };

  return (
    <ScreenShell edges={['top', 'bottom']}>
      <NavBar title="登录 / 注册" leftType="close" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.titleBlock}>
          <Text style={[Typography.displayL, { color: Colors.ink }]}>登录以继续</Text>
          <Text style={[Typography.bodyM, { color: Colors.textSecondary }]}>
            未注册的手机号验证后将自动创建账号。
          </Text>
        </View>

        <View style={styles.field}>
          <Text style={[Typography.bodySSemiBold, { color: Colors.textSecondary }]}>
            手机号码
          </Text>
          <View style={[styles.inputBox, styles.inputFocused]}>
            <Phone size={18} color={Colors.ink} strokeWidth={2} />
            <TextInput
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
              style={[Typography.bodyM, styles.input]}
              placeholder="请输入手机号"
              placeholderTextColor={Colors.textTertiary}
            />
          </View>
        </View>

        <View style={styles.field}>
          <Text style={[Typography.bodySSemiBold, { color: Colors.textSecondary }]}>
            短信验证码
          </Text>
          <View style={styles.inputBox}>
            <TextInput
              value={code}
              onChangeText={setCode}
              keyboardType="number-pad"
              style={[Typography.bodyM, styles.input, { letterSpacing: 4 }]}
              placeholder="6位验证码"
              placeholderTextColor={Colors.textTertiary}
            />
            <Pressable
              onPress={() => setCountdown(60)}
              disabled={countdown > 0}
            >
              <Text style={[Typography.bodyS, { color: countdown > 0 ? Colors.textSecondary : Colors.ink }]}>
                {countdown > 0 ? `${countdown}s 后重发` : '重新发送'}
              </Text>
            </Pressable>
          </View>
        </View>

        <Button
          label="立即登录"
          variant="primaryLArrow"
          fullWidth
          onPress={handleContinue}
        />

        <View style={styles.dividerRow}>
          <View style={styles.dividerLine} />
          <Text style={[Typography.captionRegular, { color: Colors.textTertiary }]}>或</Text>
          <View style={styles.dividerLine} />
        </View>

        <Button
          label="微信一键登录"
          variant="whiteL"
          fullWidth
          leftIcon={<MessageCircle size={18} color={Colors.ink} strokeWidth={2} />}
          onPress={handleContinue}
        />

        <Button
          label="使用 Apple ID 登录"
          variant="whiteL"
          fullWidth
          onPress={handleContinue}
        />

        <View style={{ flex: 1, minHeight: 16 }} />

        <Text style={[Typography.captionRegular, styles.terms]}>
          继续即表示同意《用户服务协议》与《隐私政策》。
        </Text>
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
  field: {
    gap: 8,
  },
  inputBox: {
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.white,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  inputFocused: {
    borderWidth: 1.5,
    borderColor: Colors.ink,
  },
  input: {
    flex: 1,
    color: Colors.ink,
    paddingVertical: 0,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.line,
  },
  terms: {
    color: Colors.textTertiary,
    textAlign: 'center',
  },
});
