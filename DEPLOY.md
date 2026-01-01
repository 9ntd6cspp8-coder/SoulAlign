# 部署指南 - SoulAlign

## 🚀 快速部署到 Vercel（推荐）

Vercel 是 Next.js 的官方推荐平台，提供最佳性能和体验。

### 步骤 1: 准备代码

确保你的代码已经提交到 Git 仓库（GitHub、GitLab 或 Bitbucket）。

### 步骤 2: 部署到 Vercel

#### 选项 A: 通过网页界面（最简单）

1. 访问 [vercel.com](https://vercel.com)
2. 使用 GitHub/GitLab/Bitbucket 账号登录
3. 点击 **"New Project"**
4. 导入你的仓库
5. 在 **Environment Variables** 中添加：
   - 变量名: `GOOGLE_AI_API_KEY`
   - 值: 你的 Google AI API 密钥
6. 点击 **"Deploy"**

部署完成后，Vercel 会给你一个 URL，例如：`https://your-project.vercel.app`

#### 选项 B: 通过 CLI

```bash
# 安装 Vercel CLI
npm i -g vercel

# 登录
vercel login

# 在项目目录中运行
cd /Users/darthclaire5/Desktop/astro
vercel

# 按照提示操作，添加环境变量
```

### 步骤 3: 配置环境变量

在 Vercel 项目设置中：
1. 进入 **Settings** → **Environment Variables**
2. 添加 `GOOGLE_AI_API_KEY`
3. 选择所有环境（Production, Preview, Development）
4. 保存并重新部署

## 🌐 部署到 Netlify

### 步骤 1: 安装 Netlify CLI

```bash
npm i -g netlify-cli
```

### 步骤 2: 构建和部署

```bash
# 构建项目
npm run build

# 部署到 Netlify
netlify deploy --prod

# 或者使用拖拽方式
# 将 .next 文件夹上传到 netlify.com
```

### 步骤 3: 配置环境变量

在 Netlify 控制台：
1. 进入 **Site settings** → **Environment variables**
2. 添加 `GOOGLE_AI_API_KEY`
3. 重新部署

## 🖥️ 部署到自己的服务器

### 使用 PM2（推荐）

```bash
# 1. 在服务器上克隆代码
git clone <your-repo-url>
cd astro

# 2. 安装依赖
npm install

# 3. 创建 .env.local 文件
echo "GOOGLE_AI_API_KEY=your_key_here" > .env.local

# 4. 构建项目
npm run build

# 5. 安装 PM2
npm i -g pm2

# 6. 启动应用
pm2 start npm --name "soulalign" -- start

# 7. 设置开机自启
pm2 startup
pm2 save
```

### 使用 Docker

创建 `Dockerfile`:

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

ENV NODE_ENV=production
ENV PORT=3000

EXPOSE 3000

CMD ["npm", "start"]
```

构建和运行：

```bash
docker build -t soulalign .
docker run -p 3000:3000 -e GOOGLE_AI_API_KEY=your_key_here soulalign
```

## ✅ 部署前检查清单

- [ ] 代码已提交到 Git 仓库
- [ ] 构建成功 (`npm run build` 无错误)
- [ ] 环境变量已配置 (`GOOGLE_AI_API_KEY`)
- [ ] 测试了所有功能（注册、每日阅读、塔罗牌）
- [ ] 检查了移动端响应式设计

## 🔧 常见问题

### 构建失败

- 检查 Node.js 版本（需要 18+）
- 确保所有依赖已安装
- 检查 TypeScript 类型错误

### API 调用失败

- 确认环境变量已正确设置
- 检查 API 密钥是否有效
- 查看服务器日志

### 页面显示错误

- 清除浏览器缓存
- 检查控制台错误信息
- 确认所有静态资源已正确加载

## 📞 需要帮助？

如果遇到问题，请检查：
1. Vercel/Netlify 的部署日志
2. 浏览器控制台错误
3. 服务器日志

祝部署顺利！🎉

