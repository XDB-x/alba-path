import { create } from 'zustand';
import {
  ALL_CHANNELS,
  BookingItem,
  ChatThread,
  EarningTransaction,
  INITIAL_BOOKINGS,
  INITIAL_CHATS,
  INITIAL_MENTORS,
  INITIAL_NOTICES,
  INITIAL_POSTS,
  INITIAL_REQUESTS,
  INITIAL_TRANSACTIONS,
  MentorPost,
  MentorProfile,
  MentorVerificationStatus,
  NoticeItem,
  RequestItem,
  UserRole,
} from '../data/mockData';

export interface VerificationDraft {
  school: string;
  major: string;
  status: string;
  gradYear: string;
  topics: string[];
  proofFileName: string;
  eduEmail: string;
  availabilityDays: string[];
  price30: number;
  agreedToTerms: boolean;
}

export interface BookingDraft {
  mentorId: string;
  format: '30分钟视频' | '30分钟语音' | '60分钟深度咨询';
  dateLabel: string;
  timeLabel: string;
  questions: string;
  price: number;
}

interface AppState {
  isLoggedIn: boolean;
  role: UserRole;
  verificationStatus: MentorVerificationStatus;
  selectedSchool: string;
  activeChannels: string[];
  followedMentorIds: string[];
  recentSearches: string[];

  mentors: MentorProfile[];
  requests: RequestItem[];
  posts: MentorPost[];
  bookings: BookingItem[];
  chats: ChatThread[];
  notices: NoticeItem[];
  transactions: EarningTransaction[];
  availableBalance: number;
  pendingBalance: number;

  verificationDraft: VerificationDraft;
  bookingDraft: BookingDraft;

  login: () => void;
  logout: () => void;
  setRole: (role: UserRole) => void;
  setVerificationStatus: (status: MentorVerificationStatus) => void;
  setSelectedSchool: (school: string) => void;
  toggleChannel: (channel: string) => void;
  toggleFollowMentor: (mentorId: string) => void;
  addRecentSearch: (q: string) => void;
  clearRecentSearches: () => void;

  addRequest: (input: { question: string; details: string; topic: string; school: string; major?: string; anonymous?: boolean }) => string;
  addCommentToRequest: (requestId: string, text: string) => void;
  submitMentorOffer: (requestId: string, note: string, proposedTime: string, price: number) => void;
  addMentorPost: (input: { title: string; body: string; topic: string; school: string; cardTone?: MentorPost['cardTone'] }) => string;
  toggleLikePost: (postId: string) => void;
  addCommentToPost: (postId: string, text: string) => void;

  updateBookingDraft: (patch: Partial<BookingDraft>) => void;
  createBookingFromDraft: () => string;
  acceptBooking: (bookingId: string) => void;
  declineBooking: (bookingId: string) => void;
  startSession: (bookingId: string) => void;
  endSession: (bookingId: string) => void;
  submitReview: (bookingId: string, rating: number, reviewText: string) => void;
  requestRefund: (bookingId: string, reason: string) => void;
  saveSessionSummary: (bookingId: string, summary: string) => void;

  sendMessage: (threadId: string, text: string) => void;
  markAllNoticesRead: (type?: 'activity' | 'booking') => void;

  updateVerificationDraft: (patch: Partial<VerificationDraft>) => void;
  submitVerification: () => void;
  withdrawEarnings: () => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  isLoggedIn: false,
  role: 'consumer',
  verificationStatus: 'verified',
  selectedSchool: '约翰霍普金斯大学',
  activeChannels: ALL_CHANNELS.slice(0, 5),
  followedMentorIds: ['m1', 'm2'],
  recentSearches: ['约翰霍普金斯 经济学', '杜克宿舍生活', 'CMU 计算机压力'],

  mentors: INITIAL_MENTORS,
  requests: INITIAL_REQUESTS,
  posts: INITIAL_POSTS,
  bookings: INITIAL_BOOKINGS,
  chats: INITIAL_CHATS,
  notices: INITIAL_NOTICES,
  transactions: INITIAL_TRANSACTIONS,
  availableBalance: 980.0,
  pendingBalance: 235.84,

  verificationDraft: {
    school: '约翰霍普金斯大学',
    major: '经济学',
    status: '在读本科生',
    gradYear: '2027届',
    topics: ['学业选课', '课程压力', '宿舍生活'],
    proofFileName: 'jhu_2026秋季在读证明.pdf',
    eduEmail: 'sqchen@jhu.edu',
    availabilityDays: ['周四', '周五', '周六'],
    price30: 268,
    agreedToTerms: true,
  },

