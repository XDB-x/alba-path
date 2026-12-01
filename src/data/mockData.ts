import { AvatarTone } from '../theme/tokens';

export type UserRole = 'consumer' | 'mentor';
export type MentorVerificationStatus = 'none' | 'submitted' | 'verified' | 'rejected';

export interface CommentItem {
  id: string;
  author: string;
  initials: string;
  avatarTone: AvatarTone;
  roleLabel: string;
  text: string;
  timeAgo: string;
}

export interface MentorOffer {
  id: string;
  mentorId: string;
  note: string;
  proposedTime: string;
  price: number;
  createdAt: string;
}

export interface RequestItem {
  id: string;
  author: string;
  initials: string;
  avatarTone: AvatarTone;
  meta: string;
  isOwn: boolean;
  question: string;
  details: string;
  topic: string;
  school: string;
  major?: string;
  comments: CommentItem[];
  offers: MentorOffer[];
}

export interface MentorReview {
  id: string;
  author: string;
  initials: string;
  avatarTone: AvatarTone;
  rating: number;
  text: string;
  date: string;
}

export interface MentorProfile {
  id: string;
  name: string;
  initials: string;
  avatarTone: AvatarTone;
  school: string;
  major: string;
  year: string;
  verified: boolean;
  verifiedMethod: string;
  verifiedDate: string;
  rating: number;
  sessionsCount: number;
  responseTime: string;
  price30: number;
  price60: number;
  bio: string;
  topics: string[];
  availableDays: { day: string; date: string; slots: string[] }[];
  reviews: MentorReview[];
}

export interface MentorPost {
  id: string;
  mentorId: string;
  title: string;
  body: string;
  topic: string;
  school: string;
  timeAgo: string;
  likesCount: number;
  isLiked: boolean;
  cardTone: 'apricot' | 'pink' | 'lavender' | 'sky' | 'mint' | 'white';
  comments: CommentItem[];
}

export type BookingStatus =
  | 'pending_mentor'
  | 'upcoming'
  | 'in_session'
  | 'completed'
  | 'declined'
  | 'refunded';

export interface BookingItem {
  id: string;
  mentorId: string;
  studentName: string;
  studentInitials: string;
  studentTone: AvatarTone;
  format: '30分钟视频' | '30分钟语音' | '60分钟深度咨询';
  dateLabel: string;
  timeLabel: string;
  price: number;
  mentorEarnings: number;
  questions: string;
  status: BookingStatus;
  rating?: number;
  reviewText?: string;
  sessionSummary?: string;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  sender: 'me' | 'peer';
  text: string;
  time: string;
}

export interface ChatThread {
  id: string;
  peerName: string;
  peerInitials: string;
  peerTone: AvatarTone;
  peerSubtitle: string;
  unreadCount: number;
  lastTime: string;
  messages: ChatMessage[];
}

export interface NoticeItem {
  id: string;
  type: 'activity' | 'booking';
  title: string;
  body: string;
  timeAgo: string;
  unread: boolean;
  tone: AvatarTone;
  targetRoute?: string;
}

export interface EarningTransaction {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  amount: number;
  type: 'credit' | 'payout';
}

export const SCHOOLS = [
  { id: 'jhu', name: '约翰霍普金斯大学', short: 'JHU', location: '巴尔的摩 · 马里兰州', mentorsCount: 42, postsCount: 128 },
  { id: 'duke', name: '杜克大学', short: 'Duke', location: '达勒姆 · 北卡罗来纳州', mentorsCount: 38, postsCount: 96 },
  { id: 'cmu', name: '卡内基梅隆大学', short: 'CMU', location: '匹兹堡 · 宾夕法尼亚州', mentorsCount: 51, postsCount: 164 },
  { id: 'nyu', name: '纽约大学', short: 'NYU', location: '纽约 · 纽约州', mentorsCount: 64, postsCount: 215 },
  { id: 'ucla', name: '加州大学洛杉矶分校', short: 'UCLA', location: '洛杉矶 · 加州', mentorsCount: 57, postsCount: 189 },
  { id: 'uchicago', name: '芝加哥大学', short: 'UChicago', location: '芝加哥 · 伊利诺伊州', mentorsCount: 29, postsCount: 84 },
  { id: 'cornell', name: '康奈尔大学', short: 'Cornell', location: '伊萨卡 · 纽约州', mentorsCount: 46, postsCount: 141 },
];

