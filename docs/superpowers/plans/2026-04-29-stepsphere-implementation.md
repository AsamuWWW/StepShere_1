# StepSphere 博客网站 实现计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 从零搭建 StepSphere 博客网站，面向大学生的编程技术分享平台，React + TypeScript + Vite + Supabase + Tailwind + shadcn/ui

**Architecture:** SPA 前端 + Supabase BaaS 后端。React 通过 @supabase/supabase-js 直接操作数据库，无需独立后端服务。Vercel 部署前端，Supabase Cloud 提供数据库/认证/存储。

**Tech Stack:** React 18, TypeScript, Vite, Tailwind CSS 3, shadcn/ui, Supabase (PostgreSQL + Auth + Storage), react-router-dom, react-markdown, @uiw/react-md-editor, react-helmet-async, vitest

---

## Phase 1: 项目初始化与环境配置

### Task 1: 创建 Vite + React + TypeScript 项目

**Files:**
- Create: `package.json`, `tsconfig.json`, `vite.config.ts`, `index.html`, `src/main.tsx`, `src/App.tsx`, `src/index.css`, `src/vite-env.d.ts`

- [ ] **Step 1: 使用 Vite 脚手架创建项目**

```bash
npm create vite@latest . -- --template react-ts
```
Expected: 在 D:\StepSphere 目录下生成 Vite React TypeScript 项目

- [ ] **Step 2: 安装核心依赖**

```bash
npm install react-router-dom @supabase/supabase-js react-markdown remark-gfm rehype-raw rehype-highlight @uiw/react-md-editor react-helmet-async date-fns clsx tailwind-merge
```
Expected: 核心依赖安装成功

- [ ] **Step 3: 安装 Tailwind CSS 及相关依赖**

```bash
npm install -D tailwindcss @tailwindcss/vite
```
Expected: Tailwind 安装成功

- [ ] **Step 4: 配置 Vite + Tailwind**

编辑 `vite.config.ts`:
```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
```

- [ ] **Step 5: 配置 Tailwind CSS**

编辑 `src/index.css`:
```css
@import "tailwindcss";
```

- [ ] **Step 6: 配置 tsconfig 路径别名**

编辑 `tsconfig.json` 添加:
```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

编辑 `tsconfig.app.json` 同样添加 path aliases。

- [ ] **Step 7: 初始化 Git 仓库并提交**

```bash
git init
git add -A
git commit -m "chore: initialize Vite + React + TypeScript project with Tailwind CSS"
```

---

### Task 2: 安装配置 shadcn/ui

**Files:**
- Create: `components.json`, `src/lib/utils.ts`

- [ ] **Step 1: 安装 shadcn/ui 相关依赖**

```bash
npm install class-variance-authority lucide-react
```

- [ ] **Step 2: 初始化 shadcn/ui**

```bash
npx shadcn@latest init
```
Expected: 交互式配置，选择 TypeScript + Tailwind CSS 4 + CSS variables

- [ ] **Step 3: 安装基础 shadcn 组件**

```bash
npx shadcn@latest add button
npx shadcn@latest add input
npx shadcn@latest add card
npx shadcn@latest add avatar
npx shadcn@latest add dropdown-menu
npx shadcn@latest add badge
npx shadcn@latest add dialog
npx shadcn@latest add separator
npx shadcn@latest add textarea
npx shadcn@latest add tabs
npx shadcn@latest add skeleton
npx shadcn@latest add sheet
npx shadcn@latest add select
npx shadcn@latest add popover
npx shadcn@latest add tooltip
npx shadcn@latest add toast
npx shadcn@latest add pagination
```

- [ ] **Step 4: 提交**

```bash
git add -A
git commit -m "chore: configure shadcn/ui with base components"
```

---

### Task 3: Supabase 项目创建与数据库 Schema

**Files:**
- Create: `src/lib/supabase.ts`, `src/types/database.ts`, `supabase/schema.sql`, `supabase/seed.sql`

- [ ] **Step 1: 创建 Supabase 项目**

在 https://supabase.com 创建新项目，记录 `SUPABASE_URL` 和 `SUPABASE_ANON_KEY`

- [ ] **Step 2: 创建 `.env` 文件**

```
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJxxxxx...
```

- [ ] **Step 3: 创建 Supabase 客户端**

`src/lib/supabase.ts`:
```ts
import { createClient } from '@supabase/supabase-js'
import type { Database } from '@/types/database'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey)
```

- [ ] **Step 4: 创建数据库类型文件**

`src/types/database.ts`:
```ts
export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          username: string | null
          display_name: string | null
          avatar_url: string | null
          bio: string | null
          github: string | null
          website: string | null
          role: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          username?: string | null
          display_name?: string | null
          avatar_url?: string | null
          bio?: string | null
          github?: string | null
          website?: string | null
          role?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          username?: string | null
          display_name?: string | null
          avatar_url?: string | null
          bio?: string | null
          github?: string | null
          website?: string | null
          role?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      articles: {
        Row: {
          id: string
          author_id: string
          title: string
          slug: string
          content: string
          excerpt: string | null
          cover_image: string | null
          status: 'draft' | 'published'
          is_pinned: boolean
          view_count: number
          published_at: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          author_id: string
          title: string
          slug: string
          content: string
          excerpt?: string | null
          cover_image?: string | null
          status?: 'draft' | 'published'
          is_pinned?: boolean
          view_count?: number
          published_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          author_id?: string
          title?: string
          slug?: string
          content?: string
          excerpt?: string | null
          cover_image?: string | null
          status?: 'draft' | 'published'
          is_pinned?: boolean
          view_count?: number
          published_at?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      categories: {
        Row: {
          id: string
          name: string
          slug: string
          description: string | null
          icon: string | null
          sort_order: number
        }
        Insert: {
          id?: string
          name: string
          slug: string
          description?: string | null
          icon?: string | null
          sort_order?: number
        }
        Update: {
          id?: string
          name?: string
          slug?: string
          description?: string | null
          icon?: string | null
          sort_order?: number
        }
      }
      tags: {
        Row: {
          id: string
          name: string
          slug: string
        }
        Insert: {
          id?: string
          name: string
          slug: string
        }
        Update: {
          id?: string
          name?: string
          slug?: string
        }
      }
      article_categories: {
        Row: { article_id: string; category_id: string }
        Insert: { article_id: string; category_id: string }
        Update: { article_id?: string; category_id?: string }
      }
      article_tags: {
        Row: { article_id: string; tag_id: string }
        Insert: { article_id: string; tag_id: string }
        Update: { article_id?: string; tag_id?: string }
      }
      comments: {
        Row: {
          id: string
          article_id: string
          author_id: string
          parent_id: string | null
          content: string
          created_at: string
        }
        Insert: {
          id?: string
          article_id: string
          author_id: string
          parent_id?: string | null
          content: string
          created_at?: string
        }
        Update: {
          id?: string
          article_id?: string
          author_id?: string
          parent_id?: string | null
          content?: string
          created_at?: string
        }
      }
      bookmarks: {
        Row: { user_id: string; article_id: string; created_at: string }
        Insert: { user_id: string; article_id: string; created_at?: string }
        Update: { user_id?: string; article_id?: string; created_at?: string }
      }
      article_likes: {
        Row: { user_id: string; article_id: string; created_at: string }
        Insert: { user_id: string; article_id: string; created_at?: string }
        Update: { user_id?: string; article_id?: string; created_at?: string }
      }
      follows: {
        Row: { follower_id: string; following_id: string; created_at: string }
        Insert: { follower_id: string; following_id: string; created_at?: string }
        Update: { follower_id?: string; following_id?: string; created_at?: string }
      }
      submissions: {
        Row: {
          id: string
          author_id: string
          title: string
          content: string
          status: 'pending' | 'approved' | 'rejected'
          reviewed_by: string | null
          feedback: string | null
          created_at: string
        }
        Insert: {
          id?: string
          author_id: string
          title: string
          content: string
          status?: 'pending' | 'approved' | 'rejected'
          reviewed_by?: string | null
          feedback?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          author_id?: string
          title?: string
          content?: string
          status?: 'pending' | 'approved' | 'rejected'
          reviewed_by?: string | null
          feedback?: string | null
          created_at?: string
        }
      }
      reading_logs: {
        Row: { id: string; article_id: string; user_id: string | null; read_at: string }
        Insert: { id?: string; article_id: string; user_id?: string | null; read_at?: string }
        Update: { id?: string; article_id?: string; user_id?: string | null; read_at?: string }
      }
    }
    Views: {}
    Functions: {}
    Enums: {}
  }
}
```

- [ ] **Step 5: 创建数据库 Schema SQL**

`supabase/schema.sql`:
```sql
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Profiles table (extends auth.users)
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username TEXT UNIQUE,
  display_name TEXT,
  avatar_url TEXT,
  bio TEXT,
  github TEXT,
  website TEXT,
  role TEXT DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Articles table
