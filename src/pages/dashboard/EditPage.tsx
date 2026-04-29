import { useState, useEffect } from 'react'
import { useParams, useNavigate, Navigate } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import DashboardSidebar from '@/components/dashboard/DashboardSidebar'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Skeleton } from '@/components/ui/skeleton'
import { Helmet } from 'react-helmet-async'
import MDEditor from '@uiw/react-md-editor'

export default function EditPage() {
  const { id } = useParams<{ id: string }>()
  const { user, profile } = useAuth()
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [excerpt, setExcerpt] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (!id) return
    supabase.from('articles').select('*').eq('id', id).single().then(({ data }) => {
      if (data) {
        setTitle(data.title)
        setContent(data.content)
        setExcerpt(data.excerpt || '')
      }
      setLoading(false)
    })
  }, [id])

  if (profile?.role !== 'admin') return <Navigate to="/login" />

  const handleSave = async () => {
    if (!title.trim() || !content.trim() || !id) return
    setSaving(true)
    const { error } = await supabase.from('articles').update({
      title: title.trim(),
      content: content.trim(),
      excerpt: excerpt.trim() || null,
      updated_at: new Date().toISOString(),
    }).eq('id', id)
    if (!error) navigate('/dashboard')
    else alert('保存失败')
    setSaving(false)
  }

  if (loading) return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <Skeleton className="h-96 w-full" />
    </div>
  )

  return (
    <>
      <Helmet><title>编辑文章 - StepSphere</title></Helmet>
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="flex gap-8">
          <DashboardSidebar />
          <div className="flex-1 space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="text-3xl font-bold">编辑文章</h1>
              <Button onClick={handleSave} disabled={saving}>保存修改</Button>
            </div>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} className="text-xl font-bold" />
            <Textarea value={excerpt} onChange={(e) => setExcerpt(e.target.value)} rows={2} placeholder="文章摘要" />
            <div data-color-mode="light">
              <MDEditor value={content} onChange={(val) => setContent(val || '')} height={500} preview="edit" />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
