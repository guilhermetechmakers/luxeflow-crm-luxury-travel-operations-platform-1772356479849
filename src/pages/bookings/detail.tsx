import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft, Calendar, CheckCircle2, Circle, Clock, CreditCard,
  DollarSign, FileText, MapPin, MessageSquare, Send, Star, User, Users,
} from 'lucide-react'
import { bookings, paymentSchedules, users, resorts } from '@/data/seed'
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

const stages: BookingStatus[] = ['quote', 'confirmed', 'pre-arrival', 'in-stay', 'post-stay']

const tabs = ['Overview', 'Itinerary', 'Payments', 'Documents', 'Notes'] as const
type Tab = typeof tabs[number]

const paymentStatusStyles: Record<string, string> = {
  paid: 'badge badge-success',
  pending: 'badge badge-warning',
  overdue: 'badge badge-destructive',
}

export default function BookingDetailPage() {
  const { id } = useParams()
  const booking = bookings.find((b) => b.id === id)
  const [activeTab, setActiveTab] = useState<Tab>('Overview')

  if (!booking) {
    return (
      <div className="page-container">
        <div className="card-base py-16 text-center">
          <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="font-sans text-lg font-semibold mb-2">Booking Not Found</h3>
          <p className="text-muted-foreground mb-4">The booking you are looking for does not exist.</p>
          <Link to="/dashboard/bookings" className="btn-primary text-sm">Back to Bookings</Link>
        </div>
      </div>
    )
  }

  const bookingPayments = paymentSchedules.filter((ps) => ps.bookingId === booking.id)
  const agent = users.find((u) => u.id === booking.agentId)
  const resort = resorts.find((r) => r.id === booking.resortId)
  const stageIndex = stages.indexOf(booking.status)
  const paymentProgress = booking.totalAmount > 0
    ? Math.round((booking.paidAmount / booking.totalAmount) * 100)
    : 0

  return (
    <div className="page-container">
      {/* Back nav */}
      <Link
        to="/dashboard/bookings"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors mb-4"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Bookings
      </Link>

      {/* Summary Header */}
      <div className="card-base p-6 animate-fade-in">
        <div className="flex flex-col lg:flex-row lg:items-start gap-6">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              <h1 className="font-serif text-2xl font-bold text-foreground">{booking.clientName}</h1>
              <span className={cn('capitalize text-xs', statusStyles[booking.status])}>
                {statusLabels[booking.status]}
              </span>
            </div>
            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4" />
                {booking.resortName}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4" />
                {formatDate(booking.checkIn)} &ndash; {formatDate(booking.checkOut)}
              </span>
              <span className="flex items-center gap-1.5">
                <Star className="h-4 w-4" />
                {booking.roomType}
              </span>
              <span className="flex items-center gap-1.5">
                <Users className="h-4 w-4" />
                {booking.guests} guest{booking.guests !== 1 ? 's' : ''}
              </span>
            </div>
          </div>
          <div className="flex gap-2 flex-shrink-0">
            <button className="btn-secondary text-sm">
              <Send className="h-4 w-4" />
              Send Proposal
            </button>
            <button className="btn-primary text-sm">
              <FileText className="h-4 w-4" />
              Generate Invoice
            </button>
            <button className="btn-ghost text-sm">
              <CheckCircle2 className="h-4 w-4" />
              Request Approval
            </button>
          </div>
        </div>

        {/* Status Timeline */}
        <div className="mt-6 pt-6 border-t border-border">
          <div className="flex items-center justify-between">
            {stages.map((stage, i) => {
              const isActive = i === stageIndex
              const isCompleted = i < stageIndex
              return (
                <div key={stage} className="flex-1 flex items-center">
                  <div className="flex flex-col items-center flex-1">
                    <div
                      className={cn(
                        'w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold transition-all',
                        isCompleted
                          ? 'bg-primary text-primary-foreground'
                          : isActive
                            ? 'bg-gold text-white ring-4 ring-gold/20'
                            : 'bg-secondary text-muted-foreground'
                      )}
                    >
                      {isCompleted ? (
                        <CheckCircle2 className="h-4 w-4" />
                      ) : (
                        <Circle className="h-4 w-4" />
                      )}
                    </div>
                    <span
                      className={cn(
                        'text-[10px] mt-1.5 font-medium capitalize whitespace-nowrap',
                        isActive ? 'text-gold' : isCompleted ? 'text-primary' : 'text-muted-foreground'
                      )}
                    >
                      {statusLabels[stage]}
                    </span>
                  </div>
                  {i < stages.length - 1 && (
                    <div
                      className={cn(
                        'h-0.5 flex-1 mx-1 rounded-full',
                        i < stageIndex ? 'bg-primary' : 'bg-border'
                      )}
                    />
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-border">
        <div className="flex gap-0 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                'px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap',
                activeTab === tab
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted-foreground hover:text-foreground hover:border-border'
              )}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="animate-fade-in">
        {activeTab === 'Overview' && (
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Key Details */}
            <div className="card-base">
              <h3 className="font-sans font-semibold text-foreground mb-4 flex items-center gap-2">
                <User className="h-4 w-4 text-primary" />
                Booking Details
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-sm text-muted-foreground">Booking ID</span>
                  <span className="text-sm font-medium text-foreground uppercase">{booking.id}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-sm text-muted-foreground">Agent</span>
                  <span className="text-sm font-medium text-foreground">{agent?.name ?? booking.agentName}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-sm text-muted-foreground">Resort</span>
                  <Link to={`/dashboard/resorts/${booking.resortId}`} className="text-sm font-medium text-primary hover:underline">
                    {booking.resortName}
                  </Link>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-sm text-muted-foreground">Room Type</span>
                  <span className="text-sm font-medium text-foreground">{booking.roomType}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-sm text-muted-foreground">Created</span>
                  <span className="text-sm font-medium text-foreground">{formatDate(booking.createdAt)}</span>
                </div>
                {resort && (
                  <div className="flex justify-between py-2">
                    <span className="text-sm text-muted-foreground">Transfer</span>
                    <span className="text-sm font-medium text-foreground">{resort.transferTime}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Commission & Payment */}
            <div className="card-base">
              <h3 className="font-sans font-semibold text-foreground mb-4 flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-primary" />
                Financial Summary
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-sm text-muted-foreground">Total Amount</span>
                  <span className="text-sm font-bold text-foreground">{formatCurrency(booking.totalAmount)}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-sm text-muted-foreground">Paid Amount</span>
                  <span className="text-sm font-medium text-success">{formatCurrency(booking.paidAmount)}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-sm text-muted-foreground">Outstanding</span>
                  <span className={cn(
                    'text-sm font-medium',
                    booking.totalAmount - booking.paidAmount > 0 ? 'text-destructive' : 'text-success'
                  )}>
                    {formatCurrency(booking.totalAmount - booking.paidAmount)}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-sm text-muted-foreground">Commission Rate</span>
                  <span className="text-sm font-medium text-foreground">{booking.commissionRate}%</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-sm text-muted-foreground">Commission Amount</span>
                  <span className="text-sm font-medium text-gold">{formatCurrency(booking.commission)}</span>
                </div>
              </div>

              {/* Payment Progress */}
              <div className="mt-4 pt-4 border-t border-border">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Payment Progress</span>
                  <span className="text-sm font-medium text-foreground">{paymentProgress}%</span>
                </div>
                <div className="w-full h-2.5 bg-secondary rounded-full overflow-hidden">
                  <div
                    className={cn(
                      'h-full rounded-full transition-all duration-500',
                      paymentProgress === 100 ? 'bg-success' : paymentProgress >= 50 ? 'bg-primary' : 'bg-warning'
                    )}
                    style={{ width: `${paymentProgress}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Itinerary' && (
          <div className="card-base py-16 text-center">
            <Clock className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-sans text-lg font-semibold text-foreground mb-2">No Itinerary Yet</h3>
            <p className="text-muted-foreground mb-4">
              Create a detailed itinerary for this booking.
            </p>
            <button className="btn-primary text-sm">Create Itinerary</button>
          </div>
        )}

        {activeTab === 'Payments' && (
          <div className="card-base">
            <h3 className="font-sans font-semibold text-foreground mb-4 flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-primary" />
              Payment Schedule
            </h3>
            {bookingPayments.length === 0 ? (
              <div className="py-12 text-center">
                <CreditCard className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
                <p className="text-muted-foreground mb-4">No payment schedule configured for this booking.</p>
                <button className="btn-primary text-sm">Add Payment Schedule</button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider py-3 px-4">
                        ID
                      </th>
                      <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider py-3 px-4">
                        Due Date
                      </th>
                      <th className="text-right text-xs font-medium text-muted-foreground uppercase tracking-wider py-3 px-4">
                        Amount
                      </th>
                      <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider py-3 px-4">
                        Status
                      </th>
                      <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider py-3 px-4">
                        Paid At
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookingPayments.map((ps) => (
                      <tr key={ps.id} className="border-b border-border last:border-0 hover:bg-secondary/30 transition-colors">
                        <td className="py-3 px-4 text-sm font-medium text-foreground uppercase">{ps.id}</td>
                        <td className="py-3 px-4 text-sm text-muted-foreground">{formatDate(ps.dueDate)}</td>
                        <td className="py-3 px-4 text-sm font-medium text-foreground text-right">
                          {formatCurrency(ps.amount)}
                        </td>
                        <td className="py-3 px-4">
                          <span className={cn('capitalize text-xs', paymentStatusStyles[ps.status])}>
                            {ps.status}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-sm text-muted-foreground">
                          {ps.paidAt ? formatDate(ps.paidAt) : '\u2014'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {activeTab === 'Documents' && (
          <div className="card-base py-16 text-center">
            <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-sans text-lg font-semibold text-foreground mb-2">No Documents</h3>
            <p className="text-muted-foreground mb-4">
              Upload contracts, invoices, and travel documents.
            </p>
            <button className="btn-primary text-sm">Upload Document</button>
          </div>
        )}

        {activeTab === 'Notes' && (
          <div className="card-base py-16 text-center">
            <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-sans text-lg font-semibold text-foreground mb-2">No Notes</h3>
            <p className="text-muted-foreground mb-4">
              Add internal notes and updates about this booking.
            </p>
            <button className="btn-primary text-sm">Add Note</button>
          </div>
        )}
      </div>
    </div>
  )
}