CREATE TABLE articles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  author_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  content TEXT NOT NULL,
  excerpt TEXT,
  cover_image TEXT,
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  is_pinned BOOLEAN DEFAULT FALSE,
  view_count INTEGER DEFAULT 0,
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Categories table
CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  icon TEXT,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tags table
CREATE TABLE tags (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Junction tables
CREATE TABLE article_categories (
  article_id UUID REFERENCES articles(id) ON DELETE CASCADE,
  category_id UUID REFERENCES categories(id) ON DELETE CASCADE,
  PRIMARY KEY (article_id, category_id)
);

CREATE TABLE article_tags (
  article_id UUID REFERENCES articles(id) ON DELETE CASCADE,
  tag_id UUID REFERENCES tags(id) ON DELETE CASCADE,
  PRIMARY KEY (article_id, tag_id)
);

-- Comments table
CREATE TABLE comments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  article_id UUID NOT NULL REFERENCES articles(id) ON DELETE CASCADE,
  author_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  parent_id UUID REFERENCES comments(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Bookmarks table
CREATE TABLE bookmarks (
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  article_id UUID REFERENCES articles(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (user_id, article_id)
);

-- Article likes table
CREATE TABLE article_likes (
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  article_id UUID REFERENCES articles(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (user_id, article_id)
);

-- Follows table
CREATE TABLE follows (
  follower_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  following_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (follower_id, following_id)
);

-- Submissions table
CREATE TABLE submissions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  author_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  reviewed_by UUID REFERENCES profiles(id),
  feedback TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Reading logs table
CREATE TABLE reading_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  article_id UUID NOT NULL REFERENCES articles(id) ON DELETE CASCADE,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  read_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_articles_author ON articles(author_id);
CREATE INDEX idx_articles_slug ON articles(slug);
CREATE INDEX idx_articles_status ON articles(status);
CREATE INDEX idx_articles_published_at ON articles(published_at DESC);
CREATE INDEX idx_comments_article ON comments(article_id);
CREATE INDEX idx_bookmarks_user ON bookmarks(user_id);
CREATE INDEX idx_likes_article ON article_likes(article_id);

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, username, display_name, avatar_url)
  VALUES (
    NEW.id,
    NEW.raw_user_meta_data->>'username',
    NEW.raw_user_meta_data->>'display_name',
    NEW.raw_user_meta_data->>'avatar_url'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();
```

- [ ] **Step 6: 创建种子数据 SQL**

`supabase/seed.sql`:
```sql
-- Seed categories
INSERT INTO categories (name, slug, description, icon, sort_order) VALUES
('入门指南', 'getting-started', '编程基础、环境搭建、语言入门', 'rocket', 1),
('进阶提升', 'advanced', '框架深入、设计模式、工程化', 'trending-up', 2),
('实战项目', 'projects', '完整项目教程、代码实践', 'code', 3),
('面试指南', 'interview', '面试题、求职经验、简历指导', 'briefcase', 4);

-- Seed tags
INSERT INTO tags (name, slug) VALUES
('React', 'react'),
('Vue', 'vue'),
('TypeScript', 'typescript'),
('JavaScript', 'javascript'),
('Node.js', 'nodejs'),
('Python', 'python'),
('CSS', 'css'),
('Git', 'git'),
('Docker', 'docker'),
('算法', 'algorithm'),
('数据库', 'database'),
('AI', 'ai');
```

- [ ] **Step 7: 在 Supabase SQL Editor 中执行 schema.sql 和 seed.sql**

通过 Supabase Dashboard → SQL Editor 执行两个 SQL 文件

- [ ] **Step 8: 添加 `.env` 到 `.gitignore`**

确保 `.gitignore` 包含:
```
.env
.env.local
```

- [ ] **Step 9: 提交**

```bash
git add -A
git commit -m "feat: add Supabase client, database schema, and seed data"
```

---

## Phase 2: 核心基础设施

### Task 4: Auth 认证系统

**Files:**
- Create: `src/contexts/AuthContext.tsx`
- Modify: `src/App.tsx`, `src/main.tsx`

- [ ] **Step 1: 创建 AuthContext**

`src/contexts/AuthContext.tsx`:
```tsx
import { createContext, useContext, useEffect, useState } from 'react'
import type { User, Session } from '@supabase/supabase-js'
import { supabase } from '@/lib/supabase'
import type { Database } from '@/types/database'

type Profile = Database['public']['Tables']['profiles']['Row']

interface AuthState {
  user: User | null
  profile: Profile | null
  session: Session | null
  loading: boolean
  signIn: (email: string, password: string) => Promise<{ error?: string }>
  signUp: (email: string, password: string, username: string) => Promise<{ error?: string }>
  signOut: () => Promise<void>
  refreshProfile: () => Promise<void>
}

const AuthContext = createContext<AuthState | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)

  const fetchProfile = async (userId: string) => {
    const { data } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single()
    if (data) setProfile(data)
    return data
  }

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
      setUser(session?.user ?? null)
      if (session?.user) fetchProfile(session.user.id)
      setLoading(false)
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session)
        setUser(session?.user ?? null)
        if (session?.user) {
          fetchProfile(session.user.id)
        } else {
          setProfile(null)
        }
        setLoading(false)
      }
    )

    return () => subscription.unsubscribe()
  }, [])

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) return { error: error.message }
    return {}
  }

  const signUp = async (email: string, password: string, username: string) => {
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { username } }
    })
    if (error) return { error: error.message }
    return {}
  }

  const signOut = async () => {
    await supabase.auth.signOut()
    setProfile(null)
  }

  const refreshProfile = async () => {
    if (user) await fetchProfile(user.id)
  }

  return (
    <AuthContext.Provider value={{
      user, profile, session, loading,
      signIn, signUp, signOut, refreshProfile
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}
```

- [ ] **Step 2: 更新 App.tsx 包裹 AuthProvider**

`src/App.tsx`:
```tsx
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from '@/contexts/AuthContext'
import { AppRoutes } from '@/routes'

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  )
}
```

- [ ] **Step 3: 提交**

```bash
git add -A
git commit -m "feat: add Supabase auth context with sign in/up/out"
```

---

### Task 5: 路由与布局框架

**Files:**
- Create: `src/routes.tsx`, `src/components/layout/Layout.tsx`, `src/components/layout/Header.tsx`, `src/components/layout/Footer.tsx`

- [ ] **Step 1: 创建路由配置**

`src/routes.tsx`:
```tsx
import { Routes, Route } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import Layout from '@/components/layout/Layout'
import { Skeleton } from '@/components/ui/skeleton'

const HomePage = lazy(() => import('@/pages/HomePage'))
const ArticleListPage = lazy(() => import('@/pages/ArticleListPage'))
const ArticleDetailPage = lazy(() => import('@/pages/ArticleDetailPage'))
const CategoriesPage = lazy(() => import('@/pages/CategoriesPage'))
const CategoryPage = lazy(() => import('@/pages/CategoryPage'))
const TagsPage = lazy(() => import('@/pages/TagsPage'))
const TagPage = lazy(() => import('@/pages/TagPage'))
const SearchPage = lazy(() => import('@/pages/SearchPage'))
const AboutPage = lazy(() => import('@/pages/AboutPage'))
const AuthPage = lazy(() => import('@/pages/AuthPage'))
const UserProfilePage = lazy(() => import('@/pages/UserProfilePage'))
const BookmarksPage = lazy(() => import('@/pages/BookmarksPage'))
const DashboardPage = lazy(() => import('@/pages/dashboard/DashboardPage'))
const WritePage = lazy(() => import('@/pages/dashboard/WritePage'))
const EditPage = lazy(() => import('@/pages/dashboard/EditPage'))
const SubmissionsPage = lazy(() => import('@/pages/dashboard/SubmissionsPage'))
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'))

function PageLoader() {
  return (
    <div className="container mx-auto px-4 py-8 space-y-4">
      <Skeleton className="h-8 w-64" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-3/4" />
    </div>
  )
}

export function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/articles" element={<ArticleListPage />} />
          <Route path="/article/:slug" element={<ArticleDetailPage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/category/:slug" element={<CategoryPage />} />
          <Route path="/tags" element={<TagsPage />} />
          <Route path="/tag/:slug" element={<TagPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/login" element={<AuthPage />} />
          <Route path="/register" element={<AuthPage />} />
          <Route path="/user/:username" element={<UserProfilePage />} />
          <Route path="/bookmarks" element={<BookmarksPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/dashboard/write" element={<WritePage />} />
          <Route path="/dashboard/write/:id" element={<EditPage />} />
          <Route path="/dashboard/submissions" element={<SubmissionsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
```

- [ ] **Step 2: 创建 Layout 组件**

`src/components/layout/Layout.tsx`:
```tsx
import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'

export default function Layout() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
```

- [ ] **Step 3: 创建 Header 组件**

`src/components/layout/Header.tsx`:
```tsx
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { Search, Menu, LogOut, User, Bookmark, Settings, PenLine } from 'lucide-react'

const navItems = [
  { label: '首页', path: '/' },
  { label: '文章', path: '/articles' },
  { label: '知识库', path: '/categories' },
  { label: '标签', path: '/tags' },
  { label: '关于', path: '/about' },
]

export default function Header() {
  const { user, profile, signOut } = useAuth()
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
    }
  }

  const isAdmin = profile?.role === 'admin'

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-6">
          <Link to="/" className="flex items-center gap-2 font-bold text-xl">
            <span className="text-primary">Step</span>
            <span>Sphere</span>
          </Link>
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground rounded-md hover:bg-accent transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <form onSubmit={handleSearch} className="hidden sm:flex items-center">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="搜索文章..."
                className="w-48 pl-8 h-9"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </form>

          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-9 w-9 rounded-full">
                  <Avatar className="h-9 w-9">
                    <AvatarImage src={profile?.avatar_url || ''} />
                    <AvatarFallback>
                      {profile?.display_name?.charAt(0) || user.email?.charAt(0) || 'U'}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <div className="px-2 py-1.5 text-sm font-medium">{profile?.display_name || user.email}</div>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => navigate(`/user/${profile?.username || ''}`)}>
                  <User className="mr-2 h-4 w-4" />
                  个人主页
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate('/bookmarks')}>
                  <Bookmark className="mr-2 h-4 w-4" />
                  我的收藏
                </DropdownMenuItem>
                {isAdmin && (
                  <>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => navigate('/dashboard')}>
                      <Settings className="mr-2 h-4 w-4" />
                      管理后台
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => navigate('/dashboard/write')}>
                      <PenLine className="mr-2 h-4 w-4" />
                      写文章
                    </DropdownMenuItem>
                  </>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={signOut}>
                  <LogOut className="mr-2 h-4 w-4" />
                  退出登录
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" onClick={() => navigate('/login')}>
                登录
              </Button>
              <Button size="sm" onClick={() => navigate('/register')}>
                注册
              </Button>
            </div>
          )}

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-64">
              <nav className="flex flex-col gap-2 mt-6">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="px-3 py-2 text-sm font-medium rounded-md hover:bg-accent transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
