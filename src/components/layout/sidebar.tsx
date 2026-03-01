import { useState, useEffect, useCallback } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import {
  LayoutDashboard,
  Users,
  CalendarCheck,
  Building2,
  CheckSquare,
  Calendar,
  MessageCircle,
  Sparkles,
  BarChart3,
  FileText,
  CreditCard,
  Settings,
  Shield,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import type { UserRole } from '@/types'

const SIDEBAR_COLLAPSED_KEY = 'luxeflow-sidebar-collapsed'

interface NavItem {
  label: string
  icon: React.ElementType
  path: string
  badge?: number
}

const mainNavItems: NavItem[] = [
  { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
  { label: 'Clients', icon: Users, path: '/clients' },
  { label: 'Bookings', icon: CalendarCheck, path: '/bookings' },
  { label: 'Resort Bible', icon: Building2, path: '/resorts' },
  { label: 'Tasks', icon: CheckSquare, path: '/tasks' },
  { label: 'Calendar', icon: Calendar, path: '/calendar' },
  { label: 'Chat', icon: MessageCircle, path: '/chat', badge: 3 },
  { label: 'AI Assistant', icon: Sparkles, path: '/ai' },
  { label: 'Reports', icon: BarChart3, path: '/reports' },
  { label: 'Documents', icon: FileText, path: '/documents' },
  { label: 'Payments', icon: CreditCard, path: '/payments' },
]

const bottomNavItems: NavItem[] = [
  { label: 'Settings', icon: Settings, path: '/settings' },
]

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
  userRole?: UserRole
  userName?: string
  userEmail?: string
  userAvatar?: string
}

export function Sidebar({
  isOpen,
  onClose,
  userRole = 'agent',
  userName = 'Sarah Laurent',
  userEmail = 'sarah@luxeflow.com',
  userAvatar,
}: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(() => {
    const stored = localStorage.getItem(SIDEBAR_COLLAPSED_KEY)
    return stored === 'true'
  })
  const location = useLocation()

  const toggleCollapsed = useCallback(() => {
    setIsCollapsed((prev) => {
      const next = !prev
      localStorage.setItem(SIDEBAR_COLLAPSED_KEY, String(next))
      return next
    })
  }, [])

  // Close mobile drawer on route change
  useEffect(() => {
    onClose()
  }, [location.pathname, onClose])

  const initials = userName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  const renderNavItem = (item: NavItem) => (
    <NavLink
      key={item.path}
      to={item.path}
      className={({ isActive }) =>
        cn(
          'group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200',
          isActive
            ? 'border-l-3 border-primary bg-primary/10 text-primary'
            : 'text-muted-foreground hover:bg-secondary hover:text-foreground',
          isCollapsed && 'justify-center px-0'
        )
      }
    >
      <item.icon className="h-5 w-5 shrink-0" />
      {!isCollapsed && <span className="truncate">{item.label}</span>}
      {item.badge && item.badge > 0 && (
        <span
          className={cn(
            'flex h-5 min-w-5 items-center justify-center rounded-full bg-destructive text-[10px] font-bold text-destructive-foreground',
            isCollapsed
              ? 'absolute -right-1 -top-1'
              : 'ml-auto'
          )}
        >
          {item.badge}
        </span>
      )}
      {isCollapsed && (
        <div className="pointer-events-none absolute left-full z-50 ml-2 hidden rounded-md bg-foreground px-2.5 py-1.5 text-xs text-background shadow-lg group-hover:block">
          {item.label}
        </div>
      )}
    </NavLink>
  )

  const sidebarContent = (
    <div className="flex h-full flex-col">
      {/* Logo */}
      <div
        className={cn(
          'flex h-16 items-center border-b border-border px-4 shrink-0',
          isCollapsed && 'justify-center px-2'
        )}
      >
        {isCollapsed ? (
          <span className="font-serif text-lg font-bold text-primary">LF</span>
        ) : (
          <span className="font-serif text-xl font-bold tracking-tight">
            <span className="text-primary">Luxe</span>
            <span className="text-gold">Flow</span>
          </span>
        )}
      </div>

      {/* Main nav */}
      <nav className="flex-1 space-y-1 overflow-y-auto scrollbar-thin px-3 py-4">
        {mainNavItems.map(renderNavItem)}
      </nav>

      {/* Bottom section */}
      <div className="shrink-0 border-t border-border px-3 py-4 space-y-1">
        {bottomNavItems.map(renderNavItem)}

        {/* Admin link - conditional */}
        {userRole === 'admin' && renderNavItem({ label: 'Admin', icon: Shield, path: '/admin' })}

        {/* User info */}
        <div
          className={cn(
            'mt-3 flex items-center gap-3 rounded-lg p-2',
            isCollapsed && 'justify-center'
          )}
        >
          {userAvatar ? (
            <img
              src={userAvatar}
              alt={userName}
              className="h-8 w-8 shrink-0 rounded-full object-cover"
            />
          ) : (
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
              {initials}
            </div>
          )}
          {!isCollapsed && (
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-foreground">
                {userName}
              </p>
              <p className="truncate text-xs text-muted-foreground">
                {userEmail}
              </p>
            </div>
          )}
        </div>

        {/* Collapse toggle */}
        <button
          onClick={toggleCollapsed}
          className="hidden w-full items-center justify-center gap-2 rounded-lg p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground lg:flex"
          aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {isCollapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <>
              <ChevronLeft className="h-4 w-4" />
              <span className="text-xs">Collapse</span>
            </>
          )}
        </button>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop sidebar */}
      <aside
        className={cn(
          'hidden h-screen shrink-0 border-r border-border bg-card shadow-sidebar transition-all duration-300 ease-in-out lg:block',
          isCollapsed ? 'w-16' : 'w-64'
        )}
      >
        {sidebarContent}
      </aside>

      {/* Mobile overlay backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-foreground/40 backdrop-blur-sm lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Mobile drawer */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 w-64 border-r border-border bg-card shadow-sidebar transition-transform duration-300 ease-in-out lg:hidden',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {/* Mobile close button */}
        <button
          onClick={onClose}
          className="absolute right-2 top-4 rounded-lg p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground lg:hidden"
          aria-label="Close sidebar"
        >
          <X className="h-5 w-5" />
        </button>
        {sidebarContent}
      </aside>
    </>
  )
}
