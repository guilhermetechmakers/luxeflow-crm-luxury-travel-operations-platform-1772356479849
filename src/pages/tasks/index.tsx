import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  CalendarDays, ChevronDown, Filter, GripVertical, KanbanSquare,
  List, Plus, Search, User,
} from 'lucide-react'
import { tasks, bookings, clients } from '@/data/seed'
import { cn, formatDateShort, truncate } from '@/lib/utils'
import type { TaskPriority, TaskStatus } from '@/types'

type ViewMode = 'kanban' | 'list'

const priorityStyles: Record<TaskPriority, string> = {
  urgent: 'bg-destructive/10 text-destructive border-destructive/20',
  high: 'bg-warning/10 text-warning border-warning/20',
  medium: 'bg-primary/10 text-primary border-primary/20',
  low: 'bg-muted text-muted-foreground border-border',
}

const priorityDotColors: Record<TaskPriority, string> = {
  urgent: 'bg-destructive',
  high: 'bg-warning',
  medium: 'bg-primary',
  low: 'bg-muted-foreground',
}

const statusLabels: Record<TaskStatus, string> = {
  todo: 'Todo',
  'in-progress': 'In Progress',
  done: 'Done',
}

const statusColumnStyles: Record<TaskStatus, string> = {
  todo: 'border-t-muted-foreground',
  'in-progress': 'border-t-warning',
  done: 'border-t-success',
}

const columns: TaskStatus[] = ['todo', 'in-progress', 'done']

