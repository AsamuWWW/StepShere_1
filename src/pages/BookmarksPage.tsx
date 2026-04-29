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
