import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Check, Heart, Send } from 'lucide-react-native';
import { Avatar } from '../../src/components/Avatar';
import { Button } from '../../src/components/Button';
import { NavBar } from '../../src/components/NavBar';
import { ScreenShell } from '../../src/components/ScreenShell';
import { Tag } from '../../src/components/Tag';
import { useAppStore } from '../../src/store/useAppStore';
import { Colors, Radii, Typography } from '../../src/theme/tokens';

// P1 · Mentor post detail
export default function MentorPostDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const post = useAppStore((s) => s.posts.find((p) => p.id === id) || s.posts[0]);
  const mentor = useAppStore((s) => s.mentors.find((m) => m.id === post?.mentorId));
  const toggleLikePost = useAppStore((s) => s.toggleLikePost);
  const addCommentToPost = useAppStore((s) => s.addCommentToPost);
  const [comment, setComment] = useState('');

  if (!post) return null;

  const handleSend = () => {
    if (!comment.trim()) return;
    addCommentToPost(post.id, comment.trim());
    setComment('');
  };

  return (
    <ScreenShell edges={['top', 'bottom']}>
      <NavBar title="学长笔记" />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.postCard}>
            <Pressable
              onPress={() => mentor && router.push(`/mentor/${mentor.id}` as any)}
              style={styles.authorRow}
            >
              <Avatar
                initials={mentor?.initials || '导'}
                tone={mentor?.avatarTone || 'sky'}
                size={44}
              />
              <View style={{ flex: 1 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <Text style={[Typography.titleM, { color: Colors.ink }]}>
                    {mentor?.name || '认证导师'}
                  </Text>
                  <View style={styles.verifiedBadge}>
                    <Check size={11} color={Colors.ink} strokeWidth={3} />
                  </View>
                </View>
                <Text style={[Typography.captionRegular, { color: Colors.textSecondary }]}>
                  {mentor?.school} · {mentor?.major}
                </Text>
              </View>
              <Tag label={post.timeAgo} tone="page" />
            </Pressable>

            <View style={{ flexDirection: 'row', gap: 6 }}>
              <Tag label={post.topic} tone="lavender" />
              <Tag label={post.school} tone="page" />
            </View>

            <Text style={[Typography.headingM, { color: Colors.ink }]}>{post.title}</Text>
            <Text style={[Typography.bodyM, { color: Colors.textSecondary }]}>{post.body}</Text>

            <View style={styles.actionRow}>
              <Pressable
                onPress={() => toggleLikePost(post.id)}
                style={styles.likePill}
              >
                <Heart
                  size={17}
                  color={Colors.ink}
                  fill={post.isLiked ? Colors.ink : 'transparent'}
                  strokeWidth={2}
                />
                <Text style={[Typography.bodySSemiBold, { color: Colors.ink }]}>
                  {post.likesCount} 人觉得有用
                </Text>
              </Pressable>

              {mentor ? (
                <Button
                  label={`预约 1对1 · ¥${mentor.price30}`}
                  variant="primaryM"
                  onPress={() => router.push(`/mentor/${mentor.id}` as any)}
                />
              ) : null}
            </View>
          </View>

          <View style={styles.commentsCard}>
            <Text style={[Typography.titleM, { color: Colors.ink }]}>
              评论（{post.comments.length}）
            </Text>
            {post.comments.length === 0 ? (
              <Text style={[Typography.bodyS, { color: Colors.textTertiary }]}>
                欢迎在评论区继续追问。
              </Text>
            ) : (
              post.comments.map((c) => (
                <View key={c.id} style={styles.commentRow}>
                  <Avatar initials={c.initials} tone={c.avatarTone} size={36} />
                  <View style={{ flex: 1, gap: 2 }}>
                    <Text style={[Typography.bodySSemiBold, { color: Colors.ink }]}>
                      {c.author}{' '}
                      <Text style={[Typography.captionRegular, { color: Colors.textTertiary }]}>
                        · {c.timeAgo}
                      </Text>
                    </Text>
                    <Text style={[Typography.bodyS, { color: Colors.textSecondary }]}>
                      {c.text}
                    </Text>
                  </View>
                </View>
              ))
            )}
          </View>
        </ScrollView>

        <View style={styles.composerBar}>
          <TextInput
            value={comment}
            onChangeText={setComment}
            placeholder="写下你的追问..."
            placeholderTextColor={Colors.textTertiary}
            style={[Typography.bodyM, styles.composerInput]}
            onSubmitEditing={handleSend}
          />
          <Pressable
            onPress={handleSend}
            style={[styles.sendBtn, !comment.trim() && { opacity: 0.4 }]}
          >
            <Send size={17} color={Colors.white} strokeWidth={2} />
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 16,
    paddingTop: 4,
    paddingBottom: 24,
    gap: 12,
  },
  postCard: {
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    padding: 18,
    gap: 14,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  verifiedBadge: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: Colors.lemon,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 4,
  },
  likePill: {
    height: 46,
    borderRadius: 23,
    backgroundColor: Colors.page,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  commentsCard: {
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    padding: 18,
    gap: 14,
  },
  commentRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  composerBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: Colors.page,
    borderTopWidth: 1,
    borderTopColor: Colors.fog,
  },
  composerInput: {
    flex: 1,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.white,
    paddingHorizontal: 16,
    color: Colors.ink,
  },
  sendBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