export const ALL_CHANNELS = [
  '推荐',
  '同校',
  '申请季',
  '校园生活',
  '学业选课',
  '科研项目',
  '转学经验',
  '奖学金',
  '实习求职',
  '宿舍餐饮',
];

export const INITIAL_MENTORS: MentorProfile[] = [
  {
    id: 'm1',
    name: '陈思琪',
    initials: '思',
    avatarTone: 'sky',
    school: '约翰霍普金斯大学',
    major: '经济学 & 应用数学',
    year: '大三 · 2027届',
    verified: true,
    verifiedMethod: '学校 .edu 邮箱 + 在读成绩单验证',
    verifiedDate: '2026年9月已认证',
    rating: 4.9,
    sessionsCount: 34,
    responseTime: '通常 2 小时内回复',
    price30: 268,
    price60: 488,
    bio: 'JHU 经济学与应用数学双专业在读，可以和你聊聊大一真实课业压力、宿舍怎么选、以及大一如何顺利拿到本科科研机会。',
    topics: ['学业选课', '课程压力', '双专业', '科研项目', '宿舍生活'],
    availableDays: [
      { day: '周四', date: '12月3日', slots: ['19:00', '20:00', '21:00'] },
      { day: '周五', date: '12月4日', slots: ['16:00', '18:30', '21:00'] },
      { day: '周六', date: '12月5日', slots: ['10:00', '14:00', '17:00'] },
      { day: '周日', date: '12月6日', slots: ['11:00', '15:00', '20:00'] },
    ],
    reviews: [
      {
        id: 'rev1',
        author: '林子轩',
        initials: '林',
        avatarTone: 'apricot',
        rating: 5,
        text: '对经济+数学双专业的课业压力讲得特别真实，帮我避开了大一选课的大坑。',
        date: '2周前',
      },
      {
        id: 'rev2',
        author: '高二学生家长',
        initials: '家',
        avatarTone: 'pink',
        rating: 5,
        text: '把巴尔的摩校园周边安全、食堂餐卡和导师制度都解释得清清楚楚，非常安心。',
        date: '1个月前',
      },
    ],
  },
  {
    id: 'm2',
    name: '王以恒',
    initials: '恒',
    avatarTone: 'mint',
    school: '杜克大学',
    major: '公共政策 & 计算机',
    year: '大四 · 2026届',
    verified: true,
    verifiedMethod: '学校 .edu 邮箱 + 学生证验证',
    verifiedDate: '2026年8月已认证',
    rating: 4.8,
    sessionsCount: 27,
    responseTime: '通常 3 小时内回复',
    price30: 298,
    price60: 528,
    bio: '杜克西校区大四在读，曾任大二宿舍 RA。关于杜克三年校内住宿保障、QuadEx 书院制度，以及 CS+人文跨学科修读都可以问我。',
    topics: ['校园生活', '宿舍生活', '学业选课', '实习求职'],
    availableDays: [
      { day: '周四', date: '12月3日', slots: ['18:00', '20:30'] },
      { day: '周五', date: '12月4日', slots: ['15:00', '17:00', '19:30'] },
      { day: '周六', date: '12月5日', slots: ['13:00', '16:00'] },
    ],
    reviews: [
      {
        id: 'rev3',
        author: '周凯文',
        initials: '周',
        avatarTone: 'lavender',
        rating: 5,
        text: '终于搞懂东校区、西校区宿舍和 QuadEx 分配规则了，超值！',
        date: '3周前',
      },
    ],
  },
  {
    id: 'm3',
    name: '李可心',
    initials: '心',
    avatarTone: 'pink',
    school: '卡内基梅隆大学',
    major: '计算机科学 (SCS)',
    year: '大三 · 2027届',
    verified: true,
    verifiedMethod: '学校 .edu 邮箱 + 在读证明验证',
    verifiedDate: '2026年10月已认证',
    rating: 5.0,
    sessionsCount: 19,
    responseTime: '通常 1 小时内回复',
    price30: 320,
    price60: 580,
    bio: 'CMU 计算机学院大三，顺利通关 15-122 和 15-213 还能每周参加社团。帮你客观判断 CMU CS 的真实氛围是否适合你。',
    topics: ['学业选课', '申请季', '实习求职', '科研项目'],
    availableDays: [
      { day: '周五', date: '12月4日', slots: ['17:00', '20:00'] },
      { day: '周六', date: '12月5日', slots: ['11:00', '15:00', '19:00'] },
      { day: '周日', date: '12月6日', slots: ['14:00', '18:00'] },
    ],
    reviews: [
      {
        id: 'rev4',
        author: '黄诗雨',
        initials: '诗',
        avatarTone: 'sky',
        rating: 5,
        text: 'ED 选校前最值得的 30 分钟，客观真诚，没有任何套话。',
        date: '1周前',
      },
    ],
  },
  {
    id: 'm4',
    name: '顾明哲',
    initials: '明',
    avatarTone: 'apricot',
    school: '约翰霍普金斯大学',
    major: '生物医学工程 (BME)',
    year: '大四 · 2026届',
    verified: true,
    verifiedMethod: '学校 .edu 邮箱 + 学生证验证',
    verifiedDate: '2026年9月已认证',
    rating: 4.9,
    sessionsCount: 41,
    responseTime: '通常 4 小时内回复',
    price30: 280,
    price60: 498,
    bio: 'JHU BME 大四在读，目前在医学院实验室做课题。欢迎咨询 BME 直录、医学预科 GPA 难度及巴尔的摩生活日常。',
    topics: ['申请季', '科研项目', '学业选课', '医学预科'],
    availableDays: [
      { day: '周四', date: '12月3日', slots: ['20:00', '21:30'] },
      { day: '周六', date: '12月5日', slots: ['10:30', '13:30'] },
    ],
    reviews: [],
  },
];

