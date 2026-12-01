import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { ChevronLeft, X } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { Colors, Typography } from '../theme/tokens';

interface NavBarProps {
  title?: string;
  leftType?: 'back' | 'close' | 'none';
  onLeftPress?: () => void;
  rightSlot?: React.ReactNode;
  dark?: boolean;
}

export function NavBar({
  title,
  leftType = 'back',
  onLeftPress,
  rightSlot,
  dark = false,
}: NavBarProps) {
  const router = useRouter();

  const handleLeft = () => {
    if (onLeftPress) {
      onLeftPress();
      return;
    }
    if (router.canGoBack()) {
      router.back();
      return;
    }
    if (Platform.OS === 'web' && typeof window !== 'undefined' && window.history.length > 1) {
      window.history.back();
      return;
    }
    router.replace('/(tabs)/home');
  };

  return (
    <View style={styles.bar}>
      <View style={styles.side}>
        {leftType !== 'none' ? (
          <Pressable
            onPress={handleLeft}
            accessibilityRole="button"
            accessibilityLabel={leftType === 'close' ? '关闭' : '返回'}
            style={({ pressed }) => [
              styles.iconBtn,
              dark ? styles.iconBtnDark : styles.iconBtnLight,
              pressed && styles.pressed,
            ]}
          >
            {leftType === 'close' ? (
              <X size={20} color={dark ? Colors.white : Colors.ink} strokeWidth={2.2} />
            ) : (
              <ChevronLeft size={22} color={dark ? Colors.white : Colors.ink} strokeWidth={2.2} />
            )}
          </Pressable>
        ) : null}
      </View>

      <Text
        numberOfLines={1}
        style={[
          Typography.titleLMedium,
          styles.title,
          { color: dark ? Colors.white : Colors.ink },
        ]}
      >
        {title || ''}
      </Text>

      <View style={[styles.side, styles.rightSide]}>{rightSlot}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    height: 56,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  side: {
    width: 64,
    flexDirection: 'row',
    alignItems: 'center',
  },
  rightSide: {
    justifyContent: 'flex-end',
  },
  iconBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBtnLight: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.ink12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  iconBtnDark: {
    backgroundColor: Colors.white14,
  },
  title: {
    flex: 1,
    textAlign: 'center',
  },
  pressed: {
    opacity: 0.75,
    transform: [{ scale: 0.96 }],
  },
});
