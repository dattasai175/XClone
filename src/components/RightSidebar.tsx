import { Link } from 'react-router-dom'
import { Search, MoreHorizontal, Verified } from 'lucide-react'
import { mockTrends, mockUsers } from '../data/mockData'
import { User, Trend } from '../types'

export default function RightSidebar() {
  const whoToFollow = mockUsers.slice(0, 3)

  return (
    <div className="p-4 space-y-4">
      {/* Search */}
      <div className="sticky top-0 z-10 bg-x-light dark:bg-x-dark pb-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-x-text-secondary" />
          <input
            type="text"
            placeholder="Search"
            className="w-full pl-12 pr-4 py-3 bg-x-light-bg dark:bg-x-dark-hover rounded-full outline-none focus:ring-2 focus:ring-x-blue focus:bg-x-light dark:focus:bg-x-dark border border-transparent focus:border-x-blue"
          />
        </div>
      </div>

      {/* Trends */}
      <div className="bg-x-light-bg dark:bg-x-dark-hover rounded-2xl overflow-hidden">
        <div className="p-4">
          <h2 className="text-xl font-bold mb-4">Trends for you</h2>
          <div className="space-y-0">
            {mockTrends.slice(0, 5).map((trend, index) => (
              <TrendItem key={trend.id} trend={trend} isLast={index === 4} />
            ))}
          </div>
        </div>
      </div>

      {/* Who to Follow */}
      <div className="bg-x-light-bg dark:bg-x-dark-hover rounded-2xl overflow-hidden">
        <div className="p-4">
          <h2 className="text-xl font-bold mb-4">Who to follow</h2>
          <div className="space-y-0">
            {whoToFollow.map((user, index) => (
              <UserItem key={user.id} user={user} isLast={index === whoToFollow.length - 1} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function TrendItem({ trend, isLast }: { trend: Trend; isLast: boolean }) {
  return (
    <Link
      to={`/explore?q=${encodeURIComponent(trend.title)}`}
      className={`block p-4 hover:bg-x-light-bg/50 dark:hover:bg-x-dark-hover/50 transition-colors ${
        !isLast ? 'border-b border-x-border-light dark:border-x-border' : ''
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
        <button className="p-2 rounded-full hover:bg-x-blue/10 text-x-text-secondary hover:text-x-blue transition-colors">
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>
    </Link>
  )
}

function UserItem({ user, isLast }: { user: User; isLast: boolean }) {
  return (
    <div
      className={`flex items-center justify-between p-4 hover:bg-x-light-bg/50 dark:hover:bg-x-dark-hover/50 transition-colors ${
        !isLast ? 'border-b border-x-border-light dark:border-x-border' : ''
      }`}
    >
      <Link to={`/${user.username}`} className="flex items-center gap-3 flex-1">
        <img
          src={user.avatar}
          alt={user.displayName}
          className="w-10 h-10 rounded-full"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1">
            <span className="font-bold text-[15px] truncate">
              {user.displayName}
            </span>
            {user.verified && (
              <Verified className="w-4 h-4 text-x-blue fill-x-blue flex-shrink-0" />
            )}
          </div>
          <div className="text-sm text-x-text-secondary truncate">
            @{user.username}
          </div>
        </div>
      </Link>
      <button className="px-4 py-2 bg-x-text-light dark:bg-x-text-primary text-x-dark dark:text-x-light rounded-full font-bold hover:bg-x-light-bg dark:hover:bg-x-dark-hover transition-colors text-sm">
        Follow
      </button>
    </div>
  )
}

