# StepSphere 博客网站设计文档

> 面向大学生的编程技术分享博客平台，个人品牌展示 + 社区互动

## 一、项目概述

StepSphere 是一个面向大学生的编程技术博客网站，以作者个人品牌展示为核心，融合社区互动功能。用户可以浏览体系化编程教程、搜索文章、注册评论、收藏点赞、投稿文章。

### 对标参考
- JavaGuide（文档型知识库 + 结构化分类）
- CodeFather（社区平台 + 教程体系）

### 核心定位
作者为主建设者，首页是个人展示博客，同时支持社区互动。

---

## 二、技术选型

| 层面 | 技术 | 说明 |
|------|------|------|
| 前端框架 | React 18 + TypeScript | SPA 架构 |
| 构建工具 | Vite | 快速 HMR，生产构建 |
| UI 框架 | Tailwind CSS + shadcn/ui | 原子化 CSS + 高质量组件库，注重整体美学 |
| 后端服务 | Supabase | BaaS，替代传统后端 |
| 数据库 | PostgreSQL (Supabase) | 关系型数据库 |
| 认证 | Supabase Auth | 邮箱/密码 + OAuth |
| 存储 | Supabase Storage | 文章封面图、用户头像 |
| 部署 | Vercel (前端) + Supabase Cloud | 免费额度 |
| 内容管理 | 在线 Markdown 编辑器 | 文章存数据库 |

### 架构模式
纯前端 SPA + Supabase BaaS，无需独立后端服务器。React 通过 `@supabase/supabase-js` 直接操作数据库、处理认证、上传文件。Supabase 提供 Row Level Security 确保数据安全。

---

## 三、数据库模型

### 核心表

#### profiles（用户扩展信息）
| 字段 | 类型 | 说明 |
|------|------|------|
| id | uuid (PK) | 关联 auth.users |
| username | text (unique) | 用户名 |
| display_name | text | 显示名称 |
| avatar_url | text | 头像 URL |
| bio | text | 个人简介 |
| github | text | GitHub 链接 |
| website | text | 个人网站 |
| created_at | timestamptz | 创建时间 |

#### articles（文章）
| 字段 | 类型 | 说明 |
|------|------|------|
| id | uuid (PK) | |
| author_id | uuid (FK → profiles) | 作者 |
| title | text | 标题 |
| slug | text (unique) | URL 友好标识 |
| content | text | Markdown 内容 |
| excerpt | text | 摘要 |
| cover_image | text | 封面图 URL |
| status | enum(draft, published) | 状态 |
| is_pinned | boolean | 是否置顶 |
| view_count | integer | 阅读量 |
| published_at | timestamptz | 发布时间 |
| created_at | timestamptz | |
| updated_at | timestamptz | |

#### categories（分类）
| 字段 | 类型 | 说明 |
|------|------|------|
| id | uuid (PK) | |
| name | text | 如"入门指南" |
| slug | text (unique) | |
| description | text | 分类描述 |
| icon | text | 图标名称 |
| sort_order | integer | 排序 |

#### tags（标签）
| 字段 | 类型 | 说明 |
|------|------|------|
| id | uuid (PK) | |
| name | text | 如"React" |
| slug | text (unique) | |

#### article_categories（文章-分类关联）
| 字段 | 类型 |
|------|------|
| article_id | uuid (FK) |
| category_id | uuid (FK) |

#### article_tags（文章-标签关联）
| 字段 | 类型 |
|------|------|
| article_id | uuid (FK) |
| tag_id | uuid (FK) |

#### comments（评论）
| 字段 | 类型 | 说明 |
|------|------|------|
| id | uuid (PK) | |
| article_id | uuid (FK) | |
| author_id | uuid (FK → profiles) | |
| parent_id | uuid (FK → comments) | 嵌套回复 |
| content | text | |
| created_at | timestamptz | |

#### bookmarks（收藏）
| 字段 | 类型 |
|------|------|
| user_id | uuid (FK) |
| article_id | uuid (FK) |

#### article_likes（点赞）
| 字段 | 类型 |
|------|------|
| user_id | uuid (FK) |
| article_id | uuid (FK) |

#### follows（关注）
| 字段 | 类型 |
|------|------|
| follower_id | uuid (FK) |
| following_id | uuid (FK) |

#### submissions（投稿）
| 字段 | 类型 | 说明 |
|------|------|------|
| id | uuid (PK) | |
| author_id | uuid (FK → profiles) | |
| title | text | |
| content | text | Markdown |
| status | enum(pending, approved, rejected) | |
| reviewed_by | uuid (FK) | 审核人 |
| feedback | text | 审核反馈 |
| created_at | timestamptz | |

#### reading_logs（阅读记录）
| 字段 | 类型 |
|------|------|
| id | uuid (PK) |
| article_id | uuid (FK) |
| user_id | uuid (FK, nullable) |
| read_at | timestamptz |

