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
