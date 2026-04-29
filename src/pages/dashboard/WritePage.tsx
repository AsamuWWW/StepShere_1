import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import DashboardSidebar from '@/components/dashboard/DashboardSidebar'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Helmet } from 'react-helmet-async'
import MDEditor from '@uiw/react-md-editor'

export default function WritePage() {
  const { user, profile } = useAuth()
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [excerpt, setExcerpt] = useState('')
  const [saving, setSaving] = useState(false)

  if (profile?.role !== 'admin') return <Navigate to="/login" />

  const handleSave = async (status: 'draft' | 'published') => {
    if (!title.trim() || !content.trim() || !user) return
    setSaving(true)

    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9\u4e00-\u9fa5]+/g, '-')
      .replace(/^-+|-+$/g, '')
      + '-' + Date.now().toString(36)

    const { data, error } = await supabase.from('articles').insert({
      author_id: user.id,
      title: title.trim(),
      slug,
      content: content.trim(),
      excerpt: excerpt.trim() || null,
      status,
      published_at: status === 'published' ? new Date().toISOString() : null,
    }).select('slug').single()

    if (!error && data) {
      navigate(`/article/${data.slug}`)
    } else {
      console.error(error)
      alert('保存失败')
    }
    setSaving(false)
  }

  return (
    <>
      <Helmet><title>写文章 - StepSphere</title></Helmet>
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="flex gap-8">
          <DashboardSidebar />
          <div className="flex-1 space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="text-3xl font-bold">写文章</h1>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => handleSave('draft')} disabled={saving}>
                  保存草稿
                </Button>
                <Button onClick={() => handleSave('published')} disabled={saving}>
                  发布文章
                </Button>
              </div>
            </div>
            <Input
              placeholder="文章标题"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="text-xl font-bold"
            />
            <Textarea
              placeholder="文章摘要（可选，用于列表展示）"
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              rows={2}
            />
            <div data-color-mode="light">
              <MDEditor
                value={content}
                onChange={(val) => setContent(val || '')}
                height={500}
                preview="edit"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