---

## 四、页面路由

| 路由 | 页面 | 说明 |
|------|------|------|
| `/` | 首页 | 个人名片 + 精选文章 + 标签云 |
| `/articles` | 文章列表 | 筛选/分页 |
| `/article/[slug]` | 文章详情 | 渲染 + 评论 + TOC |
| `/categories` | 知识库总览 | 学习阶段分类 |
| `/category/[slug]` | 分类文章 | |
| `/tags` | 标签云 | |
| `/tag/[slug]` | 标签文章 | |
| `/search?q=` | 搜索结果 | |
| `/about` | 关于我 | 个人信息 + 时间线 |
| `/login` | 登录 | Supabase Auth |
| `/register` | 注册 | Supabase Auth |
| `/user/[username]` | 用户主页 | 信息 + 文章 |
| `/bookmarks` | 我的收藏 | 需登录 |
| `/dashboard` | 管理后台 | 需作者权限 |
| `/dashboard/write` | 写文章 | Markdown 编辑器 |
| `/dashboard/write/[id]` | 编辑文章 | |
| `/dashboard/submissions` | 投稿管理 | 审核 |

---

## 五、组件树

```
App
├── AuthProvider（Supabase 认证上下文）
├── ThemeProvider（主题）
└── Router
    └── Layout
        ├── Header (Logo, Nav, SearchBar, UserMenu)
        ├── Main (路由出口)
        │   ├── HomePage
        │   │   ├── HeroCard（个人名片）
        │   │   ├── FeaturedPosts（置顶文章）
        │   │   ├── LatestPosts（最新文章列表）
        │   │   └── TagCloud（标签云侧栏）
        │   ├── ArticleListPage
        │   │   ├── FilterBar
        │   │   ├── ArticleCard × N
        │   │   └── Pagination
        │   ├── ArticleDetailPage
        │   │   ├── ArticleHeader
        │   │   ├── TOC（目录导航）
        │   │   ├── MarkdownRenderer
        │   │   ├── ArticleActions（点赞/收藏）
        │   │   └── CommentSection
        │   ├── CategoriesPage
        │   ├── TagsPage
        │   ├── SearchPage
        │   ├── AboutPage
        │   ├── UserProfilePage
        │   ├── AuthPage (Login/Register)
        │   └── DashboardLayout
        │       ├── DashboardSidebar
        │       ├── ArticleEditor
        │       ├── ArticleManager
        │       ├── SubmissionManager
        │       └── StatsPanel
        └── Footer
```

---

## 六、关键技术点

### 认证与权限
- Supabase Auth 处理登录/注册（邮箱 + 密码，后续可扩展 OAuth）
- Row Level Security 策略确保普通用户只能修改自己的数据
- 作者角色通过 profiles 表中的 role 字段区分

### Markdown 渲染
- 使用 `react-markdown` + `remark-gfm` 渲染
- 代码高亮使用 `prism-react-renderer`
- 编辑器使用 `@uiw/react-md-editor`

### SEO 优化
- 使用 `react-helmet-async` 管理 meta 标签
- 文章详情页使用 SSR 友好的 meta（后续可换 Next.js）

### 性能优化
- React.lazy + Suspense 路由级代码分割
- Supabase 查询使用 select 精确字段
- 图片使用 Supabase Storage + 懒加载

---

## 七、分类体系

### 学习阶段（一级分类）
1. **入门指南** — 编程基础、环境搭建、语言入门
2. **进阶提升** — 框架深入、设计模式、工程化
3. **实战项目** — 完整项目教程、代码实践
4. **面试指南** — 面试题、求职经验、简历指导

### 技术栈（二级标签）
- 前端：React、Vue、TypeScript、CSS
- 后端：Node.js、Python、Java、Go
- 数据库：PostgreSQL、MySQL、Redis
- DevOps：Docker、CI/CD、Nginx
- 其他：Git、AI、算法

---

## 八、视觉设计要求

- 整体风格统一和谐，使用 shadcn/ui 高质量组件 + Tailwind CSS 定制
- 配色方案需与个人品牌调性一致，整体偏向现代、清爽的科技风格
- 排版注重可读性，中文文章使用合适的字体和行间距
- 响应式设计，桌面端和移动端体验都要好
- 使用 superpowers:frontend-design 技能辅助页面视觉设计

### 用户角色
- **站点所有者（Admin）**: 唯一，可管理所有文章、审核投稿、查看统计数据
- **注册用户**: 可评论、点赞、收藏、关注、投稿
- **访客**: 可浏览所有公开文章、搜索

---

## 九、部署方案

1. **前端**: 代码推 GitHub → Vercel 自动构建部署
2. **Supabase**: 使用 Supabase Cloud 免费版
3. **域名**: 可选自定义域名绑定
