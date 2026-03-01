import { useState } from 'react'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer,
} from 'recharts'
import {
  ArrowDownRight, ArrowUpRight, BarChart3, Calendar,
  DollarSign, Download, Percent, TrendingUp, Users,
} from 'lucide-react'
import { bookings, revenueChartData, users } from '@/data/seed'
import { cn, formatCurrency } from '@/lib/utils'

type DateRange = 'this-month' | 'last-month' | 'last-3-months' | 'custom'

interface AgentPerformance {
  id: string
  name: string
  bookingsCount: number
  totalRevenue: number
  commissionEarned: number
}

function getAgentPerformance(): AgentPerformance[] {
  const agentMap = new Map<string, AgentPerformance>()

  for (const booking of bookings) {
    const existing = agentMap.get(booking.agentId)
    if (existing) {
      existing.bookingsCount += 1
      existing.totalRevenue += booking.totalAmount
      existing.commissionEarned += booking.commission
    } else {
      agentMap.set(booking.agentId, {
        id: booking.agentId,
        name: booking.agentName,
        bookingsCount: 1,
        totalRevenue: booking.totalAmount,
        commissionEarned: booking.commission,
      })
    }
  }

  return Array.from(agentMap.values()).sort((a, b) => b.totalRevenue - a.totalRevenue)
}

const pipelineData = [
  { label: 'Quote', count: bookings.filter((b) => b.status === 'quote').length, color: 'bg-muted-foreground/20' },
  { label: 'Confirmed', count: bookings.filter((b) => b.status === 'confirmed').length, color: 'bg-primary/60' },
  { label: 'Pre-Arrival', count: bookings.filter((b) => b.status === 'pre-arrival').length, color: 'bg-gold/60' },
  { label: 'In-Stay', count: bookings.filter((b) => b.status === 'in-stay').length, color: 'bg-success/60' },
  { label: 'Post-Stay', count: bookings.filter((b) => b.status === 'post-stay').length, color: 'bg-muted-foreground/40' },
]

const maxPipelineCount = Math.max(...pipelineData.map((d) => d.count), 1)

