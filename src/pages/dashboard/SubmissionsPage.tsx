import { useState, useEffect } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import DashboardSidebar from '@/components/dashboard/DashboardSidebar'
import { supabase } from '@/lib/supabase'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { Helmet } from 'react-helmet-async'

export default function SubmissionsPage() {
  const { user, profile } = useAuth()
  const [submissions, setSubmissions] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  const fetchSubmissions = () => {
    supabase
      .from('submissions')
      .select('*, profiles:author_id(display_name, username, avatar_url)')
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        setSubmissions(data || [])
        setLoading(false)
      })
  }

  useEffect(() => { fetchSubmissions() }, [])

  if (profile?.role !== 'admin') return <Navigate to="/login" />

  const handleReview = async (id: string, status: 'approved' | 'rejected') => {
    const { error } = await supabase
      .from('submissions')
      .update({ status, reviewed_by: user!.id })
      .eq('id', id)
    if (!error) fetchSubmissions()
  }

  return (
    <>
      <Helmet><title>投稿审核 - StepSphere</title></Helmet>
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="flex gap-8">
          <DashboardSidebar />
          <div className="flex-1">
            <h1 className="text-3xl font-bold mb-8">投稿审核</h1>
            {loading ? (
              <div className="space-y-4">
                {[1, 2, 3].map((n) => <Skeleton key={n} className="h-32 w-full" />)}
              </div>
            ) : submissions.length === 0 ? (
              <p className="text-muted-foreground text-center py-12">暂无投稿</p>
            ) : (
              <div className="space-y-4">
                {submissions.map((sub) => (
                  <Card key={sub.id}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">{sub.title}</CardTitle>
                        <Badge variant={sub.status === 'pending' ? 'secondary' : sub.status === 'approved' ? 'default' : 'destructive'}>
                          {sub.status === 'pending' ? '待审核' : sub.status === 'approved' ? '已通过' : '已拒绝'}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        作者: {sub.profiles?.display_name || '未知'} · {new Date(sub.created_at).toLocaleDateString('zh-CN')}
                      </p>
                    </CardHeader>
                    <CardContent>
                      <div className="text-sm text-muted-foreground line-clamp-3 mb-4">{sub.content}</div>
                      {sub.status === 'pending' && (
                        <div className="flex gap-2">
                          <Button size="sm" onClick={() => handleReview(sub.id, 'approved')}>通过</Button>
                          <Button size="sm" variant="destructive" onClick={() => handleReview(sub.id, 'rejected')}>拒绝</Button>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
