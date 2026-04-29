import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { useAuth } from '@/contexts/AuthContext'
import { useNavigate } from 'react-router-dom'

interface CommentFormProps {
  onSubmit: (content: string) => Promise<void>
  placeholder?: string
  buttonText?: string
}

export default function CommentForm({ onSubmit, placeholder = '写下你的评论...', buttonText = '发表评论' }: CommentFormProps) {
  const [content, setContent] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const { user } = useAuth()
  const navigate = useNavigate()

  if (!user) {
    return (
      <div className="text-center py-6 text-muted-foreground bg-muted/30 rounded-lg">
        <p>请先 <Button variant="link" className="p-0 h-auto" onClick={() => navigate('/login')}>登录</Button> 后发表评论</p>
      </div>
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!content.trim()) return
    setSubmitting(true)
    await onSubmit(content.trim())
    setContent('')
    setSubmitting(false)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <Textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder={placeholder}
        rows={3}
        className="resize-none"
      />
      <div className="flex justify-end">
        <Button type="submit" size="sm" disabled={!content.trim() || submitting}>
          {submitting ? '发布中...' : buttonText}
        </Button>
      </div>
    </form>
  )
}
