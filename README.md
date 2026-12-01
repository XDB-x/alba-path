# Alba Path · 校园 1对1 咨询与社区 App

基于 Figma 高保真设计稿全量还原的跨端移动应用，面向 **学生 / 家长** 与 **在读认证导师** 双角色场景，内置完整前端 Mock 数据与可交互业务流。

## 技术栈

- **框架**：Expo + React Native + TypeScript
- **路由**：Expo Router（文件路由，支持 iOS / Android / Web）
- **状态管理**：Zustand（双角色视角切换、认证状态、发帖/求助、预约、实时通话、私信与收益结算）
- **图标与字体**：`lucide-react-native` + `@expo-google-fonts/urbanist` + `@expo-google-fonts/big-shoulders-display`

## 核心功能模块（全 9 大流程）

1. **启动与登录（Entry & Login）**：海报启动页、欢迎页、双角色选择、导师须知、手机号验证码 / 第三方登录
2. **首页社区（Home）**：三色文件夹式顶部标签（关注 / 发现 / 在校圈）、频道自定义、切换院校、全局搜索与分类筛选
3. **阅读与互动（Reading）**：求助详情与实时评论、导师「我能解答」接单报价、学长笔记详情与点赞评论
4. **内容发布（Post）**：发布求助、接单 Offer 列表、修改/继续等待、发布学长笔记、未认证导师拦截引导
5. **导师主页与 4 步预约（Mentor & Booking）**：导师档案、在读认证详情、选形式 → 选时间 → 写问题 → 确认支付（支持模拟支付失败与成功票据页）
6. **订单与实时会话（Bookings & Sessions）**：双角色预约管理、导师接单/拒绝自动全额退款、深色实时计时通话房间、课后评价、退款/换导师、导师课后总结与收益入账
7. **消息与通知（Messages）**：预约通知、互动消息、实时 1对1 私信对话
8. **个人中心与收益（Me）**：一键切换 **学生/家长 ↔ 导师** 视角、我的求助、收益账单与提现、认证与擅长话题管理、通用设置
9. **5 步导师认证向导（Mentor Verification）**：院校与身份 → 擅长话题 → 在读证明上传 → 可约时间与定价 → 预览提交（内置审核中 / 通过 / 驳回状态预览）

## 本地运行

> 环境要求：Node.js 18+

```bash
# 1. 安装依赖
npm install --legacy-peer-deps

# 2. 启动网页端预览（自带居中手机框与顶部返回/角色切换栏）
npm run web

# 3. 或启动 Expo Dev Server，使用手机 Expo Go 扫码预览
npm start
```

## 网页端打包与部署

```bash
npx expo export --platform web
```

产物输出在 `dist/` 目录，项目已内置 `public/_redirects`（自动复制到 `dist/_redirects`），支持直接拖入 **Netlify Drop** 或关联 GitHub 自动部署到 **Netlify / Vercel**：

- **Build command**：`npx expo export --platform web`
- **Publish directory**：`dist`

## 目录结构

```text
├── app/                 # Expo Router 页面路由（9 大业务流程）
│   ├── (tabs)/          # 首页、预约、消息、我的
│   ├── book/            # 4 步预约与支付结果
│   ├── booking/         # 预约详情与拒绝退款
│   ├── home/            # 频道编辑、选校、推荐关注、搜索
│   ├── me/              # 我的求助、收益账单、认证话题、设置
│   ├── mentor/          # 导师主页与认证详情
│   ├── messages/        # 预约/互动通知与 1对1 私信
│   ├── offers/          # 导师接单列表与修改求助
│   ├── post/            # 发布求助、发布笔记与未认证拦截
│   ├── request/         # 求助详情与导师接单
│   ├── session/         # 实时通话房间、课后评价、退款与收益结算
│   └── verify/          # 5 步导师认证向导与审核结果页
├── public/              # Web 静态配置（含 Netlify SPA _redirects）
└── src/
    ├── components/      # 12 类设计系统基础组件
    ├── data/            # 全中文 Mock 数据
    ├── store/           # Zustand 全局状态管理
    └── theme/           # 颜色、字体、圆角与排版 Token
```
