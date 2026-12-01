import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '../../src/components/Button';
import { Chip } from '../../src/components/Chip';
import { NavBar } from '../../src/components/NavBar';
import { ScreenShell } from '../../src/components/ScreenShell';
import { MentorPost } from '../../src/data/mockData';
import { useAppStore } from '../../src/store/useAppStore';
import { Colors, Typography } from '../../src/theme/tokens';

const TOPICS = ['学业选课', '校园生活', '申请季', '科研项目', '实习求职'];
const TONES: { key: MentorPost['cardTone']; color: string }[] = [
  { key: 'apricot', color: Colors.apricotSoft },
  { key: 'pink', color: Colors.pinkSoft },
  { key: 'lavender', color: Colors.lavenderSoft },
  { key: 'sky', color: Colors.skySoft },
  { key: 'mint', color: Colors.mintSoft },
];

// E4 · Write a mentor post
export default function WriteMentorPostScreen() {
  const router = useRouter();
  const addMentorPost = useAppStore((s) => s.addMentorPost);

  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [topic, setTopic] = useState('学业选课');
  const [cardTone, setCardTone] = useState<MentorPost['cardTone']>('apricot');

  const handlePublish = () => {
    const id = addMentorPost({
      title: title.trim() || 'JHU 大一入学前我最希望早点知道的 5 件事',
      body:
        body.trim() ||
        '从大一研讨课选课技巧到如何善用隐藏成绩制，整理了一份过来人的真实避坑清单。',
      topic,
      school: '约翰霍普金斯大学',
      cardTone,
    });
    router.replace({ pathname: '/post/post-published', params: { id } } as any);
  };

  return (
    <ScreenShell edges={['top', 'bottom']}>
      <NavBar title="发布学长笔记" leftType="close" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={[Typography.displayL, { color: Colors.ink }]}>
            分享真实校园经验
          </Text>
          <Text style={[Typography.bodyM, { color: Colors.textSecondary }]}>
            优质笔记会展示在发现页，帮助更多学生了解你并预约 1对1 咨询。
          </Text>
        </View>

        <View style={styles.field}>
          <Text style={[Typography.bodySSemiBold, { color: Colors.textSecondary }]}>标题</Text>
          <TextInput
            value={title}
            onChangeText={setTitle}
            placeholder="例如：JHU 大一「隐藏成绩制」到底有多香？"
            placeholderTextColor={Colors.textTertiary}
            style={[Typography.bodyM, styles.singleInput]}
          />
        </View>

        <View style={styles.field}>
          <Text style={[Typography.bodySSemiBold, { color: Colors.textSecondary }]}>正文内容</Text>
          <TextInput
            value={body}
            onChangeText={setBody}
            multiline
            placeholder="分享真实选课感受、每周作息、宿舍建议或申请经验..."
            placeholderTextColor={Colors.textTertiary}
            style={[Typography.bodyM, styles.textArea]}
          />
        </View>

        <View style={styles.field}>
          <Text style={[Typography.bodySSemiBold, { color: Colors.textSecondary }]}>话题标签</Text>
          <View style={styles.chipsWrap}>
            {TOPICS.map((t) => (
              <Chip key={t} label={t} selected={topic === t} surface="white" onPress={() => setTopic(t)} />
            ))}
          </View>
        </View>

        <View style={styles.field}>
          <Text style={[Typography.bodySSemiBold, { color: Colors.textSecondary }]}>卡片主题色</Text>
          <View style={styles.swatchesRow}>
            {TONES.map((t) => (
              <Pressable
                key={t.key}
                onPress={() => setCardTone(t.key)}
                style={[
                  styles.swatch,
                  { backgroundColor: t.color },
                  cardTone === t.key && styles.swatchActive,
                ]}
              />
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button label="发布笔记" variant="primaryLArrow" fullWidth onPress={handlePublish} />
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 24,
    gap: 16,
  },
  header: {
    paddingHorizontal: 4,
    gap: 4,
  },
  field: {
    gap: 8,
  },
  singleInput: {
    height: 54,
    borderRadius: 27,
    backgroundColor: Colors.white,
    paddingHorizontal: 18,
    color: Colors.ink,
  },
  textArea: {
    minHeight: 140,
    borderRadius: 24,
    backgroundColor: Colors.white,
    padding: 16,
    textAlignVertical: 'top',
    color: Colors.ink,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  swatchesRow: {
    flexDirection: 'row',
    gap: 12,
  },
  swatch: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  swatchActive: {
    borderWidth: 2.5,
    borderColor: Colors.ink,
  },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
});