export const INITIAL_REQUESTS: RequestItem[] = [
  {
    id: 'req1',
    author: '林子轩',
    initials: '林',
    avatarTone: 'apricot',
    meta: '高二学生 · 2小时前',
    isOwn: true,
    question: 'JHU 大一经济学课业压力有多大？同时修双专业现实吗？',
    details:
      '打算 ED 申请约翰霍普金斯大学，想把经济学和应用数学或 CS 搭配成双专业。想了解每周作业大概占多少小时，大一还能不能参加社团活动。',
    topic: '学业选课',
    school: '约翰霍普金斯大学',
    major: '经济学',
    comments: [
      {
        id: 'c1',
        author: '陈思琪',
        initials: '思',
        avatarTone: 'sky',
        roleLabel: 'JHU · 经济学',
        text: '完全现实！大一秋季有 Covered Grades（隐藏成绩/通过制）缓冲，适应节奏会轻松很多。',
        timeAgo: '1小时前',
      },
      {
        id: 'c2',
        author: '顾明哲',
        initials: '明',
        avatarTone: 'apricot',
        roleLabel: 'JHU · BME',
        text: '身边很多同学都是 Econ + AMS 双专业，统计和微积分学分重合度很高。',
        timeAgo: '45分钟前',
      },
    ],
    offers: [
      {
        id: 'off1',
        mentorId: 'm1',
        note: '我本人就在 JHU 读经济+应用数学双专业！可以对着我的四年修课表带你一步步拆解。',
        proposedTime: '周四 · 21:00',
        price: 268,
        createdAt: '1小时前',
      },
      {
        id: 'off2',
        mentorId: 'm4',
        note: '可以帮你对比 JHU 理工科和经济系的作业强度，以及大一隐藏成绩政策的正确用法。',
        proposedTime: '周四 · 20:00',
        price: 280,
        createdAt: '30分钟前',
      },
    ],
  },
  {
    id: 'req2',
    author: '高二学生家长',
    initials: '家',
    avatarTone: 'pink',
    meta: '匿名 · 5小时前',
    isOwn: false,
    question: '杜克大学大一之后还能保证校内住宿吗？',
    details:
      '正在对比几所学校的宿舍条件，想了解大二和大三校内住宿的真实情况，包括食堂餐卡和去教学楼的通勤距离。',
    topic: '校园生活',
    school: '杜克大学',
    comments: [
      {
        id: 'c3',
        author: '王以恒',
        initials: '恒',
        avatarTone: 'mint',
        roleLabel: '杜克 · 大四',
        text: '可以的！杜克实行 QuadEx 制度，要求前三年住校，所以大二和大三校内宿舍都是保证分配的。',
        timeAgo: '3小时前',
      },
    ],
    offers: [
      {
        id: 'off3',
        mentorId: 'm2',
        note: '前宿舍 RA 来答疑！可以详细拆解东/西校区宿舍差异、餐卡配置和大二换宿流程。',
        proposedTime: '周五 · 17:00',
        price: 298,
        createdAt: '2小时前',
      },
    ],
  },
  {
    id: 'req3',
    author: '周凯文',
    initials: '周',
    avatarTone: 'lavender',
    meta: '高三学生 · 8小时前',
    isOwn: false,
    question: 'CMU 计算机真的每天写代码到通宵吗？平时还有社交生活吗？',
    details:
      '我非常喜欢写代码和数学，但老听说 15-213 每周都在熬大夜。想听听在读学长学姐最真实的日常作息。',
    topic: '申请季',
    school: '卡内基梅隆大学',
    major: '计算机科学',
    comments: [],
    offers: [
      {
        id: 'off4',
        mentorId: 'm3',
        note: 'SCS 大三在读，可以给你看我真实的一周时间表，包括课程时长、社团和周末生活。',
        proposedTime: '周六 · 15:00',
        price: 320,
        createdAt: '4小时前',
      },
    ],
  },
];

