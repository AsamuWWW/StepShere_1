import { useState, useEffect, useCallback } from 'react'
import { supabase } from '@/lib/supabase'

export function useComments(articleId: string) {
  const [comments, setComments] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  const fetchComments = useCallback(async () => {
    if (!articleId) return
    setLoading(true)

    const { data, error } = await supabase
      .from('comments')
      .select(`
        *,
        profiles:author_id(id, username, display_name, avatar_url)
      `)
      .eq('article_id', articleId)
      .is('parent_id', null)
      .order('created_at', { ascending: true })

    if (!error && data) {
      const { data: replies } = await supabase
        .from('comments')
        .select(`
          *,
          profiles:author_id(id, username, display_name, avatar_url)
        `)
        .eq('article_id', articleId)
        .not('parent_id', 'is', null)
        .order('created_at', { ascending: true })

      const nested: any[] = (data as any[]).map((c: any) => ({
        ...c,
        replies: (replies || []).filter((r: any) => r.parent_id === c.id),
      }))
      setComments(nested)
    }
    setLoading(false)
  }, [articleId])

  useEffect(() => {
    fetchComments()
  }, [fetchComments])

  const addComment = async (content: string, authorId: string, parentId?: string) => {
    const { error } = await supabase.from('comments').insert({
      article_id: articleId,
      author_id: authorId,
      content,
      parent_id: parentId || null,
    })
    if (!error) await fetchComments()
    return { error }
  }

  return { comments, loading, addComment, refetch: fetchComments }
}
