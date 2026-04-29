import { useState, useEffect } from 'react'
import { Navigate, Link } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import DashboardSidebar from '@/components/dashboard/DashboardSidebar'
import { supabase } from '@/lib/supabase'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Helmet } from 'react-helmet-async'
import { FileText, Eye, Heart, MessageCircle } from 'lucide-react'

export default function DashboardPage() {
  const { profile } = useAuth()
  const [stats, setStats] = useState({ articles: 0, views: 0, likes: 0, comments: 0 })

  useEffect(() => {
    supabase.from('articles').select('*', { count: 'exact', head: true }).then(({ count }) => setStats((s) => ({ ...s, articles: count || 0 })))
    supabase.from('reading_logs').select('*', { count: 'exact', head: true }).then(({ count }) => setStats((s) => ({ ...s, views: count || 0 })))
    supabase.from('article_likes').select('*', { count: 'exact', head: true }).then(({ count }) => setStats((s) => ({ ...s, likes: count || 0 })))
    supabase.from('comments').select('*', { count: 'exact', head: true }).then(({ count }) => setStats((s) => ({ ...s, comments: count || 0 })))
  }, [])

  if (profile?.role !== 'admin') return <Navigate to="/login" />

  return (
    <>
      <Helmet><title>管理后台 - StepSphere</title></Helmet>
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="flex gap-8">
          <DashboardSidebar />
          <div className="flex-1">
            <div className="flex items-center justify-between mb-8">
              <h1 className="text-3xl font-bold">管理后台</h1>
              <Button asChild>
                <Link to="/dashboard/write">写新文章</Link>
              </Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard icon={FileText} label="总文章数" value={stats.articles} />
              <StatCard icon={Eye} label="总阅读量" value={stats.views} />
              <StatCard icon={Heart} label="点赞数" value={stats.likes} />
              <StatCard icon={MessageCircle} label="评论数" value={stats.comments} />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

function StatCard({ icon: Icon, label, value }: { icon: any; label: string; value: number }) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{label}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent><div className="text-2xl font-bold">{value}</div></CardContent>
    </Card>
  )
}
