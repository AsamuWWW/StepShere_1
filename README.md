# StepSphere

面向大学生的编程技术分享博客平台 — 个人品牌展示 + 社区互动

## 技术栈

| 层面 | 技术 |
|------|------|
| 前端框架 | React 19 + TypeScript |
| 构建工具 | Vite 6 |
| UI 框架 | Tailwind CSS 4 + shadcn/ui |
| 后端服务 | Supabase (PostgreSQL + Auth + Storage) |
| 路由 | react-router-dom v7 (懒加载) |
| Markdown | react-markdown + @uiw/react-md-editor |
| 图标 | lucide-react |
| 部署 | Vercel + Supabase Cloud |

## 功能

- **个人品牌首页** — Hero 名片 + 精选文章 + 最新文章 + 标签云
- **文章系统** — Markdown 渲染、代码高亮、目录导航、点赞、收藏
- **知识库体系** — 按学习阶段分类（入门→进阶→实战→面试）+ 技术栈标签
- **评论系统** — 嵌套回复，登录后可用
- **搜索** — 标题 + 内容全文模糊搜索
- **用户系统** — 注册/登录、个人主页、关注/取关
- **管理后台** — 在线 Markdown 编辑器、投稿审核、数据统计
- **响应式设计** — 桌面端 + 移动端适配
- **SEO** — react-helmet-async 动态 meta 标签
- **暖色调科技编辑风** — teal-cyan 主色调，Noto Sans SC 字体

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 生产构建
npm run build

# 预览构建结果
npm run preview
```

## 环境变量

创建 `.env` 文件：

```env
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJxxxxx...
```

## 数据库设置

1. 在 [Supabase](https://supabase.com) 创建项目
2. SQL Editor 中依次执行：
   - `supabase/schema.sql` — 创建所有表、索引、触发器
   - `supabase/seed.sql` — 初始化分类和标签种子数据
3. 在 Supabase Dashboard → Authentication 中启用邮箱注册

## 项目结构

```
src/
├── main.tsx                     # 入口
├── App.tsx                      # 根组件（BrowserRouter + AuthProvider）
├── routes.tsx                   # 路由配置（懒加载 + 骨架屏）
├── index.css                    # 全局样式 + Tailwind + 动画
├── lib/
│   ├── supabase.ts              # Supabase 客户端
│   └── utils.ts                 # cn() 工具函数
├── types/
│   └── database.ts              # 数据库类型定义
├── contexts/
│   └── AuthContext.tsx           # 认证上下文
├── hooks/
│   ├── useArticles.ts           # 文章查询（支持分类/标签/搜索/分页）
│   ├── useComments.ts           # 评论（嵌套结构）
│   └── useInteractions.ts       # 点赞/收藏/关注
├── components/
│   ├── ui/                      # shadcn/ui 组件
│   ├── layout/                  # Header + Footer + Layout
│   ├── home/                    # HeroCard + TagCloud
│   ├── articles/                # ArticleCard + MarkdownRenderer + TOC
│   ├── comments/                # CommentSection + CommentForm + CommentItem
│   └── dashboard/               # DashboardSidebar
├── pages/
│   ├── HomePage.tsx             # 首页
│   ├── ArticleListPage.tsx      # 文章列表（筛选 + 分页）
│   ├── ArticleDetailPage.tsx    # 文章详情（渲染 + 评论 + 目录）
│   ├── CategoriesPage.tsx       # 知识库总览
│   ├── CategoryPage.tsx         # 分类文章
│   ├── TagsPage.tsx             # 标签云
│   ├── TagPage.tsx              # 标签文章
│   ├── SearchPage.tsx           # 搜索结果
│   ├── AboutPage.tsx            # 关于我
│   ├── AuthPage.tsx             # 登录/注册
│   ├── UserProfilePage.tsx      # 用户主页（关注/粉丝）
│   ├── BookmarksPage.tsx        # 我的收藏
│   ├── NotFoundPage.tsx         # 404
│   └── dashboard/
│       ├── DashboardPage.tsx    # 后台概览（统计卡片）
│       ├── WritePage.tsx        # 写文章（MD 编辑器）
│       ├── EditPage.tsx         # 编辑文章
│       └── SubmissionsPage.tsx  # 投稿审核
└── supabase/
    ├── schema.sql               # 数据库建表 SQL
    └── seed.sql                 # 种子数据
```

## 数据库表

| 表 | 说明 |
|------|------|
| profiles | 用户扩展信息（关联 auth.users） |
| articles | 文章主体（Markdown 内容、状态、置顶、阅读量） |
| categories | 学习阶段分类（入门/进阶/实战/面试） |
| tags | 技术栈标签（React/Vue/TypeScript...） |
| article_categories | 文章-分类多对多关联 |
| article_tags | 文章-标签多对多关联 |
| comments | 评论（支持 parent_id 嵌套回复） |
| bookmarks | 用户收藏 |
| article_likes | 文章点赞 |
| follows | 用户关注 |
| submissions | 用户投稿 + 审核状态 |
| reading_logs | 阅读记录 |

## 部署

1. 推送代码到 GitHub
2. Vercel 导入仓库，Framework 选择 **Vite**
3. 添加环境变量 `VITE_SUPABASE_URL` 和 `VITE_SUPABASE_ANON_KEY`
4. Deploy

## License

MIT
