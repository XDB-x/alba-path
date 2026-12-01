import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Check, Plus } from 'lucide-react-native';
import { Button } from '../../src/components/Button';
import { Chip } from '../../src/components/Chip';
import { NavBar } from '../../src/components/NavBar';
import { ScreenShell } from '../../src/components/ScreenShell';
import { ALL_CHANNELS } from '../../src/data/mockData';
import { useAppStore } from '../../src/store/useAppStore';
import { Colors, Radii, Typography } from '../../src/theme/tokens';

// H2a · Edit channels
export default function EditChannelsScreen() {
  const router = useRouter();
  const activeChannels = useAppStore((s) => s.activeChannels);
  const toggleChannel = useAppStore((s) => s.toggleChannel);

  return (
    <ScreenShell edges={['top', 'bottom']}>
      <NavBar title="编辑频道" leftType="close" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.headerBlock}>
          <Text style={[Typography.displayL, { color: Colors.ink }]}>
            自定义发现页
          </Text>
          <Text style={[Typography.bodyM, { color: Colors.textSecondary }]}>
            勾选你最关心的话题，固定显示在首页顶部。
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={[Typography.bodySSemiBold, { color: Colors.textSecondary }]}>
            已选频道（{activeChannels.length}）
          </Text>
          <View style={styles.chipsWrap}>
            {ALL_CHANNELS.map((ch) => {
              const selected = activeChannels.includes(ch);
              return (
                <Chip
                  key={ch}
                  label={ch}
                  selected={selected}
                  surface="page"
                  leftIcon={
                    selected ? (
                      <Check size={14} color={Colors.white} strokeWidth={2.5} />
                    ) : (
                      <Plus size={14} color={Colors.ink} strokeWidth={2} />
                    )
                  }
                  onPress={() => toggleChannel(ch)}
                />
              );
            })}
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button label="完成" variant="primaryL" fullWidth onPress={() => router.back()} />
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 24,
    gap: 16,
  },
  headerBlock: {
    paddingHorizontal: 4,
    gap: 6,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    padding: 18,
    gap: 14,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
});