```

- [ ] **Step 4: 创建 Footer 组件**

`src/components/layout/Footer.tsx`:
```tsx
import { Link } from 'react-router-dom'
import { Github, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <Link to="/" className="text-lg font-bold">
              <span className="text-primary">Step</span>Sphere
            </Link>
            <p className="text-sm text-muted-foreground mt-1">
              面向大学生的编程技术分享平台
            </p>
          </div>
          <div className="flex items-center gap-4">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors">
              <Github className="h-5 w-5" />
            </a>
            <a href="mailto:hello@stepsphere.dev"
              className="text-muted-foreground hover:text-foreground transition-colors">
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>
        <div className="text-center text-xs text-muted-foreground mt-6 border-t pt-4">
          &copy; {new Date().getFullYear()} StepSphere. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
```

- [ ] **Step 5: 提交**

```bash
git add -A
git commit -m "feat: add routes, layout, header, and footer components"
```

---

## Phase 3: 数据 Hooks 与业务逻辑

### Task 6: 文章数据 Hooks

**Files:**
- Create: `src/hooks/useArticles.ts`

- [ ] **Step 1: 创建 useArticles hook**

`src/hooks/useArticles.ts`:
```tsx
import { useState, useEffect, useCallback } from 'react'
import { supabase } from '@/lib/supabase'
import type { Database } from '@/types/database'

type Article = Database['public']['Tables']['articles']['Row'] & {
  profiles: Database['public']['Tables']['profiles']['Row'] | null
  categories: Database['public']['Tables']['categories']['Row'][]
  tags: Database['public']['Tables']['tags']['Row'][]
  like_count: number
  comment_count: number
}

interface UseArticlesOptions {
  status?: 'draft' | 'published'
  category?: string
  tag?: string
  search?: string
  authorId?: string
  pinned?: boolean
  limit?: number
  page?: number
}

export function useArticles(options: UseArticlesOptions = {}) {
  const [articles, setArticles] = useState<Article[]>([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const { status = 'published', limit = 10, page = 1 } = options

  const fetchArticles = useCallback(async () => {
    setLoading(true)
    const from = (page - 1) * limit
    const to = from + limit - 1

    let query = supabase
      .from('articles')
      .select(`
        *,
        profiles:author_id(id, username, display_name, avatar_url),
        categories:article_categories(categories(*)),
        tags:article_tags(tags(*)),
        like_count:article_likes(count),
        comment_count:comments(count)
      `, { count: 'exact' })
      .eq('status', status)
      .order('is_pinned', { ascending: false })
      .order('published_at', { ascending: false })
      .range(from, to)

    if (options.category) {
      query = query.filter('article_categories.categories.slug', 'eq', options.category)
    }
    if (options.tag) {
      query = query.filter('article_tags.tags.slug', 'eq', options.tag)
    }
    if (options.search) {
      query = query.or(`title.ilike.%${options.search}%,content.ilike.%${options.search}%`)
    }
    if (options.authorId) {
      query = query.eq('author_id', options.authorId)
    }
    if (options.pinned) {
      query = query.eq('is_pinned', true)
    }

    const { data, count, error } = await query

    if (!error && data) {
      const articles = data.map((a: any) => ({
        ...a,
        categories: a.categories?.map((ac: any) => ac.categories).filter(Boolean) || [],
        tags: a.tags?.map((at: any) => at.tags).filter(Boolean) || [],
        like_count: a.like_count?.[0]?.count || 0,
        comment_count: a.comment_count?.[0]?.count || 0,
      }))
      setArticles(articles)
      setTotal(count || 0)
    }
    setLoading(false)
  }, [status, limit, page, JSON.stringify(options)])

  useEffect(() => {
    fetchArticles()
  }, [fetchArticles])

  return { articles, total, loading, refetch: fetchArticles }
}

export function useArticle(slug: string) {
  const [article, setArticle] = useState<Article | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!slug) return
    setLoading(true)

    supabase
      .from('articles')
      .select(`
        *,
        profiles:author_id(id, username, display_name, avatar_url, bio, github),
        categories:article_categories(categories(*)),
        tags:article_tags(tags(*)),
        like_count:article_likes(count),
        comment_count:comments(count)
      `)
      .eq('slug', slug)
      .single()
      .then(({ data, error }) => {
        if (!error && data) {
          setArticle({
            ...data,
            categories: data.categories?.map((ac: any) => ac.categories).filter(Boolean) || [],
            tags: data.tags?.map((at: any) => at.tags).filter(Boolean) || [],
            like_count: data.like_count?.[0]?.count || 0,
            comment_count: data.comment_count?.[0]?.count || 0,
          })
        }
        setLoading(false)
      })
  }, [slug])

  return { article, loading }
}
```

- [ ] **Step 2: 提交**

```bash
git add -A
git commit -m "feat: add useArticles and useArticle hooks"
```

---

### Task 7: 评论、收藏、点赞 Hooks

**Files:**
- Create: `src/hooks/useComments.ts`, `src/hooks/useInteractions.ts`

- [ ] **Step 1: 创建 useComments hook**

`src/hooks/useComments.ts`:
```tsx
import { useState, useEffect, useCallback } from 'react'
import { supabase } from '@/lib/supabase'
import type { Database } from '@/types/database'

type Comment = Database['public']['Tables']['comments']['Row'] & {
  profiles: { id: string; username: string | null; display_name: string | null; avatar_url: string | null }
  replies: Comment[]
}

export function useComments(articleId: string) {
  const [comments, setComments] = useState<Comment[]>([])
  const [loading, setLoading] = useState(true)

  const fetchComments = useCallback(async () => {
    if (!articleId) return
    setLoading(true)

    const { data, error } = await supabase
      .from('comments')
      .select(`
        *,
        profiles:author_id(id, username, display_name, avatar_url)
      `)
      .eq('article_id', articleId)
      .is('parent_id', null)
      .order('created_at', { ascending: true })

    if (!error && data) {
      const { data: replies } = await supabase
        .from('comments')
        .select(`
          *,
          profiles:author_id(id, username, display_name, avatar_url)
        `)
        .eq('article_id', articleId)
        .not('parent_id', 'is', null)
        .order('created_at', { ascending: true })

      const nested: Comment[] = (data as any[]).map((c: any) => ({
        ...c,
        replies: (replies || []).filter((r: any) => r.parent_id === c.id),
      }))
      setComments(nested)
    }
    setLoading(false)
  }, [articleId])

  useEffect(() => {
    fetchComments()
  }, [fetchComments])

  const addComment = async (content: string, authorId: string, parentId?: string) => {
    const { error } = await supabase.from('comments').insert({
      article_id: articleId,
      author_id: authorId,
      content,
      parent_id: parentId || null,
    })
    if (!error) await fetchComments()
    return { error }
  }

  return { comments, loading, addComment, refetch: fetchComments }
}
```

- [ ] **Step 2: 创建 useInteractions hook**

`src/hooks/useInteractions.ts`:
```tsx
import { useState, useEffect, useCallback } from 'react'
import { supabase } from '@/lib/supabase'
import { useAuth } from '@/contexts/AuthContext'

export function useBookmark(articleId: string) {
  const { user } = useAuth()
  const [bookmarked, setBookmarked] = useState(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!user || !articleId) return
    supabase
      .from('bookmarks')
      .select('*')
      .eq('user_id', user.id)
      .eq('article_id', articleId)
      .single()
      .then(({ data }) => setBookmarked(!!data))
  }, [user, articleId])

  const toggle = useCallback(async () => {
    if (!user) return
    setLoading(true)
    if (bookmarked) {
      await supabase.from('bookmarks').delete().eq('user_id', user.id).eq('article_id', articleId)
      setBookmarked(false)
    } else {
      await supabase.from('bookmarks').insert({ user_id: user.id, article_id: articleId })
      setBookmarked(true)
    }
    setLoading(false)
  }, [user, articleId, bookmarked])

  return { bookmarked, loading, toggle }
}

export function useLike(articleId: string) {
  const { user } = useAuth()
  const [liked, setLiked] = useState(false)
  const [likeCount, setLikeCount] = useState(0)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!articleId) return
    supabase
      .from('article_likes')
      .select('*', { count: 'exact', head: true })
      .eq('article_id', articleId)
      .then(({ count }) => setLikeCount(count || 0))

    if (user) {
      supabase
        .from('article_likes')
        .select('*')
        .eq('user_id', user.id)
        .eq('article_id', articleId)
        .single()
        .then(({ data }) => setLiked(!!data))
    }
  }, [user, articleId])

  const toggle = useCallback(async () => {
    if (!user) return
    setLoading(true)
    if (liked) {
      await supabase.from('article_likes').delete().eq('user_id', user.id).eq('article_id', articleId)
      setLiked(false)
      setLikeCount((c) => c - 1)
    } else {
      await supabase.from('article_likes').insert({ user_id: user.id, article_id: articleId })
      setLiked(true)
      setLikeCount((c) => c + 1)
    }
    setLoading(false)
  }, [user, articleId, liked])

  return { liked, likeCount, loading, toggle }
}

export function useBookmarks() {
  const { user } = useAuth()
  const [articles, setArticles] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  const fetchBookmarks = useCallback(async () => {
    if (!user) { setLoading(false); return }
    const { data } = await supabase
      .from('bookmarks')
      .select(`
        article_id,
        articles(*, profiles:author_id(*), article_categories(categories(*)), article_tags(tags(*)))
      `)
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })

    if (data) setArticles(data.map((b: any) => b.articles).filter(Boolean))
    setLoading(false)
  }, [user])

  useEffect(() => { fetchBookmarks() }, [fetchBookmarks])

  return { articles, loading, refetch: fetchBookmarks }
}
```

- [ ] **Step 3: 提交**

```bash
git add -A
git commit -m "feat: add comments, bookmarks, and likes hooks"
```

---

## Phase 4: 公共页面实现

### Task 8: 首页 (HomePage)

**Files:**
- Create: `src/pages/HomePage.tsx`, `src/components/home/HeroCard.tsx`, `src/components/home/FeaturedPosts.tsx`, `src/components/home/TagCloud.tsx`, `src/components/articles/ArticleCard.tsx`

- [ ] **Step 1: 创建 ArticleCard 组件**

`src/components/articles/ArticleCard.tsx`:
```tsx
import { Link } from 'react-router-dom'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Calendar, Eye, Heart, MessageCircle } from 'lucide-react'
import { format } from 'date-fns'

interface ArticleCardProps {
  article: {
    id: string
    title: string
    slug: string
    excerpt: string | null
    cover_image: string | null
    published_at: string | null
    view_count: number
    like_count: number
    comment_count: number
    categories: { id: string; name: string; slug: string }[]
    tags: { id: string; name: string; slug: string }[]
    profiles: { id: string; username: string | null; display_name: string | null; avatar_url: string | null } | null
  }
}

