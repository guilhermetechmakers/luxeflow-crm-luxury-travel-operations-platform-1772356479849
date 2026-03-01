import { Link } from 'react-router-dom'
import {
  AlertTriangle, ArrowDownRight, ArrowRight, ArrowUpRight,
  CalendarCheck, CheckCircle2, CreditCard, LogIn, LogOut,
  Plus, Sparkles, TrendingUp,
} from 'lucide-react'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell,
} from 'recharts'
import {
  kpiMetrics, commandCenterItems, revenueChartData,
  bookingsByStatus, tasks, calendarEvents,
} from '@/data/seed'
import { formatCurrency, formatDateShort, getDaysUntil } from '@/lib/utils'
import type { CommandCenterItem, TaskPriority } from '@/types'

const priorityStyles: Record<TaskPriority, string> = {
  urgent: 'bg-destructive/10 text-destructive border-destructive/20',
  high: 'bg-warning/10 text-warning border-warning/20',
  medium: 'bg-primary/10 text-primary border-primary/20',
  low: 'bg-muted text-muted-foreground border-border',
}

const typeIcons: Record<CommandCenterItem['type'], typeof LogIn> = {
  'check-in': LogIn,
  'check-out': LogOut,
  payment: CreditCard,
  task: CheckCircle2,
  approval: AlertTriangle,
}

