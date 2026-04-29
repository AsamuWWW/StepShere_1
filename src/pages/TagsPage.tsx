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
