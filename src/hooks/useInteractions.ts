import { useState, useEffect, useCallback } from 'react'
import { supabase } from '@/lib/supabase'
import { useAuth } from '@/contexts/AuthContext'

export function useBookmark(articleId: string) {
  const { user } = useAuth()
  const [bookmarked, setBookmarked] = useState(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!user || !articleId) return
    supabase
      .from('bookmarks')
      .select('*')
      .eq('user_id', user.id)
      .eq('article_id', articleId)
      .single()
      .then(({ data }) => setBookmarked(!!data))
  }, [user, articleId])

  const toggle = useCallback(async () => {
    if (!user) return
    setLoading(true)
    if (bookmarked) {
      await supabase.from('bookmarks').delete().eq('user_id', user.id).eq('article_id', articleId)
      setBookmarked(false)
    } else {
      await supabase.from('bookmarks').insert({ user_id: user.id, article_id: articleId })
      setBookmarked(true)
    }
    setLoading(false)
  }, [user, articleId, bookmarked])

  return { bookmarked, loading, toggle }
}

export function useLike(articleId: string) {
  const { user } = useAuth()
  const [liked, setLiked] = useState(false)
  const [likeCount, setLikeCount] = useState(0)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!articleId) return
    supabase
      .from('article_likes')
      .select('*', { count: 'exact', head: true })
      .eq('article_id', articleId)
      .then(({ count }) => setLikeCount(count || 0))

    if (user) {
      supabase
        .from('article_likes')
        .select('*')
        .eq('user_id', user.id)
        .eq('article_id', articleId)
        .single()
        .then(({ data }) => setLiked(!!data))
    }
  }, [user, articleId])

  const toggle = useCallback(async () => {
    if (!user) return
    setLoading(true)
    if (liked) {
      await supabase.from('article_likes').delete().eq('user_id', user.id).eq('article_id', articleId)
      setLiked(false)
      setLikeCount((c) => c - 1)
    } else {
      await supabase.from('article_likes').insert({ user_id: user.id, article_id: articleId })
      setLiked(true)
      setLikeCount((c) => c + 1)
    }
    setLoading(false)
  }, [user, articleId, liked])

  return { liked, likeCount, loading, toggle }
}

export function useBookmarks() {
  const { user } = useAuth()
  const [articles, setArticles] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  const fetchBookmarks = useCallback(async () => {
    if (!user) { setLoading(false); return }
    const { data } = await supabase
      .from('bookmarks')
      .select(`
        article_id,
        articles(*, profiles:author_id(*), article_categories(categories(*)), article_tags(tags(*)))
      `)
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })

    if (data) setArticles(data.map((b: any) => b.articles).filter(Boolean))
    setLoading(false)
  }, [user])

  useEffect(() => { fetchBookmarks() }, [fetchBookmarks])

  return { articles, loading, refetch: fetchBookmarks }
}
