import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Button } from '../../../src/components/Button';
import { Chip } from '../../../src/components/Chip';
import { NavBar } from '../../../src/components/NavBar';
import { ScreenShell } from '../../../src/components/ScreenShell';
import { useAppStore } from '../../../src/store/useAppStore';
import { Colors, Radii, Typography } from '../../../src/theme/tokens';

const REASONS = [
  '导师未按时进入房间',
  '网络或音视频故障',
  '话题与预期不符',
  '时间临时冲突',
];

// O4d · Refund or switch
export default function RefundOrSwitchScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const requestRefund = useAppStore((s) => s.requestRefund);
  const [reason, setReason] = useState(REASONS[0]);
  const [notes, setNotes] = useState('');

  const handleConfirmRefund = () => {
    if (id) requestRefund(id, `${reason}: ${notes}`);
    router.replace('/(tabs)/bookings');
  };

  return (
    <ScreenShell edges={['top', 'bottom']}>
      <NavBar title="退款或更换导师" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={[Typography.displayL, { color: Colors.ink }]}>遇到了什么问题？</Text>
          <Text style={[Typography.bodyM, { color: Colors.textSecondary }]}>
            告诉我们具体情况，我们将为你全额退款或协助更换其他认证导师。
          </Text>
        </View>

        <View style={styles.chipsWrap}>
          {REASONS.map((r) => (
            <Chip key={r} label={r} selected={reason === r} surface="white" onPress={() => setReason(r)} />
          ))}
        </View>

        <TextInput
          value={notes}
          onChangeText={setNotes}
          multiline
          placeholder="补充说明（选填）..."
          placeholderTextColor={Colors.textTertiary}
          style={[Typography.bodyM, styles.textArea]}
        />
      </ScrollView>

      <View style={styles.footer}>
        <Button
          label="申请全额退款"
          variant="primaryLArrow"
          fullWidth
          onPress={handleConfirmRefund}
        />
        <Button
          label="更换其他导师"
          variant="whiteL"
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
    paddingTop: 6,
    paddingBottom: 24,
    gap: 16,
  },
  header: {
    paddingHorizontal: 4,
    gap: 6,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  textArea: {
    minHeight: 120,
    borderRadius: Radii.cardSm,
    backgroundColor: Colors.white,
    padding: 16,
    textAlignVertical: 'top',
    color: Colors.ink,
  },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
  },
});