export default function ArticleCard({ article }: ArticleCardProps) {
  return (
    <Card className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
      {article.cover_image && (
        <Link to={`/article/${article.slug}`}>
          <div className="aspect-video overflow-hidden">
            <img
              src={article.cover_image}
              alt={article.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        </Link>
      )}
      <CardHeader className="pb-2">
        <div className="flex flex-wrap gap-2 mb-2">
          {article.categories?.map((cat) => (
            <Link key={cat.id} to={`/category/${cat.slug}`}>
              <Badge variant="secondary" className="text-xs">{cat.name}</Badge>
            </Link>
          ))}
        </div>
        <Link to={`/article/${article.slug}`} className="hover:text-primary transition-colors">
          <h3 className="text-lg font-semibold leading-tight line-clamp-2">{article.title}</h3>
        </Link>
        {article.excerpt && (
          <p className="text-sm text-muted-foreground line-clamp-2 mt-1">{article.excerpt}</p>
        )}
      </CardHeader>
      <CardFooter className="flex items-center justify-between pt-2 text-xs text-muted-foreground">
        <div className="flex items-center gap-2">
          {article.profiles && (
            <div className="flex items-center gap-1.5">
              <Avatar className="h-5 w-5">
                <AvatarImage src={article.profiles.avatar_url || ''} />
                <AvatarFallback className="text-[10px]">
                  {article.profiles.display_name?.charAt(0) || 'U'}
                </AvatarFallback>
              </Avatar>
              <span>{article.profiles.display_name || article.profiles.username}</span>
            </div>
          )}
          {article.published_at && (
            <span className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              {format(new Date(article.published_at), 'yyyy-MM-dd')}
            </span>
          )}
        </div>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1"><Eye className="h-3 w-3" />{article.view_count}</span>
          <span className="flex items-center gap-1"><Heart className="h-3 w-3" />{article.like_count}</span>
          <span className="flex items-center gap-1"><MessageCircle className="h-3 w-3" />{article.comment_count}</span>
        </div>
      </CardFooter>
    </Card>
  )
}
```

- [ ] **Step 2: 创建 HeroCard 组件**

`src/components/home/HeroCard.tsx`:
```tsx
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Github, Mail, MapPin, GraduationCap, Briefcase } from 'lucide-react'

interface HeroCardProps {
  profile: {
    display_name: string
    bio: string | null
    avatar_url: string | null
    github: string | null
    website: string | null
  }
}

export default function HeroCard({ profile }: HeroCardProps) {
  return (
    <Card className="overflow-hidden border-0 shadow-lg bg-gradient-to-br from-primary/5 via-primary/10 to-background">
      <CardContent className="p-8 md:p-12">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <Avatar className="h-28 w-28 ring-4 ring-background shadow-xl">
            <AvatarImage src={profile.avatar_url || ''} />
            <AvatarFallback className="text-3xl bg-primary/20 text-primary">
              {profile.display_name?.charAt(0) || 'S'}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-3xl font-bold tracking-tight">{profile.display_name}</h1>
            <p className="text-muted-foreground mt-2 text-lg leading-relaxed max-w-2xl">
              {profile.bio || '分享编程学习路上的思考与实践'}
            </p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mt-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4" />
                Beijing, China
              </span>
              <span className="flex items-center gap-1.5">
                <GraduationCap className="h-4 w-4" />
                CS Student
              </span>
              <span className="flex items-center gap-1.5">
                <Briefcase className="h-4 w-4" />
                Full-Stack Developer
              </span>
            </div>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mt-5">
              {profile.github && (
                <Button variant="outline" size="sm" asChild>
                  <a href={profile.github} target="_blank" rel="noopener noreferrer">
                    <Github className="mr-2 h-4 w-4" />GitHub
                  </a>
                </Button>
              )}
              {profile.website && (
                <Button variant="outline" size="sm" asChild>
                  <a href={profile.website} target="_blank" rel="noopener noreferrer">
                    <Globe className="mr-2 h-4 w-4" />Website
                  </a>
                </Button>
              )}
              <Button variant="outline" size="sm" asChild>
                <a href="mailto:hello@stepsphere.dev">
                  <Mail className="mr-2 h-4 w-4" />Contact
                </a>
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
```

Note: Import `Globe` from lucide-react at top:
```tsx
import { Github, Mail, MapPin, GraduationCap, Briefcase, Globe } from 'lucide-react'
```

- [ ] **Step 3: 创建 TagCloud 组件**

`src/components/home/TagCloud.tsx`:
```tsx
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Badge } from '@/components/ui/badge'
import { supabase } from '@/lib/supabase'

export default function TagCloud() {
  const [tags, setTags] = useState<{ id: string; name: string; slug: string; count: number }[]>([])

  useEffect(() => {
    supabase
      .from('tags')
      .select('*, article_tags(count)')
      .then(({ data }) => {
        if (data) {
          setTags(
            data.map((t: any) => ({
              ...t,
              count: t.article_tags?.[0]?.count || 0,
            }))
            .sort((a: any, b: any) => b.count - a.count)
          )
        }
      })
  }, [])

  return (
    <div>
      <h3 className="text-lg font-semibold mb-4">热门标签</h3>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <Link key={tag.id} to={`/tag/${tag.slug}`}>
            <Badge variant="secondary" className="cursor-pointer hover:bg-secondary/80 transition-colors">
              {tag.name}
              <span className="ml-1 text-xs text-muted-foreground">({tag.count})</span>
            </Badge>
          </Link>
        ))}
      </div>
    </div>
  )
}
```

- [ ] **Step 4: 创建首页**

`src/pages/HomePage.tsx`:
```tsx
import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import HeroCard from '@/components/home/HeroCard'
import TagCloud from '@/components/home/TagCloud'
import ArticleCard from '@/components/articles/ArticleCard'
import { useArticles } from '@/hooks/useArticles'
import { Skeleton } from '@/components/ui/skeleton'

export default function HomePage() {
  const [adminProfile, setAdminProfile] = useState<any>(null)
  const { articles: pinnedArticles, loading: pinnedLoading } = useArticles({ pinned: true, limit: 3 })
  const { articles: recentArticles, loading: recentLoading } = useArticles({ limit: 6 })

  useEffect(() => {
    supabase
      .from('profiles')
      .select('*')
      .eq('role', 'admin')
      .single()
      .then(({ data }) => setAdminProfile(data))
  }, [])

  const pinnedIds = new Set(pinnedArticles.map((a) => a.id))
  const regularArticles = recentArticles.filter((a) => !pinnedIds.has(a.id))

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      {adminProfile && <HeroCard profile={adminProfile} />}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
        <div className="lg:col-span-2 space-y-8">
          {pinnedArticles.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <span className="text-primary">#</span>精选推荐
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {pinnedArticles.map((article) => (
                  <ArticleCard key={article.id} article={article as any} />
                ))}
              </div>
            </section>
          )}

          <section>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <span className="text-primary">#</span>最新文章
            </h2>
            {recentLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[1, 2, 3, 4].map((n) => (
                  <div key={n} className="space-y-3">
                    <Skeleton className="h-40 w-full rounded-lg" />
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-3 w-full" />
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {regularArticles.map((article) => (
                  <ArticleCard key={article.id} article={article as any} />
                ))}
              </div>
            )}
          </section>
        </div>

        <aside className="space-y-8">
          <TagCloud />
        </aside>
      </div>
    </div>
  )
}
```

- [ ] **Step 5: 提交**

```bash
git add -A
git commit -m "feat: implement homepage with hero card, article cards, and tag cloud"
```

---

### Task 9: 文章详情页 (ArticleDetailPage)

**Files:**
- Create: `src/pages/ArticleDetailPage.tsx`, `src/components/articles/MarkdownRenderer.tsx`, `src/components/articles/TOC.tsx`, `src/components/comments/CommentSection.tsx`, `src/components/comments/CommentForm.tsx`, `src/components/comments/CommentItem.tsx`

- [ ] **Step 1: 创建 MarkdownRenderer**

`src/components/articles/MarkdownRenderer.tsx`:
```tsx
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeRaw from 'rehype-raw'
import rehypeHighlight from 'rehype-highlight'

interface MarkdownRendererProps {
  content: string
}

export default function MarkdownRenderer({ content }: MarkdownRendererProps) {
  return (
    <article className="prose prose-gray dark:prose-invert max-w-none
      prose-headings:scroll-mt-20 prose-headings:font-semibold
      prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4 prose-h2:pb-2 prose-h2:border-b
      prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3
      prose-p:leading-relaxed prose-p:my-4
      prose-code:bg-muted prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-sm prose-code:before:content-none prose-code:after:content-none
      prose-pre:bg-zinc-950 prose-pre:text-zinc-50
      prose-img:rounded-lg prose-img:shadow-md
      prose-a:text-primary prose-a:no-underline hover:prose-a:underline
      prose-blockquote:border-l-primary prose-blockquote:bg-muted/50 prose-blockquote:py-1 prose-blockquote:px-4 prose-blockquote:rounded-r-lg
    ">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw, rehypeHighlight]}
      >
        {content}
      </ReactMarkdown>
    </article>
  )
}
```

- [ ] **Step 2: 创建 TOC 目录组件**

`src/components/articles/TOC.tsx`:
```tsx
import { useState, useEffect } from 'react'
import { cn } from '@/lib/utils'

interface TOCItem {
  id: string
  text: string
  level: number
}