  bookingDraft: {
    mentorId: 'm1',
    format: '30分钟视频',
    dateLabel: '周四 · 12月3日',
    timeLabel: '21:00',
    questions: '大一经济学 + 应用数学双专业课业压力大吗？有哪些宿舍推荐？',
    price: 268,
  },

  login: () => set({ isLoggedIn: true }),
  logout: () => set({ isLoggedIn: false }),
  setRole: (role) => set({ role }),
  setVerificationStatus: (verificationStatus) => set({ verificationStatus }),
  setSelectedSchool: (selectedSchool) => set({ selectedSchool }),

  toggleChannel: (channel) =>
    set((state) => {
      if (channel === '推荐') return state;
      const exists = state.activeChannels.includes(channel);
      return {
        activeChannels: exists
          ? state.activeChannels.filter((c) => c !== channel)
          : [...state.activeChannels, channel],
      };
    }),

  toggleFollowMentor: (mentorId) =>
    set((state) => {
      const exists = state.followedMentorIds.includes(mentorId);
      return {
        followedMentorIds: exists
          ? state.followedMentorIds.filter((id) => id !== mentorId)
          : [...state.followedMentorIds, mentorId],
      };
    }),

  addRecentSearch: (q) =>
    set((state) => {
      const trimmed = q.trim();
      if (!trimmed) return state;
      return {
        recentSearches: [trimmed, ...state.recentSearches.filter((s) => s !== trimmed)].slice(0, 6),
      };
    }),

  clearRecentSearches: () => set({ recentSearches: [] }),

  addRequest: ({ question, details, topic, school, major, anonymous }) => {
    const id = `req_${Date.now()}`;
    const newReq: RequestItem = {
      id,
      author: anonymous ? '匿名同学' : '林子轩',
      initials: anonymous ? '匿' : '林',
      avatarTone: anonymous ? 'pink' : 'apricot',
      meta: anonymous ? '匿名 · 刚刚' : '高二学生 · 刚刚',
      isOwn: true,
      question,
      details,
      topic,
      school,
      major,
      comments: [],
      offers: [],
    };
    set((state) => ({ requests: [newReq, ...state.requests] }));
    return id;
  },

  addCommentToRequest: (requestId, text) =>
    set((state) => {
      const isMentor = state.role === 'mentor';
      const newComment = {
        id: `c_${Date.now()}`,
        author: isMentor ? '陈思琪' : '林子轩',
        initials: isMentor ? '思' : '林',
        avatarTone: (isMentor ? 'sky' : 'apricot') as 'sky' | 'apricot',
        roleLabel: isMentor ? 'JHU · 经济学' : '高二学生',
        text,
        timeAgo: '刚刚',
      };
      return {
        requests: state.requests.map((r) =>
          r.id === requestId ? { ...r, comments: [...r.comments, newComment] } : r
        ),
      };
    }),

  submitMentorOffer: (requestId, note, proposedTime, price) =>
    set((state) => ({
      requests: state.requests.map((r) =>
        r.id === requestId
          ? {
              ...r,
              offers: [
                {
                  id: `off_${Date.now()}`,
                  mentorId: 'm1',
                  note,
                  proposedTime,
                  price,
                  createdAt: '刚刚',
                },
                ...r.offers,
              ],
            }
          : r
      ),
    })),

  addMentorPost: ({ title, body, topic, school, cardTone = 'lavender' }) => {
    const id = `p_${Date.now()}`;
    const newPost: MentorPost = {
      id,
      mentorId: 'm1',
      title,
      body,
      topic,
      school,
      timeAgo: '刚刚',
      likesCount: 1,
      isLiked: true,
      cardTone,
      comments: [],
    };
    set((state) => ({ posts: [newPost, ...state.posts] }));
    return id;
  },

  toggleLikePost: (postId) =>
    set((state) => ({
      posts: state.posts.map((p) =>
        p.id === postId
          ? { ...p, isLiked: !p.isLiked, likesCount: p.isLiked ? p.likesCount - 1 : p.likesCount + 1 }
          : p
      ),
    })),

  addCommentToPost: (postId, text) =>
    set((state) => {
      const isMentor = state.role === 'mentor';
      const newComment = {
        id: `pc_${Date.now()}`,
        author: isMentor ? '陈思琪' : '林子轩',
        initials: isMentor ? '思' : '林',
        avatarTone: (isMentor ? 'sky' : 'apricot') as 'sky' | 'apricot',
        roleLabel: isMentor ? 'JHU · 经济学' : '高二学生',
        text,
        timeAgo: '刚刚',
      };
      return {
        posts: state.posts.map((p) =>
          p.id === postId ? { ...p, comments: [...p.comments, newComment] } : p
        ),
      };
    }),

