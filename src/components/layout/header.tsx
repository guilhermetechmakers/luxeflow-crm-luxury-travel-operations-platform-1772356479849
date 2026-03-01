import { useState, useRef, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import {
  Search,
  Bell,
  Menu,
  ChevronRight,
  LogOut,
  Settings,
  User,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { getInitials } from '@/lib/utils'

interface HeaderProps {
  onToggleSidebar: () => void
  userName?: string
  userEmail?: string
  userAvatar?: string
  notificationCount?: number
}

const routeTitles: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/clients': 'Clients',
  '/bookings': 'Bookings',
  '/resorts': 'Resort Bible',
  '/tasks': 'Tasks',
  '/calendar': 'Calendar',
  '/chat': 'Chat',
  '/ai': 'AI Assistant',
  '/reports': 'Reports',
  '/documents': 'Documents',
  '/payments': 'Payments',
  '/settings': 'Settings',
  '/admin': 'Admin',
}

function getBreadcrumbs(pathname: string): { label: string; path: string }[] {
  const segments = pathname.split('/').filter(Boolean)
  const crumbs: { label: string; path: string }[] = []

  let currentPath = ''
  for (const segment of segments) {
    currentPath += `/${segment}`
    const title = routeTitles[currentPath]
    crumbs.push({
      label: title ?? segment.charAt(0).toUpperCase() + segment.slice(1),
      path: currentPath,
    })
  }

  return crumbs
}

export function Header({
  onToggleSidebar,
  userName = 'Sarah Laurent',
  userEmail = 'sarah@luxeflow.com',
  userAvatar,
  notificationCount = 5,
}: HeaderProps) {
  const location = useLocation()
  const breadcrumbs = getBreadcrumbs(location.pathname)
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
  const userMenuRef = useRef<HTMLDivElement>(null)

  const initials = getInitials(userName)

  // Close user menu on click outside
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setIsUserMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Close menu on route change
  useEffect(() => {
    setIsUserMenuOpen(false)
  }, [location.pathname])

  return (
    <header className="sticky top-0 z-50 flex h-16 items-center gap-4 border-b border-border bg-card px-4 lg:px-6">
      {/* Mobile hamburger */}
      <button
        onClick={onToggleSidebar}
        className="rounded-lg p-2 text-muted-foreground hover:bg-secondary hover:text-foreground lg:hidden"
        aria-label="Toggle sidebar"
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* Breadcrumbs / Page title */}
      <div className="hidden items-center gap-1 text-sm lg:flex">
        {breadcrumbs.map((crumb, index) => (
          <div key={crumb.path} className="flex items-center gap-1">
            {index > 0 && (
              <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
            )}
            <span
              className={cn(
                index === breadcrumbs.length - 1
                  ? 'font-semibold text-foreground'
                  : 'text-muted-foreground'
              )}
            >
              {crumb.label}
            </span>
          </div>
        ))}
      </div>

      {/* Mobile page title */}
      <h1 className="text-sm font-semibold text-foreground lg:hidden">
        {breadcrumbs[breadcrumbs.length - 1]?.label ?? 'Dashboard'}
      </h1>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Global search */}
      <div className="relative hidden w-full max-w-sm md:block">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search clients, bookings..."
          className="input-base pl-9 pr-16"
          readOnly
        />
        <kbd className="absolute right-3 top-1/2 -translate-y-1/2 rounded border border-border bg-secondary px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
          &#8984;K
        </kbd>
      </div>

      {/* Search icon on mobile */}
      <button
        className="rounded-lg p-2 text-muted-foreground hover:bg-secondary hover:text-foreground md:hidden"
        aria-label="Search"
      >
        <Search className="h-5 w-5" />
      </button>

      {/* Notification bell */}
      <button
        className="relative rounded-lg p-2 text-muted-foreground hover:bg-secondary hover:text-foreground"
        aria-label="Notifications"
      >
        <Bell className="h-5 w-5" />
        {notificationCount > 0 && (
          <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-bold text-destructive-foreground">
            {notificationCount > 99 ? '99+' : notificationCount}
          </span>
        )}
      </button>

      {/* User avatar dropdown */}
      <div className="relative" ref={userMenuRef}>
        <button
          onClick={() => setIsUserMenuOpen((prev) => !prev)}
          className="flex items-center gap-2 rounded-lg p-1.5 hover:bg-secondary"
          aria-label="User menu"
        >
          {userAvatar ? (
            <img
              src={userAvatar}
              alt={userName}
              className="h-8 w-8 rounded-full object-cover"
            />
          ) : (
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
              {initials}
            </div>
          )}
        </button>

        {/* Dropdown menu */}
        {isUserMenuOpen && (
          <div className="absolute right-0 top-full mt-2 w-56 rounded-lg border border-border bg-card p-1 shadow-card-hover animate-scale-in">
            <div className="border-b border-border px-3 py-2.5">
              <p className="text-sm font-medium text-foreground">{userName}</p>
              <p className="text-xs text-muted-foreground">{userEmail}</p>
            </div>
            <div className="py-1">
              <button className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-foreground hover:bg-secondary">
                <User className="h-4 w-4" />
                Profile
              </button>
              <button className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-foreground hover:bg-secondary">
                <Settings className="h-4 w-4" />
                Settings
              </button>
            </div>
            <div className="border-t border-border py-1">
              <button className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-destructive hover:bg-destructive/10">
                <LogOut className="h-4 w-4" />
                Sign out
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