export default function TOC() {
  const [headings, setHeadings] = useState<TOCItem[]>([])
  const [activeId, setActiveId] = useState('')

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('h2, h3'))
    const items: TOCItem[] = elements.map((el) => ({
      id: el.id,
      text: el.textContent || '',
      level: Number(el.tagName[1]),
    }))
    setHeadings(items)

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
            break
          }
        }
      },
      { rootMargin: '-80px 0px -80% 0px' }
    )
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  if (headings.length === 0) return null

  return (
    <nav className="text-sm">
      <h4 className="font-semibold mb-3 text-base">目录</h4>
      <ul className="space-y-1 border-l-2 border-muted">
        {headings.map((heading) => (
          <li key={heading.id}>
            <a
              href={`#${heading.id}`}
              className={cn(
                'block py-1 transition-colors hover:text-primary',
                heading.level === 3 && 'pl-4',
                activeId === heading.id ? 'text-primary font-medium border-l-2 -ml-[2px] border-primary' : 'text-muted-foreground'
              )}
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
```

- [ ] **Step 3: 创建 Comment 相关组件**

`src/components/comments/CommentForm.tsx`:
```tsx
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { useAuth } from '@/contexts/AuthContext'
import { useNavigate } from 'react-router-dom'

interface CommentFormProps {
  onSubmit: (content: string) => Promise<void>
  placeholder?: string
  buttonText?: string
}

export default function CommentForm({ onSubmit, placeholder = '写下你的评论...', buttonText = '发表评论' }: CommentFormProps) {
  const [content, setContent] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const { user } = useAuth()
  const navigate = useNavigate()

  if (!user) {
    return (
      <div className="text-center py-6 text-muted-foreground bg-muted/30 rounded-lg">
        <p>请先 <Button variant="link" className="p-0 h-auto" onClick={() => navigate('/login')}>登录</Button> 后发表评论</p>
      </div>
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!content.trim()) return
    setSubmitting(true)
    await onSubmit(content.trim())
    setContent('')
    setSubmitting(false)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <Textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder={placeholder}
        rows={3}
        className="resize-none"
      />
      <div className="flex justify-end">
        <Button type="submit" size="sm" disabled={!content.trim() || submitting}>
          {submitting ? '发布中...' : buttonText}
        </Button>
      </div>
    </form>
  )
}
```

`src/components/comments/CommentItem.tsx`:
```tsx
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { formatDistanceToNow } from 'date-fns'
import { zhCN } from 'date-fns/locale'
import CommentForm from './CommentForm'

interface CommentItemProps {
  comment: {
    id: string
    content: string
    created_at: string
    profiles: { id: string; username: string | null; display_name: string | null; avatar_url: string | null }
    replies?: any[]
  }
  onReply: (content: string, parentId: string) => Promise<void>
}

export default function CommentItem({ comment, onReply }: CommentItemProps) {
  const [showReply, setShowReply] = useState(false)
  const profile = comment.profiles

  return (
    <div className="space-y-2">
      <div className="flex gap-3">
        <Link to={`/user/${profile?.username || ''}`}>
          <Avatar className="h-8 w-8">
            <AvatarImage src={profile?.avatar_url || ''} />
            <AvatarFallback>{profile?.display_name?.charAt(0) || 'U'}</AvatarFallback>
          </Avatar>
        </Link>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <Link to={`/user/${profile?.username || ''}`} className="font-medium text-sm hover:text-primary">
              {profile?.display_name || profile?.username || '匿名'}
            </Link>
            <span className="text-xs text-muted-foreground">
              {formatDistanceToNow(new Date(comment.created_at), { addSuffix: true, locale: zhCN })}
            </span>
          </div>
          <p className="text-sm mt-1 whitespace-pre-wrap">{comment.content}</p>
          <Button
            variant="ghost"
            size="sm"
            className="h-auto py-0 px-0 text-xs text-muted-foreground hover:text-foreground"
            onClick={() => setShowReply(!showReply)}
          >
            {showReply ? '取消回复' : '回复'}
          </Button>

          {showReply && (
            <div className="mt-2">
              <CommentForm
                onSubmit={(content) => onReply(content, comment.id)}
                placeholder={`回复 ${profile?.display_name}...`}
                buttonText="回复"
              />
            </div>
          )}

          {comment.replies && comment.replies.length > 0 && (
            <div className="mt-3 pl-4 border-l-2 border-muted space-y-3">
              {comment.replies.map((reply: any) => (
                <CommentItem key={reply.id} comment={reply} onReply={onReply} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
```

`src/components/comments/CommentSection.tsx`:
```tsx
import { useComments } from '@/hooks/useComments'
import { useAuth } from '@/contexts/AuthContext'
import CommentForm from './CommentForm'
import CommentItem from './CommentItem'
import { Skeleton } from '@/components/ui/skeleton'
import { MessageCircle } from 'lucide-react'

interface CommentSectionProps {
  articleId: string
}

export default function CommentSection({ articleId }: CommentSectionProps) {
  const { comments, loading, addComment } = useComments(articleId)
  const { user } = useAuth()

  const handleAddComment = async (content: string) => {
    if (!user) return
    await addComment(content, user.id)
  }

  const handleReply = async (content: string, parentId: string) => {
    if (!user) return
    await addComment(content, user.id, parentId)
  }

  return (
    <section className="mt-12 border-t pt-8">
      <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
        <MessageCircle className="h-5 w-5" />
        评论 ({comments.reduce((sum, c) => sum + 1 + (c.replies?.length || 0), 0)})
      </h3>
      <div className="mb-6">
        <CommentForm onSubmit={handleAddComment} />
      </div>
      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((n) => (
            <div key={n} className="flex gap-3">
              <Skeleton className="h-8 w-8 rounded-full" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-full" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {comments.map((comment) => (
            <CommentItem key={comment.id} comment={comment} onReply={handleReply} />
          ))}
          {comments.length === 0 && (
            <p className="text-center text-muted-foreground py-8">暂无评论，来抢沙发吧~</p>
          )}
        </div>
      )}
    </section>
  )
}
```

- [ ] **Step 4: 创建文章详情页**

`src/pages/ArticleDetailPage.tsx`:
```tsx
import { useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useArticle } from '@/hooks/useArticles'
import { useLike, useBookmark } from '@/hooks/useInteractions'
import { useAuth } from '@/contexts/AuthContext'
import MarkdownRenderer from '@/components/articles/MarkdownRenderer'
import TOC from '@/components/articles/TOC'
import CommentSection from '@/components/comments/CommentSection'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { Separator } from '@/components/ui/separator'
import { Heart, Bookmark, Share2, Calendar, Eye } from 'lucide-react'
import { format } from 'date-fns'
import { Helmet } from 'react-helmet-async'
import { supabase } from '@/lib/supabase'

export default function ArticleDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const { article, loading } = useArticle(slug || '')
  const { user } = useAuth()

  useEffect(() => {
    if (slug) {
      supabase.from('reading_logs').insert({
        article_id: article?.id,
        user_id: user?.id || null,
      }).then(async () => {
        if (article) {
          await supabase
            .from('articles')
            .update({ view_count: (article.view_count || 0) + 1 })
            .eq('id', article.id)
        }
      }).catch(() => {})
    }
  }, [slug, article?.id])

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl space-y-4">
        <Skeleton className="h-8 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-64 w-full mt-8" />
      </div>
    )
  }

  if (!article) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-4xl font-bold text-muted-foreground">404</h1>
        <p className="mt-4 text-lg">文章不存在或已被删除</p>
        <Button asChild className="mt-6">
          <Link to="/articles">返回文章列表</Link>
        </Button>
      </div>
    )
  }

  return (
    <>
      <Helmet>
        <title>{article.title} - StepSphere</title>
        <meta name="description" content={article.excerpt || ''} />
        <meta property="og:title" content={article.title} />
        <meta property="og:description" content={article.excerpt || ''} />
        {article.cover_image && <meta property="og:image" content={article.cover_image} />}
      </Helmet>

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_200px] gap-8">
          <article>
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {article.categories?.map((cat: any) => (
                  <Link key={cat.id} to={`/category/${cat.slug}`}>
                    <Badge variant="secondary">{cat.name}</Badge>
                  </Link>
                ))}
              </div>
              <h1 className="text-3xl md:text-4xl font-bold leading-tight">{article.title}</h1>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                {article.profiles && (
                  <Link to={`/user/${article.profiles.username}`} className="flex items-center gap-2 hover:text-foreground">
                    <Avatar className="h-7 w-7">
                      <AvatarImage src={article.profiles.avatar_url || ''} />
                      <AvatarFallback>{article.profiles.display_name?.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span>{article.profiles.display_name}</span>
                  </Link>
                )}
                <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" />{format(new Date(article.published_at!), 'yyyy-MM-dd')}</span>
                <span className="flex items-center gap-1"><Eye className="h-3.5 w-3.5" />{article.view_count}</span>
              </div>
            </div>
            {article.cover_image && (
              <img src={article.cover_image} alt={article.title} className="w-full rounded-lg mt-6 shadow-md" />
            )}
            <Separator className="my-8" />
            <MarkdownRenderer content={article.content} />

            <div className="flex items-center justify-between mt-8 pt-4 border-t">
              <div className="flex items-center gap-4">
                <ArticleLikeButton articleId={article.id} />
                <ArticleBookmarkButton articleId={article.id} />
              </div>
              <Button variant="ghost" size="sm">
                <Share2 className="h-4 w-4 mr-2" />
                分享
              </Button>
            </div>
          </article>

          <aside className="hidden xl:block">
            <div className="sticky top-24 space-y-6">
              <TOC />
            </div>
          </aside>
        </div>

        <div className="max-w-4xl mx-auto mt-4">
          <CommentSection articleId={article.id} />
        </div>
      </div>
    </>
  )
}

function ArticleLikeButton({ articleId }: { articleId: string }) {
  const { liked, likeCount, toggle } = useLike(articleId)
  return (
    <Button variant="ghost" size="sm" onClick={toggle} className={liked ? 'text-red-500' : ''}>
      <Heart className={`h-4 w-4 mr-1 ${liked ? 'fill-current' : ''}`} />
      {likeCount}
    </Button>
  )
}

function ArticleBookmarkButton({ articleId }: { articleId: string }) {
  const { bookmarked, toggle } = useBookmark(articleId)
  return (
    <Button variant="ghost" size="sm" onClick={toggle} className={bookmarked ? 'text-primary' : ''}>
      <Bookmark className={`h-4 w-4 mr-1 ${bookmarked ? 'fill-current' : ''}`} />
      {bookmarked ? '已收藏' : '收藏'}
    </Button>
  )
}
```

- [ ] **Step 5: 提交**

```bash
git add -A
git commit -m "feat: implement article detail page with markdown rendering, TOC, and comments"
```

---

### Task 10: 列表页与分类/标签页

**Files:**
- Create: `src/pages/ArticleListPage.tsx`, `src/pages/CategoriesPage.tsx`, `src/pages/CategoryPage.tsx`, `src/pages/TagsPage.tsx`, `src/pages/TagPage.tsx`, `src/pages/SearchPage.tsx`

- [ ] **Step 1: 创建 ArticleListPage**

`src/pages/ArticleListPage.tsx`:
```tsx
import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import ArticleCard from '@/components/articles/ArticleCard'
import { useArticles } from '@/hooks/useArticles'
import { supabase } from '@/lib/supabase'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Skeleton } from '@/components/ui/skeleton'
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/components/ui/pagination'
import { Helmet } from 'react-helmet-async'

export default function ArticleListPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const page = Number(searchParams.get('page')) || 1
  const categoryParam = searchParams.get('category') || ''
  const tagParam = searchParams.get('tag') || ''

  const [categories, setCategories] = useState<any[]>([])
  const [tags, setTags] = useState<any[]>([])

  const { articles, total, loading } = useArticles({
    page,
    limit: 12,
    category: categoryParam || undefined,
    tag: tagParam || undefined,
  })

  useEffect(() => {
    supabase.from('categories').select('*').order('sort_order').then(({ data }) => setCategories(data || []))
    supabase.from('tags').select('*').then(({ data }) => setTags(data || []))
  }, [])

  const totalPages = Math.ceil(total / 12)

  const updateFilter = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams)
    if (value) params.set(key, value)
    else params.delete(key)
    params.set('page', '1')
    setSearchParams(params)
  }

  return (
    <>
      <Helmet><title>全部文章 - StepSphere</title></Helmet>
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <h1 className="text-3xl font-bold mb-8">全部文章</h1>

        <div className="flex flex-wrap gap-4 mb-8">
          <Select value={categoryParam} onValueChange={(v) => updateFilter('category', v === 'all' ? '' : v)}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="分类筛选" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">全部分类</SelectItem>
              {categories.map((cat) => (
                <SelectItem key={cat.id} value={cat.slug}>{cat.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={tagParam} onValueChange={(v) => updateFilter('tag', v === 'all' ? '' : v)}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="标签筛选" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">全部标签</SelectItem>
              {tags.map((tag) => (
                <SelectItem key={tag.id} value={tag.slug}>{tag.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="space-y-3">
                  <Skeleton className="h-40 w-full rounded-lg" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3 w-full" />
                </div>
              ))
            : articles.map((article) => <ArticleCard key={article.id} article={article as any} />)
          }
        </div>

        {articles.length === 0 && !loading && (
          <p className="text-center text-muted-foreground py-12">暂无文章</p>
        )}

        {totalPages > 1 && (
          <div className="mt-8 flex justify-center">
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious
                    onClick={() => page > 1 && updateFilter('page', String(page - 1))}
                    className={page <= 1 ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                  />
                </PaginationItem>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                  <PaginationItem key={p}>
                    <PaginationLink
                      onClick={() => updateFilter('page', String(p))}
                      isActive={p === page}
                    >
                      {p}
                    </PaginationLink>
                  </PaginationItem>
                ))}
                <PaginationItem>
                  <PaginationNext
                    onClick={() => page < totalPages && updateFilter('page', String(page + 1))}
                    className={page >= totalPages ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>
        )}
      </div>
    </>
  )
}
```

- [ ] **Step 2: 创建 CategoriesPage, TagsPage, SearchPage**

`src/pages/CategoriesPage.tsx`:
```tsx
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { supabase } from '@/lib/supabase'
import { Helmet } from 'react-helmet-async'
import { Rocket, TrendingUp, Code, Briefcase } from 'lucide-react'

const iconMap: Record<string, React.ReactNode> = {
  rocket: <Rocket className="h-8 w-8" />,
  "trending-up": <TrendingUp className="h-8 w-8" />,
  code: <Code className="h-8 w-8" />,
  briefcase: <Briefcase className="h-8 w-8" />,
}

export default function CategoriesPage() {
  const [categories, setCategories] = useState<any[]>([])

  useEffect(() => {
    supabase
      .from('categories')
      .select('*, article_categories(count)')
      .order('sort_order')
      .then(({ data }) => {
        if (data) {
          setCategories(data.map((c: any) => ({
            ...c,
            article_count: c.article_categories?.[0]?.count || 0,
          })))
        }
      })
  }, [])

  return (
    <>
      <Helmet><title>知识库 - StepSphere</title></Helmet>
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        <h1 className="text-3xl font-bold mb-2">知识库</h1>
        <p className="text-muted-foreground mb-8">按学习阶段体系化浏览编程知识</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((cat) => (
            <Link key={cat.id} to={`/category/${cat.slug}`}>
              <Card className="h-full hover:shadow-lg transition-all duration-300 hover:border-primary/50 group">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="text-primary group-hover:scale-110 transition-transform">
                      {iconMap[cat.icon] || <Code className="h-8 w-8" />}
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold">{cat.name}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{cat.article_count} 篇文章</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{cat.description}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </>
  )
}
```

`src/pages/CategoryPage.tsx`:
```tsx
import { useParams } from 'react-router-dom'
import ArticleCard from '@/components/articles/ArticleCard'
import { useArticles } from '@/hooks/useArticles'
import { Skeleton } from '@/components/ui/skeleton'
import { Helmet } from 'react-helmet-async'

export default function CategoryPage() {
  const { slug } = useParams<{ slug: string }>()
  const { articles, loading } = useArticles({ category: slug })

  return (
    <>
      <Helmet><title>{slug} - StepSphere</title></Helmet>
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <h1 className="text-3xl font-bold mb-8 capitalize">{slug?.replace(/-/g, ' ')}</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading
            ? Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="space-y-3">
                  <Skeleton className="h-40 w-full rounded-lg" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3 w-full" />
                </div>
              ))
            : articles.map((article) => <ArticleCard key={article.id} article={article as any} />)
          }
        </div>
      </div>
    </>
  )
}
```

`src/pages/TagsPage.tsx`:
```tsx
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardContent } from '@/components/ui/card'
import { supabase } from '@/lib/supabase'
import { Helmet } from 'react-helmet-async'

export default function TagsPage() {
  const [tags, setTags] = useState<any[]>([])

  useEffect(() => {
    supabase
      .from('tags')
      .select('*, article_tags(count)')
      .then(({ data }) => {
        if (data) {
          setTags(data.map((t: any) => ({
            ...t,
            article_count: t.article_tags?.[0]?.count || 0,
          })).sort((a: any, b: any) => b.article_count - a.article_count))
        }
      })
  }, [])

  return (
    <>
      <Helmet><title>标签云 - StepSphere</title></Helmet>
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        <h1 className="text-3xl font-bold mb-2">标签云</h1>
        <p className="text-muted-foreground mb-8">按技术栈浏览文章</p>
        <div className="flex flex-wrap gap-4">
          {tags.map((tag) => (
            <Link key={tag.id} to={`/tag/${tag.slug}`}>
              <Card className="hover:shadow-md transition-all hover:border-primary/50">
                <CardContent className="px-4 py-3">
                  <span className="font-medium">{tag.name}</span>
                  <span className="ml-2 text-sm text-muted-foreground">({tag.article_count})</span>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </>
  )
}
```

`src/pages/TagPage.tsx`:
```tsx
import { useParams } from 'react-router-dom'
import ArticleCard from '@/components/articles/ArticleCard'
import { useArticles } from '@/hooks/useArticles'
import { Skeleton } from '@/components/ui/skeleton'
import { Helmet } from 'react-helmet-async'

export default function TagPage() {
  const { slug } = useParams<{ slug: string }>()
  const { articles, loading } = useArticles({ tag: slug })

  return (
    <>
      <Helmet><title>{slug} - StepSphere</title></Helmet>
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <h1 className="text-3xl font-bold mb-8">#{slug}</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading
            ? Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="space-y-3">
                  <Skeleton className="h-40 w-full rounded-lg" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3 w-full" />
                </div>
              ))
            : articles.map((article) => <ArticleCard key={article.id} article={article as any} />)
          }
        </div>
      </div>
    </>
  )
}
```

`src/pages/SearchPage.tsx`:
```tsx
import { useSearchParams } from 'react-router-dom'
import ArticleCard from '@/components/articles/ArticleCard'
import { useArticles } from '@/hooks/useArticles'
import { Skeleton } from '@/components/ui/skeleton'
import { Helmet } from 'react-helmet-async'

export default function SearchPage() {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q') || ''
  const { articles, loading } = useArticles({ search: query })

  return (
    <>
      <Helmet><title>搜索: {query} - StepSphere</title></Helmet>
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <h1 className="text-3xl font-bold mb-2">搜索结果</h1>
        <p className="text-muted-foreground mb-8">
          关键词: "{query}" {!loading && `(${articles.length} 条结果)`}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading
            ? Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="space-y-3">
                  <Skeleton className="h-40 w-full rounded-lg" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3 w-full" />
                </div>
              ))
            : articles.map((article) => <ArticleCard key={article.id} article={article as any} />)
          }
        </div>
        {articles.length === 0 && !loading && (
          <p className="text-center text-muted-foreground py-12">未找到相关文章</p>
        )}
      </div>
    </>
  )
}
```

- [ ] **Step 3: 提交**

```bash
git add -A
git commit -m "feat: add article list, categories, tags, and search pages"
```

---

### Task 11: 认证页面与用户主页

**Files:**
- Create: `src/pages/AuthPage.tsx`, `src/pages/UserProfilePage.tsx`, `src/pages/AboutPage.tsx`, `src/pages/BookmarksPage.tsx`, `src/pages/NotFoundPage.tsx`

- [ ] **Step 1: 创建 AuthPage**

`src/pages/AuthPage.tsx`:
```tsx
import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Helmet } from 'react-helmet-async'

