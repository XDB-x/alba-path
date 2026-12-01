import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Clock, TrendingUp } from 'lucide-react-native';
import { Chip } from '../../src/components/Chip';
import { MentorCard } from '../../src/components/MentorCard';
import { MentorPostCard } from '../../src/components/MentorPostCard';
import { NavBar } from '../../src/components/NavBar';
import { RequestCard } from '../../src/components/RequestCard';
import { ScreenShell } from '../../src/components/ScreenShell';
import { SearchBar } from '../../src/components/SearchBar';
import { useAppStore } from '../../src/store/useAppStore';
import { Colors, Radii, Typography } from '../../src/theme/tokens';

const TRENDING = ['经济学', '约翰霍普金斯', '宿舍生活', '杜克大学', 'CMU 计算机', '隐藏成绩制'];

// S1 · Search & S2 · Search results
export default function SearchScreen() {
  const router = useRouter();
  const recentSearches = useAppStore((s) => s.recentSearches);
  const addRecentSearch = useAppStore((s) => s.addRecentSearch);
  const clearRecentSearches = useAppStore((s) => s.clearRecentSearches);
  const mentors = useAppStore((s) => s.mentors);
  const requests = useAppStore((s) => s.requests);
  const posts = useAppStore((s) => s.posts);
  const followedMentorIds = useAppStore((s) => s.followedMentorIds);
  const toggleFollowMentor = useAppStore((s) => s.toggleFollowMentor);
  const toggleLikePost = useAppStore((s) => s.toggleLikePost);

  const [query, setQuery] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [tab, setTab] = useState<'all' | 'mentors' | 'requests' | 'posts'>('all');

  const q = query.trim().toLowerCase();

  const matchedMentors = useMemo(
    () =>
      mentors.filter(
        (m) =>
          m.name.toLowerCase().includes(q) ||
          m.school.toLowerCase().includes(q) ||
          m.major.toLowerCase().includes(q) ||
          m.topics.some((t) => t.toLowerCase().includes(q))
      ),
    [mentors, q]
  );

  const matchedRequests = useMemo(
    () =>
      requests.filter(
        (r) =>
          r.question.toLowerCase().includes(q) ||
          r.school.toLowerCase().includes(q) ||
          r.topic.toLowerCase().includes(q) ||
          (r.major && r.major.toLowerCase().includes(q))
      ),
    [requests, q]
  );

  const matchedPosts = useMemo(
    () =>
      posts.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.body.toLowerCase().includes(q) ||
          p.school.toLowerCase().includes(q) ||
          p.topic.toLowerCase().includes(q)
      ),
    [posts, q]
  );

  const runSearch = (text: string) => {
    setQuery(text);
    if (text.trim()) {
      addRecentSearch(text);
      setSubmitted(true);
    } else {
      setSubmitted(false);
    }
  };

  return (
    <ScreenShell edges={['top', 'bottom']}>
      <NavBar title="搜索" />
      <View style={styles.searchWrap}>
        <SearchBar
          editable
          autoFocus
          value={query}
          onChangeText={(t) => {
            setQuery(t);
            if (!t.trim()) setSubmitted(false);
          }}
          onSubmitEditing={() => runSearch(query)}
        />
      </View>

      {!submitted && !q ? (
        // S1 · Search landing
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          {recentSearches.length > 0 ? (
            <View style={styles.sectionCard}>
              <View style={styles.sectionRow}>
                <Text style={[Typography.bodySSemiBold, { color: Colors.ink }]}>最近搜索</Text>
                <Pressable onPress={clearRecentSearches}>
                  <Text style={[Typography.captionMedium, { color: Colors.textSecondary }]}>
                    清空
                  </Text>
                </Pressable>
              </View>
              {recentSearches.map((item) => (
                <Pressable
                  key={item}
                  onPress={() => runSearch(item)}
                  style={styles.recentRow}
                >
                  <Clock size={16} color={Colors.textTertiary} />
                  <Text style={[Typography.bodyM, { color: Colors.ink, flex: 1 }]}>{item}</Text>
                </Pressable>
              ))}
            </View>
          ) : null}

          <View style={styles.sectionCard}>
            <View style={styles.sectionRow}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <TrendingUp size={16} color={Colors.ink} />
                <Text style={[Typography.bodySSemiBold, { color: Colors.ink }]}>
                  热门话题
                </Text>
              </View>
            </View>
            <View style={styles.chipsWrap}>
              {TRENDING.map((t) => (
                <Chip key={t} label={t} surface="page" onPress={() => runSearch(t)} />
              ))}
            </View>
          </View>
        </ScrollView>
      ) : (
        // S2 · Search results
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 8 }}
          >
            {(
              [
                ['all', `全部 (${matchedMentors.length + matchedRequests.length + matchedPosts.length})`],
                ['mentors', `导师 (${matchedMentors.length})`],
                ['requests', `求助 (${matchedRequests.length})`],
                ['posts', `笔记 (${matchedPosts.length})`],
              ] as const
            ).map(([k, label]) => (
              <Chip
                key={k}
                label={label}
                selected={tab === k}
                surface="white"
                onPress={() => setTab(k)}
              />
            ))}
          </ScrollView>

          {(tab === 'all' || tab === 'mentors') &&
            matchedMentors.map((mentor) => (
              <MentorCard
                key={mentor.id}
                mentor={mentor}
                isFollowing={followedMentorIds.includes(mentor.id)}
                onPress={() => router.push(`/mentor/${mentor.id}` as any)}
                onFollowPress={() => toggleFollowMentor(mentor.id)}
                onBookPress={() => router.push(`/mentor/${mentor.id}` as any)}
              />
            ))}

          {(tab === 'all' || tab === 'requests') &&
            matchedRequests.map((req) => (
              <RequestCard
                key={req.id}
                item={req}
                onPress={() => router.push(`/request/${req.id}` as any)}
                onOffersPress={() => router.push(`/offers/${req.id}` as any)}
              />
            ))}

          {(tab === 'all' || tab === 'posts') &&
            matchedPosts.map((post) => {
              const mentor = mentors.find((m) => m.id === post.mentorId);
              return (
                <MentorPostCard
                  key={post.id}
                  post={post}
                  mentor={mentor}
                  onPress={() => router.push(`/post/${post.id}` as any)}
                  onLikePress={() => toggleLikePost(post.id)}
                  onMentorPress={() => mentor && router.push(`/mentor/${mentor.id}` as any)}
                />
              );
            })}

          {matchedMentors.length + matchedRequests.length + matchedPosts.length === 0 ? (
            <View style={styles.sectionCard}>
              <Text style={[Typography.headingS, { color: Colors.ink }]}>
                未找到与「{query}」相关的内容
              </Text>
              <Text style={[Typography.bodyS, { color: Colors.textSecondary }]}>
                试试搜索：约翰霍普金斯、杜克、CMU、经济学或宿舍生活。
              </Text>
            </View>
          ) : null}
        </ScrollView>
      )}
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  searchWrap: {
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 28,
    gap: 12,
  },
  sectionCard: {
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    padding: 18,
    gap: 12,
  },
  sectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  recentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 6,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
});
