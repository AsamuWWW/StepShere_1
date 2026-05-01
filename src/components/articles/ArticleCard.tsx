import { Link } from 'react-router-dom'
import { Card, CardFooter, CardHeader } from '@/components/ui/card'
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
    <Card className="group hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden border-muted/60 hover:border-primary/20">
      {article.cover_image && (
        <Link to={`/article/${article.slug}`}>
          <div className="aspect-video overflow-hidden">
            <img
              src={article.cover_image}
              alt={article.title}
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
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
