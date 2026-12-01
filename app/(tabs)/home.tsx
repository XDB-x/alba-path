import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import {
  ChevronDown,
  Compass,
  Heart,
  School,
  SlidersHorizontal,
  UserPlus,
} from 'lucide-react-native';
import { Button } from '../../src/components/Button';
import { Chip } from '../../src/components/Chip';
import { MentorCard } from '../../src/components/MentorCard';
import { MentorPostCard } from '../../src/components/MentorPostCard';
import { RequestCard } from '../../src/components/RequestCard';
import { ScreenShell } from '../../src/components/ScreenShell';
import { SearchBar } from '../../src/components/SearchBar';
import { FloatingTabBar } from '../../src/components/TabBar';
import { Tag } from '../../src/components/Tag';
import { useAppStore } from '../../src/store/useAppStore';
import { Colors, Radii, Typography } from '../../src/theme/tokens';

type FolderTab = 'following' | 'discover' | 'campus';

// H2 · Discover / H2m · Discover (mentor) / H1c · Following / H3 · On Campus
export default function HomeScreen() {
  const router = useRouter();
  const role = useAppStore((s) => s.role);
  const activeChannels = useAppStore((s) => s.activeChannels);
  const selectedSchool = useAppStore((s) => s.selectedSchool);
  const followedMentorIds = useAppStore((s) => s.followedMentorIds);
  const requests = useAppStore((s) => s.requests);
  const posts = useAppStore((s) => s.posts);
  const mentors = useAppStore((s) => s.mentors);
  const toggleLikePost = useAppStore((s) => s.toggleLikePost);
  const toggleFollowMentor = useAppStore((s) => s.toggleFollowMentor);

  const [folderTab, setFolderTab] = useState<FolderTab>('discover');
  const [selectedChannel, setSelectedChannel] = useState<string>('推荐');
  const [sortLatest, setSortLatest] = useState(true);
  const [campusFilter, setCampusFilter] = useState<'all' | 'mentors' | 'requests' | 'posts'>('all');

  const folderBg =
    folderTab === 'following'
      ? Colors.sky
      : folderTab === 'discover'
      ? Colors.lavender
      : Colors.mint;

  const filteredRequests = useMemo(() => {
    let list = [...requests];
    if (selectedChannel === '同校') {
      list = list.filter((r) => r.school === selectedSchool);
    } else if (selectedChannel !== '推荐') {
      list = list.filter((r) => r.topic === selectedChannel);
    }
    if (!sortLatest) {
      list.sort((a, b) => b.offers.length - a.offers.length);
    }
    return list;
  }, [requests, selectedChannel, selectedSchool, sortLatest]);

  const followedMentors = useMemo(
    () => mentors.filter((m) => followedMentorIds.includes(m.id)),
    [mentors, followedMentorIds]
  );

  const followingPosts = useMemo(
    () => posts.filter((p) => followedMentorIds.includes(p.mentorId)),
    [posts, followedMentorIds]
  );

  const campusMentors = useMemo(
    () => mentors.filter((m) => m.school === selectedSchool),
    [mentors, selectedSchool]
  );
  const campusRequests = useMemo(
    () => requests.filter((r) => r.school === selectedSchool),
    [requests, selectedSchool]
  );
  const campusPosts = useMemo(
    () => posts.filter((p) => p.school === selectedSchool),
    [posts, selectedSchool]
  );

  return (
    <ScreenShell edges={['top']}>
      {/* Top Search bar */}
      <View style={styles.searchWrap}>
        <SearchBar onPress={() => router.push('/home/search')} />
      </View>

      {/* Folder tabs row */}
      <View style={styles.folderTabsRow}>
        <Pressable
          onPress={() => setFolderTab('following')}
          style={[
            styles.folderTab,
            { backgroundColor: folderTab === 'following' ? Colors.sky : Colors.skySoft },
            folderTab === 'following' ? styles.folderTabActive : styles.folderTabInactive,
          ]}
        >
          <Heart
            size={15}
            color={folderTab === 'following' ? Colors.ink : Colors.textSecondary}
            strokeWidth={2}
          />
          <Text
            style={[
              folderTab === 'following' ? Typography.titleM : Typography.bodyMMedium,
              { color: folderTab === 'following' ? Colors.ink : Colors.textSecondary },
            ]}
          >
            关注
          </Text>
        </Pressable>

        <Pressable
          onPress={() => setFolderTab('discover')}
          style={[
            styles.folderTab,
            { backgroundColor: folderTab === 'discover' ? Colors.lavender : Colors.lavenderSoft },
            folderTab === 'discover' ? styles.folderTabActive : styles.folderTabInactive,
          ]}
        >
          <Compass
            size={15}
            color={folderTab === 'discover' ? Colors.ink : Colors.textSecondary}
            strokeWidth={2}
          />
          <Text
            style={[
              folderTab === 'discover' ? Typography.titleM : Typography.bodyMMedium,
              { color: folderTab === 'discover' ? Colors.ink : Colors.textSecondary },
            ]}
          >
            发现
          </Text>
        </Pressable>

        <Pressable
          onPress={() => setFolderTab('campus')}
          style={[
            styles.folderTab,
            { backgroundColor: folderTab === 'campus' ? Colors.mint : Colors.mintSoft },
            folderTab === 'campus' ? styles.folderTabActive : styles.folderTabInactive,
          ]}
        >
          <School
            size={15}
            color={folderTab === 'campus' ? Colors.ink : Colors.textSecondary}
            strokeWidth={2}
          />
          <Text
            style={[
              folderTab === 'campus' ? Typography.titleM : Typography.bodyMMedium,
              { color: folderTab === 'campus' ? Colors.ink : Colors.textSecondary },
            ]}
          >
            在校圈
          </Text>
        </Pressable>
      </View>

      {/* Folder feed surface */}
      <View style={[styles.folderBody, { backgroundColor: folderBg }]}>
        <ScrollView
          contentContainerStyle={styles.feedScroll}
          showsVerticalScrollIndicator={false}
        >
          {/* TAB 1: DISCOVER (H2 & H2m) */}
          {folderTab === 'discover' ? (
            <>
              <View style={styles.chipsBar}>
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.chipsScroll}
                >
                  {activeChannels.map((ch) => (
                    <Chip
                      key={ch}
                      label={ch}
                      selected={selectedChannel === ch}
                      surface="surface60"
                      onPress={() => setSelectedChannel(ch)}
                    />
                  ))}
                </ScrollView>
                <Pressable
                  onPress={() => router.push('/home/edit-channels')}
                  style={styles.editChannelsBtn}
                >
                  <SlidersHorizontal size={17} color={Colors.white} strokeWidth={2} />
                </Pressable>
              </View>

              <View style={styles.sectionHeader}>
                <Text style={[Typography.bodySSemiBold, { color: Colors.ink, flex: 1 }]}>
                  {role === 'mentor'
                    ? '你可以解答的求助'
                    : '学生与家长的求助'}
                </Text>
                <Pressable
                  onPress={() => setSortLatest((v) => !v)}
                  style={styles.sortPill}
                >
                  <Text style={[Typography.captionMedium, { color: Colors.ink }]}>
                    {sortLatest ? '最新发布' : '接单最多'}
                  </Text>
                </Pressable>
              </View>

              {filteredRequests.map((req) => (
                <RequestCard
                  key={req.id}
                  item={req}
                  mentorActionLabel={role === 'mentor' ? '我能解答' : undefined}
                  onPress={() => router.push(`/request/${req.id}` as any)}
                  onOffersPress={() =>
                    role === 'mentor'
                      ? router.push(`/request/${req.id}/answer` as any)
                      : router.push(`/offers/${req.id}` as any)
                  }
                />
              ))}

              <View style={styles.sectionHeader}>
                <Text style={[Typography.bodySSemiBold, { color: Colors.ink }]}>
                  学长学姐校园笔记
                </Text>
              </View>

              {posts.map((post) => {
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
            </>
          ) : null}

          {/* TAB 2: FOLLOWING (H1c) */}
          {folderTab === 'following' ? (
            <>
              <View style={styles.sectionHeader}>
                <Text style={[Typography.bodySSemiBold, { color: Colors.ink, flex: 1 }]}>
                  已关注（{followedMentors.length}）
                </Text>
                <Pressable
                  onPress={() => router.push('/home/suggested-follows')}
                  style={styles.suggestedBtn}
                >
                  <UserPlus size={14} color={Colors.white} strokeWidth={2} />
                  <Text style={[Typography.captionSemiBold, { color: Colors.white }]}>
                    推荐关注
                  </Text>
                </Pressable>
              </View>

              {followingPosts.length === 0 ? (
                <View style={styles.emptyCard}>
                  <Text style={[Typography.headingS, { color: Colors.ink }]}>
                    关注认证导师，第一时间看校园动态
                  </Text>
                  <Text style={[Typography.bodyS, { color: Colors.textSecondary }]}>
                    获取梦校学长学姐的选课避坑指南、宿舍体验与开放答疑时间。
                  </Text>
                  <Button
                    label="看看推荐导师"
                    variant="primaryM"
                    onPress={() => router.push('/home/suggested-follows')}
                  />
                </View>
              ) : (
                followingPosts.map((post) => {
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
                })
              )}

              <View style={styles.sectionHeader}>
                <Text style={[Typography.bodySSemiBold, { color: Colors.ink }]}>
                  我关注的导师
                </Text>
              </View>
              {followedMentors.map((mentor) => (
                <MentorCard
                  key={mentor.id}
                  mentor={mentor}
                  compact
                  isFollowing
                  onPress={() => router.push(`/mentor/${mentor.id}` as any)}
                  onFollowPress={() => toggleFollowMentor(mentor.id)}
                  onBookPress={() => router.push(`/mentor/${mentor.id}` as any)}
                />
              ))}
            </>
          ) : null}

          {/* TAB 3: ON CAMPUS (H3) */}
          {folderTab === 'campus' ? (
            <>
              <Pressable
                onPress={() => router.push('/home/pick-school')}
                style={styles.schoolBanner}
              >
                <View style={{ flex: 1, gap: 4 }}>
                  <Tag label="当前院校" tone="lemon" />
                  <Text style={[Typography.headingM, { color: Colors.ink }]}>
                    {selectedSchool}
                  </Text>
                  <Text style={[Typography.captionRegular, { color: Colors.textSecondary }]}>
                    {campusMentors.length} 位认证导师 · {campusRequests.length} 条活跃求助
                  </Text>
                </View>
                <View style={styles.switchSchoolBtn}>
                  <Text style={[Typography.captionSemiBold, { color: Colors.white }]}>切换学校</Text>
                  <ChevronDown size={14} color={Colors.white} strokeWidth={2.2} />
                </View>
              </Pressable>

              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.chipsScroll}
              >
                {(
                  [
                    ['all', '全部'],
                    ['mentors', '导师'],
                    ['requests', '求助'],
                    ['posts', '笔记'],
                  ] as const
                ).map(([k, label]) => (
                  <Chip
                    key={k}
                    label={label}
                    selected={campusFilter === k}
                    surface="surface60"
                    onPress={() => setCampusFilter(k)}
                  />
                ))}
              </ScrollView>

              {(campusFilter === 'all' || campusFilter === 'mentors') &&
                campusMentors.map((mentor) => (
                  <MentorCard
                    key={mentor.id}
                    mentor={mentor}
                    isFollowing={followedMentorIds.includes(mentor.id)}
                    onPress={() => router.push(`/mentor/${mentor.id}` as any)}
                    onFollowPress={() => toggleFollowMentor(mentor.id)}
                    onBookPress={() => router.push(`/mentor/${mentor.id}` as any)}
                  />
                ))}

              {(campusFilter === 'all' || campusFilter === 'requests') &&
                campusRequests.map((req) => (
                  <RequestCard
                    key={req.id}
                    item={req}
                    onPress={() => router.push(`/request/${req.id}` as any)}
                    onOffersPress={() => router.push(`/offers/${req.id}` as any)}
                  />
                ))}

              {(campusFilter === 'all' || campusFilter === 'posts') &&
                campusPosts.map((post) => {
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

              {campusMentors.length === 0 && campusRequests.length === 0 ? (
                <View style={styles.emptyCard}>
                  <Text style={[Typography.headingS, { color: Colors.ink }]}>
                    {selectedSchool} 暂无动态
                  </Text>
                  <Text style={[Typography.bodyS, { color: Colors.textSecondary }]}>
                    可以抢先发布第一条求助，或切换到约翰霍普金斯、杜克、CMU 查看更多内容。
                  </Text>
                  <Button
                    label="切换其他学校"
                    variant="primaryM"
                    onPress={() => router.push('/home/pick-school')}
                  />
                </View>
              ) : null}
            </>
          ) : null}
        </ScrollView>
      </View>

      <FloatingTabBar activeTab="home" />
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  searchWrap: {
    paddingHorizontal: 16,
    paddingTop: 4,
    paddingBottom: 12,
  },
  folderTabsRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 8,
    gap: 4,
    marginBottom: -20,
    zIndex: 1,
  },
  folderTab: {
    flex: 1,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'center',
    gap: 5,
  },
  folderTabActive: {
    height: 64,
    paddingTop: 12,
  },
  folderTabInactive: {
    height: 56,
    paddingTop: 10,
  },
  folderBody: {
    flex: 1,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    overflow: 'hidden',
    zIndex: 2,
  },
  feedScroll: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 120,
    gap: 12,
  },
  chipsBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  chipsScroll: {
    gap: 8,
    paddingRight: 4,
  },
  editChannelsBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 2,
    paddingVertical: 4,
    gap: 8,
  },
  sortPill: {
    height: 30,
    borderRadius: 15,
    backgroundColor: Colors.white60,
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  suggestedBtn: {
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.ink,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  schoolBanner: {
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  switchSchoolBtn: {
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.ink,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  emptyCard: {
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    padding: 20,
    gap: 10,
    alignItems: 'flex-start',
  },
});
