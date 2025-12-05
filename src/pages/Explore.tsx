import { useState } from 'react'
import { Search, Sparkles } from 'lucide-react'
import { mockTrends, mockPosts } from '../data/mockData'
import PostCard from '../components/PostCard'

export default function Explore() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState<'trending' | 'news' | 'sports' | 'entertainment'>('trending')

  const filteredTrends = mockTrends.filter((trend) =>
    trend.title.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div>
      {/* Search Header */}
      <div className="sticky top-0 z-20 bg-x-light/80 dark:bg-x-dark/80 backdrop-blur-xl border-b border-x-border-light dark:border-x-border">
        <div className="p-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-x-text-secondary" />
            <input
              type="text"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-x-light-bg dark:bg-x-dark-hover rounded-full outline-none focus:ring-2 focus:ring-x-blue focus:bg-x-light dark:focus:bg-x-dark border border-transparent focus:border-x-blue"
            />
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex overflow-x-auto scrollbar-hide border-b border-x-border-light dark:border-x-border">
          {['trending', 'news', 'sports', 'entertainment'].map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter as any)}
              className={`px-4 py-3 font-bold text-sm capitalize border-b-2 transition-colors ${
                activeFilter === filter
                  ? 'border-x-blue text-x-blue'
                  : 'border-transparent text-x-text-secondary hover:text-x-text-light dark:hover:text-x-text-primary'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      {searchQuery ? (
        <div>
          {mockPosts
            .filter((post) =>
              post.content.toLowerCase().includes(searchQuery.toLowerCase())
            )
            .map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
        </div>
      ) : (
        <div>
          {/* Trends Section */}
          <div className="p-4">
            <h2 className="text-xl font-bold mb-4">Trends for you</h2>
            <div className="space-y-0">
              {filteredTrends.map((trend, index) => (
                <div
                  key={trend.id}
                  className={`p-4 hover:bg-x-light-bg/50 dark:hover:bg-x-dark-hover/50 transition-colors cursor-pointer ${
                    index < filteredTrends.length - 1
                      ? 'border-b border-x-border-light dark:border-x-border'
                      : ''
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      {trend.category && (
                        <div className="text-sm text-x-text-secondary mb-1">
                          {trend.category}
                        </div>
                      )}
                      <div className="font-bold text-[15px] mb-1">{trend.title}</div>
                      {trend.postCount && (
                        <div className="text-sm text-x-text-secondary">
                          {trend.postCount} posts
                        </div>
                      )}
                    </div>
                    {trend.trending && (
                      <Sparkles className="w-5 h-5 text-x-blue flex-shrink-0" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Trending Posts */}
          <div className="border-t border-x-border-light dark:border-x-border">
            <h2 className="p-4 text-xl font-bold">What's happening</h2>
            {mockPosts.slice(0, 5).map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