export default function AuthPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const { signIn, signUp, user } = useAuth()
  const isLogin = location.pathname === '/login'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [username, setUsername] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  if (user) {
    navigate('/')
    return null
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    let result
    if (isLogin) {
      result = await signIn(email, password)
    } else {
      result = await signUp(email, password, username)
    }

    if (result.error) {
      setError(result.error)
    } else if (!isLogin) {
      alert('注册成功！请检查邮箱确认注册。')
      navigate('/login')
    }
    setLoading(false)
  }

  return (
    <>
      <Helmet><title>{isLogin ? '登录' : '注册'} - StepSphere</title></Helmet>
      <div className="min-h-[80vh] flex items-center justify-center px-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">{isLogin ? '欢迎回来' : '加入 StepSphere'}</CardTitle>
            <CardDescription>
              {isLogin ? '登录你的账户继续学习' : '注册开始你的编程学习之旅'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {!isLogin && (
                <div className="space-y-2">
                  <Label htmlFor="username">用户名</Label>
                  <Input id="username" value={username} onChange={(e) => setUsername(e.target.value)} required />
                </div>
              )}
              <div className="space-y-2">
                <Label htmlFor="email">邮箱</Label>
                <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">密码</Label>
                <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} />
              </div>
              {error && <p className="text-sm text-destructive">{error}</p>}
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? '处理中...' : isLogin ? '登录' : '注册'}
              </Button>
            </form>
          </CardContent>
          <CardFooter className="justify-center">
            <Button variant="link" onClick={() => navigate(isLogin ? '/register' : '/login')}>
              {isLogin ? '还没有账户？去注册' : '已有账户？去登录'}
            </Button>
          </CardFooter>
        </Card>
      </div>
    </>
  )
}
```

- [ ] **Step 2: 创建 UserProfilePage**

`src/pages/UserProfilePage.tsx`:
```tsx
import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { supabase } from '@/lib/supabase'
import { useAuth } from '@/contexts/AuthContext'
import ArticleCard from '@/components/articles/ArticleCard'
import { useArticles } from '@/hooks/useArticles'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { Card } from '@/components/ui/card'
import { Helmet } from 'react-helmet-async'
import { MapPin, Calendar, UserPlus, UserCheck } from 'lucide-react'
import { format } from 'date-fns'

