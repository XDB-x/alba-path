import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '../../src/components/Button';
import { NavBar } from '../../src/components/NavBar';
import { RequestCard } from '../../src/components/RequestCard';
import { ScreenShell } from '../../src/components/ScreenShell';
import { useAppStore } from '../../src/store/useAppStore';
import { Colors, Radii, Typography } from '../../src/theme/tokens';

// U1b · My requests
export default function MyRequestsScreen() {
  const router = useRouter();
  const myRequests = useAppStore((s) => s.requests.filter((r) => r.isOwn));

  return (
    <ScreenShell edges={['top', 'bottom']}>
      <NavBar title="我的求助" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {myRequests.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={[Typography.headingS, { color: Colors.ink }]}>暂无求助记录</Text>
            <Text style={[Typography.bodyS, { color: Colors.textSecondary }]}>
              发布一个问题，让目标院校的认证学长学姐来解答。
            </Text>
            <Button
              label="发布求助"
              variant="primaryM"
              onPress={() => router.push('/post/create-request')}
            />
          </View>
        ) : (
          myRequests.map((req) => (
            <RequestCard
              key={req.id}
              item={req}
              onPress={() => router.push(`/request/${req.id}` as any)}
              onOffersPress={() => router.push(`/offers/${req.id}` as any)}
            />
          ))
        )}
      </ScrollView>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 24,
    gap: 12,
  },
  emptyCard: {
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    padding: 20,
    gap: 10,
    alignItems: 'flex-start',
  },
});
