import { useComments } from '@/hooks/useComments'
import { useAuth } from '@/contexts/AuthContext'
import CommentForm from './CommentForm'
import CommentItem from './CommentItem'
import { Skeleton } from '@/components/ui/skeleton'
import { MessageCircle } from 'lucide-react'

interface CommentSectionProps {
  articleId: string
}

export default function CommentSection({ articleId }: CommentSectionProps) {
  const { comments, loading, addComment } = useComments(articleId)
  const { user } = useAuth()

  const handleAddComment = async (content: string) => {
    if (!user) return
    await addComment(content, user.id)
  }

  const handleReply = async (content: string, parentId: string) => {
    if (!user) return
    await addComment(content, user.id, parentId)
  }

  return (
    <section className="mt-12 border-t pt-8">
      <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
        <MessageCircle className="h-5 w-5" />
        评论 ({comments.reduce((sum, c) => sum + 1 + (c.replies?.length || 0), 0)})
      </h3>
      <div className="mb-6">
        <CommentForm onSubmit={handleAddComment} />
      </div>
      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((n) => (
            <div key={n} className="flex gap-3">
              <Skeleton className="h-8 w-8 rounded-full" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-full" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {comments.map((comment) => (
            <CommentItem key={comment.id} comment={comment} onReply={handleReply} />
          ))}
          {comments.length === 0 && (
            <p className="text-center text-muted-foreground py-8">暂无评论，来抢沙发吧~</p>
          )}
        </div>
      )}
    </section>
  )
}
