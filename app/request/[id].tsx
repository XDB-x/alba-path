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
import { GraduationCap, Send } from 'lucide-react-native';
import { Avatar } from '../../src/components/Avatar';
import { Button } from '../../src/components/Button';
import { NavBar } from '../../src/components/NavBar';
import { ScreenShell } from '../../src/components/ScreenShell';
import { Tag } from '../../src/components/Tag';
import { useAppStore } from '../../src/store/useAppStore';
import { Colors, Radii, Typography } from '../../src/theme/tokens';

// N1 · Request detail & N1m · Request detail (mentor)
export default function RequestDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const role = useAppStore((s) => s.role);
  const verificationStatus = useAppStore((s) => s.verificationStatus);
  const request = useAppStore((s) => s.requests.find((r) => r.id === id) || s.requests[0]);
  const addCommentToRequest = useAppStore((s) => s.addCommentToRequest);
  const [comment, setComment] = useState('');

  if (!request) return null;

  const handleSend = () => {
    if (!comment.trim()) return;
    addCommentToRequest(request.id, comment.trim());
    setComment('');
  };

  const handlePrimaryCta = () => {
    if (role === 'mentor') {
      if (verificationStatus !== 'verified') {
        router.push('/post/get-verified');
      } else {
        router.push(`/request/${request.id}/answer` as any);
      }
    } else {
      router.push(`/offers/${request.id}` as any);
    }
  };

  return (
    <ScreenShell edges={['top', 'bottom']}>
      <NavBar title="求助详情" />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          {/* Main question card */}
          <View style={styles.questionCard}>
            <View style={styles.authorRow}>
              <Avatar initials={request.initials} tone={request.avatarTone} size={40} />
              <View style={{ flex: 1 }}>
                <Text style={[Typography.titleM, { color: Colors.ink }]}>{request.author}</Text>
                <Text style={[Typography.captionRegular, { color: Colors.textTertiary }]}>
                  {request.meta}
                </Text>
              </View>
              {request.isOwn ? <Tag label="我的求助" tone="lemon" /> : null}
            </View>

            <Text style={[Typography.headingM, { color: Colors.ink }]}>{request.question}</Text>
            <Text style={[Typography.bodyM, { color: Colors.textSecondary }]}>{request.details}</Text>

            <View style={styles.tagsRow}>
              <Tag label={request.topic} tone="lavender" />
              <Tag label={request.school} tone="page" />
              {request.major ? <Tag label={request.major} tone="page" /> : null}
            </View>
          </View>

          {/* Offer / Mentor CTA banner */}
          <View style={[styles.ctaBanner, { backgroundColor: role === 'mentor' ? Colors.mint : Colors.lavender }]}>
            <View style={styles.ctaTopRow}>
              <View style={styles.ctaIcon}>
                <GraduationCap size={18} color={Colors.ink} strokeWidth={2.2} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[Typography.titleM, { color: Colors.ink }]}>
                  {role === 'mentor'
                    ? '有亲身经验可以解答？'
                    : `已有 ${request.offers.length} 位认证导师可答疑`}
                </Text>
                <Text style={[Typography.captionRegular, { color: Colors.ink70 }]}>
                  {role === 'mentor'
                    ? '发一段简短自我介绍并提议 1对1 通话时间。'
                    : '对比导师介绍、可约时间与咨询价格。'}
                </Text>
              </View>
            </View>
            <Button
              label={role === 'mentor' ? '我能解答' : `查看 ${request.offers.length} 个接单报价`}
              variant="primaryLArrow"
              fullWidth
              onPress={handlePrimaryCta}
            />
          </View>

          {/* Comments */}
          <View style={styles.commentsCard}>
            <Text style={[Typography.titleM, { color: Colors.ink }]}>
              评论（{request.comments.length}）
            </Text>

            {request.comments.length === 0 ? (
              <Text style={[Typography.bodyS, { color: Colors.textTertiary }]}>
                暂无评论，欢迎在下方补充讨论。
              </Text>
            ) : (
              request.comments.map((c) => (
                <View key={c.id} style={styles.commentItem}>
                  <Avatar initials={c.initials} tone={c.avatarTone} size={36} />
                  <View style={{ flex: 1, gap: 3 }}>
                    <View style={styles.commentMetaRow}>
                      <Text style={[Typography.bodySSemiBold, { color: Colors.ink }]}>
                        {c.author}
                      </Text>
                      <Text style={[Typography.captionRegular, { color: Colors.textTertiary }]}>
                        {c.roleLabel} · {c.timeAgo}
                      </Text>
                    </View>
                    <Text style={[Typography.bodyS, { color: Colors.textSecondary }]}>
                      {c.text}
                    </Text>
                  </View>
                </View>
              ))
            )}
          </View>
        </ScrollView>

        {/* Bottom comment composer */}
        <View style={styles.composerBar}>
          <TextInput
            value={comment}
            onChangeText={setComment}
            placeholder="写下有帮助的评论..."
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
  questionCard: {
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    padding: 18,
    gap: 12,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  ctaBanner: {
    borderRadius: Radii.card,
    padding: 18,
    gap: 14,
  },
  ctaTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  ctaIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.lemon,
    alignItems: 'center',
    justifyContent: 'center',
  },
  commentsCard: {
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    padding: 18,
    gap: 14,
  },
  commentItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  commentMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexWrap: 'wrap',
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
