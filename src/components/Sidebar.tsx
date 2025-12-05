import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Home,
  Search,
  Bell,
  Mail,
  Bookmark,
  User,
  MoreHorizontal,
  Sparkles,
  Users,
  Crown,
} from 'lucide-react'
import { useStore } from '../store/useStore'
import XLogo from './XLogo'

interface NavItem {
  icon: React.ComponentType<{ className?: string }>
  label: string
  path: string
  iconFilled?: React.ComponentType<{ className?: string }>
}

const navItems: NavItem[] = [
  { icon: Home, label: 'Home', path: '/' },
  { icon: Search, label: 'Explore', path: '/explore' },
  { icon: Bell, label: 'Notifications', path: '/notifications' },
  { icon: Mail, label: 'Messages', path: '/messages' },
  { icon: Bookmark, label: 'Bookmarks', path: '/bookmarks' },
  { icon: Users, label: 'Communities', path: '/communities' },
  { icon: Crown, label: 'Premium', path: '/premium' },
  { icon: User, label: 'Profile', path: '/elonmusk' },
  { icon: Sparkles, label: 'Grok', path: '/grok' },
  { icon: MoreHorizontal, label: 'More', path: '/more' },
]

export default function Sidebar() {
  const location = useLocation()
  const { sidebarCollapsed, setSidebarCollapsed } = useStore()
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/'
    return location.pathname.startsWith(path)
  }

  return (
    <div
      className={`h-full flex flex-col border-r border-x-border-light dark:border-x-border bg-x-light dark:bg-x-dark transition-all duration-300 ${
        sidebarCollapsed ? 'w-[88px]' : 'w-[275px]'
      }`}
    >
      {/* Logo */}
      <div className="px-4 py-3 flex items-center justify-start">
        <Link to="/" className="flex items-center justify-center min-w-[52px] min-h-[52px] rounded-full hover:bg-x-light-bg dark:hover:bg-x-dark-hover transition-colors">
          <XLogo className="w-8 h-8" />
        </Link>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 px-2 py-2">
        {navItems.map((item, index) => {
          const Icon = item.icon
          const active = isActive(item.path)
          
          return (
            <Link
              key={item.path}
              to={item.path}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="group relative"
            >
              <motion.div
                className={`flex items-center gap-4 px-4 py-3 rounded-full transition-colors ${
                  active
                    ? 'text-x-text-light dark:text-x-text-primary'
                    : 'text-x-text-secondary hover:bg-x-light-bg dark:hover:bg-x-dark-hover'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="relative min-w-[26px] min-h-[26px] flex items-center justify-center">
                  <Icon className={`w-6 h-6 ${active ? 'font-bold' : ''}`} />
                  {hoveredIndex === index && (
                    <motion.div
                      className="absolute inset-0 bg-x-blue/20 rounded-full"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1.5 }}
                      exit={{ scale: 0 }}
                      transition={{ duration: 0.2 }}
                    />
                  )}
                </div>
                {!sidebarCollapsed && (
                  <span className={`text-xl ${active ? 'font-bold' : 'font-normal'}`}>
                    {item.label}
                  </span>
                )}
              </motion.div>
            </Link>
          )
        })}
      </nav>

      {/* User Profile Section */}
      {!sidebarCollapsed && (
        <div className="p-4">
          <button className="w-full flex items-center gap-4 p-4 rounded-full hover:bg-x-light-bg dark:hover:bg-x-dark-hover transition-colors">
            <div className="w-10 h-10 rounded-full bg-x-blue"></div>
            <div className="flex-1 text-left">
              <div className="font-bold text-sm">Elon Musk</div>
              <div className="text-sm text-x-text-secondary">@elonmusk</div>
            </div>
            <MoreHorizontal className="w-5 h-5 text-x-text-secondary" />
          </button>
        </div>
      )}

      {/* Collapse Button */}
      <div className="p-4">
        <button
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          className="w-full flex items-center justify-center min-h-[52px] rounded-full hover:bg-x-light-bg dark:hover:bg-x-dark-hover transition-colors"
        >
          {sidebarCollapsed ? (
            <MoreHorizontal className="w-6 h-6 text-x-text-secondary" />
          ) : (
            <span className="text-sm font-bold">Less</span>
          )}
        </button>
      </div>
    </div>
  )
}

