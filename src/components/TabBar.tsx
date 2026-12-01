import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { CalendarDays, House, MessageCircle, Plus, User } from 'lucide-react-native';
import { Colors, Typography } from '../theme/tokens';
import { useAppStore } from '../store/useAppStore';

export type TabKey = 'home' | 'bookings' | 'messages' | 'me';

interface FloatingTabBarProps {
  activeTab: TabKey;
}

export function FloatingTabBar({ activeTab }: FloatingTabBarProps) {
  const router = useRouter();
  const role = useAppStore((s) => s.role);
  const verificationStatus = useAppStore((s) => s.verificationStatus);
  const unreadMessages = useAppStore((s) =>
    s.chats.reduce((acc, c) => acc + c.unreadCount, 0) +
    s.notices.filter((n) => n.unread).length
  );

  const handlePostPress = () => {
    if (role === 'mentor') {
      if (verificationStatus !== 'verified') {
        router.push('/post/get-verified');
      } else {
        router.push('/post/write-post');
      }
    } else {
      router.push('/post/create-request');
    }
  };

  const items: { key: TabKey; label: string; route: string; Icon: typeof House }[] = [
    { key: 'home', label: '首页', route: '/(tabs)/home', Icon: House },
    { key: 'bookings', label: '预约', route: '/(tabs)/bookings', Icon: CalendarDays },
    { key: 'messages', label: '消息', route: '/(tabs)/messages', Icon: MessageCircle },
    { key: 'me', label: '我的', route: '/(tabs)/me', Icon: User },
  ];

  return (
    <View style={styles.wrapper} pointerEvents="box-none">
      <View style={styles.bar}>
        {items.slice(0, 2).map((item) => {
          const isActive = activeTab === item.key;
          return (
            <Pressable
              key={item.key}
              onPress={() => router.replace(item.route as any)}
              style={[styles.tabItem, isActive && styles.tabItemActive]}
            >
              <item.Icon
                size={20}
                color={isActive ? Colors.ink : Colors.idle}
                strokeWidth={isActive ? 2.2 : 1.8}
              />
              <Text
                style={[
                  isActive ? Typography.microSemiBold : Typography.micro,
                  { color: isActive ? Colors.ink : Colors.idle },
                ]}
              >
                {item.label}
              </Text>
            </Pressable>
          );
        })}

        <Pressable
          onPress={handlePostPress}
          style={({ pressed }) => [styles.postBtn, pressed && styles.pressed]}
        >
          <Plus size={24} color={Colors.ink} strokeWidth={2.4} />
        </Pressable>

        {items.slice(2).map((item) => {
          const isActive = activeTab === item.key;
          const showDot = item.key === 'messages' && unreadMessages > 0;
          return (
            <Pressable
              key={item.key}
              onPress={() => router.replace(item.route as any)}
              style={[styles.tabItem, isActive && styles.tabItemActive]}
            >
              <View>
                <item.Icon
                  size={20}
                  color={isActive ? Colors.ink : Colors.idle}
                  strokeWidth={isActive ? 2.2 : 1.8}
                />
                {showDot ? <View style={styles.dot} /> : null}
              </View>
              <Text
                style={[
                  isActive ? Typography.microSemiBold : Typography.micro,
                  { color: isActive ? Colors.ink : Colors.idle },
                ]}
              >
                {item.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 18,
    paddingHorizontal: 16,
    alignItems: 'center',
    zIndex: 100,
    elevation: 20,
  },
  bar: {
    width: '100%',
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.ink,
    paddingHorizontal: 6,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.22,
    shadowRadius: 18,
    elevation: 8,
  },
  tabItem: {
    width: 64,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  tabItemActive: {
    backgroundColor: Colors.white,
  },
  postBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.lemon,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot: {
    position: 'absolute',
    top: -1,
    right: -3,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.lemon,
    borderWidth: 1.5,
    borderColor: Colors.ink,
  },
  pressed: {
    transform: [{ scale: 0.94 }],
  },
});
