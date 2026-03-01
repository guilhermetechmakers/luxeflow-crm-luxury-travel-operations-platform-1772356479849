import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUpDown, Calendar, DollarSign, Eye, LayoutGrid, List,
  Plus, Search, Users,
} from 'lucide-react'
import { bookings, users } from '@/data/seed'
import { cn, formatCurrency, formatDate } from '@/lib/utils'
import type { BookingStatus } from '@/types'

const statusStyles: Record<BookingStatus, string> = {
  quote: 'badge bg-muted text-muted-foreground',
  confirmed: 'badge badge-success',
  'pre-arrival': 'badge badge-gold',
  'in-stay': 'badge bg-success/10 text-success',
  'post-stay': 'badge bg-secondary text-muted-foreground',
  cancelled: 'badge badge-destructive',
}

const statusLabels: Record<BookingStatus, string> = {
  quote: 'Quote',
  confirmed: 'Confirmed',
  'pre-arrival': 'Pre-Arrival',
  'in-stay': 'In-Stay',
  'post-stay': 'Post-Stay',
  cancelled: 'Cancelled',
}

const statusFilters: Array<BookingStatus | 'all'> = [
  'all', 'quote', 'confirmed', 'pre-arrival', 'in-stay', 'post-stay',
]

const pipelineStatuses: BookingStatus[] = [
  'quote', 'confirmed', 'pre-arrival', 'in-stay', 'post-stay',
]

type SortKey = 'date' | 'amount'
type SortDir = 'asc' | 'desc'

