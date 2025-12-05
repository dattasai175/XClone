import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { formatDistanceToNow } from 'date-fns'
import { motion } from 'framer-motion'
import {
  MessageCircle,
  Repeat2,
  Heart,
  Bookmark,
  Share,
  Verified,
} from 'lucide-react'
import { Post } from '../types'
import MediaGrid from './MediaGrid'
import CommentCard from './CommentCard'
import CommentComposer from './CommentComposer'

interface PostCardProps {
  post: Post
  showThreadLine?: boolean
  showComments?: boolean
}

export default function PostCard({ post, showThreadLine, showComments = false }: PostCardProps) {
  const [isLiked, setIsLiked] = useState(post.isLiked || false)
  const [isRetweeted, setIsRetweeted] = useState(post.isRetweeted || false)
  const [isBookmarked, setIsBookmarked] = useState(post.isBookmarked || false)
  const [likeCount, setLikeCount] = useState(post.likes)
  const [retweetCount, setRetweetCount] = useState(post.retweets)
  const [bookmarkCount, setBookmarkCount] = useState(post.bookmarks)
  const [replyCount, setReplyCount] = useState(post.replies || (post.comments?.length || 0))
  const [showHeartBurst, setShowHeartBurst] = useState(false)
  const [lastClickTime, setLastClickTime] = useState(0)
  const [commentsExpanded, setCommentsExpanded] = useState(showComments)
  const [comments, setComments] = useState(post.comments || [])

  // Sync reply count with comments when post changes
  useEffect(() => {
    const commentCount = post.comments?.length || 0
    setComments(post.comments || [])
    setReplyCount(post.replies || commentCount)
  }, [post.id, post.comments, post.replies])

  const handleLike = () => {
    const now = Date.now()
    const isDoubleClick = now - lastClickTime < 300

    if (isDoubleClick && !isLiked) {
      setShowHeartBurst(true)
      setTimeout(() => setShowHeartBurst(false), 600)
    }

    setIsLiked(!isLiked)
    const newLikeCount = isLiked ? likeCount - 1 : likeCount + 1
    setLikeCount(newLikeCount)
    setLastClickTime(now)
    
    // Update in store
    import('../store/postStore').then(({ postStore }) => {
      postStore.toggleLikePost(post.id)
    })
  }

  const handleRetweet = () => {
    setIsRetweeted(!isRetweeted)
    setRetweetCount(isRetweeted ? retweetCount - 1 : retweetCount + 1)
  }

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked)
    setBookmarkCount(isBookmarked ? bookmarkCount - 1 : bookmarkCount + 1)
  }

  return (
    <article className="relative border-b border-x-border-light dark:border-x-border hover:bg-x-light-bg/50 dark:hover:bg-x-dark-hover/50 transition-colors">
      {showThreadLine && (
        <div className="absolute left-[34px] top-[60px] bottom-0 w-0.5 bg-x-border-light dark:bg-x-border" />
      )}

      <div className="flex gap-3 px-4 py-3">
        {/* Avatar */}
        <Link to={`/${post.author.username}`} className="flex-shrink-0">
          <img
            src={post.author.avatar}
            alt={post.author.displayName}
            className="w-12 h-12 rounded-full hover:opacity-80 transition-opacity"
          />
        </Link>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {/* Retweet Header */}
          {post.retweetedBy && (
            <div className="flex items-center gap-2 mb-1 text-sm text-x-text-secondary">
              <Repeat2 className="w-4 h-4" />
              <span>{post.retweetedBy.displayName} reposted</span>
            </div>
          )}

          {/* Author Info */}
          <div className="flex items-center gap-1 mb-0.5">
            <Link
              to={`/${post.author.username}`}
              className="font-bold hover:underline text-[15px] leading-[20px] text-x-text-light dark:text-x-text-primary"
            >
              {post.author.displayName}
            </Link>
            {post.author.verified && (
              <Verified className="w-[18.75px] h-[18.75px] ml-0.5 text-x-blue fill-x-blue" />
            )}
            {post.author.isPremium && (
              <span className="text-[11px] px-1.5 py-0.5 ml-1 bg-x-blue/10 text-x-blue rounded font-medium">
                Premium
              </span>
            )}
            <Link
              to={`/${post.author.username}`}
              className="text-[15px] leading-[20px] text-x-text-secondary hover:underline ml-1"
            >
              @{post.author.username}
            </Link>
            <span className="text-[15px] leading-[20px] text-x-text-secondary mx-1">·</span>
            <time className="text-[15px] leading-[20px] text-x-text-secondary hover:underline">
              {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}
            </time>
          </div>

          {/* Post Content */}
          {post.replyTo && (
            <div className="mb-2 text-sm text-x-text-secondary">
              Replying to{' '}
              <Link to={`/${post.replyTo}`} className="text-x-blue hover:underline">
                @{post.replyTo}
              </Link>
            </div>
          )}

          <div className="mb-3 text-[15px] leading-[20px] whitespace-pre-wrap break-words">
            {post.content}
          </div>

          {/* Media */}
          {post.media && post.media.length > 0 && (
            <div className="mb-3 rounded-2xl overflow-hidden">
              <MediaGrid media={post.media} />
            </div>
          )}

          {/* Quoted Post */}
          {post.quotedPost && (
            <div className="mb-3 border border-x-border-light dark:border-x-border rounded-2xl overflow-hidden">
              <PostCard post={post.quotedPost} />
            </div>
          )}

          {/* Poll */}
          {post.poll && (
            <div className="mb-3 space-y-2">
              {post.poll.options.map((option) => (
                <div
                  key={option.id}
                  className="p-3 border border-x-border-light dark:border-x-border rounded-xl hover:bg-x-light-bg dark:hover:bg-x-dark-hover cursor-pointer transition-colors"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span>{option.label}</span>
                    <span className="text-sm text-x-text-secondary">
                      {option.votes}%
                    </span>
                  </div>
                  <div className="h-2 bg-x-border-light dark:bg-x-border rounded-full overflow-hidden">
                    <div
                      className="h-full bg-x-blue"
                      style={{ width: `${option.votes}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center justify-between max-w-[425px] mt-3 -ml-2">
            {/* Reply */}
            <button 
              onClick={() => setCommentsExpanded(!commentsExpanded)}
              className="group flex items-center gap-1 text-x-text-secondary hover:text-x-blue transition-colors"
            >
              <div className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-full group-hover:bg-x-blue/10 transition-colors">
                <MessageCircle className="w-[18.75px] h-[18.75px]" />
              </div>
              {replyCount > 0 && (
                <span className="text-[13px] leading-4 min-w-[32px]">{replyCount}</span>
              )}
            </button>

            {/* Retweet */}
            <button
              onClick={handleRetweet}
              className={`group flex items-center gap-1 transition-colors ${
                isRetweeted
                  ? 'text-x-green'
                  : 'text-x-text-secondary hover:text-x-green'
              }`}
            >
              <div className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-full group-hover:bg-x-green/10 transition-colors">
                <Repeat2 className={`w-[18.75px] h-[18.75px] ${isRetweeted ? 'fill-current' : ''}`} />
              </div>
              {retweetCount > 0 && (
                <span className="text-[13px] leading-4 min-w-[32px]">{retweetCount}</span>
              )}
            </button>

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

            {/* Bookmark */}
            <button
              onClick={handleBookmark}
              className={`group flex items-center gap-1 transition-colors ${
                isBookmarked
                  ? 'text-x-yellow'
                  : 'text-x-text-secondary hover:text-x-yellow'
              }`}
            >
              <div className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-full group-hover:bg-x-yellow/10 transition-colors">
                <Bookmark className={`w-[18.75px] h-[18.75px] ${isBookmarked ? 'fill-current' : ''}`} />
              </div>
            </button>

            {/* Share */}
            <button className="group flex items-center gap-1 text-x-text-secondary hover:text-x-blue transition-colors">
              <div className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-full group-hover:bg-x-blue/10 transition-colors">
                <Share className="w-[18.75px] h-[18.75px]" />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Comments Section */}
      {commentsExpanded && (
        <div className="border-t border-x-border-light dark:border-x-border">
          <CommentComposer 
            postId={post.id} 
            onCommentAdded={() => {
              // Refresh comments from store
              import('../store/postStore').then(({ postStore }) => {
                const updatedPost = postStore.getPostById(post.id)
                if (updatedPost) {
                  const updatedComments = updatedPost.comments || []
                  setComments(updatedComments)
                  setReplyCount(updatedComments.length)
                }
              })
            }}
          />
          {comments.length > 0 && (
            <div>
              {comments.map((comment, index) => (
                <CommentCard
                  key={comment.id}
                  comment={comment}
                  postId={post.id}
                  showThreadLine={index < comments.length - 1}
                />
              ))}
            </div>
          )}
          {comments.length === 0 && commentsExpanded && (
            <div className="px-4 py-8 text-center text-x-text-secondary text-[15px]">
              No replies yet
            </div>
          )}
        </div>
      )}
    </article>
  )
}

