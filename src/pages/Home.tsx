import { useState, useEffect } from 'react'
import { useInfiniteQuery, useQueryClient } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import PostCard from '../components/PostCard'
import PostComposer from '../components/PostComposer'
import { postStore } from '../store/postStore'
import { Post } from '../types'

const fetchPosts = async ({ pageParam = 0 }): Promise<{ posts: Post[]; nextCursor: number | undefined }> => {
  const pageSize = 10
  const allPosts = postStore.getAllPosts()
  const start = pageParam * pageSize
  const end = start + pageSize
  const posts = allPosts.slice(start, end)
  
  return {
    posts,
    nextCursor: end < allPosts.length ? pageParam + 1 : undefined,
  }
}

export default function Home() {
  const [activeTab, setActiveTab] = useState<'for-you' | 'following'>('for-you')
  const [isComposerOpen, setIsComposerOpen] = useState(false)
  const queryClient = useQueryClient()

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteQuery({
    queryKey: ['posts', activeTab],
    queryFn: fetchPosts,
    initialPageParam: 0,
    getNextPageParam: (lastPage) => lastPage.nextCursor,
  })

  // Listen for new posts and refresh
  useEffect(() => {
    const handlePostAdded = () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] })
    }
    window.addEventListener('postAdded', handlePostAdded)
    return () => window.removeEventListener('postAdded', handlePostAdded)
  }, [queryClient])

  const posts = data?.pages.flatMap((page) => page.posts) || []

  return (
    <>
      {/* Header */}
      <div className="sticky top-0 z-20 bg-x-light/80 dark:bg-x-dark/80 backdrop-blur-xl border-b border-x-border-light dark:border-x-border">
        <div className="flex">
          <button
            onClick={() => setActiveTab('for-you')}
            className="flex-1 relative py-4 hover:bg-x-light-bg/50 dark:hover:bg-x-dark-hover/50 transition-colors"
          >
            <span className="relative z-10 font-bold">For you</span>
            {activeTab === 'for-you' && (
              <motion.div
                className="absolute bottom-0 left-0 right-0 h-1 bg-x-blue"
                layoutId="activeTab"
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              />
            )}
          </button>
          <button
            onClick={() => setActiveTab('following')}
            className="flex-1 relative py-4 hover:bg-x-light-bg/50 dark:hover:bg-x-dark-hover/50 transition-colors"
          >
            <span className="relative z-10 font-bold">Following</span>
            {activeTab === 'following' && (
              <motion.div
                className="absolute bottom-0 left-0 right-0 h-1 bg-x-blue"
                layoutId="activeTab"
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              />
            )}
          </button>
        </div>
      </div>

      {/* Feed */}
      <div>
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
        
        {hasNextPage && (
          <div className="p-4 text-center">
            <button
              onClick={() => fetchNextPage()}
              disabled={isFetchingNextPage}
              className="px-4 py-2 rounded-full bg-x-blue hover:bg-x-blue-hover text-white font-bold disabled:opacity-50"
            >
              {isFetchingNextPage ? 'Loading...' : 'Load more'}
            </button>
          </div>
        )}
      </div>

      {isComposerOpen && <PostComposer onClose={() => setIsComposerOpen(false)} />}
    </>
  )
}

