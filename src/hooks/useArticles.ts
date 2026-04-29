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