export default function TasksPage() {
  const [view, setView] = useState<ViewMode>('kanban')
  const [search, setSearch] = useState('')
  const [priorityFilter, setPriorityFilter] = useState<TaskPriority | 'all'>('all')
  const [assigneeFilter, setAssigneeFilter] = useState<string>('all')

  const assignees = useMemo(() => {
    const unique = new Map<string, string>()
    tasks.forEach((t) => unique.set(t.assigneeId, t.assigneeName))
    return Array.from(unique, ([id, name]) => ({ id, name }))
  }, [])

  const filtered = useMemo(() => {
    return tasks.filter((t) => {
      const matchesSearch =
        t.title.toLowerCase().includes(search.toLowerCase()) ||
        (t.description?.toLowerCase().includes(search.toLowerCase()) ?? false)
      const matchesPriority = priorityFilter === 'all' || t.priority === priorityFilter
      const matchesAssignee = assigneeFilter === 'all' || t.assigneeId === assigneeFilter
      return matchesSearch && matchesPriority && matchesAssignee
    })
  }, [search, priorityFilter, assigneeFilter])

  const grouped = useMemo(() => {
    const map: Record<TaskStatus, typeof filtered> = {
      todo: [],
      'in-progress': [],
      done: [],
    }
    filtered.forEach((t) => map[t.status].push(t))
    return map
  }, [filtered])

  const getBookingRef = (bookingId?: string) => {
    if (!bookingId) return null
    return bookings.find((b) => b.id === bookingId) ?? null
  }

  const getClientRef = (clientId?: string) => {
    if (!clientId) return null
    return clients.find((c) => c.id === clientId) ?? null
  }

  return (
    <div className="page-container">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="section-title">Tasks</h1>
          <p className="text-sm text-muted-foreground">
            {tasks.length} total tasks &middot; {tasks.filter((t) => t.status !== 'done').length} active
          </p>
        </div>
        <div className="flex items-center gap-2">
          {/* View Toggle */}
          <div className="flex items-center rounded-lg border border-border bg-card overflow-hidden">
            <button
              onClick={() => setView('kanban')}
              className={cn(
                'flex items-center gap-1.5 px-3 py-2 text-sm font-medium transition-colors',
                view === 'kanban'
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
              )}
            >
              <KanbanSquare className="h-4 w-4" />
              Board
            </button>
            <button
              onClick={() => setView('list')}
              className={cn(
                'flex items-center gap-1.5 px-3 py-2 text-sm font-medium transition-colors',
                view === 'list'
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
              )}
            >
              <List className="h-4 w-4" />
              List
            </button>
          </div>
          <button className="btn-primary text-sm">
            <Plus className="h-4 w-4" />
            New Task
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search tasks..."
            className="input-base pl-10"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value as TaskPriority | 'all')}
              className="input-base pr-8 appearance-none cursor-pointer"
            >
              <option value="all">All Priorities</option>
              <option value="urgent">Urgent</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
          </div>
          <div className="relative">
            <select
              value={assigneeFilter}
              onChange={(e) => setAssigneeFilter(e.target.value)}
              className="input-base pr-8 appearance-none cursor-pointer"
            >
              <option value="all">All Assignees</option>
              {assignees.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Kanban View */}
      {view === 'kanban' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-fade-in">
          {columns.map((status) => (
            <div key={status} className="flex flex-col">
              {/* Column Header */}
              <div
                className={cn(
                  'card-base border-t-4 rounded-t-lg mb-3',
                  statusColumnStyles[status]
                )}
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-sans text-sm font-semibold text-foreground">
                    {statusLabels[status]}
                  </h3>
                  <span className="badge bg-secondary text-muted-foreground">
                    {grouped[status].length}
                  </span>
                </div>
              </div>

              {/* Cards */}
              <div className="space-y-3 flex-1">
                {grouped[status].length === 0 ? (
                  <div className="card-base py-8 text-center text-sm text-muted-foreground border-dashed">
                    No tasks
                  </div>
                ) : (
                  grouped[status].map((task, i) => {
                    const booking = getBookingRef(task.bookingId)
                    const client = getClientRef(task.clientId)
                    return (
                      <div
                        key={task.id}
                        className="card-interactive p-4 animate-fade-in-up opacity-0"
                        style={{ animationDelay: `${0.05 * i}s` }}
                      >
                        {/* Drag Handle + Priority */}
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-1.5">
                            <GripVertical className="h-4 w-4 text-muted-foreground/50 cursor-grab" />
                            <span className={cn('badge text-[10px] capitalize', priorityStyles[task.priority])}>
                              {task.priority}
                            </span>
                          </div>
                          {task.dueDate && (
                            <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                              <CalendarDays className="h-3 w-3" />
                              {formatDateShort(task.dueDate)}
                            </span>
                          )}
                        </div>

                        {/* Title */}
                        <h4 className="font-sans text-sm font-semibold text-foreground mb-1">
                          {task.title}
                        </h4>

                        {/* Description */}
                        {task.description && (
                          <p className="text-xs text-muted-foreground mb-3 leading-relaxed">
                            {truncate(task.description, 80)}
                          </p>
                        )}

                        {/* Footer: Assignee + Refs */}
                        <div className="flex items-center justify-between pt-2 border-t border-border">
                          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                            <User className="h-3 w-3" />
                            {task.assigneeName}
                          </div>
                          <div className="flex gap-1">
                            {booking && (
                              <Link
                                to={`/dashboard/bookings/${booking.id}`}
                                className="rounded-full bg-primary/10 text-primary px-2 py-0.5 text-[10px] font-medium hover:bg-primary/20 transition-colors"
                                onClick={(e) => e.stopPropagation()}
                              >
                                {booking.resortName}
                              </Link>
                            )}
                            {client && (
                              <Link
                                to={`/dashboard/clients/${client.id}`}
                                className="rounded-full bg-gold/10 text-gold px-2 py-0.5 text-[10px] font-medium hover:bg-gold/20 transition-colors"
                                onClick={(e) => e.stopPropagation()}
                              >
                                {client.name.split(' ')[0]}
                              </Link>
                            )}
                          </div>
                        </div>
                      </div>
                    )
                  })
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* List View */}
      {view === 'list' && (
        <div className="card-base overflow-hidden p-0 animate-fade-in">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-secondary/50">
                  <th className="text-left px-4 py-3 font-sans font-semibold text-muted-foreground">Title</th>
                  <th className="text-left px-4 py-3 font-sans font-semibold text-muted-foreground">Priority</th>
                  <th className="text-left px-4 py-3 font-sans font-semibold text-muted-foreground">Assignee</th>
                  <th className="text-left px-4 py-3 font-sans font-semibold text-muted-foreground">Due Date</th>
                  <th className="text-left px-4 py-3 font-sans font-semibold text-muted-foreground">Status</th>
                  <th className="text-left px-4 py-3 font-sans font-semibold text-muted-foreground">Booking</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-12 text-center text-muted-foreground">
                      <Filter className="h-8 w-8 mx-auto mb-2 text-muted-foreground/50" />
                      No tasks match your filters.
                    </td>
                  </tr>
                ) : (
                  filtered.map((task, i) => {
                    const booking = getBookingRef(task.bookingId)
                    return (
                      <tr
                        key={task.id}
                        className="border-b border-border last:border-0 hover:bg-secondary/30 transition-colors animate-fade-in-up opacity-0"
                        style={{ animationDelay: `${0.03 * i}s` }}
                      >
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div className={cn('w-2 h-2 rounded-full flex-shrink-0', priorityDotColors[task.priority])} />
                            <span className="font-medium text-foreground">{task.title}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <span className={cn('badge text-[10px] capitalize', priorityStyles[task.priority])}>
                            {task.priority}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span className="text-muted-foreground">{task.assigneeName}</span>
                        </td>
                        <td className="px-4 py-3">
                          <span className="text-muted-foreground">{formatDateShort(task.dueDate)}</span>
                        </td>
                        <td className="px-4 py-3">
                          <span className={cn(
                            'badge text-[10px] capitalize',
                            task.status === 'done'
                              ? 'bg-success/10 text-success border-success/20'
                              : task.status === 'in-progress'
                              ? 'bg-warning/10 text-warning border-warning/20'
                              : 'bg-secondary text-muted-foreground'
                          )}>
                            {statusLabels[task.status]}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          {booking ? (
                            <Link
                              to={`/dashboard/bookings/${booking.id}`}
                              className="rounded-full bg-primary/10 text-primary px-2.5 py-0.5 text-[10px] font-medium hover:bg-primary/20 transition-colors"
                            >
                              {booking.resortName}
                            </Link>
                          ) : (
                            <span className="text-muted-foreground text-xs">&mdash;</span>
                          )}
                        </td>
                      </tr>
                    )
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
