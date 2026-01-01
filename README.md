# SoulAlign - 每日占星与塔罗应用

一个使用 Next.js 14 构建的现代化占星和塔罗牌应用，支持中英文双语。

## 功能特性

- 🌟 **个性化占星分析** - 基于出生信息计算西方星座、中国生肖和五行元素
- 📅 **每日宇宙天气** - 获取每日能量总结和行动建议
- 🃏 **塔罗牌解读** - 抽取塔罗牌并获得深度解读
- 🌍 **多语言支持** - 支持英文和中文界面
- 💳 **付费墙逻辑** - 首次免费，后续需要付费解锁

## 技术栈

- **框架**: Next.js 14 (App Router)
- **UI**: React, Tailwind CSS, Framer Motion
- **状态管理**: Zustand (with LocalStorage persistence)
- **AI**: Google Generative AI (Gemini 2.5 Flash)
- **图标**: Lucide React

## 本地开发

1. 安装依赖：
```bash
npm install
```

2. 创建 `.env.local` 文件并添加 API 密钥：
```env
GOOGLE_AI_API_KEY=your_api_key_here
```

3. 启动开发服务器：
```bash
npm run dev
```

4. 在浏览器中打开 [http://localhost:3000](http://localhost:3000)

## 构建生产版本

```bash
npm run build
npm start
```

## 部署到 Vercel（推荐）

### 方法 1: 通过 Vercel CLI

1. 安装 Vercel CLI：
```bash
npm i -g vercel
```

2. 登录并部署：
```bash
vercel login
vercel
```

3. 在 Vercel 控制台添加环境变量：
   - 进入项目设置
   - 添加 `GOOGLE_AI_API_KEY` 环境变量

### 方法 2: 通过 GitHub 集成

1. 将代码推送到 GitHub 仓库

2. 访问 [vercel.com](https://vercel.com) 并登录

3. 点击 "New Project" 并导入你的 GitHub 仓库

4. 在环境变量设置中添加：
   - `GOOGLE_AI_API_KEY`: 你的 Google AI API 密钥

5. 点击 "Deploy" 完成部署

## 部署到其他平台

### Netlify

1. 安装 Netlify CLI：
```bash
npm i -g netlify-cli
```

2. 构建并部署：
```bash
npm run build
netlify deploy --prod
```

3. 在 Netlify 控制台添加环境变量 `GOOGLE_AI_API_KEY`

### 自托管服务器

1. 构建应用：
```bash
npm run build
```

2. 启动生产服务器：
```bash
npm start
```

3. 使用 PM2 或其他进程管理器保持运行：
```bash
npm i -g pm2
pm2 start npm --name "soulalign" -- start
```

## 环境变量

| 变量名 | 描述 | 必需 |
|--------|------|------|
| `GOOGLE_AI_API_KEY` | Google AI Studio API 密钥 | ✅ |

## 项目结构

```
astro/
├── app/
│   ├── api/              # API 路由
│   │   ├── analyze-profile/
│   │   ├── daily-general/
│   │   └── card-reading/
│   ├── layout.tsx        # 根布局
│   └── page.tsx          # 主页面
├── components/           # React 组件
│   ├── Onboarding.tsx
│   ├── Dashboard.tsx
│   ├── Sanctuary.tsx
│   ├── CardSelection.tsx
│   └── CardReveal.tsx
├── lib/                  # 工具函数
│   ├── google-ai.ts     # AI 客户端
│   ├── astrology.ts     # 占星计算
│   └── i18n.ts          # 国际化
└── store/                # 状态管理
    └── useStore.ts      # Zustand store
```

## 许可证

MIT
