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
