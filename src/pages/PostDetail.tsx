import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { postStore } from '../store/postStore'
import PostCard from '../components/PostCard'
import CommentCard from '../components/CommentCard'
import CommentComposer from '../components/CommentComposer'
import { Post } from '../types'

export default function PostDetail() {
  const { postId } = useParams()
  const [post, setPost] = useState<Post | undefined>()
  const [comments, setComments] = useState(post?.comments || [])

  useEffect(() => {
    if (postId) {
      const foundPost = postStore.getPostById(postId)
      setPost(foundPost)
      setComments(foundPost?.comments || [])
    }
  }, [postId])

  if (!post) {
    return (
      <div className="p-4 text-center">
        <p className="text-x-text-secondary">Post not found</p>
      </div>
    )
  }

  const handleCommentAdded = () => {
    const updatedPost = postStore.getPostById(postId!)
    if (updatedPost) {
      setPost(updatedPost)
      setComments(updatedPost.comments || [])
    }
  }

  return (
    <div>
      {/* Header */}
      <div className="sticky top-0 z-20 bg-x-light/80 dark:bg-x-dark/80 backdrop-blur-xl border-b border-x-border-light dark:border-x-border">
        <div className="flex items-center gap-4 p-4">
          <Link
            to="/"
            className="p-2 rounded-full hover:bg-x-light-bg dark:hover:bg-x-dark-hover transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <h1 className="font-bold text-xl">Post</h1>
        </div>
      </div>

      {/* Main Post */}
      <PostCard post={post} showComments={true} />

      {/* Comments */}
      <div className="border-t border-x-border-light dark:border-x-border">
        <CommentComposer postId={post.id} onCommentAdded={handleCommentAdded} />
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
        {comments.length === 0 && (
          <div className="px-4 py-8 text-center text-x-text-secondary text-[15px]">
            <p>No replies yet. Be the first to reply!</p>
          </div>
        )}
      </div>
    </div>
  )
}
