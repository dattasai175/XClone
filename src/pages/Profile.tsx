import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Verified, MoreHorizontal } from 'lucide-react'
import { useInfiniteQuery } from '@tanstack/react-query'
import { mockUsers, mockPosts } from '../data/mockData'
import PostCard from '../components/PostCard'
import { Post } from '../types'

const fetchUserPosts = async ({ pageParam = 0 }): Promise<{ posts: Post[]; nextCursor: number | undefined }> => {
  const pageSize = 10
  const start = pageParam * pageSize
  const end = start + pageSize
  const posts = mockPosts.slice(start, end)
  
  return {
    posts,
    nextCursor: end < mockPosts.length ? pageParam + 1 : undefined,
  }
}

export default function Profile() {
  const { username } = useParams()
  const [activeTab, setActiveTab] = useState<'tweets' | 'replies' | 'media' | 'likes'>('tweets')
  const user = mockUsers.find((u) => u.username === username) || mockUsers[0]

  const { data } = useInfiniteQuery({
    queryKey: ['userPosts', username, activeTab],
    queryFn: fetchUserPosts,
    initialPageParam: 0,
    getNextPageParam: (lastPage) => lastPage.nextCursor,
  })

  const posts = data?.pages.flatMap((page) => page.posts) || []

  return (
    <div>
      {/* Header */}
      <div className="sticky top-0 z-20 bg-x-light/80 dark:bg-x-dark/80 backdrop-blur-xl border-b border-x-border-light dark:border-x-border">
        <div className="flex items-center gap-4 p-4">
          <button className="p-2 rounded-full hover:bg-x-light-bg dark:hover:bg-x-dark-hover transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="font-bold text-xl">{user.displayName}</h1>
            <p className="text-sm text-x-text-secondary">
              {posts.length} posts
            </p>
          </div>
        </div>
      </div>

      {/* Banner */}
      {user.banner && (
        <div className="h-[200px] w-full bg-x-blue overflow-hidden">
          <img
            src={user.banner}
            alt={`${user.displayName}'s banner`}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* Profile Info */}
      <div className="px-4 pb-4 border-b border-x-border-light dark:border-x-border">
        <div className="flex items-end justify-between -mt-16 mb-4">
          <img
            src={user.avatar}
            alt={user.displayName}
            className="w-32 h-32 rounded-full border-4 border-x-light dark:border-x-dark"
          />
          <div className="flex gap-2">
            <button className="px-4 py-2 border border-x-border-light dark:border-x-border rounded-full font-bold hover:bg-x-light-bg dark:hover:bg-x-dark-hover transition-colors">
              {user.isFollowing ? 'Following' : user.isFollowedBy ? 'Follow back' : 'Follow'}
            </button>
            <button className="p-2 border border-x-border-light dark:border-x-border rounded-full hover:bg-x-light-bg dark:hover:bg-x-dark-hover transition-colors">
              <MoreHorizontal className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="mb-4">
          <div className="flex items-center gap-2 mb-1">
            <h2 className="text-xl font-bold">{user.displayName}</h2>
            {user.verified && (
              <Verified className="w-5 h-5 text-x-blue fill-x-blue" />
            )}
            {user.isPremium && (
              <span className="text-xs px-1.5 py-0.5 bg-x-blue/10 text-x-blue rounded font-medium">
                Premium
              </span>
            )}
          </div>
          <p className="text-x-text-secondary mb-3">@{user.username}</p>
          {user.bio && <p className="mb-3">{user.bio}</p>}
          <div className="flex items-center gap-4 text-sm text-x-text-secondary">
            <span>
              <span className="font-bold text-x-text-light dark:text-x-text-primary">
                {user.followingCount.toLocaleString()}
              </span>{' '}
              Following
            </span>
            <span>
              <span className="font-bold text-x-text-light dark:text-x-text-primary">
                {user.followersCount.toLocaleString()}
              </span>{' '}
              Followers
            </span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-x-border-light dark:border-x-border">
        {['tweets', 'replies', 'media', 'likes'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            className="flex-1 relative py-4 capitalize hover:bg-x-light-bg/50 dark:hover:bg-x-dark-hover/50 transition-colors"
          >
            <span className="relative z-10 font-bold">{tab}</span>
            {activeTab === tab && (
              <motion.div
                className="absolute bottom-0 left-0 right-0 h-1 bg-x-blue"
                layoutId="activeTab"
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              />
            )}
          </button>
        ))}
      </div>

      {/* Posts */}
      <div>
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  )
}

