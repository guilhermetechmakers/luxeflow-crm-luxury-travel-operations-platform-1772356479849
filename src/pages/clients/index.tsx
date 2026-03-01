import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, Filter, Mail, Phone, Plus, Search, Star, Users } from 'lucide-react'
import { clients } from '@/data/seed'
import { cn, formatCurrency, formatDate, getInitials } from '@/lib/utils'
import type { ClientTier } from '@/types'

const tierStyles: Record<ClientTier, string> = {
  vip: 'bg-gold/10 text-gold border-gold/20',
  premium: 'bg-primary/10 text-primary border-primary/20',
  standard: 'bg-muted text-muted-foreground border-border',
}

export default function ClientsPage() {
  const [search, setSearch] = useState('')
  const [tierFilter, setTierFilter] = useState<ClientTier | 'all'>('all')
  const [sortBy, setSortBy] = useState<'name' | 'totalSpent' | 'lastContact'>('lastContact')

  const filtered = clients
    .filter((c) => {
      const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.email.toLowerCase().includes(search.toLowerCase())
      const matchesTier = tierFilter === 'all' || c.tier === tierFilter
      return matchesSearch && matchesTier
    })
    .sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name)
      if (sortBy === 'totalSpent') return b.totalSpent - a.totalSpent
      return new Date(b.lastContact).getTime() - new Date(a.lastContact).getTime()
    })

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="section-title">Clients</h1>
          <p className="text-sm text-muted-foreground">{clients.length} total clients</p>
        </div>
        <Link to="/dashboard/clients/new" className="btn-primary text-sm">
          <Plus className="h-4 w-4" />
          New Client
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search clients by name or email..."
            className="input-base pl-10"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          {(['all', 'vip', 'premium', 'standard'] as const).map((tier) => (
            <button
              key={tier}
              onClick={() => setTierFilter(tier)}
              className={cn(
                'rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 capitalize',
                tierFilter === tier
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-foreground hover:bg-muted'
              )}
            >
              {tier === 'vip' ? 'VIP' : tier}
            </button>
          ))}
        </div>
        <div className="relative">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="input-base pr-8 appearance-none cursor-pointer"
          >
            <option value="lastContact">Last Contact</option>
            <option value="name">Name</option>
            <option value="totalSpent">Total Spent</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
        </div>
      </div>

      {/* Client Grid */}
      {filtered.length === 0 ? (
        <div className="card-base py-16 text-center">
          <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="font-sans text-lg font-semibold text-foreground mb-2">No clients found</h3>
          <p className="text-muted-foreground mb-4">Try adjusting your search or filters.</p>
          <Link to="/dashboard/clients/new" className="btn-primary text-sm">
            <Plus className="h-4 w-4" />
            Add Client
          </Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((client, i) => (
            <Link
              key={client.id}
              to={`/dashboard/clients/${client.id}`}
              className="card-interactive p-5 animate-fade-in-up opacity-0"
              style={{ animationDelay: `${0.05 * i}s` }}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-sm font-semibold text-primary">{getInitials(client.name)}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-sans font-semibold text-foreground truncate">{client.name}</h3>
                    <span className={cn('badge text-[10px] capitalize', tierStyles[client.tier])}>
                      {client.tier === 'vip' && <Star className="h-2.5 w-2.5 mr-0.5 fill-current" />}
                      {client.tier}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground mb-1">
                    <Mail className="h-3 w-3" />
                    {client.email}
                  </div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Phone className="h-3 w-3" />
                    {client.phone}
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
                <div>
                  <span className="font-medium text-foreground">{client.totalBookings}</span> bookings
                </div>
                <div>
                  <span className="font-medium text-foreground">{formatCurrency(client.totalSpent)}</span> total
                </div>
                <div className="flex items-center gap-1">
                  <Filter className="h-3 w-3" />
                  {formatDate(client.lastContact)}
                </div>
              </div>

              {client.preferences.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1">
                  {client.preferences.slice(0, 3).map((pref) => (
                    <span key={pref} className="rounded-full bg-secondary px-2 py-0.5 text-[10px] text-muted-foreground">
                      {pref}
                    </span>
                  ))}
                  {client.preferences.length > 3 && (
                    <span className="rounded-full bg-secondary px-2 py-0.5 text-[10px] text-muted-foreground">
                      +{client.preferences.length - 3}
                    </span>
                  )}
                </div>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
