import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft, Calendar, CreditCard, Edit, FileText, Globe,
  Heart, Mail, MapPin, Phone, Star, User,
} from 'lucide-react'
import { clients, bookings } from '@/data/seed'
import { cn, formatCurrency, formatDate, getInitials } from '@/lib/utils'
import type { ClientTier } from '@/types'

const tierStyles: Record<ClientTier, string> = {
  vip: 'bg-gold/10 text-gold',
  premium: 'bg-primary/10 text-primary',
  standard: 'bg-muted text-muted-foreground',
}

const tabs = ['Overview', 'Bookings', 'Documents', 'Preferences', 'Communication', 'Billing'] as const
type Tab = typeof tabs[number]

export default function ClientDetailPage() {
  const { id } = useParams()
  const client = clients.find((c) => c.id === id)
  const [activeTab, setActiveTab] = useState<Tab>('Overview')

  if (!client) {
    return (
      <div className="page-container">
        <div className="card-base py-16 text-center">
          <User className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="font-sans text-lg font-semibold mb-2">Client Not Found</h3>
          <Link to="/dashboard/clients" className="btn-primary text-sm mt-4">Back to Clients</Link>
        </div>
      </div>
    )
  }

  const clientBookings = bookings.filter((b) => b.clientId === client.id)

  return (
    <div className="page-container">
      {/* Back nav */}
      <Link to="/dashboard/clients" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors mb-4">
        <ArrowLeft className="h-4 w-4" />
        Back to Clients
      </Link>

      {/* Profile Header */}
      <div className="card-base p-6 animate-fade-in">
        <div className="flex flex-col sm:flex-row items-start gap-6">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
            <span className="text-2xl font-semibold text-primary">{getInitials(client.name)}</span>
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h1 className="font-serif text-2xl font-bold text-foreground">{client.name}</h1>
              <span className={cn('badge capitalize', tierStyles[client.tier])}>
                {client.tier === 'vip' && <Star className="h-3 w-3 mr-0.5 fill-current" />}
                {client.tier}
              </span>
            </div>
            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1"><Mail className="h-4 w-4" />{client.email}</span>
              <span className="flex items-center gap-1"><Phone className="h-4 w-4" />{client.phone}</span>
              {client.nationality && <span className="flex items-center gap-1"><Globe className="h-4 w-4" />{client.nationality}</span>}
              {client.company && <span className="flex items-center gap-1"><MapPin className="h-4 w-4" />{client.company}</span>}
            </div>
          </div>
          <button className="btn-secondary text-sm">
            <Edit className="h-4 w-4" />
            Edit Profile
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-border">
          <div>
            <div className="text-sm text-muted-foreground">Total Bookings</div>
            <div className="font-serif text-2xl font-bold text-foreground">{client.totalBookings}</div>
          </div>
          <div>
            <div className="text-sm text-muted-foreground">Total Spent</div>
            <div className="font-serif text-2xl font-bold text-foreground">{formatCurrency(client.totalSpent)}</div>
          </div>
          <div>
            <div className="text-sm text-muted-foreground">Member Since</div>
            <div className="font-serif text-2xl font-bold text-foreground">{formatDate(client.createdAt)}</div>
          </div>
          <div>
            <div className="text-sm text-muted-foreground">Last Contact</div>
            <div className="font-serif text-2xl font-bold text-foreground">{formatDate(client.lastContact)}</div>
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
            {client.notes && (
              <div className="card-base lg:col-span-2">
                <h3 className="font-sans font-semibold text-foreground mb-2">Notes</h3>
                <p className="text-sm text-muted-foreground">{client.notes}</p>
              </div>
            )}
            <div className="card-base">
              <h3 className="font-sans font-semibold text-foreground mb-3 flex items-center gap-2">
                <Heart className="h-4 w-4 text-primary" />
                Preferences
              </h3>
              <div className="flex flex-wrap gap-2">
                {client.preferences.map((pref) => (
                  <span key={pref} className="badge-primary">{pref}</span>
                ))}
              </div>
            </div>
            <div className="card-base">
              <h3 className="font-sans font-semibold text-foreground mb-3 flex items-center gap-2">
                <Calendar className="h-4 w-4 text-primary" />
                Recent Bookings
              </h3>
              {clientBookings.length === 0 ? (
                <p className="text-sm text-muted-foreground">No bookings yet.</p>
              ) : (
                <div className="space-y-2">
                  {clientBookings.slice(0, 3).map((booking) => (
                    <Link
                      key={booking.id}
                      to={`/dashboard/bookings/${booking.id}`}
                      className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-secondary/50 transition-colors"
                    >
                      <div>
                        <div className="text-sm font-medium text-foreground">{booking.resortName}</div>
                        <div className="text-xs text-muted-foreground">{formatDate(booking.checkIn)} - {formatDate(booking.checkOut)}</div>
                      </div>
                      <span className={cn('badge capitalize text-xs',
                        booking.status === 'confirmed' ? 'bg-primary/10 text-primary' :
                        booking.status === 'in-stay' ? 'bg-success/10 text-success' :
                        booking.status === 'quote' ? 'bg-muted text-muted-foreground' :
                        'bg-secondary text-foreground'
                      )}>
                        {booking.status}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'Bookings' && (
          <div className="card-base">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider py-3 px-4">Resort</th>
                    <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider py-3 px-4">Dates</th>
                    <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider py-3 px-4">Status</th>
                    <th className="text-right text-xs font-medium text-muted-foreground uppercase tracking-wider py-3 px-4">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {clientBookings.map((booking) => (
                    <tr key={booking.id} className="border-b border-border last:border-0 hover:bg-secondary/30 transition-colors">
                      <td className="py-3 px-4">
                        <Link to={`/dashboard/bookings/${booking.id}`} className="text-sm font-medium text-primary hover:underline">
                          {booking.resortName}
                        </Link>
                        <div className="text-xs text-muted-foreground">{booking.roomType}</div>
                      </td>
                      <td className="py-3 px-4 text-sm text-muted-foreground">
                        {formatDate(booking.checkIn)} - {formatDate(booking.checkOut)}
                      </td>
                      <td className="py-3 px-4">
                        <span className={cn('badge capitalize text-xs',
                          booking.status === 'confirmed' ? 'bg-primary/10 text-primary' :
                          booking.status === 'in-stay' ? 'bg-success/10 text-success' :
                          'bg-muted text-muted-foreground'
                        )}>
                          {booking.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm font-medium text-foreground text-right">
                        {formatCurrency(booking.totalAmount)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'Documents' && (
          <div className="card-base py-16 text-center">
            <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-sans text-lg font-semibold text-foreground mb-2">No Documents</h3>
            <p className="text-muted-foreground mb-4">Upload passports, contracts, and other documents.</p>
            <button className="btn-primary text-sm">Upload Document</button>
          </div>
        )}

        {activeTab === 'Preferences' && (
          <div className="card-base">
            <h3 className="font-sans font-semibold text-foreground mb-4">Travel Preferences</h3>
            <div className="flex flex-wrap gap-2">
              {client.preferences.map((pref) => (
                <span key={pref} className="badge-primary text-sm px-4 py-1.5">{pref}</span>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'Communication' && (
          <div className="card-base py-16 text-center">
            <Mail className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-sans text-lg font-semibold text-foreground mb-2">Communication Log</h3>
            <p className="text-muted-foreground mb-4">Track all interactions with this client.</p>
            <button className="btn-primary text-sm">Log Communication</button>
          </div>
        )}

        {activeTab === 'Billing' && (
          <div className="card-base">
            <h3 className="font-sans font-semibold text-foreground mb-4 flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-primary" />
              Billing Summary
            </h3>
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-lg bg-secondary/50">
                <div className="text-sm text-muted-foreground">Total Spent</div>
                <div className="font-serif text-xl font-bold text-foreground">{formatCurrency(client.totalSpent)}</div>
              </div>
              <div className="p-4 rounded-lg bg-secondary/50">
                <div className="text-sm text-muted-foreground">Outstanding</div>
                <div className="font-serif text-xl font-bold text-foreground">
                  {formatCurrency(clientBookings.reduce((sum, b) => sum + (b.totalAmount - b.paidAmount), 0))}
                </div>
              </div>
              <div className="p-4 rounded-lg bg-secondary/50">
                <div className="text-sm text-muted-foreground">Avg. Booking Value</div>
                <div className="font-serif text-xl font-bold text-foreground">
                  {formatCurrency(client.totalSpent / Math.max(client.totalBookings, 1))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
