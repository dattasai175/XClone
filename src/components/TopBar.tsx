import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { useStore } from '../store/useStore'
import XLogo from './XLogo'

export default function TopBar() {
  const { theme, toggleTheme } = useStore()

  return (
    <div className="sticky top-0 z-30 bg-x-light/80 dark:bg-x-dark/80 backdrop-blur-xl border-b border-x-border-light dark:border-x-border">
      <div className="flex items-center justify-between px-4 py-3 max-w-[600px] mx-auto">
        <div className="flex items-center gap-4">
          <button className="lg:hidden p-2 rounded-full hover:bg-x-light-bg dark:hover:bg-x-dark-hover transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <Link to="/" className="lg:hidden">
            <XLogo className="w-8 h-8" />
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-x-light-bg dark:hover:bg-x-dark-hover transition-colors"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </div>
      </div>
    </div>
  )
}