export default function ReportsPage() {
  const [dateRange, setDateRange] = useState<DateRange>('this-month')

  const agentPerformance = getAgentPerformance()

  const totalRevenue = bookings.reduce((sum, b) => sum + b.totalAmount, 0)
  const totalBookings = bookings.length
  const avgCommissionRate = bookings.reduce((sum, b) => sum + b.commissionRate, 0) / totalBookings
  const pipelineValue = bookings
    .filter((b) => b.status === 'quote' || b.status === 'confirmed')
    .reduce((sum, b) => sum + b.totalAmount, 0)

  const kpis = [
    {
      label: 'Total Revenue',
      value: formatCurrency(totalRevenue),
      change: 12.5,
      trend: 'up' as const,
      icon: DollarSign,
    },
    {
      label: 'Total Bookings',
      value: totalBookings,
      change: 3,
      trend: 'up' as const,
      icon: BarChart3,
    },
    {
      label: 'Avg Commission Rate',
      value: `${avgCommissionRate.toFixed(1)}%`,
      change: 0.5,
      trend: 'up' as const,
      icon: Percent,
    },
    {
      label: 'Pipeline Value',
      value: formatCurrency(pipelineValue),
      change: -8.2,
      trend: 'down' as const,
      icon: TrendingUp,
    },
  ]

  const handleExport = () => {
    const csvHeader = 'Agent,Bookings,Revenue,Commission\n'
    const csvRows = agentPerformance
      .map((a) => `${a.name},${a.bookingsCount},${a.totalRevenue},${a.commissionEarned}`)
      .join('\n')
    const blob = new Blob([csvHeader + csvRows], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'luxeflow-report.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="page-container">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="section-title">Reporting &amp; Performance</h1>
          <p className="text-sm text-muted-foreground">
            Track revenue, agent performance, and pipeline metrics.
          </p>
        </div>
        <div className="flex gap-2">
          <button onClick={handleExport} className="btn-secondary text-sm">
            <Download className="h-4 w-4" />
            Export CSV
          </button>
        </div>
      </div>

      {/* Date Range Selector */}
      <div className="flex items-center gap-2 animate-fade-in">
        <Calendar className="h-4 w-4 text-muted-foreground" />
        <span className="text-sm text-muted-foreground mr-1">Period:</span>
        {(
          [
            { key: 'this-month', label: 'This Month' },
            { key: 'last-month', label: 'Last Month' },
            { key: 'last-3-months', label: 'Last 3 Months' },
            { key: 'custom', label: 'Custom' },
          ] as const
        ).map((option) => (
          <button
            key={option.key}
            onClick={() => setDateRange(option.key)}
            className={cn(
              'rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200',
              dateRange === option.key
                ? 'bg-primary text-primary-foreground'
                : 'bg-secondary text-foreground hover:bg-muted'
            )}
          >
            {option.label}
          </button>
        ))}
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, i) => {
          const Icon = kpi.icon
          return (
            <div
              key={kpi.label}
              className="card-base animate-fade-in-up opacity-0"
              style={{ animationDelay: `${0.1 * i}s` }}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <div
                  className={cn(
                    'flex items-center gap-0.5 text-xs font-medium',
                    kpi.trend === 'up' ? 'text-success' : 'text-destructive'
                  )}
                >
                  {kpi.trend === 'up' ? (
                    <ArrowUpRight className="h-3 w-3" />
                  ) : (
                    <ArrowDownRight className="h-3 w-3" />
                  )}
                  {kpi.change > 0 ? '+' : ''}
                  {kpi.change}%
                </div>
              </div>
              <span className="text-sm text-muted-foreground">{kpi.label}</span>
              <div className="font-serif text-2xl font-bold text-foreground mt-1">
                {kpi.value}
              </div>
            </div>
          )
        })}
      </div>

      {/* Revenue Chart */}
      <div className="card-base animate-fade-in">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-sans text-lg font-semibold text-foreground flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            Revenue Trend
          </h2>
        </div>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={revenueChartData}>
              <defs>
                <linearGradient id="reportRevenueGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="rgb(138, 154, 91)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="rgb(138, 154, 91)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#888' }} />
              <YAxis
                tick={{ fontSize: 12, fill: '#888' }}
                tickFormatter={(v: number) => `\u20AC${v / 1000}k`}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: '8px',
                  border: '1px solid #eee',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.07)',
                }}
                formatter={(value: number | undefined) => [formatCurrency(value ?? 0), 'Revenue']}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="rgb(138, 154, 91)"
                fill="url(#reportRevenueGradient)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Agent Performance + Pipeline */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Agent Performance Table */}
        <div className="lg:col-span-2 card-base animate-fade-in">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-sans text-lg font-semibold text-foreground flex items-center gap-2">
              <Users className="h-5 w-5 text-primary" />
              Agent Performance
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider pb-3 pr-4">
                    Agent
                  </th>
                  <th className="text-right text-xs font-medium text-muted-foreground uppercase tracking-wider pb-3 px-4">
                    Bookings
                  </th>
                  <th className="text-right text-xs font-medium text-muted-foreground uppercase tracking-wider pb-3 px-4">
                    Revenue
                  </th>
                  <th className="text-right text-xs font-medium text-muted-foreground uppercase tracking-wider pb-3 pl-4">
                    Commission
                  </th>
                </tr>
              </thead>
              <tbody>
                {agentPerformance.map((agent) => {
                  const user = users.find((u) => u.id === agent.id)
                  return (
                    <tr
                      key={agent.id}
                      className="border-b border-border last:border-0 hover:bg-secondary/50 transition-colors"
                    >
                      <td className="py-3 pr-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                            <span className="text-xs font-semibold text-primary">
                              {agent.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                            </span>
                          </div>
                          <div>
                            <div className="text-sm font-medium text-foreground">{agent.name}</div>
                            <div className="text-xs text-muted-foreground">{user?.email ?? ''}</div>
                          </div>
                        </div>
                      </td>
                      <td className="text-right py-3 px-4 text-sm text-foreground font-medium">
                        {agent.bookingsCount}
                      </td>
                      <td className="text-right py-3 px-4 text-sm text-foreground font-medium">
                        {formatCurrency(agent.totalRevenue)}
                      </td>
                      <td className="text-right py-3 pl-4 text-sm text-gold font-medium">
                        {formatCurrency(agent.commissionEarned)}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pipeline Funnel */}
        <div className="card-base animate-fade-in">
          <h2 className="font-sans text-lg font-semibold text-foreground mb-4">
            Pipeline Funnel
          </h2>
          <div className="space-y-4">
            {pipelineData.map((stage) => (
              <div key={stage.label}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm text-foreground font-medium">{stage.label}</span>
                  <span className="text-sm text-muted-foreground">{stage.count}</span>
                </div>
                <div className="w-full h-6 bg-secondary rounded-lg overflow-hidden">
                  <div
                    className={cn('h-full rounded-lg transition-all duration-500', stage.color)}
                    style={{
                      width: `${Math.max((stage.count / maxPipelineCount) * 100, 8)}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
