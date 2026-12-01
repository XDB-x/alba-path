import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { MentorCard } from '../../src/components/MentorCard';
import { NavBar } from '../../src/components/NavBar';
import { ScreenShell } from '../../src/components/ScreenShell';
import { useAppStore } from '../../src/store/useAppStore';
import { Colors, Typography } from '../../src/theme/tokens';

// H1b · Suggested follows
export default function SuggestedFollowsScreen() {
  const router = useRouter();
  const mentors = useAppStore((s) => s.mentors);
  const followedMentorIds = useAppStore((s) => s.followedMentorIds);
  const toggleFollowMentor = useAppStore((s) => s.toggleFollowMentor);

  return (
    <ScreenShell edges={['top', 'bottom']}>
      <NavBar title="推荐关注" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.headerBlock}>
          <Text style={[Typography.displayL, { color: Colors.ink }]}>
            值得关注的在读导师
          </Text>
          <Text style={[Typography.bodyM, { color: Colors.textSecondary }]}>
            关注后即可在「关注」页随时查看他们的校园笔记。
          </Text>
        </View>

        {mentors.map((mentor) => (
          <MentorCard
            key={mentor.id}
            mentor={mentor}
            isFollowing={followedMentorIds.includes(mentor.id)}
            onPress={() => router.push(`/mentor/${mentor.id}` as any)}
            onFollowPress={() => toggleFollowMentor(mentor.id)}
            onBookPress={() => router.push(`/mentor/${mentor.id}` as any)}
          />
        ))}
      </ScrollView>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 28,
    gap: 12,
  },
  headerBlock: {
    paddingHorizontal: 4,
    gap: 6,
    marginBottom: 4,
  },
});