export default function BookingsPage() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<BookingStatus | 'all'>('all')
  const [agentFilter, setAgentFilter] = useState<string>('all')
  const [view, setView] = useState<'table' | 'board'>('table')
  const [sortKey, setSortKey] = useState<SortKey>('date')
  const [sortDir, setSortDir] = useState<SortDir>('desc')

  const agents = useMemo(() => {
    const agentIds = [...new Set(bookings.map((b) => b.agentId))]
    return users.filter((u) => agentIds.includes(u.id))
  }, [])

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(key)
      setSortDir('desc')
    }
  }

  const filtered = useMemo(() => {
    return bookings
      .filter((b) => {
        const matchesSearch =
          b.clientName.toLowerCase().includes(search.toLowerCase()) ||
          b.resortName.toLowerCase().includes(search.toLowerCase()) ||
          b.id.toLowerCase().includes(search.toLowerCase())
        const matchesStatus = statusFilter === 'all' || b.status === statusFilter
        const matchesAgent = agentFilter === 'all' || b.agentId === agentFilter
        return matchesSearch && matchesStatus && matchesAgent
      })
      .sort((a, b) => {
        const dir = sortDir === 'asc' ? 1 : -1
        if (sortKey === 'date') {
          return (new Date(a.checkIn).getTime() - new Date(b.checkIn).getTime()) * dir
        }
        return (a.totalAmount - b.totalAmount) * dir
      })
  }, [search, statusFilter, agentFilter, sortKey, sortDir])

  return (
    <div className="page-container">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="section-title">Bookings</h1>
          <p className="text-sm text-muted-foreground">
            {bookings.length} total bookings &middot; {bookings.filter((b) => b.status === 'confirmed').length} confirmed
          </p>
        </div>
        <Link to="/dashboard/bookings/new" className="btn-primary text-sm">
          <Plus className="h-4 w-4" />
          New Booking
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search by client, resort, or booking ID..."
              className="input-base pl-10"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select
            value={agentFilter}
            onChange={(e) => setAgentFilter(e.target.value)}
            className="input-base w-auto"
          >
            <option value="all">All Agents</option>
            {agents.map((a) => (
              <option key={a.id} value={a.id}>{a.name}</option>
            ))}
          </select>
          <div className="flex border border-border rounded-lg overflow-hidden">
            <button
              onClick={() => setView('table')}
              className={cn(
                'px-3 py-2 transition-colors',
                view === 'table' ? 'bg-primary text-primary-foreground' : 'bg-card text-muted-foreground hover:bg-secondary'
              )}
            >
              <List className="h-4 w-4" />
            </button>
            <button
              onClick={() => setView('board')}
              className={cn(
                'px-3 py-2 transition-colors',
                view === 'board' ? 'bg-primary text-primary-foreground' : 'bg-card text-muted-foreground hover:bg-secondary'
              )}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Status chips */}
        <div className="flex gap-2 flex-wrap">
          {statusFilters.map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={cn(
                'rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200 capitalize',
                statusFilter === status
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-foreground hover:bg-muted'
              )}
            >
              {status === 'all' ? 'All' : statusLabels[status]}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      {filtered.length === 0 ? (
        <div className="card-base py-16 text-center animate-fade-in">
          <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="font-sans text-lg font-semibold text-foreground mb-2">No bookings found</h3>
          <p className="text-muted-foreground mb-4">Try adjusting your search or filters.</p>
          <Link to="/dashboard/bookings/new" className="btn-primary text-sm">
            <Plus className="h-4 w-4" />
            Create Booking
          </Link>
        </div>
      ) : view === 'table' ? (
        /* Table View */
        <div className="card-base overflow-hidden animate-fade-in">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider py-3 px-4">
                    Client
                  </th>
                  <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider py-3 px-4">
                    Resort
                  </th>
                  <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider py-3 px-4">
                    <button
                      onClick={() => toggleSort('date')}
                      className="flex items-center gap-1 hover:text-foreground transition-colors"
                    >
                      Dates
                      <ArrowUpDown className={cn('h-3 w-3', sortKey === 'date' && 'text-primary')} />
                    </button>
                  </th>
                  <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider py-3 px-4">
                    Status
                  </th>
                  <th className="text-right text-xs font-medium text-muted-foreground uppercase tracking-wider py-3 px-4">
                    <button
                      onClick={() => toggleSort('amount')}
                      className="flex items-center gap-1 ml-auto hover:text-foreground transition-colors"
                    >
                      Amount
                      <ArrowUpDown className={cn('h-3 w-3', sortKey === 'amount' && 'text-primary')} />
                    </button>
                  </th>
                  <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider py-3 px-4">
                    Agent
                  </th>
                  <th className="text-center text-xs font-medium text-muted-foreground uppercase tracking-wider py-3 px-4">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((booking, i) => (
                  <tr
                    key={booking.id}
                    className="border-b border-border last:border-0 hover:bg-secondary/30 transition-colors animate-fade-in-up opacity-0"
                    style={{ animationDelay: `${0.03 * i}s` }}
                  >
                    <td className="py-3 px-4">
                      <Link
                        to={`/dashboard/bookings/${booking.id}`}
                        className="text-sm font-medium text-foreground hover:text-primary transition-colors"
                      >
                        {booking.clientName}
                      </Link>
                    </td>
                    <td className="py-3 px-4">
                      <div className="text-sm text-foreground">{booking.resortName}</div>
                      <div className="text-xs text-muted-foreground">{booking.roomType}</div>
                    </td>
                    <td className="py-3 px-4 text-sm text-muted-foreground whitespace-nowrap">
                      {formatDate(booking.checkIn)} &ndash; {formatDate(booking.checkOut)}
                    </td>
                    <td className="py-3 px-4">
                      <span className={cn('capitalize text-xs', statusStyles[booking.status])}>
                        {statusLabels[booking.status]}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm font-medium text-foreground text-right whitespace-nowrap">
                      {formatCurrency(booking.totalAmount)}
                    </td>
                    <td className="py-3 px-4 text-sm text-muted-foreground">
                      {booking.agentName}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <Link
                        to={`/dashboard/bookings/${booking.id}`}
                        className="btn-ghost text-xs inline-flex items-center gap-1"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Board / Pipeline View */
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 animate-fade-in">
          {pipelineStatuses.map((status) => {
            const items = filtered.filter((b) => b.status === status)
            return (
              <div key={status} className="space-y-3">
                <div className="flex items-center justify-between px-1">
                  <h3 className="text-sm font-semibold text-foreground capitalize">
                    {statusLabels[status]}
                  </h3>
                  <span className="text-xs text-muted-foreground bg-secondary rounded-full px-2 py-0.5">
                    {items.length}
                  </span>
                </div>
                <div className="space-y-2">
                  {items.map((booking) => (
                    <Link
                      key={booking.id}
                      to={`/dashboard/bookings/${booking.id}`}
                      className="card-interactive p-4 block"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <Users className="h-3.5 w-3.5 text-muted-foreground" />
                        <span className="text-sm font-medium text-foreground truncate">
                          {booking.clientName}
                        </span>
                      </div>
                      <div className="text-xs text-muted-foreground mb-1">{booking.resortName}</div>
                      <div className="text-xs text-muted-foreground mb-2">
                        {formatDate(booking.checkIn)} &ndash; {formatDate(booking.checkOut)}
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t border-border">
                        <span className="text-xs font-medium text-foreground flex items-center gap-1">
                          <DollarSign className="h-3 w-3" />
                          {formatCurrency(booking.totalAmount)}
                        </span>
                        <span className="text-[10px] text-muted-foreground">{booking.agentName.split(' ')[0]}</span>
                      </div>
                    </Link>
                  ))}
                  {items.length === 0 && (
                    <div className="card-base p-4 text-center text-xs text-muted-foreground">
                      No bookings
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
