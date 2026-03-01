import { useState, useCallback } from 'react'
import { Outlet } from 'react-router-dom'
import { Sidebar } from '@/components/layout/sidebar'
import { Header } from '@/components/layout/header'
import type { UserRole } from '@/types'

interface DashboardLayoutProps {
  userRole?: UserRole
  userName?: string
  userEmail?: string
  userAvatar?: string
  notificationCount?: number
}

export function DashboardLayout({
  userRole = 'agent',
  userName = 'Sarah Laurent',
  userEmail = 'sarah@luxeflow.com',
  userAvatar,
  notificationCount = 5,
}: DashboardLayoutProps) {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false)

  const handleToggleSidebar = useCallback(() => {
    setIsMobileSidebarOpen((prev) => !prev)
  }, [])

  const handleCloseSidebar = useCallback(() => {
    setIsMobileSidebarOpen(false)
  }, [])

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Sidebar */}
      <Sidebar
        isOpen={isMobileSidebarOpen}
        onClose={handleCloseSidebar}
        userRole={userRole}
        userName={userName}
        userEmail={userEmail}
        userAvatar={userAvatar}
      />

      {/* Main content area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Header */}
        <Header
          onToggleSidebar={handleToggleSidebar}
          userName={userName}
          userEmail={userEmail}
          userAvatar={userAvatar}
          notificationCount={notificationCount}
        />

        {/* Page content */}
        <main className="flex-1 overflow-y-auto scrollbar-thin">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
