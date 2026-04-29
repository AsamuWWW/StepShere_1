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
