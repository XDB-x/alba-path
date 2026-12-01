import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import {
  ArrowLeftRight,
  ChevronRight,
  FileText,
  Settings,
  ShieldCheck,
  Sparkles,
  Wallet,
} from 'lucide-react-native';
import { Avatar } from '../../src/components/Avatar';
import { ScreenShell } from '../../src/components/ScreenShell';
import { FloatingTabBar } from '../../src/components/TabBar';
import { Tag } from '../../src/components/Tag';
import { useAppStore } from '../../src/store/useAppStore';
import { Colors, Radii, Typography } from '../../src/theme/tokens';

// U1 · Me (consumer) & U2 · Me (mentor)
export default function MeScreen() {
  const router = useRouter();
  const role = useAppStore((s) => s.role);
  const setRole = useAppStore((s) => s.setRole);
  const verificationStatus = useAppStore((s) => s.verificationStatus);
  const requests = useAppStore((s) => s.requests);
  const bookings = useAppStore((s) => s.bookings);
  const availableBalance = useAppStore((s) => s.availableBalance);
  const followedMentorIds = useAppStore((s) => s.followedMentorIds);

  const isMentor = role === 'mentor';
  const myRequestsCount = requests.filter((r) => r.isOwn).length;

  return (
    <ScreenShell edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Profile hero card */}
        <View
          style={[
            styles.profileCard,
            { backgroundColor: isMentor ? Colors.apricot : Colors.lavender },
          ]}
        >
          <View style={styles.profileTop}>
            <Avatar
              initials={isMentor ? '思' : '林'}
              tone={isMentor ? 'sky' : 'apricot'}
              size={64}
              ring
            />
            <View style={{ flex: 1, gap: 4 }}>
              <Text style={[Typography.headingM, { color: Colors.ink }]}>
                {isMentor ? '陈思琪' : '林子轩'}
              </Text>
              <Text style={[Typography.bodyS, { color: Colors.ink70 }]}>
                {isMentor
                  ? '约翰霍普金斯大学 · 经济学'
                  : '高二学生 · 2031届申请'}
              </Text>
              <Tag
                label={
                  isMentor
                    ? verificationStatus === 'verified'
                      ? '已认证导师'
                      : verificationStatus === 'submitted'
                      ? '认证审核中'
                      : verificationStatus === 'rejected'
                      ? '认证需补充材料'
                      : '尚未认证'
                    : '学生 / 家长'
                }
                tone={isMentor && verificationStatus === 'verified' ? 'lemon' : 'white'}
              />
            </View>
          </View>

          <View style={styles.statsRow}>
            {isMentor ? (
              <>
                <View style={styles.statBox}>
                  <Text style={[Typography.titleL, { color: Colors.ink }]}>
                    ¥{availableBalance.toFixed(0)}
                  </Text>
                  <Text style={[Typography.captionRegular, { color: Colors.ink70 }]}>可提现余额</Text>
                </View>
                <View style={styles.statBox}>
                  <Text style={[Typography.titleL, { color: Colors.ink }]}>34</Text>
                  <Text style={[Typography.captionRegular, { color: Colors.ink70 }]}>完成咨询</Text>
                </View>
                <View style={styles.statBox}>
                  <Text style={[Typography.titleL, { color: Colors.ink }]}>4.9 ★</Text>
                  <Text style={[Typography.captionRegular, { color: Colors.ink70 }]}>综合评分</Text>
                </View>
              </>
            ) : (
              <>
                <View style={styles.statBox}>
                  <Text style={[Typography.titleL, { color: Colors.ink }]}>{myRequestsCount}</Text>
                  <Text style={[Typography.captionRegular, { color: Colors.ink70 }]}>我的求助</Text>
                </View>
                <View style={styles.statBox}>
                  <Text style={[Typography.titleL, { color: Colors.ink }]}>{bookings.length}</Text>
                  <Text style={[Typography.captionRegular, { color: Colors.ink70 }]}>预约记录</Text>
                </View>
                <View style={styles.statBox}>
                  <Text style={[Typography.titleL, { color: Colors.ink }]}>
                    {followedMentorIds.length}
                  </Text>
                  <Text style={[Typography.captionRegular, { color: Colors.ink70 }]}>已关注</Text>
                </View>
              </>
            )}
          </View>
        </View>

        {/* Role switcher card */}
        <Pressable
          onPress={() => setRole(isMentor ? 'consumer' : 'mentor')}
          style={styles.switchRoleCard}
        >
          <View style={styles.switchIcon}>
            <ArrowLeftRight size={18} color={Colors.ink} />
          </View>
          <View style={{ flex: 1, gap: 2 }}>
            <Text style={[Typography.titleM, { color: Colors.white }]}>
              切换为「{isMentor ? '学生 / 家长' : '认证导师'}」视角
            </Text>
            <Text style={[Typography.captionRegular, { color: Colors.white60 }]}>
              {isMentor
                ? '浏览目标院校、发布求助并预约 1对1 咨询'
                : '抢答学生求助、发布校园笔记并管理收益'}
            </Text>
          </View>
          <ChevronRight size={18} color={Colors.lemon} />
        </Pressable>

        {/* Menu list */}
        <View style={styles.menuCard}>
          {isMentor ? (
            <>
              <Pressable
                onPress={() => router.push('/me/earnings')}
                style={styles.menuRow}
              >
                <View style={[styles.menuIcon, { backgroundColor: Colors.mintSoft }]}>
                  <Wallet size={18} color={Colors.ink} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[Typography.titleM, { color: Colors.ink }]}>收益账单</Text>
                  <Text style={[Typography.captionRegular, { color: Colors.textSecondary }]}>
                    当前可提现 ¥{availableBalance.toFixed(2)}
                  </Text>
                </View>
                <ChevronRight size={18} color={Colors.textTertiary} />
              </Pressable>

              <View style={styles.divider} />

              <Pressable
                onPress={() => router.push('/me/verification-topics')}
                style={styles.menuRow}
              >
                <View style={[styles.menuIcon, { backgroundColor: Colors.skySoft }]}>
                  <ShieldCheck size={18} color={Colors.ink} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[Typography.titleM, { color: Colors.ink }]}>
                    认证状态与擅长话题
                  </Text>
                  <Text style={[Typography.captionRegular, { color: Colors.textSecondary }]}>
                    管理对外展示的擅长领域与认证状态
                  </Text>
                </View>
                <ChevronRight size={18} color={Colors.textTertiary} />
              </Pressable>

              <View style={styles.divider} />

              <Pressable
                onPress={() => router.push('/verify/step1')}
                style={styles.menuRow}
              >
                <View style={[styles.menuIcon, { backgroundColor: Colors.lemon }]}>
                  <Sparkles size={18} color={Colors.ink} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[Typography.titleM, { color: Colors.ink }]}>
                    导师 5 步认证向导 (V1–V5)
                  </Text>
                  <Text style={[Typography.captionRegular, { color: Colors.textSecondary }]}>
                    完整体验在校生身份认证提交流程
                  </Text>
                </View>
                <ChevronRight size={18} color={Colors.textTertiary} />
              </Pressable>
            </>
          ) : (
            <>
              <Pressable
                onPress={() => router.push('/me/my-requests')}
                style={styles.menuRow}
              >
                <View style={[styles.menuIcon, { backgroundColor: Colors.lavenderSoft }]}>
                  <FileText size={18} color={Colors.ink} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[Typography.titleM, { color: Colors.ink }]}>我的求助</Text>
                  <Text style={[Typography.captionRegular, { color: Colors.textSecondary }]}>
                    共 {myRequestsCount} 条进行中的提问与导师报价
                  </Text>
                </View>
                <ChevronRight size={18} color={Colors.textTertiary} />
              </Pressable>
            </>
          )}

          <View style={styles.divider} />

          <Pressable
            onPress={() => router.push('/me/general')}
            style={styles.menuRow}
          >
            <View style={[styles.menuIcon, { backgroundColor: Colors.page }]}>
              <Settings size={18} color={Colors.ink} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[Typography.titleM, { color: Colors.ink }]}>通用设置</Text>
              <Text style={[Typography.captionRegular, { color: Colors.textSecondary }]}>
                账号安全、消息提醒、引导页回放
              </Text>
            </View>
            <ChevronRight size={18} color={Colors.textTertiary} />
          </Pressable>
        </View>
      </ScrollView>

      <FloatingTabBar activeTab="me" />
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 120,
    gap: 12,
  },
  profileCard: {
    borderRadius: Radii.hero,
    padding: 20,
    gap: 16,
  },
  profileTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  statBox: {
    flex: 1,
    backgroundColor: Colors.white60,
    borderRadius: 20,
    paddingVertical: 10,
    alignItems: 'center',
    gap: 2,
  },
  switchRoleCard: {
    backgroundColor: Colors.ink,
    borderRadius: Radii.card,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  switchIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.lemon,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuCard: {
    backgroundColor: Colors.white,
    borderRadius: Radii.card,
    paddingVertical: 6,
    paddingHorizontal: 14,
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  divider: {
    height: 1,
    backgroundColor: Colors.fog,
  },
});
