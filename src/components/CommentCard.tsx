import { useState } from 'react'
import { Link } from 'react-router-dom'
import { formatDistanceToNow } from 'date-fns'
import { motion } from 'framer-motion'
import { Heart, Verified } from 'lucide-react'
import { Comment } from '../types'
import { postStore } from '../store/postStore'

interface CommentCardProps {
  comment: Comment
  postId: string
  showThreadLine?: boolean
}

export default function CommentCard({ comment, postId, showThreadLine }: CommentCardProps) {
  const [isLiked, setIsLiked] = useState(comment.isLiked || false)
  const [likeCount, setLikeCount] = useState(comment.likes)
  const [showHeartBurst, setShowHeartBurst] = useState(false)
  const [lastClickTime, setLastClickTime] = useState(0)

  const handleLike = () => {
    const now = Date.now()
    const isDoubleClick = now - lastClickTime < 300

    if (isDoubleClick && !isLiked) {
      setShowHeartBurst(true)
      setTimeout(() => setShowHeartBurst(false), 600)
    }

    setIsLiked(!isLiked)
    setLikeCount(isLiked ? likeCount - 1 : likeCount + 1)
    setLastClickTime(now)
    postStore.toggleLikeComment(postId, comment.id)
  }

  return (
    <article className="relative border-b border-x-border-light dark:border-x-border hover:bg-x-light-bg/50 dark:hover:bg-x-dark-hover/50 transition-colors">
      {showThreadLine && (
        <div className="absolute left-[34px] top-[60px] bottom-0 w-0.5 bg-x-border-light dark:bg-x-border" />
      )}

      <div className="flex gap-3 px-4 py-3">
        {/* Avatar */}
        <Link to={`/${comment.author.username}`} className="flex-shrink-0">
          <img
            src={comment.author.avatar}
            alt={comment.author.displayName}
            className="w-12 h-12 rounded-full hover:opacity-80 transition-opacity"
          />
        </Link>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {/* Author Info */}
          <div className="flex items-center gap-1 mb-0.5">
            <Link
              to={`/${comment.author.username}`}
              className="font-bold hover:underline text-[15px] leading-[20px] text-x-text-light dark:text-x-text-primary"
            >
              {comment.author.displayName}
            </Link>
            {comment.author.verified && (
              <Verified className="w-[18.75px] h-[18.75px] ml-0.5 text-x-blue fill-x-blue" />
            )}
            <Link
              to={`/${comment.author.username}`}
              className="text-[15px] leading-[20px] text-x-text-secondary hover:underline ml-1"
            >
              @{comment.author.username}
            </Link>
            <span className="text-[15px] leading-[20px] text-x-text-secondary mx-1">·</span>
            <time className="text-[15px] leading-[20px] text-x-text-secondary hover:underline">
              {formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true })}
            </time>
          </div>

          {/* Comment Content */}
          <div className="mb-3 text-[15px] leading-[20px] whitespace-pre-wrap break-words">
            {comment.content}
          </div>

          {/* Like Button */}
          <div className="flex items-center gap-4 max-w-[425px] mt-3 -ml-2">
            {/* Like */}
            <button
              onClick={handleLike}
              className={`group relative flex items-center gap-1 transition-colors ${
                isLiked
                  ? 'text-x-red'
                  : 'text-x-text-secondary hover:text-x-red'
              }`}
            >
              <div className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-full group-hover:bg-x-red/10 transition-colors">
                <Heart className={`w-[18.75px] h-[18.75px] ${isLiked ? 'fill-current' : ''}`} />
              </div>
              {likeCount > 0 && (
                <span className="text-[13px] leading-4 min-w-[32px]">{likeCount}</span>
              )}
              {showHeartBurst && (
                <motion.div
                  className="absolute inset-0 flex items-center justify-center pointer-events-none"
                  initial={{ scale: 0 }}
                  animate={{ scale: [0, 1.5, 0] }}
                  transition={{ duration: 0.6 }}
                >
                  <Heart className="w-12 h-12 text-x-red fill-x-red" />
                </motion.div>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}

