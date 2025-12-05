import { ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import Sidebar from './Sidebar'
import TopBar from './TopBar'
import BottomNav from './BottomNav'
import FloatingPostButton from './FloatingPostButton'
import RightSidebar from './RightSidebar'
import { useStore } from '../store/useStore'

interface LayoutProps {
  children: ReactNode
}

export default function Layout({ children }: LayoutProps) {
  const { sidebarCollapsed } = useStore()
  const location = useLocation()
  
  // Hide right sidebar on certain pages
  const hideRightSidebar = ['/messages', '/grok'].includes(location.pathname)

  return (
    <div className="min-h-screen flex">
      {/* Desktop Sidebar */}
      <aside className="hidden md:block fixed left-0 top-0 h-screen z-40">
        <Sidebar />
      </aside>

      {/* Main Content */}
      <main
        className={`flex-1 w-full transition-all duration-300 ${
          sidebarCollapsed ? 'md:ml-[88px]' : 'md:ml-[275px]'
        } ${!hideRightSidebar ? 'lg:mr-[350px]' : ''}`}
      >
        {/* Top Bar for Mobile/Tablet */}
        <TopBar />

        {/* Content */}
        <div className="max-w-[600px] mx-auto border-x border-x-border-light dark:border-x-border min-h-screen pb-20 lg:pb-0">
          {children}
        </div>
      </main>

      {/* Right Sidebar - Desktop Only */}
      {!hideRightSidebar && (
        <aside className="hidden lg:block fixed right-0 top-0 w-[350px] h-screen overflow-y-auto scrollbar-hide z-30">
          <RightSidebar />
        </aside>
      )}

      {/* Bottom Navigation - Mobile Only */}
      <BottomNav />

      {/* Floating Post Button */}
      <FloatingPostButton />
    </div>
  )
}

