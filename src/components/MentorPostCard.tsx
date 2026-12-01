import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Check, Heart, MessageCircle } from 'lucide-react-native';
import { MentorPost, MentorProfile } from '../data/mockData';
import { Colors, Radii, Typography } from '../theme/tokens';
import { Avatar } from './Avatar';
import { Tag } from './Tag';

const CARD_BG: Record<MentorPost['cardTone'], string> = {
  apricot: Colors.apricotSoft,
  pink: Colors.pinkSoft,
  lavender: Colors.lavenderSoft,
  sky: Colors.skySoft,
  mint: Colors.mintSoft,
  white: Colors.white,
};

interface MentorPostCardProps {
  post: MentorPost;
  mentor?: MentorProfile;
  onPress?: () => void;
  onLikePress?: () => void;
  onMentorPress?: () => void;
}

export function MentorPostCard({
  post,
  mentor,
  onPress,
  onLikePress,
  onMentorPress,
}: MentorPostCardProps) {
  const bg = CARD_BG[post.cardTone];

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, { backgroundColor: bg }, pressed && styles.pressed]}
    >
      <Pressable onPress={onMentorPress || onPress} style={styles.headerRow}>
        <Avatar
          initials={mentor?.initials || 'M'}
          tone={mentor?.avatarTone || 'sky'}
          size={36}
          ring
        />
        <View style={styles.metaCol}>
          <View style={styles.nameRow}>
            <Text style={[Typography.bodySSemiBold, { color: Colors.ink }]}>
              {mentor?.name || '认证导师'}
            </Text>
            <View style={styles.verifiedDot}>
              <Check size={10} color={Colors.ink} strokeWidth={3} />
            </View>
          </View>
          <Text numberOfLines={1} style={[Typography.captionRegular, { color: Colors.ink70 }]}>
            {post.school} · {post.timeAgo}
          </Text>
        </View>
        <Tag label={post.topic} tone="white" />
      </Pressable>

      <Text style={[Typography.headingS, { color: Colors.ink }]}>{post.title}</Text>
      <Text numberOfLines={3} style={[Typography.bodyS, { color: Colors.ink70 }]}>
        {post.body}
      </Text>

      <View style={styles.footerRow}>
        <Pressable onPress={onLikePress} style={styles.metric}>
          <Heart
            size={16}
            color={Colors.ink}
            fill={post.isLiked ? Colors.ink : 'transparent'}
            strokeWidth={1.8}
          />
          <Text style={[Typography.captionMedium, { color: Colors.ink }]}>
            {post.likesCount}
          </Text>
        </Pressable>

        <View style={styles.metric}>
          <MessageCircle size={16} color={Colors.ink70} strokeWidth={1.8} />
          <Text style={[Typography.captionMedium, { color: Colors.ink70 }]}>
            {post.comments.length}
          </Text>
        </View>

        <View style={{ flex: 1 }} />
        <Tag label="学长笔记" tone="glass" />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: Radii.card,
    padding: 18,
    gap: 12,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  metaCol: {
    flex: 1,
    gap: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  verifiedDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: Colors.lemon,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  metric: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  pressed: {
    opacity: 0.92,
  },
});
