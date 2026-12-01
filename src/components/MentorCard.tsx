import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Check, Star } from 'lucide-react-native';
import { MentorProfile } from '../data/mockData';
import { Colors, Radii, Typography } from '../theme/tokens';
import { Avatar } from './Avatar';
import { Button } from './Button';
import { Tag } from './Tag';

interface MentorCardProps {
  mentor: MentorProfile;
  onPress?: () => void;
  onBookPress?: () => void;
  onFollowPress?: () => void;
  isFollowing?: boolean;
  compact?: boolean;
}

export function MentorCard({
  mentor,
  onPress,
  onBookPress,
  onFollowPress,
  isFollowing,
  compact = false,
}: MentorCardProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.headerRow}>
        <Avatar initials={mentor.initials} tone={mentor.avatarTone} size={48} />
        <View style={styles.metaCol}>
          <View style={styles.nameRow}>
            <Text style={[Typography.titleM, { color: Colors.ink }]}>{mentor.name}</Text>
            {mentor.verified ? (
              <View style={styles.verifiedBadge}>
                <Check size={11} color={Colors.ink} strokeWidth={3} />
              </View>
            ) : null}
          </View>
          <Text numberOfLines={1} style={[Typography.captionMedium, { color: Colors.textSecondary }]}>
            {mentor.school}
          </Text>
          <Text numberOfLines={1} style={[Typography.captionRegular, { color: Colors.textTertiary }]}>
            {mentor.major} · {mentor.year}
          </Text>
        </View>
        <View style={styles.priceBadge}>
          <Text style={[Typography.bodySSemiBold, { color: Colors.ink }]}>¥{mentor.price30}</Text>
          <Text style={[Typography.micro, { color: Colors.textSecondary }]}>/30分</Text>
        </View>
      </View>

      {!compact ? (
        <Text numberOfLines={2} style={[Typography.bodyS, { color: Colors.textSecondary }]}>
          {mentor.bio}
        </Text>
      ) : null}

      <View style={styles.tagsRow}>
        {mentor.topics.slice(0, 3).map((t) => (
          <Tag key={t} label={t} tone="page" />
        ))}
      </View>

      <View style={styles.footerRow}>
        <View style={styles.ratingRow}>
          <Star size={14} color={Colors.ink} fill={Colors.lemon} strokeWidth={1.8} />
          <Text style={[Typography.captionSemiBold, { color: Colors.ink }]}>
            {mentor.rating.toFixed(1)}
          </Text>
          <Text style={[Typography.captionRegular, { color: Colors.textTertiary }]}>
            ({mentor.sessionsCount} 次咨询)
          </Text>
        </View>

        <View style={styles.actions}>
          {onFollowPress ? (
            <Button
              label={isFollowing ? '已关注' : '关注'}
              variant={isFollowing ? 'tonalS' : 'primaryS'}
              onPress={onFollowPress}
            />
          ) : null}
          {onBookPress ? (
            <Button label="预约 1对1" variant="primaryS" onPress={onBookPress} />
          ) : null}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    padding: 18,
    gap: 12,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  metaCol: {
    flex: 1,
    gap: 2,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  verifiedBadge: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: Colors.lemon,
    alignItems: 'center',
    justifyContent: 'center',
  },
  priceBadge: {
    backgroundColor: Colors.page,
    borderRadius: 16,
    paddingHorizontal: 10,
    paddingVertical: 6,
    alignItems: 'center',
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  pressed: {
    opacity: 0.92,
  },
});
