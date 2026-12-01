import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { ArrowDownLeft, ArrowUpRight } from 'lucide-react-native';
import { Button } from '../../src/components/Button';
import { NavBar } from '../../src/components/NavBar';
import { ScreenShell } from '../../src/components/ScreenShell';
import { Tag } from '../../src/components/Tag';
import { useAppStore } from '../../src/store/useAppStore';
import { Colors, Fonts, Radii, Typography } from '../../src/theme/tokens';

// U2d · Earnings
export default function EarningsScreen() {
  const availableBalance = useAppStore((s) => s.availableBalance);
  const pendingBalance = useAppStore((s) => s.pendingBalance);
  const transactions = useAppStore((s) => s.transactions);
  const withdrawEarnings = useAppStore((s) => s.withdrawEarnings);

  return (
    <ScreenShell edges={['top', 'bottom']}>
      <NavBar title="收益账单" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.heroCard}>
          <Tag label="可提现余额" tone="white" />
          <Text style={styles.bigAmount}>¥{availableBalance.toFixed(2)}</Text>
          <Text style={[Typography.bodyS, { color: Colors.ink70 }]}>
            待结算收益（即将开始的预约）：¥{pendingBalance.toFixed(2)}
          </Text>
          <Button
            label={availableBalance > 0 ? '提现到银行卡' : '暂无可提现余额'}
            variant="primaryLArrow"
            fullWidth
            disabled={availableBalance <= 0}
            onPress={withdrawEarnings}
          />
        </View>

        <View style={styles.card}>
          <Text style={[Typography.titleM, { color: Colors.ink }]}>收支明细</Text>
          {transactions.map((tx) => {
            const isCredit = tx.type === 'credit';
            return (
              <View key={tx.id} style={styles.txRow}>
                <View
                  style={[
                    styles.txIcon,
                    { backgroundColor: isCredit ? Colors.mintSoft : Colors.page },
                  ]}
                >
                  {isCredit ? (
                    <ArrowDownLeft size={17} color={Colors.ink} />
                  ) : (
                    <ArrowUpRight size={17} color={Colors.ink} />
                  )}
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[Typography.bodySSemiBold, { color: Colors.ink }]}>{tx.title}</Text>
                  <Text style={[Typography.captionRegular, { color: Colors.textSecondary }]}>
                    {tx.subtitle} · {tx.date}
                  </Text>
                </View>
                <Text
                  style={[
                    Typography.titleM,
                    { color: isCredit ? Colors.ink : Colors.textSecondary },
                  ]}
                >
                  {isCredit ? `+¥${tx.amount.toFixed(2)}` : `-¥${Math.abs(tx.amount).toFixed(2)}`}
                </Text>
              </View>
            );
          })}
        </View>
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
  heroCard: {
    backgroundColor: Colors.mint,
    borderRadius: Radii.hero,
    padding: 22,
    gap: 12,
  },
  bigAmount: {
    fontFamily: Fonts.bold,
    fontSize: 52,
    lineHeight: 56,
    letterSpacing: -2,
    color: Colors.ink,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    padding: 18,
    gap: 14,
  },
  txRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  txIcon: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
