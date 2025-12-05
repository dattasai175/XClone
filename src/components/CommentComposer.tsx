import { useState } from 'react'
import { Send } from 'lucide-react'
import { motion } from 'framer-motion'
import { mockUsers } from '../data/mockData'

interface CommentComposerProps {
  postId: string
  onCommentAdded?: () => void
  placeholder?: string
}

export default function CommentComposer({ postId, onCommentAdded, placeholder = 'Post your reply' }: CommentComposerProps) {
  const [content, setContent] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const currentUser = mockUsers[0]

  const handleSubmit = async () => {
    if (!content.trim() || isSubmitting) return

    setIsSubmitting(true)
    
    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 300))
    
    // Add comment to store
    const { postStore } = await import('../store/postStore')
    postStore.addComment(postId, content.trim())
    
    setContent('')
    setIsSubmitting(false)
    onCommentAdded?.()
  }

  return (
    <div className="flex gap-3 px-4 py-3 border-b border-x-border-light dark:border-x-border">
      <img
        src={currentUser.avatar}
        alt={currentUser.displayName}
        className="w-10 h-10 rounded-full flex-shrink-0"
      />
      <div className="flex-1 flex items-start gap-2 pt-2">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder={placeholder}
          rows={1}
          className="flex-1 bg-transparent outline-none resize-none text-[15px] leading-[20px] placeholder-x-text-secondary min-h-[20px] max-h-[200px]"
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey && content.trim()) {
              e.preventDefault()
              handleSubmit()
            }
          }}
          style={{ height: 'auto' }}
          onInput={(e) => {
            const target = e.target as HTMLTextAreaElement
            target.style.height = 'auto'
            target.style.height = `${Math.min(target.scrollHeight, 200)}px`
          }}
        />
        <motion.button
          onClick={handleSubmit}
          disabled={!content.trim() || isSubmitting}
          className={`min-w-[36px] min-h-[36px] flex items-center justify-center rounded-full transition-colors mt-1 ${
            content.trim()
              ? 'bg-x-blue hover:bg-x-blue-hover text-white'
              : 'bg-x-text-secondary/20 text-x-text-secondary cursor-not-allowed'
          }`}
          whileHover={content.trim() ? { scale: 1.05 } : {}}
          whileTap={content.trim() ? { scale: 0.95 } : {}}
        >
          <Send className="w-[18.75px] h-[18.75px]" />
        </motion.button>
      </div>
    </div>
  )
}