export default function UserProfilePage() {
  const { username } = useParams<{ username: string }>()
  const { user } = useAuth()
  const [profile, setProfile] = useState<any>(null)
  const [isFollowing, setIsFollowing] = useState(false)
  const [followerCount, setFollowerCount] = useState(0)
  const [followingCount, setFollowingCount] = useState(0)

  const { articles, loading: articlesLoading } = useArticles({
    authorId: profile?.id,
  })

  useEffect(() => {
    if (!username) return
    supabase
      .from('profiles')
      .select('*')
      .eq('username', username)
      .single()
      .then(({ data }) => {
        setProfile(data)
        if (data) {
          supabase.from('follows').select('*', { count: 'exact', head: true }).eq('following_id', data.id).then(({ count }) => setFollowerCount(count || 0))
          supabase.from('follows').select('*', { count: 'exact', head: true }).eq('follower_id', data.id).then(({ count }) => setFollowingCount(count || 0))
          if (user) {
            supabase.from('follows').select('*').eq('follower_id', user.id).eq('following_id', data.id).single().then(({ data: follow }) => setIsFollowing(!!follow))
          }
        }
      })
  }, [username])

  const toggleFollow = async () => {
    if (!user || !profile) return
    if (isFollowing) {
      await supabase.from('follows').delete().eq('follower_id', user.id).eq('following_id', profile.id)
      setIsFollowing(false)
      setFollowerCount((c) => c - 1)
    } else {
      await supabase.from('follows').insert({ follower_id: user.id, following_id: profile.id })
      setIsFollowing(true)
      setFollowerCount((c) => c + 1)
    }
  }

  if (!profile) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl space-y-4">
        <Skeleton className="h-32 w-32 rounded-full mx-auto" />
        <Skeleton className="h-8 w-48 mx-auto" />
        <Skeleton className="h-4 w-96 mx-auto" />
      </div>
    )
  }

  return (
    <>
      <Helmet><title>{profile.display_name} - StepSphere</title></Helmet>
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Card className="p-8 text-center relative">
          <Avatar className="h-24 w-24 mx-auto ring-4 ring-background">
            <AvatarImage src={profile.avatar_url || ''} />
            <AvatarFallback className="text-2xl">{profile.display_name?.charAt(0) || 'U'}</AvatarFallback>
          </Avatar>
          <h1 className="text-2xl font-bold mt-4">{profile.display_name || profile.username}</h1>
          <p className="text-muted-foreground mt-1">@{profile.username}</p>
          {profile.bio && <p className="mt-3 text-muted-foreground max-w-lg mx-auto">{profile.bio}</p>}

          <div className="flex items-center justify-center gap-6 mt-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1"><MapPin className="h-4 w-4" />Beijing</span>
            <span className="flex items-center gap-1"><Calendar className="h-4 w-4" />加入于 {format(new Date(profile.created_at), 'yyyy-MM')}</span>
          </div>

          <div className="flex items-center justify-center gap-8 mt-4">
            <div className="text-center">
              <div className="font-bold text-lg">{articles.length}</div>
              <div className="text-xs text-muted-foreground">文章</div>
            </div>
            <div className="text-center">
              <div className="font-bold text-lg">{followerCount}</div>
              <div className="text-xs text-muted-foreground">粉丝</div>
            </div>
            <div className="text-center">
              <div className="font-bold text-lg">{followingCount}</div>
              <div className="text-xs text-muted-foreground">关注</div>
            </div>
          </div>

          {user && user.id !== profile.id && (
            <Button
              variant={isFollowing ? 'outline' : 'default'}
              size="sm"
              className="mt-4"
              onClick={toggleFollow}
            >
              {isFollowing ? (
                <><UserCheck className="h-4 w-4 mr-2" />已关注</>
              ) : (
                <><UserPlus className="h-4 w-4 mr-2" />关注</>
              )}
            </Button>
          )}
        </Card>

        <h2 className="text-xl font-bold mt-10 mb-6">发布的文章</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {articlesLoading
            ? [1, 2].map((n) => (
                <div key={n} className="space-y-3">
                  <Skeleton className="h-40 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3 w-full" />
                </div>
              ))
            : articles.map((article) => <ArticleCard key={article.id} article={article as any} />)
          }
          {articles.length === 0 && !articlesLoading && (
            <p className="text-muted-foreground col-span-full text-center py-8">暂无文章</p>
          )}
        </div>
      </div>
    </>
  )
}
```

- [ ] **Step 3: 创建 AboutPage, BookmarksPage, NotFoundPage**

`src/pages/AboutPage.tsx`:
```tsx
import { Helmet } from 'react-helmet-async'
import { Card } from '@/components/ui/card'

export default function AboutPage() {
  return (
    <>
      <Helmet><title>关于 - StepSphere</title></Helmet>
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <h1 className="text-3xl font-bold mb-8">关于我</h1>
        <Card className="p-6 space-y-4">
          <p className="text-lg leading-relaxed">
            Hi，欢迎来到 StepSphere！
          </p>
          <p className="text-muted-foreground leading-relaxed">
            我是一名热爱编程的大学生，在这里分享我在编程学习路上的思考、经验和心得。
            希望通过这个平台，能够帮助同样在编程道路上探索的你少走一些弯路。
          </p>
          <p className="text-muted-foreground leading-relaxed">
            这里的内容涵盖前端开发、后端技术、计算机基础、面试指南等多个方向。
            无论你是编程新手还是有一定经验的开发者，相信都能在这里找到有价值的内容。
          </p>
        </Card>
      </div>
    </>
  )
}
```

`src/pages/BookmarksPage.tsx`:
```tsx
import { useBookmarks } from '@/hooks/useInteractions'
import { useAuth } from '@/contexts/AuthContext'
import ArticleCard from '@/components/articles/ArticleCard'
import { Skeleton } from '@/components/ui/skeleton'
import { Navigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'

export default function BookmarksPage() {
  const { user } = useAuth()
  const { articles, loading } = useBookmarks()

  if (!user) return <Navigate to="/login" />

  return (
    <>
      <Helmet><title>我的收藏 - StepSphere</title></Helmet>
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <h1 className="text-3xl font-bold mb-8">我的收藏</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading
            ? [1, 2, 3].map((n) => (
                <div key={n} className="space-y-3">
                  <Skeleton className="h-40 w-full rounded-lg" />
                  <Skeleton className="h-4 w-3/4" />
                </div>
              ))
            : articles.map((article) => <ArticleCard key={article.id} article={article} />)
          }
          {articles.length === 0 && !loading && (
            <p className="text-muted-foreground col-span-full text-center py-12">暂无收藏文章</p>
          )}
        </div>
      </div>
    </>
  )
}
```

`src/pages/NotFoundPage.tsx`:
```tsx
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'

export default function NotFoundPage() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center">
      <h1 className="text-6xl font-bold text-muted-foreground">404</h1>
      <p className="mt-4 text-lg text-muted-foreground">页面不存在</p>
      <Button asChild className="mt-6">
        <Link to="/">返回首页</Link>
      </Button>
    </div>
  )
}
```

- [ ] **Step 4: 提交**

```bash
git add -A
git commit -m "feat: add auth, user profile, about, bookmarks, and 404 pages"
```

---

## Phase 5: 管理后台

### Task 12: 文章编辑器与后台

**Files:**
- Create: `src/pages/dashboard/DashboardPage.tsx`, `src/pages/dashboard/WritePage.tsx`, `src/pages/dashboard/EditPage.tsx`, `src/pages/dashboard/SubmissionsPage.tsx`, `src/components/dashboard/DashboardSidebar.tsx`

- [ ] **Step 1: 创建 DashboardSidebar**

`src/components/dashboard/DashboardSidebar.tsx`:
```tsx
import { Link, useLocation } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { LayoutDashboard, PenLine, FileText, Inbox, BarChart3 } from 'lucide-react'

const sidebarItems = [
  { label: '概览', path: '/dashboard', icon: LayoutDashboard },
  { label: '写文章', path: '/dashboard/write', icon: PenLine },
  { label: '文章管理', path: '/dashboard/articles', icon: FileText },
  { label: '投稿审核', path: '/dashboard/submissions', icon: Inbox },
]

