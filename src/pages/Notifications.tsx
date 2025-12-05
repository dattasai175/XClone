import { useState } from 'react'
import { formatDistanceToNow } from 'date-fns'
import { motion } from 'framer-motion'
import { Heart, Repeat2, MessageCircle, UserPlus, Verified } from 'lucide-react'
import { Link } from 'react-router-dom'
import { mockNotifications } from '../data/mockData'

const getNotificationIcon = (type: string) => {
  switch (type) {
    case 'like':
      return <Heart className="w-5 h-5 text-x-red fill-x-red" />
    case 'retweet':
      return <Repeat2 className="w-5 h-5 text-x-green fill-x-green" />
    case 'reply':
      return <MessageCircle className="w-5 h-5 text-x-blue fill-x-blue" />
    case 'follow':
      return <UserPlus className="w-5 h-5 text-x-blue fill-x-blue" />
    default:
      return <MessageCircle className="w-5 h-5 text-x-blue" />
  }
}

export default function Notifications() {
  const [activeTab, setActiveTab] = useState<'all' | 'mentions'>('all')

  const filteredNotifications =
    activeTab === 'all'
      ? mockNotifications
      : mockNotifications.filter((n) => n.type === 'mention')

  return (
    <div>
      {/* Header */}
      <div className="sticky top-0 z-20 bg-x-light/80 dark:bg-x-dark/80 backdrop-blur-xl border-b border-x-border-light dark:border-x-border">
        <div className="p-4">
          <h1 className="text-xl font-bold">Notifications</h1>
        </div>
        <div className="flex">
          <button
            onClick={() => setActiveTab('all')}
            className="flex-1 relative py-4 hover:bg-x-light-bg/50 dark:hover:bg-x-dark-hover/50 transition-colors"
          >
            <span className="relative z-10 font-bold">All</span>
            {activeTab === 'all' && (
              <motion.div
                className="absolute bottom-0 left-0 right-0 h-1 bg-x-blue"
                layoutId="activeTab"
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              />
            )}
          </button>
          <button
            onClick={() => setActiveTab('mentions')}
            className="flex-1 relative py-4 hover:bg-x-light-bg/50 dark:hover:bg-x-dark-hover/50 transition-colors"
          >
            <span className="relative z-10 font-bold">Mentions</span>
            {activeTab === 'mentions' && (
              <motion.div
                className="absolute bottom-0 left-0 right-0 h-1 bg-x-blue"
                layoutId="activeTab"
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              />
            )}
          </button>
        </div>
      </div>

      {/* Notifications List */}
      <div>
        {filteredNotifications.map((notification) => (
          <Link
            key={notification.id}
            to={notification.post ? `/${notification.user.username}/status/${notification.post.id}` : `/${notification.user.username}`}
            className="flex gap-4 p-4 border-b border-x-border-light dark:border-x-border hover:bg-x-light-bg/50 dark:hover:bg-x-dark-hover/50 transition-colors"
          >
            <div className="flex-shrink-0 mt-1">
              {getNotificationIcon(notification.type)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <img
                  src={notification.user.avatar}
                  alt={notification.user.displayName}
                  className="w-10 h-10 rounded-full"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1">
                    <span className="font-bold text-[15px] truncate">
                      {notification.user.displayName}
                    </span>
                    {notification.user.verified && (
                      <Verified className="w-4 h-4 text-x-blue fill-x-blue flex-shrink-0" />
                    )}
                  </div>
                  <div className="text-sm text-x-text-secondary truncate">
                    @{notification.user.username}
                  </div>
                </div>
                <time className="text-sm text-x-text-secondary flex-shrink-0">
                  {formatDistanceToNow(new Date(notification.createdAt), {
                    addSuffix: true,
                  })}
                </time>
              </div>
              {notification.post && (
                <div className="mt-2 text-sm text-x-text-secondary line-clamp-2">
                  {notification.post.content}
                </div>
              )}
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