export const INITIAL_POSTS: MentorPost[] = [
  {
    id: 'p1',
    mentorId: 'm1',
    title: 'JHU 大一「隐藏成绩制」到底有多香？过来人的真实体验',
    body: '很多申请者听说过约翰霍普金斯的 Covered Grades，但真正开学后才发现它能帮你省掉多少焦虑。这篇文章分享我如何利用大一秋季大胆探索高阶应用数学课而不影响 GPA，以及春季选课最容易踩的一个坑。',
    topic: '学业选课',
    school: '约翰霍普金斯大学',
    timeAgo: '3小时前',
    likesCount: 48,
    isLiked: false,
    cardTone: 'apricot',
    comments: [
      {
        id: 'pc1',
        author: '林子轩',
        initials: '林',
        avatarTone: 'apricot',
        roleLabel: '高二学生',
        text: '太有帮助了！请问隐藏成绩以后申请研究生或医学院时会被要求公开吗？',
        timeAgo: '2小时前',
      },
    ],
  },
  {
    id: 'p2',
    mentorId: 'm2',
    title: '东校区 vs 西校区：杜克大学宿舍与食堂真实避坑指南',
    body: '杜克所有大一新生都住在东校区，交朋友非常容易。坐 C1 校车去西校区只要 7 分钟，而且 Marketplace 周末早午餐真的很顶。这篇带你看看大二搬进西校区 Quad 之后生活会发生哪些变化。',
    topic: '校园生活',
    school: '杜克大学',
    timeAgo: '6小时前',
    likesCount: 62,
    isLiked: true,
    cardTone: 'pink',
    comments: [],
  },
  {
    id: 'p3',
    mentorId: 'm3',
    title: 'CMU 计算机大三真实一周作息记录（精确到小时）',
    body: '连续两周记录了每一小时的去向：每周 14 小时上课与讨论、22 小时作业与项目、6 小时街舞社团，以及每天稳稳睡够 7.5 小时。秘诀其实就一条：作业提前 3 天动手。',
    topic: '学业选课',
    school: '卡内基梅隆大学',
    timeAgo: '1天前',
    likesCount: 91,
    isLiked: false,
    cardTone: 'sky',
    comments: [],
  },
];

export const INITIAL_BOOKINGS: BookingItem[] = [
  {
    id: 'bk1',
    mentorId: 'm1',
    studentName: '林子轩',
    studentInitials: '林',
    studentTone: 'apricot',
    format: '30分钟视频',
    dateLabel: '周四 · 12月3日',
    timeLabel: '21:00',
    price: 268,
    mentorEarnings: 235.84,
    questions: '想对比经济学和应用数学双专业的课业压力，顺便请教大一宿舍怎么选。',
    status: 'upcoming',
    createdAt: '今天 14:15',
  },
  {
    id: 'bk2',
    mentorId: 'm2',
    studentName: '林子轩',
    studentInitials: '林',
    studentTone: 'apricot',
    format: '30分钟语音',
    dateLabel: '周六 · 11月21日',
    timeLabel: '16:00',
    price: 298,
    mentorEarnings: 262.24,
    questions: '咨询杜克 QuadEx 住宿政策以及公共政策专业的核心必修课。',
    status: 'completed',
    rating: 5,
    reviewText: '讲得非常清晰真诚！',
    sessionSummary: '详细梳理了 QuadEx 住宿保障、东校区宿舍对比，以及大一通识研讨课推荐清单。',
    createdAt: '2026年11月18日',
  },
  {
    id: 'bk3',
    mentorId: 'm1',
    studentName: '高二学生家长',
    studentInitials: '家',
    studentTone: 'pink',
    format: '30分钟视频',
    dateLabel: '周五 · 12月4日',
    timeLabel: '18:30',
    price: 268,
    mentorEarnings: 235.84,
    questions: '想详细了解 JHU 大一学术指导、食堂餐卡选择，以及 Homewood 校区周边安全情况。',
    status: 'pending_mentor',
    createdAt: '今天 16:10',
  },
];

