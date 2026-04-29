import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { supabase } from '@/lib/supabase'
import { useAuth } from '@/contexts/AuthContext'
import ArticleCard from '@/components/articles/ArticleCard'
import { useArticles } from '@/hooks/useArticles'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { Card } from '@/components/ui/card'
import { Helmet } from 'react-helmet-async'
import { MapPin, Calendar, UserPlus, UserCheck } from 'lucide-react'
import { format } from 'date-fns'

export default function UserProfilePage() {
  const { username } = useParams<{ username: string }>()
  const { user } = useAuth()
  const [profile, setProfile] = useState<any>(null)
  const [isFollowing, setIsFollowing] = useState(false)
  const [followerCount, setFollowerCount] = useState(0)
  const [followingCount, setFollowingCount] = useState(0)

  const { articles, loading: articlesLoading } = useArticles({
    authorId: profile?.id,
  })

  useEffect(() => {
    if (!username) return
    supabase
      .from('profiles')
      .select('*')
      .eq('username', username)
      .single()
      .then(({ data }) => {
        setProfile(data)
        if (data) {
          supabase.from('follows').select('*', { count: 'exact', head: true }).eq('following_id', data.id).then(({ count }) => setFollowerCount(count || 0))
          supabase.from('follows').select('*', { count: 'exact', head: true }).eq('follower_id', data.id).then(({ count }) => setFollowingCount(count || 0))
          if (user) {
            supabase.from('follows').select('*').eq('follower_id', user.id).eq('following_id', data.id).single().then(({ data: follow }) => setIsFollowing(!!follow))
          }
        }
      })
  }, [username])

  const toggleFollow = async () => {
    if (!user || !profile) return
    if (isFollowing) {
      await supabase.from('follows').delete().eq('follower_id', user.id).eq('following_id', profile.id)
      setIsFollowing(false)
      setFollowerCount((c) => c - 1)
    } else {
      await supabase.from('follows').insert({ follower_id: user.id, following_id: profile.id })
      setIsFollowing(true)
      setFollowerCount((c) => c + 1)
    }
  }

  if (!profile) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl space-y-4">
        <Skeleton className="h-32 w-32 rounded-full mx-auto" />
        <Skeleton className="h-8 w-48 mx-auto" />
        <Skeleton className="h-4 w-96 mx-auto" />
      </div>
    )
  }

  return (
    <>
      <Helmet><title>{profile.display_name} - StepSphere</title></Helmet>
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Card className="p-8 text-center relative">
          <Avatar className="h-24 w-24 mx-auto ring-4 ring-background">
            <AvatarImage src={profile.avatar_url || ''} />
            <AvatarFallback className="text-2xl">{profile.display_name?.charAt(0) || 'U'}</AvatarFallback>
          </Avatar>
          <h1 className="text-2xl font-bold mt-4">{profile.display_name || profile.username}</h1>
          <p className="text-muted-foreground mt-1">@{profile.username}</p>
          {profile.bio && <p className="mt-3 text-muted-foreground max-w-lg mx-auto">{profile.bio}</p>}

          <div className="flex items-center justify-center gap-6 mt-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1"><MapPin className="h-4 w-4" />Beijing</span>
            <span className="flex items-center gap-1"><Calendar className="h-4 w-4" />加入于 {format(new Date(profile.created_at), 'yyyy-MM')}</span>
          </div>

          <div className="flex items-center justify-center gap-8 mt-4">
            <div className="text-center">
              <div className="font-bold text-lg">{articles.length}</div>
              <div className="text-xs text-muted-foreground">文章</div>
            </div>
            <div className="text-center">
              <div className="font-bold text-lg">{followerCount}</div>
              <div className="text-xs text-muted-foreground">粉丝</div>
            </div>
            <div className="text-center">
              <div className="font-bold text-lg">{followingCount}</div>
              <div className="text-xs text-muted-foreground">关注</div>
            </div>
          </div>

          {user && user.id !== profile.id && (
            <Button variant={isFollowing ? 'outline' : 'default'} size="sm" className="mt-4" onClick={toggleFollow}>
              {isFollowing ? <><UserCheck className="h-4 w-4 mr-2" />已关注</> : <><UserPlus className="h-4 w-4 mr-2" />关注</>}
            </Button>
          )}
        </Card>

        <h2 className="text-xl font-bold mt-10 mb-6">发布的文章</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {articlesLoading
            ? [1, 2].map((n) => (
                <div key={n} className="space-y-3">
                  <Skeleton className="h-40 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3 w-full" />
                </div>
              ))
            : articles.map((article) => <ArticleCard key={article.id} article={article as any} />)
          }
          {articles.length === 0 && !articlesLoading && (
            <p className="text-muted-foreground col-span-full text-center py-8">暂无文章</p>
          )}
        </div>
      </div>
    </>
  )
}
