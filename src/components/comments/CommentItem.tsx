import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { formatDistanceToNow } from 'date-fns'
import { zhCN } from 'date-fns/locale'
import CommentForm from './CommentForm'

interface CommentItemProps {
  comment: {
    id: string
    content: string
    created_at: string
    profiles: { id: string; username: string | null; display_name: string | null; avatar_url: string | null }
    replies?: any[]
  }
  onReply: (content: string, parentId: string) => Promise<void>
}

export default function CommentItem({ comment, onReply }: CommentItemProps) {
  const [showReply, setShowReply] = useState(false)
  const profile = comment.profiles

  return (
    <div className="space-y-2">
      <div className="flex gap-3">
        <Link to={`/user/${profile?.username || ''}`}>
          <Avatar className="h-8 w-8">
            <AvatarImage src={profile?.avatar_url || ''} />
            <AvatarFallback>{profile?.display_name?.charAt(0) || 'U'}</AvatarFallback>
          </Avatar>
        </Link>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <Link to={`/user/${profile?.username || ''}`} className="font-medium text-sm hover:text-primary">
              {profile?.display_name || profile?.username || '匿名'}
            </Link>
            <span className="text-xs text-muted-foreground">
              {formatDistanceToNow(new Date(comment.created_at), { addSuffix: true, locale: zhCN })}
            </span>
          </div>
          <p className="text-sm mt-1 whitespace-pre-wrap">{comment.content}</p>
          <Button
            variant="ghost"
            size="sm"
            className="h-auto py-0 px-0 text-xs text-muted-foreground hover:text-foreground"
            onClick={() => setShowReply(!showReply)}
          >
            {showReply ? '取消回复' : '回复'}
          </Button>

          {showReply && (
            <div className="mt-2">
              <CommentForm
                onSubmit={(content) => onReply(content, comment.id)}
                placeholder={`回复 ${profile?.display_name}...`}
                buttonText="回复"
              />
            </div>
          )}

          {comment.replies && comment.replies.length > 0 && (
            <div className="mt-3 pl-4 border-l-2 border-muted space-y-3">
              {comment.replies.map((reply: any) => (
                <CommentItem key={reply.id} comment={reply} onReply={onReply} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
