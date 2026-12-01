import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Button } from '../../../src/components/Button';
import { Chip } from '../../../src/components/Chip';
import { NavBar } from '../../../src/components/NavBar';
import { ScreenShell } from '../../../src/components/ScreenShell';
import { Tag } from '../../../src/components/Tag';
import { useAppStore } from '../../../src/store/useAppStore';
import { Colors, Radii, Typography } from '../../../src/theme/tokens';

const TIME_OPTIONS = ['周四 · 21:00', '周五 · 18:30', '周六 · 14:00', '周日 · 11:00'];

// N3 · I can answer (Mentor offers to help on a student request)
export default function MentorAnswerScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const request = useAppStore((s) => s.requests.find((r) => r.id === id) || s.requests[0]);
  const submitMentorOffer = useAppStore((s) => s.submitMentorOffer);

  const [note, setNote] = useState(
    '我目前在 JHU 读经济学与应用数学双专业，可以带你详细看看大一真实课业强度和选课规划。'
  );
  const [selectedTime, setSelectedTime] = useState(TIME_OPTIONS[0]);
  const [price, setPrice] = useState('268');

  const handleSubmit = () => {
    if (!request) return;
    submitMentorOffer(request.id, note.trim(), selectedTime, Number(price) || 268);
    router.back();
  };

  return (
    <ScreenShell edges={['top', 'bottom']}>
      <NavBar title="我能解答" leftType="close" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {request ? (
          <View style={styles.previewCard}>
            <Tag label={request.school} tone="white" />
            <Text style={[Typography.titleM, { color: Colors.ink }]}>{request.question}</Text>
          </View>
        ) : null}

        <View style={styles.field}>
          <Text style={[Typography.bodySSemiBold, { color: Colors.textSecondary }]}>
            介绍你的相关经验
          </Text>
          <TextInput
            value={note}
            onChangeText={setNote}
            multiline
            numberOfLines={4}
            placeholder="说明你为什么适合回答这个问题..."
            placeholderTextColor={Colors.textTertiary}
            style={[Typography.bodyM, styles.textArea]}
          />
        </View>

        <View style={styles.field}>
          <Text style={[Typography.bodySSemiBold, { color: Colors.textSecondary }]}>
            推荐 30 分钟通话时段
          </Text>
          <View style={styles.chipsWrap}>
            {TIME_OPTIONS.map((t) => (
              <Chip
                key={t}
                label={t}
                selected={selectedTime === t}
                surface="white"
                onPress={() => setSelectedTime(t)}
              />
            ))}
          </View>
        </View>

        <View style={styles.field}>
          <Text style={[Typography.bodySSemiBold, { color: Colors.textSecondary }]}>
            咨询定价（人民币）
          </Text>
          <View style={styles.priceBox}>
            <Text style={[Typography.titleL, { color: Colors.ink }]}>¥</Text>
            <TextInput
              value={price}
              onChangeText={setPrice}
              keyboardType="numeric"
              style={[Typography.titleL, { flex: 1, color: Colors.ink }]}
            />
            <Text style={[Typography.captionMedium, { color: Colors.textSecondary }]}>
              实得 ¥{(Number(price || 0) * 0.88).toFixed(2)}（88%）
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          label="发送接单报价"
          variant="primaryLArrow"
          fullWidth
          disabled={!note.trim()}
          onPress={handleSubmit}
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
  previewCard: {
    backgroundColor: Colors.lavenderSoft,
    borderRadius: Radii.cardSm,
    padding: 16,
    gap: 8,
  },
  field: {
    gap: 8,
  },
  textArea: {
    minHeight: 120,
    borderRadius: 24,
    backgroundColor: Colors.white,
    padding: 16,
    textAlignVertical: 'top',
    color: Colors.ink,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  priceBox: {
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.white,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
});