export default function DashboardSidebar() {
  const location = useLocation()

  return (
    <aside className="w-56 shrink-0">
      <nav className="space-y-1">
        {sidebarItems.map((item) => {
          const Icon = item.icon
          const isActive = location.pathname === item.path
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                isActive
                  ? 'bg-primary/10 text-primary'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              )}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
```

- [ ] **Step 2: 创建 DashboardPage**

`src/pages/dashboard/DashboardPage.tsx`:
```tsx
import { useState, useEffect } from 'react'
import { Navigate, Link } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import DashboardSidebar from '@/components/dashboard/DashboardSidebar'
import { supabase } from '@/lib/supabase'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Helmet } from 'react-helmet-async'
import { FileText, Eye, Heart, MessageCircle } from 'lucide-react'

export default function DashboardPage() {
  const { profile } = useAuth()
  const [stats, setStats] = useState({ articles: 0, views: 0, likes: 0, comments: 0 })

  useEffect(() => {
    supabase.from('articles').select('*', { count: 'exact', head: true }).then(({ count }) => setStats((s) => ({ ...s, articles: count || 0 })))
    supabase.from('reading_logs').select('*', { count: 'exact', head: true }).then(({ count }) => setStats((s) => ({ ...s, views: count || 0 })))
    supabase.from('article_likes').select('*', { count: 'exact', head: true }).then(({ count }) => setStats((s) => ({ ...s, likes: count || 0 })))
    supabase.from('comments').select('*', { count: 'exact', head: true }).then(({ count }) => setStats((s) => ({ ...s, comments: count || 0 })))
  }, [])

  if (profile?.role !== 'admin') return <Navigate to="/login" />

  return (
    <>
      <Helmet><title>管理后台 - StepSphere</title></Helmet>
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="flex gap-8">
          <DashboardSidebar />
          <div className="flex-1">
            <div className="flex items-center justify-between mb-8">
              <h1 className="text-3xl font-bold">管理后台</h1>
              <Button asChild>
                <Link to="/dashboard/write">写新文章</Link>
              </Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">总文章数</CardTitle>
                  <FileText className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent><div className="text-2xl font-bold">{stats.articles}</div></CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">总阅读量</CardTitle>
                  <Eye className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent><div className="text-2xl font-bold">{stats.views}</div></CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">点赞数</CardTitle>
                  <Heart className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent><div className="text-2xl font-bold">{stats.likes}</div></CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">评论数</CardTitle>
                  <MessageCircle className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent><div className="text-2xl font-bold">{stats.comments}</div></CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
```

- [ ] **Step 3: 创建 WritePage**

`src/pages/dashboard/WritePage.tsx`:
```tsx
import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import DashboardSidebar from '@/components/dashboard/DashboardSidebar'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Helmet } from 'react-helmet-async'
import MDEditor from '@uiw/react-md-editor'

export default function WritePage() {
  const { user, profile } = useAuth()
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [excerpt, setExcerpt] = useState('')
  const [saving, setSaving] = useState(false)

  if (profile?.role !== 'admin') return <Navigate to="/login" />

  const handleSave = async (status: 'draft' | 'published') => {
    if (!title.trim() || !content.trim() || !user) return
    setSaving(true)

    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9\u4e00-\u9fa5]+/g, '-')
      .replace(/^-+|-+$/g, '')
      + '-' + Date.now().toString(36)

    const { data, error } = await supabase.from('articles').insert({
      author_id: user.id,
      title: title.trim(),
      slug,
      content: content.trim(),
      excerpt: excerpt.trim() || null,
      status,
      published_at: status === 'published' ? new Date().toISOString() : null,
    }).select('slug').single()

    if (!error && data) {
      navigate(`/article/${data.slug}`)
    } else {
      console.error(error)
      alert('保存失败')
    }
    setSaving(false)
  }

  return (
    <>
      <Helmet><title>写文章 - StepSphere</title></Helmet>
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="flex gap-8">
          <DashboardSidebar />
          <div className="flex-1 space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="text-3xl font-bold">写文章</h1>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => handleSave('draft')} disabled={saving}>
                  保存草稿
                </Button>
                <Button onClick={() => handleSave('published')} disabled={saving}>
                  发布文章
                </Button>
              </div>
            </div>
            <Input
              placeholder="文章标题"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="text-xl font-bold"
            />
            <Textarea
              placeholder="文章摘要（可选，用于列表展示）"
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              rows={2}
            />
            <div data-color-mode="light">
              <MDEditor
                value={content}
                onChange={(val) => setContent(val || '')}
                height={500}
                preview="edit"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
```

- [ ] **Step 4: 创建 EditPage 和 SubmissionsPage**

`src/pages/dashboard/EditPage.tsx`:
```tsx
import { useState, useEffect } from 'react'
import { useParams, useNavigate, Navigate } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import DashboardSidebar from '@/components/dashboard/DashboardSidebar'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Skeleton } from '@/components/ui/skeleton'
import { Helmet } from 'react-helmet-async'
import MDEditor from '@uiw/react-md-editor'

export default function EditPage() {
  const { id } = useParams<{ id: string }>()
  const { user, profile } = useAuth()
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [excerpt, setExcerpt] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (!id) return
    supabase.from('articles').select('*').eq('id', id).single().then(({ data }) => {
      if (data) {
        setTitle(data.title)
        setContent(data.content)
        setExcerpt(data.excerpt || '')
      }
      setLoading(false)
    })
  }, [id])

  if (profile?.role !== 'admin') return <Navigate to="/login" />

  const handleSave = async () => {
    if (!title.trim() || !content.trim() || !id) return
    setSaving(true)
    const { error } = await supabase.from('articles').update({
      title: title.trim(),
      content: content.trim(),
      excerpt: excerpt.trim() || null,
      updated_at: new Date().toISOString(),
    }).eq('id', id)
    if (!error) navigate('/dashboard')
    else alert('保存失败')
    setSaving(false)
  }

  if (loading) return <div className="container mx-auto px-4 py-8 max-w-6xl"><Skeleton className="h-96 w-full" /></div>

  return (
    <>
      <Helmet><title>编辑文章 - StepSphere</title></Helmet>
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="flex gap-8">
          <DashboardSidebar />
          <div className="flex-1 space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="text-3xl font-bold">编辑文章</h1>
              <Button onClick={handleSave} disabled={saving}>保存修改</Button>
            </div>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} className="text-xl font-bold" />
            <Textarea value={excerpt} onChange={(e) => setExcerpt(e.target.value)} rows={2} placeholder="文章摘要" />
            <div data-color-mode="light">
              <MDEditor value={content} onChange={(val) => setContent(val || '')} height={500} preview="edit" />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
```

`src/pages/dashboard/SubmissionsPage.tsx`:
```tsx
import { useState, useEffect } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import DashboardSidebar from '@/components/dashboard/DashboardSidebar'
import { supabase } from '@/lib/supabase'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { Helmet } from 'react-helmet-async'

export default function SubmissionsPage() {
  const { user, profile } = useAuth()
  const [submissions, setSubmissions] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  const fetchSubmissions = () => {
    supabase
      .from('submissions')
      .select('*, profiles:author_id(display_name, username, avatar_url)')
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        setSubmissions(data || [])
        setLoading(false)
      })
  }

  useEffect(() => { fetchSubmissions() }, [])

  if (profile?.role !== 'admin') return <Navigate to="/login" />

  const handleReview = async (id: string, status: 'approved' | 'rejected') => {
    const { error } = await supabase
      .from('submissions')
      .update({ status, reviewed_by: user!.id })
      .eq('id', id)
    if (!error) fetchSubmissions()
  }

  return (
    <>
      <Helmet><title>投稿审核 - StepSphere</title></Helmet>
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="flex gap-8">
          <DashboardSidebar />
          <div className="flex-1">
            <h1 className="text-3xl font-bold mb-8">投稿审核</h1>
            {loading ? (
              <div className="space-y-4">
                {[1, 2, 3].map((n) => <Skeleton key={n} className="h-32 w-full" />)}
              </div>
            ) : submissions.length === 0 ? (
              <p className="text-muted-foreground text-center py-12">暂无待审核投稿</p>
            ) : (
              <div className="space-y-4">
                {submissions.map((sub) => (
                  <Card key={sub.id}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">{sub.title}</CardTitle>
                        <Badge variant={sub.status === 'pending' ? 'secondary' : sub.status === 'approved' ? 'default' : 'destructive'}>
                          {sub.status === 'pending' ? '待审核' : sub.status === 'approved' ? '已通过' : '已拒绝'}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        作者: {sub.profiles?.display_name || '未知'} · {new Date(sub.created_at).toLocaleDateString('zh-CN')}
                      </p>
                    </CardHeader>
                    <CardContent>
                      <div className="text-sm text-muted-foreground line-clamp-3 mb-4">{sub.content}</div>
                      {sub.status === 'pending' && (
                        <div className="flex gap-2">
                          <Button size="sm" onClick={() => handleReview(sub.id, 'approved')}>通过</Button>
                          <Button size="sm" variant="destructive" onClick={() => handleReview(sub.id, 'rejected')}>拒绝</Button>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
```

- [ ] **Step 5: 提交**

```bash
git add -A
git commit -m "feat: implement dashboard with article editor, manager, and submission review"
```

---

## Phase 6: 集成与部署

### Task 13: HelmetProvider 与最终集成

**Files:**
- Modify: `src/main.tsx`

- [ ] **Step 1: 包裹 HelmetProvider**

`src/main.tsx`:
```tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HelmetProvider } from 'react-helmet-async'
import App from './App'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HelmetProvider>
      <App />
    </HelmetProvider>
  </StrictMode>,
)
```

- [ ] **Step 2: 提交**

```bash
git add -A
git commit -m "feat: add HelmetProvider and finalize app entry"
```

---

### Task 14: 部署到 Vercel

- [ ] **Step 1: 推送代码到 GitHub**

```bash
# 在 GitHub 创建仓库 stepsphere
git remote add origin https://github.com/YOUR_USERNAME/stepsphere.git
git branch -M main
git push -u origin main
```

- [ ] **Step 2: 连接 Vercel**

1. 访问 vercel.com → New Project
2. 导入 GitHub 仓库 stepsphere
3. Framework Preset: Vite
4. Environment Variables 添加:
   - `VITE_SUPABASE_URL` = your supabase url
   - `VITE_SUPABASE_ANON_KEY` = your supabase anon key
5. 点击 Deploy

- [ ] **Step 3: 验证部署**

打开 Vercel 提供的 URL 确认网站正常运行

- [ ] **Step 4: 提交并记录**

```bash
git commit --allow-empty -m "docs: add deployment instructions"
git push
```

---

## Phase 7: 优化与润色 (使用 superpowers:frontend-design)

### Task 15: 视觉润色

使用 frontend-design skill 对以下页面进行视觉优化：
- 首页 HeroCard 动画效果
- 文章卡片 hover 微交互
- 整体色彩一致性检查
- 暗色模式适配
- 移动端响应式微调
- 加载骨架屏动画

---

## 文件结构总览

```
src/
├── main.tsx
├── App.tsx
├── index.css
├── routes.tsx
├── vite-env.d.ts
├── lib/
│   ├── supabase.ts
│   └── utils.ts
├── types/
│   └── database.ts
├── contexts/
│   └── AuthContext.tsx
├── hooks/
│   ├── useArticles.ts
│   ├── useComments.ts
│   └── useInteractions.ts
├── components/
│   ├── ui/                  # shadcn/ui (auto-generated)
│   ├── layout/
│   │   ├── Layout.tsx
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   ├── home/
│   │   ├── HeroCard.tsx
│   │   └── TagCloud.tsx
│   ├── articles/
│   │   ├── ArticleCard.tsx
│   │   ├── MarkdownRenderer.tsx
│   │   └── TOC.tsx
│   ├── comments/
│   │   ├── CommentSection.tsx
│   │   ├── CommentForm.tsx
│   │   └── CommentItem.tsx
│   └── dashboard/
│       └── DashboardSidebar.tsx
├── pages/
│   ├── HomePage.tsx
│   ├── ArticleListPage.tsx
│   ├── ArticleDetailPage.tsx
│   ├── CategoriesPage.tsx
│   ├── CategoryPage.tsx
│   ├── TagsPage.tsx
│   ├── TagPage.tsx
│   ├── SearchPage.tsx
│   ├── AboutPage.tsx
│   ├── AuthPage.tsx
│   ├── UserProfilePage.tsx
│   ├── BookmarksPage.tsx
│   ├── NotFoundPage.tsx
│   └── dashboard/
│       ├── DashboardPage.tsx
│       ├── WritePage.tsx
│       ├── EditPage.tsx
│       └── SubmissionsPage.tsx
└── supabase/
    ├── schema.sql
    └── seed.sql
```
