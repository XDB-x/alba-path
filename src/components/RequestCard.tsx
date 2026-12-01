import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { GraduationCap, MessageCircle } from 'lucide-react-native';
import { RequestItem } from '../data/mockData';
import { Colors, Radii, Typography } from '../theme/tokens';
import { Avatar } from './Avatar';
import { Tag } from './Tag';

interface RequestCardProps {
  item: RequestItem;
  onPress?: () => void;
  onOffersPress?: () => void;
  showDetails?: boolean;
  mentorActionLabel?: string;
}

export function RequestCard({
  item,
  onPress,
  onOffersPress,
  showDetails = true,
  mentorActionLabel,
}: RequestCardProps) {
  const offersLabel =
    mentorActionLabel || `${item.offers.length} 位导师可答疑`;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.headerRow}>
        <Avatar initials={item.initials} tone={item.avatarTone} size={36} />
        <View style={styles.authorMeta}>
          <Text numberOfLines={1} style={[Typography.bodySSemiBold, { color: Colors.ink }]}>
            {item.author}
          </Text>
          <Text numberOfLines={1} style={[Typography.captionRegular, { color: Colors.textTertiary }]}>
            {item.meta}
          </Text>
        </View>
        {item.isOwn ? <Tag label="我的求助" tone="lemon" /> : null}
      </View>

      <Text style={[Typography.headingS, { color: Colors.ink }]}>{item.question}</Text>

      {showDetails && item.details ? (
        <Text numberOfLines={2} style={[Typography.bodyS, { color: Colors.textSecondary }]}>
          {item.details}
        </Text>
      ) : null}

      <View style={styles.tagsRow}>
        <Tag label={item.topic} tone="lavender" />
        <Tag label={item.school} tone="page" />
        {item.major ? <Tag label={item.major} tone="page" /> : null}
      </View>

      <View style={styles.footerRow}>
        <View style={styles.comments}>
          <MessageCircle size={15} color={Colors.textTertiary} strokeWidth={1.8} />
          <Text style={[Typography.captionRegular, { color: Colors.textTertiary }]}>
            {item.comments.length} 条评论
          </Text>
        </View>

        <Pressable
          onPress={onOffersPress || onPress}
          style={({ pressed }) => [styles.offerPill, pressed && styles.pressed]}
        >
          <View style={styles.offerIcon}>
            <GraduationCap size={13} color={Colors.ink} strokeWidth={2.2} />
          </View>
          <Text style={[Typography.captionSemiBold, { color: Colors.white }]}>
            {offersLabel}
          </Text>
        </Pressable>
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
    gap: 10,
  },
  authorMeta: {
    flex: 1,
    gap: 1,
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
  comments: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  offerPill: {
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.ink,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 4,
    paddingRight: 12,
    gap: 8,
  },
  offerIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.lemon,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.9,
  },
});
