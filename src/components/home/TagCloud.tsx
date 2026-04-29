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
