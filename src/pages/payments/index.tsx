import { useState } from 'react'
import {
  ArrowDownRight, ArrowUpRight, ChevronDown,
  CreditCard, DollarSign, Download, Search,
} from 'lucide-react'
import { transactions } from '@/data/seed'
import { cn, formatCurrency, formatDate } from '@/lib/utils'
import type { Transaction } from '@/types'

type TypeFilter = 'all' | Transaction['type']
type StatusFilter = 'all' | Transaction['status']

const typeStyles: Record<Transaction['type'], string> = {
  payment: 'bg-success/10 text-success border-success/20',
  refund: 'bg-destructive/10 text-destructive border-destructive/20',
  commission: 'bg-gold/10 text-gold border-gold/20',
}

const statusStyles: Record<Transaction['status'], string> = {
  completed: 'bg-success/10 text-success border-success/20',
  pending: 'bg-warning/10 text-warning border-warning/20',
  failed: 'bg-destructive/10 text-destructive border-destructive/20',
}

export default function PaymentsPage() {
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [search, setSearch] = useState('')

  const filtered = transactions.filter((tx) => {
    const matchesType = typeFilter === 'all' || tx.type === typeFilter
    const matchesStatus = statusFilter === 'all' || tx.status === statusFilter
    const matchesSearch =
      search === '' ||
      tx.clientName.toLowerCase().includes(search.toLowerCase()) ||
      tx.bookingId.toLowerCase().includes(search.toLowerCase())
    return matchesType && matchesStatus && matchesSearch
  })

  const totalReceived = transactions
    .filter((tx) => tx.type === 'payment' && tx.status === 'completed')
    .reduce((sum, tx) => sum + tx.amount, 0)

  const totalPending = transactions
    .filter((tx) => tx.status === 'pending')
    .reduce((sum, tx) => sum + tx.amount, 0)

  const totalCommissions = transactions
    .filter((tx) => tx.type === 'commission')
    .reduce((sum, tx) => sum + tx.amount, 0)

  const handleExport = () => {
    const csvHeader = 'Date,Client,Booking,Amount,Type,Status,Method\n'
    const csvRows = filtered
      .map(
        (tx) =>
          `${tx.date},${tx.clientName},${tx.bookingId},${tx.amount},${tx.type},${tx.status},${tx.method}`
      )
      .join('\n')
    const blob = new Blob([csvHeader + csvRows], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'luxeflow-transactions.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="page-container">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="section-title">Payments &amp; Transactions</h1>
          <p className="text-sm text-muted-foreground">
            Track all payments, refunds, and commissions.
          </p>
        </div>
        <button onClick={handleExport} className="btn-secondary text-sm">
          <Download className="h-4 w-4" />
          Export CSV
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          {
            label: 'Total Received',
            value: formatCurrency(totalReceived),
            icon: DollarSign,
            color: 'text-success',
            bg: 'bg-success/10',
            trend: 'up' as const,
            change: 15.3,
          },
          {
            label: 'Pending',
            value: formatCurrency(totalPending),
            icon: CreditCard,
            color: 'text-warning',
            bg: 'bg-warning/10',
            trend: 'down' as const,
            change: -5.2,
          },
          {
            label: 'Commissions Due',
            value: formatCurrency(totalCommissions),
            icon: ArrowUpRight,
            color: 'text-gold',
            bg: 'bg-gold/10',
            trend: 'up' as const,
            change: 8.1,
          },
        ].map((card, i) => {
          const Icon = card.icon
          return (
            <div
              key={card.label}
              className="card-base animate-fade-in-up opacity-0"
              style={{ animationDelay: `${0.1 * i}s` }}
            >
              <div className="flex items-start justify-between mb-3">
                <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center', card.bg)}>
                  <Icon className={cn('h-5 w-5', card.color)} />
                </div>
                <div
                  className={cn(
                    'flex items-center gap-0.5 text-xs font-medium',
                    card.trend === 'up' ? 'text-success' : 'text-destructive'
                  )}
                >
                  {card.trend === 'up' ? (
                    <ArrowUpRight className="h-3 w-3" />
                  ) : (
                    <ArrowDownRight className="h-3 w-3" />
                  )}
                  {card.change > 0 ? '+' : ''}
                  {card.change}%
                </div>
              </div>
              <span className="text-sm text-muted-foreground">{card.label}</span>
              <div className="font-serif text-2xl font-bold text-foreground mt-1">{card.value}</div>
            </div>
          )
        })}
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-3 animate-fade-in">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search by client or booking..."
            className="input-base pl-10"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value as TypeFilter)}
              className="input-base pr-8 appearance-none cursor-pointer"
            >
              <option value="all">All Types</option>
              <option value="payment">Payment</option>
              <option value="refund">Refund</option>
              <option value="commission">Commission</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
          </div>
          <div className="relative">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
              className="input-base pr-8 appearance-none cursor-pointer"
            >
              <option value="all">All Statuses</option>
              <option value="completed">Completed</option>
              <option value="pending">Pending</option>
              <option value="failed">Failed</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Transaction Table */}
      {filtered.length === 0 ? (
        <div className="card-base py-16 text-center">
          <CreditCard className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="font-sans text-lg font-semibold text-foreground mb-2">
            No transactions found
          </h3>
          <p className="text-muted-foreground">Try adjusting your filters.</p>
        </div>
      ) : (
        <div className="card-base overflow-hidden p-0 animate-fade-in">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-secondary/30">
                  <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider p-4">
                    Date
                  </th>
                  <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider p-4">
                    Client
                  </th>
                  <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider p-4">
                    Booking
                  </th>
                  <th className="text-right text-xs font-medium text-muted-foreground uppercase tracking-wider p-4">
                    Amount
                  </th>
                  <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider p-4">
                    Type
                  </th>
                  <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider p-4">
                    Status
                  </th>
                  <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider p-4">
                    Method
                  </th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((tx) => (
                  <tr
                    key={tx.id}
                    className="border-b border-border last:border-0 hover:bg-secondary/50 transition-colors"
                  >
                    <td className="p-4 text-sm text-foreground">{formatDate(tx.date)}</td>
                    <td className="p-4 text-sm font-medium text-foreground">{tx.clientName}</td>
                    <td className="p-4 text-sm text-muted-foreground font-mono">{tx.bookingId}</td>
                    <td className="p-4 text-sm font-medium text-foreground text-right">
                      {formatCurrency(tx.amount)}
                    </td>
                    <td className="p-4">
                      <span className={cn('badge text-xs capitalize', typeStyles[tx.type])}>
                        {tx.type}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className={cn('badge text-xs capitalize', statusStyles[tx.status])}>
                        {tx.status}
                      </span>
                    </td>
                    <td className="p-4 text-sm text-muted-foreground">{tx.method}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
