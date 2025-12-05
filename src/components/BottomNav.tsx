import { Link, useLocation } from 'react-router-dom'
import { Home, Search, Bell, Mail, User } from 'lucide-react'
import { motion } from 'framer-motion'

const navItems = [
  { icon: Home, path: '/' },
  { icon: Search, path: '/explore' },
  { icon: Bell, path: '/notifications' },
  { icon: Mail, path: '/messages' },
  { icon: User, path: '/elonmusk' },
]

export default function BottomNav() {
  const location = useLocation()

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/'
    return location.pathname.startsWith(path)
  }

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-x-light/80 dark:bg-x-dark/80 backdrop-blur-xl border-t border-x-border-light dark:border-x-border z-50">
      <div className="flex items-center justify-around px-2 py-2">
        {navItems.map((item) => {
          const Icon = item.icon
          const active = isActive(item.path)

          return (
            <Link
              key={item.path}
              to={item.path}
              className="flex-1 flex items-center justify-center py-2 relative"
            >
              {active && (
                <motion.div
                  className="absolute inset-0 bg-x-blue/10 rounded-lg"
                  layoutId="activeTab"
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
              <Icon
                className={`w-6 h-6 ${
                  active
                    ? 'text-x-blue'
                    : 'text-x-text-secondary'
                }`}
              />
            </Link>
          )
        })}
      </div>
    </nav>
  )
}

