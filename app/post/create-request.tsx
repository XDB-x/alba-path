import React, { useState } from 'react';
import { ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '../../src/components/Button';
import { Chip } from '../../src/components/Chip';
import { NavBar } from '../../src/components/NavBar';
import { ScreenShell } from '../../src/components/ScreenShell';
import { SCHOOLS } from '../../src/data/mockData';
import { useAppStore } from '../../src/store/useAppStore';
import { Colors, Radii, Typography } from '../../src/theme/tokens';

const TOPICS = ['学业选课', '校园生活', '申请季', '科研项目', '宿舍生活', '奖学金'];

// E2 · Post a request
export default function CreateRequestScreen() {
  const router = useRouter();
  const addRequest = useAppStore((s) => s.addRequest);

  const [question, setQuestion] = useState('');
  const [details, setDetails] = useState('');
  const [topic, setTopic] = useState('学业选课');
  const [school, setSchool] = useState(SCHOOLS[0].name);
  const [major, setMajor] = useState('经济学');
  const [anonymous, setAnonymous] = useState(false);

  const handlePublish = () => {
    const q = question.trim() || '大一同时兼顾科研和社团现实吗？';
    const id = addRequest({
      question: q,
      details: details.trim() || '想在提交申请前听听在读学长学姐最真实的体验和建议。',
      topic,
      school,
      major: major.trim() || undefined,
      anonymous,
    });
    router.replace({ pathname: '/post/request-published', params: { id } } as any);
  };

  return (
    <ScreenShell edges={['top', 'bottom']}>
      <NavBar title="发布求助" leftType="close" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={[Typography.displayL, { color: Colors.ink }]}>
            向在读学长姐提问
          </Text>
          <Text style={[Typography.bodyM, { color: Colors.textSecondary }]}>
            匹配的认证导师看到后会主动举手，你可以直接预约 1对1。
          </Text>
        </View>

        <View style={styles.field}>
          <Text style={[Typography.bodySSemiBold, { color: Colors.textSecondary }]}>
            你的问题
          </Text>
          <TextInput
            value={question}
            onChangeText={setQuestion}
            placeholder="例如：大一经济学课业压力有多大？"
            placeholderTextColor={Colors.textTertiary}
            multiline
            style={[Typography.bodyM, styles.questionInput]}
          />
        </View>

        <View style={styles.field}>
          <Text style={[Typography.bodySSemiBold, { color: Colors.textSecondary }]}>
            背景补充（选填）
          </Text>
          <TextInput
            value={details}
            onChangeText={setDetails}
            placeholder="可以说明你的年级、目标方向或正在纠结的选择..."
            placeholderTextColor={Colors.textTertiary}
            multiline
            style={[Typography.bodyM, styles.detailsInput]}
          />
        </View>

        <View style={styles.field}>
          <Text style={[Typography.bodySSemiBold, { color: Colors.textSecondary }]}>话题分类</Text>
          <View style={styles.chipsWrap}>
            {TOPICS.map((t) => (
              <Chip key={t} label={t} selected={topic === t} surface="white" onPress={() => setTopic(t)} />
            ))}
          </View>
        </View>

        <View style={styles.field}>
          <Text style={[Typography.bodySSemiBold, { color: Colors.textSecondary }]}>目标学校</Text>
          <View style={styles.chipsWrap}>
            {SCHOOLS.slice(0, 5).map((s) => (
              <Chip
                key={s.id}
                label={s.short}
                selected={school === s.name}
                surface="white"
                onPress={() => setSchool(s.name)}
              />
            ))}
          </View>
        </View>

        <View style={styles.field}>
          <Text style={[Typography.bodySSemiBold, { color: Colors.textSecondary }]}>
            意向专业（选填）
          </Text>
          <TextInput
            value={major}
            onChangeText={setMajor}
            placeholder="例如：经济学、计算机科学"
            placeholderTextColor={Colors.textTertiary}
            style={[Typography.bodyM, styles.singleInput]}
          />
        </View>

        <View style={styles.toggleCard}>
          <View style={{ flex: 1, gap: 2 }}>
            <Text style={[Typography.titleM, { color: Colors.ink }]}>匿名发布</Text>
            <Text style={[Typography.captionRegular, { color: Colors.textSecondary }]}>
              在公共信息流中隐藏你的昵称。
            </Text>
          </View>
          <Switch
            value={anonymous}
            onValueChange={setAnonymous}
            trackColor={{ false: Colors.line, true: Colors.ink }}
            thumbColor={Colors.white}
          />
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          label="发布求助"
          variant="primaryLArrow"
          fullWidth
          onPress={handlePublish}
        />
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
  questionInput: {
    minHeight: 84,
    borderRadius: 24,
    backgroundColor: Colors.white,
    padding: 16,
    textAlignVertical: 'top',
    color: Colors.ink,
  },
  detailsInput: {
    minHeight: 100,
    borderRadius: 24,
    backgroundColor: Colors.white,
    padding: 16,
    textAlignVertical: 'top',
    color: Colors.ink,
  },
  singleInput: {
    height: 52,
    borderRadius: 26,
    backgroundColor: Colors.white,
    paddingHorizontal: 18,
    color: Colors.ink,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  toggleCard: {
    backgroundColor: Colors.white,
    borderRadius: Radii.cardSm,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
});