export const INITIAL_CHATS: ChatThread[] = [
  {
    id: 'ch1',
    peerName: '陈思琪',
    peerInitials: '思',
    peerTone: 'sky',
    peerSubtitle: 'JHU · 经济学 & 应用数学',
    unreadCount: 1,
    lastTime: '14分钟前',
    messages: [
      {
        id: 'msg1',
        sender: 'peer',
        text: '你好子轩！期待周四晚上 21:00 的 1对1 通话，有想重点聊的课程链接可以提前发给我。',
        time: '20:25',
      },
      {
        id: 'msg2',
        sender: 'me',
        text: '谢谢学姐！我主要想请教大一经济 + AMS 双专业的选课规划。',
        time: '20:30',
      },
      {
        id: 'msg3',
        sender: 'peer',
        text: '没问题！我把我的四年修课表整理好，到时候共享屏幕带你一起看。',
        time: '20:32',
      },
    ],
  },
  {
    id: 'ch2',
    peerName: '王以恒',
    peerInitials: '恒',
    peerTone: 'mint',
    peerSubtitle: '杜克大学 · 公共政策 & CS',
    unreadCount: 0,
    lastTime: '2天前',
    messages: [
      {
        id: 'msg4',
        sender: 'peer',
        text: '今天聊得很开心！这是刚才提到的杜克东/西校区宿舍地图，发你参考。',
        time: '11月21日',
      },
    ],
  },
];

export const INITIAL_NOTICES: NoticeItem[] = [
  {
    id: 'n1',
    type: 'booking',
    title: '陈思琪已确认你的预约',
    body: '30分钟视频通话已锁定：周四 12月3日 21:00。',
    timeAgo: '15分钟前',
    unread: true,
    tone: 'mint',
    targetRoute: '/booking/bk1',
  },
  {
    id: 'n2',
    type: 'booking',
    title: '收到新的预约申请（高二学生家长）',
    body: '预约时间：周五 12月4日 18:30 · ¥268（你可得 ¥235.84）。',
    timeAgo: '1小时前',
    unread: true,
    tone: 'apricot',
    targetRoute: '/booking/bk3',
  },
  {
    id: 'n3',
    type: 'activity',
    title: '陈思琪表示可以回答你的求助',
    body: '「JHU 大一经济学课业压力有多大...」已有 2 位认证导师接单。',
    timeAgo: '1小时前',
    unread: true,
    tone: 'lavender',
    targetRoute: '/offers/req1',
  },
  {
    id: 'n4',
    type: 'activity',
    title: '顾明哲评论了你的求助',
    body: '「身边很多同学都是 Econ + AMS 双专业...」',
    timeAgo: '45分钟前',
    unread: false,
    tone: 'sky',
    targetRoute: '/request/req1',
  },
];

export const INITIAL_TRANSACTIONS: EarningTransaction[] = [
  {
    id: 'tx1',
    title: '30分钟视频 · 林子轩',
    subtitle: '¥268.00 咨询费的 88%',
    date: '2026年11月29日',
    amount: 235.84,
    type: 'credit',
  },
  {
    id: 'tx2',
    title: '60分钟深度咨询 · 周凯文',
    subtitle: '¥488.00 咨询费的 88%',
    date: '2026年11月24日',
    amount: 429.44,
    type: 'credit',
  },
  {
    id: 'tx3',
    title: '30分钟语音 · 黄诗雨',
    subtitle: '¥268.00 咨询费的 88%',
    date: '2026年11月19日',
    amount: 235.84,
    type: 'credit',
  },
  {
    id: 'tx4',
    title: '提现至银行卡',
    subtitle: '招商银行 •••• 4821',
    date: '2026年11月15日',
    amount: -600.0,
    type: 'payout',
  },
];
