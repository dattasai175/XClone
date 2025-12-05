import { useState, useRef } from 'react'
import { X, Image, Smile, Calendar, BarChart3, Zap } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { mockUsers } from '../data/mockData'

interface PostComposerProps {
  onClose: () => void
  replyTo?: string
}

export default function PostComposer({ onClose, replyTo }: PostComposerProps) {
  const [content, setContent] = useState('')
  const [images, setImages] = useState<string[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)
  const currentUser = mockUsers[0]

  const maxChars = 280
  const remainingChars = maxChars - content.length
  const canPost = content.trim().length > 0 && remainingChars >= 0

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files && images.length < 4) {
      const newImages = Array.from(files).slice(0, 4 - images.length)
      newImages.forEach((file) => {
        const reader = new FileReader()
        reader.onloadend = () => {
          setImages((prev) => [...prev, reader.result as string])
        }
        reader.readAsDataURL(file)
      })
    }
  }

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index))
  }

  const handlePost = async () => {
    if (canPost) {
      // Add post to store
      const { postStore } = await import('../store/postStore')
      const imageUrls = images.length > 0 ? images : undefined
      postStore.addPost(content.trim(), imageUrls)
      
      // Close modal and reset
      onClose()
      setContent('')
      setImages([])
      
      // Trigger a custom event to refresh the feed
      window.dispatchEvent(new CustomEvent('postAdded'))
    }
  }

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="bg-x-light dark:bg-x-dark rounded-2xl w-full max-w-[600px] max-h-[90vh] overflow-hidden flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-x-border-light dark:border-x-border">
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-x-light-bg dark:hover:bg-x-dark-hover transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <button
              onClick={handlePost}
              disabled={!canPost}
              className={`px-4 py-2 rounded-full font-bold transition-colors ${
                canPost
                  ? 'bg-x-blue hover:bg-x-blue-hover text-white'
                  : 'bg-x-text-secondary/50 text-x-text-secondary cursor-not-allowed'
              }`}
            >
              Post
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-4">
            <div className="flex gap-3">
              <img
                src={currentUser.avatar}
                alt={currentUser.displayName}
                className="w-12 h-12 rounded-full flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                {replyTo && (
                  <div className="mb-2 text-[15px] text-x-text-secondary">
                    Replying to{' '}
                    <span className="text-x-blue">@{replyTo}</span>
                  </div>
                )}
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="What is happening?!"
                  className="w-full bg-transparent text-[20px] leading-[24px] placeholder-x-text-secondary resize-none outline-none min-h-[120px]"
                  autoFocus
                />

                {/* Image Preview Grid */}
                {images.length > 0 && (
                  <div className={`mt-4 grid gap-2 ${
                    images.length === 1 ? 'grid-cols-1' :
                    images.length === 2 ? 'grid-cols-2' :
                    images.length === 3 ? 'grid-cols-2' : 'grid-cols-2'
                  }`}>
                    {images.map((img, index) => (
                      <div key={index} className="relative group">
                        <img
                          src={img}
                          alt={`Preview ${index + 1}`}
                          className={`w-full rounded-2xl object-cover ${
                            images.length === 1 ? 'h-[400px]' :
                            images.length === 2 ? 'h-[300px]' :
                            index === 0 ? 'h-[400px] row-span-2' : 'h-[196px]'
                          }`}
                        />
                        <button
                          onClick={() => removeImage(index)}
                          className="absolute top-2 left-2 p-1.5 bg-black/50 rounded-full hover:bg-black/70 transition-colors opacity-0 group-hover:opacity-100"
                        >
                          <X className="w-4 h-4 text-white" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="px-4 py-3 border-t border-x-border-light dark:border-x-border">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1">
                <button
                  onClick={() => fileInputRef.current?.click()}
                  disabled={images.length >= 4}
                  className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-full hover:bg-x-blue/10 text-x-blue transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Image className="w-[18.75px] h-[18.75px]" />
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageSelect}
                  className="hidden"
                />
                <button className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-full hover:bg-x-blue/10 text-x-blue transition-colors">
                  <Zap className="w-[18.75px] h-[18.75px]" />
                </button>
                <button className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-full hover:bg-x-blue/10 text-x-blue transition-colors">
                  <BarChart3 className="w-[18.75px] h-[18.75px]" />
                </button>
                <button className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-full hover:bg-x-blue/10 text-x-blue transition-colors">
                  <Smile className="w-[18.75px] h-[18.75px]" />
                </button>
                <button className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-full hover:bg-x-blue/10 text-x-blue transition-colors">
                  <Calendar className="w-[18.75px] h-[18.75px]" />
                </button>
              </div>

              <div className="flex items-center gap-4">
                {remainingChars < 20 && (
                  <span
                    className={`text-[13px] leading-4 ${
                      remainingChars < 0
                        ? 'text-x-red'
                        : remainingChars < 10
                        ? 'text-x-yellow'
                        : 'text-x-text-secondary'
                    }`}
                  >
                    {remainingChars}
                  </span>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}