  updateBookingDraft: (patch) =>
    set((state) => ({ bookingDraft: { ...state.bookingDraft, ...patch } })),

  createBookingFromDraft: () => {
    const { bookingDraft } = get();
    const id = `bk_${Date.now()}`;
    const earnings = Number((bookingDraft.price * 0.88).toFixed(2));
    const newBooking: BookingItem = {
      id,
      mentorId: bookingDraft.mentorId,
      studentName: '林子轩',
      studentInitials: '林',
      studentTone: 'apricot',
      format: bookingDraft.format,
      dateLabel: bookingDraft.dateLabel,
      timeLabel: bookingDraft.timeLabel,
      price: bookingDraft.price,
      mentorEarnings: earnings,
      questions: bookingDraft.questions,
      status: 'pending_mentor',
      createdAt: '刚刚',
    };
    set((state) => ({
      bookings: [newBooking, ...state.bookings],
      notices: [
        {
          id: `n_${Date.now()}`,
          type: 'booking',
          title: '预约申请已提交',
          body: `等待导师确认：${bookingDraft.dateLabel} ${bookingDraft.timeLabel}。`,
          timeAgo: '刚刚',
          unread: true,
          tone: 'mint',
          targetRoute: `/booking/${id}`,
        },
        ...state.notices,
      ],
    }));
    return id;
  },

  acceptBooking: (bookingId) =>
    set((state) => ({
      bookings: state.bookings.map((b) => (b.id === bookingId ? { ...b, status: 'upcoming' } : b)),
    })),

  declineBooking: (bookingId) =>
    set((state) => ({
      bookings: state.bookings.map((b) => (b.id === bookingId ? { ...b, status: 'declined' } : b)),
    })),

  startSession: (bookingId) =>
    set((state) => ({
      bookings: state.bookings.map((b) => (b.id === bookingId ? { ...b, status: 'in_session' } : b)),
    })),

  endSession: (bookingId) =>
    set((state) => {
      const target = state.bookings.find((b) => b.id === bookingId);
      const added = target ? target.mentorEarnings : 0;
      return {
        bookings: state.bookings.map((b) => (b.id === bookingId ? { ...b, status: 'completed' } : b)),
        availableBalance: Number((state.availableBalance + added).toFixed(2)),
        transactions: target
          ? [
              {
                id: `tx_${Date.now()}`,
                title: `${target.format} · ${target.studentName}`,
                subtitle: `¥${target.price.toFixed(2)} 咨询费的 88%`,
                date: '今天',
                amount: target.mentorEarnings,
                type: 'credit',
              },
              ...state.transactions,
            ]
          : state.transactions,
      };
    }),

  submitReview: (bookingId, rating, reviewText) =>
    set((state) => ({
      bookings: state.bookings.map((b) =>
        b.id === bookingId ? { ...b, rating, reviewText } : b
      ),
    })),

  requestRefund: (bookingId, _reason) =>
    set((state) => ({
      bookings: state.bookings.map((b) => (b.id === bookingId ? { ...b, status: 'refunded' } : b)),
    })),

  saveSessionSummary: (bookingId, sessionSummary) =>
    set((state) => ({
      bookings: state.bookings.map((b) => (b.id === bookingId ? { ...b, sessionSummary } : b)),
    })),

  sendMessage: (threadId, text) =>
    set((state) => ({
      chats: state.chats.map((c) =>
        c.id === threadId
          ? {
              ...c,
              lastTime: '刚刚',
              unreadCount: 0,
              messages: [
                ...c.messages,
                { id: `msg_${Date.now()}`, sender: 'me', text, time: '刚刚' },
              ],
            }
          : c
      ),
    })),

  markAllNoticesRead: (type) =>
    set((state) => ({
      notices: state.notices.map((n) => (!type || n.type === type ? { ...n, unread: false } : n)),
    })),

  updateVerificationDraft: (patch) =>
    set((state) => ({ verificationDraft: { ...state.verificationDraft, ...patch } })),

  submitVerification: () => set({ verificationStatus: 'submitted' }),

  withdrawEarnings: () =>
    set((state) => {
      if (state.availableBalance <= 0) return state;
      const amt = state.availableBalance;
      return {
        availableBalance: 0,
        transactions: [
          {
            id: `tx_${Date.now()}`,
            title: '提现至银行卡',
            subtitle: '招商银行 •••• 4821 · 处理中',
            date: '今天',
            amount: -amt,
            type: 'payout',
          },
          ...state.transactions,
        ],
      };
    }),
}));
