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
          关键词: "{query}" {!loading ? `(${articles.length} 条结果)` : ''}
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
