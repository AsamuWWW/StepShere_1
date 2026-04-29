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
    if (slug && article) {
      void (async () => {
        try {
          await supabase.from('reading_logs').insert({
            article_id: article.id,
            user_id: user?.id || null,
          })
          await supabase
            .from('articles')
            .update({ view_count: (article.view_count || 0) + 1 })
            .eq('id', article.id)
        } catch {}
      })()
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
