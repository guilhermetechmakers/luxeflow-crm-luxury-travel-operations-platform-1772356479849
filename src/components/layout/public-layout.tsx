import { useState, useEffect } from 'react'
import { Outlet, Link } from 'react-router-dom'
import { cn } from '@/lib/utils'

export function PublicLayout() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-background">
      {/* Public nav */}
      <nav
        className={cn(
          'sticky top-0 z-50 transition-all duration-300',
          isScrolled
            ? 'border-b border-border bg-card/95 shadow-card backdrop-blur-md'
            : 'bg-transparent'
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link to="/" className="font-serif text-xl font-bold tracking-tight">
            <span className="text-primary">Luxe</span>
            <span className="text-gold">Flow</span>
          </Link>

          {/* Auth buttons */}
          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="btn-ghost text-sm"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="btn-primary text-sm"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </nav>

      {/* Page content */}
      <main>
        <Outlet />
      </main>
    </div>
  )
}
