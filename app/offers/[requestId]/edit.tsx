import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Clock } from 'lucide-react-native';
import { Button } from '../../../src/components/Button';
import { NavBar } from '../../../src/components/NavBar';
import { ScreenShell } from '../../../src/components/ScreenShell';
import { useAppStore } from '../../../src/store/useAppStore';
import { Colors, Radii, Typography } from '../../../src/theme/tokens';

// R3 · Edit or keep waiting
export default function EditOrKeepWaitingScreen() {
  const { requestId } = useLocalSearchParams<{ requestId: string }>();
  const router = useRouter();
  const request = useAppStore((s) => s.requests.find((r) => r.id === requestId) || s.requests[0]);
  const [extraNote, setExtraNote] = useState(request?.details || '');

  return (
    <ScreenShell edges={['top', 'bottom']}>
      <NavBar title="修改或继续等待" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.tipCard}>
          <View style={styles.iconCircle}>
            <Clock size={18} color={Colors.ink} />
          </View>
          <View style={{ flex: 1, gap: 2 }}>
            <Text style={[Typography.titleM, { color: Colors.ink }]}>
              保持求助开放
            </Text>
            <Text style={[Typography.bodyS, { color: Colors.ink70 }]}>
              补充意向专业、申请轮次或最关心的问题，通常能吸引更多精准匹配的导师在几小时内接单。
            </Text>
          </View>
        </View>

        <View style={styles.field}>
          <Text style={[Typography.bodySSemiBold, { color: Colors.textSecondary }]}>
            补充问题详情
          </Text>
          <TextInput
            value={extraNote}
            onChangeText={setExtraNote}
            multiline
            style={[Typography.bodyM, styles.textArea]}
            placeholder="补充更多背景信息..."
            placeholderTextColor={Colors.textTertiary}
          />
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          label="保存并继续等待"
          variant="primaryLArrow"
          fullWidth
          onPress={() => router.back()}
        />
        <Button
          label="直接去逛导师列表"
          variant="ghostM"
          fullWidth
          onPress={() => router.replace('/(tabs)/home')}
        />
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
  tipCard: {
    backgroundColor: Colors.apricotSoft,
    borderRadius: Radii.card,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.white60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  field: {
    gap: 8,
  },
  textArea: {
    minHeight: 140,
    borderRadius: 24,
    backgroundColor: Colors.white,
    padding: 16,
    textAlignVertical: 'top',
    color: Colors.ink,
  },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 4,
  },
});