export default function DashboardPage() {
  const upcomingTasks = tasks.filter((t) => t.status !== 'done').slice(0, 5)
  const upcomingEvents = calendarEvents.slice(0, 5)

  return (
    <div className="page-container">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="section-title">Dashboard</h1>
          <p className="text-sm text-muted-foreground">Welcome back, Alexandra. Here&apos;s your operations overview.</p>
        </div>
        <div className="flex gap-2">
          <Link to="/dashboard/ai-assistant" className="btn-secondary text-sm">
            <Sparkles className="h-4 w-4" />
            AI Assistant
          </Link>
          <Link to="/dashboard/bookings/new" className="btn-primary text-sm">
            <Plus className="h-4 w-4" />
            New Booking
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiMetrics.map((metric, i) => (
          <div
            key={metric.label}
            className="card-base animate-fade-in-up opacity-0"
            style={{ animationDelay: `${0.1 * i}s` }}
          >
            <div className="flex items-start justify-between mb-3">
              <span className="text-sm text-muted-foreground">{metric.label}</span>
              <div className={`flex items-center gap-0.5 text-xs font-medium ${
                metric.trend === 'up' ? 'text-success' : metric.trend === 'down' ? 'text-destructive' : 'text-muted-foreground'
              }`}>
                {metric.trend === 'up' ? <ArrowUpRight className="h-3 w-3" /> : metric.trend === 'down' ? <ArrowDownRight className="h-3 w-3" /> : null}
                {metric.change > 0 ? '+' : ''}{metric.change}%
              </div>
            </div>
            <div className="font-serif text-2xl font-bold text-foreground">{metric.value}</div>
            <div className="text-xs text-muted-foreground mt-1">{metric.changeLabel}</div>
          </div>
        ))}
      </div>

      {/* Command Center + Revenue Chart */}
      <div className="grid lg:grid-cols-5 gap-6">
        {/* Command Center */}
        <div className="lg:col-span-3 card-base">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-sans text-lg font-semibold text-foreground flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-warning" />
              Command Center
            </h2>
            <span className="badge-warning">7-Day Horizon</span>
          </div>

          <div className="space-y-2">
            {commandCenterItems.slice(0, 6).map((item) => {
              const Icon = typeIcons[item.type]
              const daysUntil = getDaysUntil(item.dueDate)
              return (
                <Link
                  key={item.id}
                  to={`/dashboard/bookings/${item.linkedId}`}
                  className="flex items-center gap-3 p-3 rounded-lg border border-border hover:border-primary/20 hover:bg-primary/5 transition-all duration-200 group"
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${priorityStyles[item.priority]}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-sm text-foreground truncate">{item.title}</div>
                    <div className="text-xs text-muted-foreground truncate">{item.subtitle}</div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className={`text-xs font-medium ${daysUntil <= 0 ? 'text-destructive' : daysUntil <= 2 ? 'text-warning' : 'text-muted-foreground'}`}>
                      {daysUntil <= 0 ? 'Overdue' : daysUntil === 1 ? 'Tomorrow' : `${daysUntil} days`}
                    </div>
                    <div className="text-xs text-muted-foreground">{formatDateShort(item.dueDate)}</div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
                </Link>
              )
            })}
          </div>
        </div>

        {/* Revenue Chart */}
        <div className="lg:col-span-2 card-base">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-sans text-lg font-semibold text-foreground flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              Revenue Trend
            </h2>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueChartData}>
                <defs>
                  <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="rgb(138, 154, 91)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="rgb(138, 154, 91)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#888' }} />
                <YAxis tick={{ fontSize: 12, fill: '#888' }} tickFormatter={(v: number) => `€${v / 1000}k`} />
                <Tooltip
                  contentStyle={{ borderRadius: '8px', border: '1px solid #eee', boxShadow: '0 2px 8px rgba(0,0,0,0.07)' }}
                  formatter={(value: number | undefined) => [formatCurrency(value ?? 0), 'Revenue']}
                />
                <Area type="monotone" dataKey="revenue" stroke="rgb(138, 154, 91)" fill="url(#revenueGradient)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Tasks + Bookings Distribution + Calendar */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Tasks Summary */}
        <div className="card-base">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-sans text-lg font-semibold text-foreground">My Tasks</h2>
            <Link to="/dashboard/tasks" className="text-sm text-primary hover:underline">View all</Link>
          </div>
          <div className="space-y-2">
            {upcomingTasks.map((task) => (
              <div
                key={task.id}
                className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-secondary/50 transition-colors"
              >
                <div className={`w-2 h-2 rounded-full flex-shrink-0 ${
                  task.priority === 'urgent' ? 'bg-destructive' :
                  task.priority === 'high' ? 'bg-warning' :
                  task.priority === 'medium' ? 'bg-primary' : 'bg-muted-foreground'
                }`} />
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-foreground truncate">{task.title}</div>
                  <div className="text-xs text-muted-foreground">{task.assigneeName}</div>
                </div>
                <span className={`badge text-[10px] ${priorityStyles[task.priority]}`}>{task.priority}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Pipeline Distribution */}
        <div className="card-base">
          <h2 className="font-sans text-lg font-semibold text-foreground mb-4">Pipeline Status</h2>
          <div className="h-48 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={bookingsByStatus}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  dataKey="value"
                  paddingAngle={3}
                >
                  {bookingsByStatus.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap gap-3 mt-2 justify-center">
            {bookingsByStatus.map((item) => (
              <div key={item.name} className="flex items-center gap-1.5 text-xs">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-muted-foreground">{item.name} ({item.value})</span>
              </div>
            ))}
          </div>
        </div>

        {/* Mini Calendar */}
        <div className="card-base">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-sans text-lg font-semibold text-foreground">Upcoming Events</h2>
            <Link to="/dashboard/calendar" className="text-sm text-primary hover:underline">Calendar</Link>
          </div>
          <div className="space-y-2">
            {upcomingEvents.map((event) => (
              <div
                key={event.id}
                className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-secondary/50 transition-colors"
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                  event.type === 'check-in' ? 'bg-success/10 text-success' :
                  event.type === 'check-out' ? 'bg-primary/10 text-primary' :
                  'bg-warning/10 text-warning'
                }`}>
                  <CalendarCheck className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-foreground truncate">{event.title}</div>
                  <div className="text-xs text-muted-foreground capitalize">{event.type.replace('-', ' ')}</div>
                </div>
                <span className="text-xs text-muted-foreground">{formatDateShort(event.date)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card-base">
        <h2 className="font-sans text-lg font-semibold text-foreground mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { to: '/dashboard/clients', label: 'New Client', icon: Plus, color: 'bg-primary/10 text-primary' },
            { to: '/dashboard/bookings/new', label: 'New Booking', icon: CalendarCheck, color: 'bg-gold/10 text-gold' },
            { to: '/dashboard/resorts', label: 'Search Resorts', icon: Sparkles, color: 'bg-success/10 text-success' },
            { to: '/dashboard/ai-assistant', label: 'AI Draft', icon: Sparkles, color: 'bg-primary/10 text-primary' },
          ].map((action) => (
            <Link
              key={action.label}
              to={action.to}
              className="flex items-center gap-3 p-4 rounded-lg border border-border hover:border-primary/20 hover:bg-primary/5 transition-all duration-200"
            >
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${action.color}`}>
                <action.icon className="h-5 w-5" />
              </div>
              <span className="text-sm font-medium text-foreground">{action.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
