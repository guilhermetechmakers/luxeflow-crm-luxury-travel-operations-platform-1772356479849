import { useState } from 'react'
import {
  Building2, Calendar, CreditCard, Edit2, Key, Mail,
  MessageSquare, Search, Settings, Shield, ShieldCheck,
  Sparkles, UserMinus, UserPlus, Users,
} from 'lucide-react'
import { users } from '@/data/seed'
import { cn } from '@/lib/utils'
import type { UserRole } from '@/types'

type AdminTab = 'organization' | 'users' | 'integrations' | 'billing' | 'audit-log'

const roleStyles: Record<UserRole, string> = {
  admin: 'bg-primary/10 text-primary border-primary/20',
  agent: 'bg-gold/10 text-gold border-gold/20',
  ops: 'bg-muted text-muted-foreground border-border',
  finance: 'bg-primary/10 text-primary border-primary/20',
}

interface Integration {
  name: string
  description: string
  icon: typeof CreditCard
  connected: boolean
}

const integrations: Integration[] = [
  { name: 'Stripe', description: 'Payment processing and invoicing', icon: CreditCard, connected: true },
  { name: 'Google Calendar', description: 'Calendar sync for bookings and events', icon: Calendar, connected: true },
  { name: 'SendGrid', description: 'Transactional and marketing emails', icon: Mail, connected: false },
  { name: 'Algolia', description: 'Search and discovery for resorts', icon: Search, connected: false },
  { name: 'OpenAI', description: 'AI-powered proposals and recommendations', icon: Sparkles, connected: true },
  { name: 'Twilio', description: 'SMS notifications and voice calls', icon: MessageSquare, connected: false },
]

const auditEntries = [
  { id: 'a1', timestamp: '2026-03-01 09:15:00', user: 'Alexandra Chen', action: 'Updated booking', resource: 'Booking #b1 - Ashworth' },
  { id: 'a2', timestamp: '2026-03-01 08:45:00', user: 'Sophie Laurent', action: 'Sent payment reminder', resource: 'Payment #ps2 - Ashworth' },
  { id: 'a3', timestamp: '2026-02-28 17:30:00', user: 'Marcus Rothwell', action: 'Created quote', resource: 'Booking #b7 - Bergstrom' },
  { id: 'a4', timestamp: '2026-02-28 14:20:00', user: 'David Nakamura', action: 'Completed task', resource: 'Task #t6 - Al-Rashid dietary' },
  { id: 'a5', timestamp: '2026-02-28 11:00:00', user: 'Isabella Fontaine', action: 'Updated client profile', resource: 'Client #c2 - Muller' },
  { id: 'a6', timestamp: '2026-02-27 16:45:00', user: 'Alexandra Chen', action: 'Invited user', resource: 'User - james@luxeflow.com' },
  { id: 'a7', timestamp: '2026-02-27 10:30:00', user: 'Sophie Laurent', action: 'Generated report', resource: 'Monthly Commission Report - Feb' },
]

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<AdminTab>('organization')

  const tabs: { key: AdminTab; label: string; icon: typeof Building2 }[] = [
    { key: 'organization', label: 'Organization', icon: Building2 },
    { key: 'users', label: 'Users', icon: Users },
    { key: 'integrations', label: 'Integrations', icon: Key },
    { key: 'billing', label: 'Billing', icon: CreditCard },
    { key: 'audit-log', label: 'Audit Log', icon: Shield },
  ]

  return (
    <div className="page-container">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="section-title">Admin Dashboard</h1>
          <p className="text-sm text-muted-foreground">
            Manage your organization, users, and integrations.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-border animate-fade-in">
        {tabs.map((tab) => {
          const Icon = tab.icon
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={cn(
                'flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 transition-all duration-200 -mb-px',
                activeTab === tab.key
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted-foreground hover:text-foreground hover:border-border'
              )}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          )
        })}
      </div>

      {/* Tab Content */}
      <div className="animate-fade-in">
        {activeTab === 'organization' && <OrganizationTab />}
        {activeTab === 'users' && <UsersTab />}
        {activeTab === 'integrations' && <IntegrationsTab />}
        {activeTab === 'billing' && <BillingTab />}
        {activeTab === 'audit-log' && <AuditLogTab />}
      </div>
    </div>
  )
}

function OrganizationTab() {
  return (
    <div className="space-y-6">
      <div className="card-base">
        <h3 className="font-sans text-lg font-semibold text-foreground mb-4">Organization Details</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="label-base">Organization Name</label>
            <div className="input-base bg-secondary/50">LuxeFlow Travel Group</div>
          </div>
          <div>
            <label className="label-base">Plan</label>
            <div className="input-base bg-secondary/50 flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-gold" />
              Enterprise
            </div>
          </div>
          <div>
            <label className="label-base">Subscription ID</label>
            <div className="input-base bg-secondary/50 font-mono text-xs">sub_LXF_2024_ENT_001</div>
          </div>
          <div>
            <label className="label-base">Billing Email</label>
            <div className="input-base bg-secondary/50">billing@luxeflow.com</div>
          </div>
        </div>
      </div>

      <div className="card-base">
        <h3 className="font-sans text-lg font-semibold text-foreground mb-4">Usage Statistics</h3>
        <div className="grid sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-secondary/50 border border-border">
            <div className="text-sm text-muted-foreground mb-1">Active Users</div>
            <div className="font-serif text-2xl font-bold text-foreground">
              {users.filter((u) => u.isActive).length}
              <span className="text-sm font-normal text-muted-foreground"> / 25</span>
            </div>
          </div>
          <div className="p-4 rounded-lg bg-secondary/50 border border-border">
            <div className="text-sm text-muted-foreground mb-1">Active Bookings</div>
            <div className="font-serif text-2xl font-bold text-foreground">6</div>
          </div>
          <div className="p-4 rounded-lg bg-secondary/50 border border-border">
            <div className="text-sm text-muted-foreground mb-1">AI Queries Used</div>
            <div className="font-serif text-2xl font-bold text-foreground">
              847
              <span className="text-sm font-normal text-muted-foreground"> / 2,000</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function UsersTab() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{users.length} team members</p>
        <button className="btn-primary text-sm">
          <UserPlus className="h-4 w-4" />
          Invite User
        </button>
      </div>

      <div className="card-base overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-secondary/30">
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider p-4">
                  Name
                </th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider p-4">
                  Email
                </th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider p-4">
                  Role
                </th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider p-4">
                  Status
                </th>
                <th className="text-right text-xs font-medium text-muted-foreground uppercase tracking-wider p-4">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr
                  key={user.id}
                  className="border-b border-border last:border-0 hover:bg-secondary/50 transition-colors"
                >
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <span className="text-xs font-semibold text-primary">
                          {user.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                        </span>
                      </div>
                      <div className="text-sm font-medium text-foreground">{user.name}</div>
                    </div>
                  </td>
                  <td className="p-4 text-sm text-muted-foreground">{user.email}</td>
                  <td className="p-4">
                    <span className={cn('badge text-xs capitalize', roleStyles[user.role])}>
                      {user.role}
                    </span>
                  </td>
                  <td className="p-4">
                    <span
                      className={cn(
                        'badge text-xs',
                        user.isActive
                          ? 'bg-success/10 text-success border-success/20'
                          : 'bg-destructive/10 text-destructive border-destructive/20'
                      )}
                    >
                      {user.isActive ? 'Active' : 'Disabled'}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button className="btn-ghost p-1.5 rounded-lg" title="Edit user">
                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button
                        className="btn-ghost p-1.5 rounded-lg"
                        title={user.isActive ? 'Disable user' : 'Enable user'}
                      >
                        {user.isActive ? (
                          <UserMinus className="h-4 w-4 text-destructive" />
                        ) : (
                          <UserPlus className="h-4 w-4 text-success" />
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function IntegrationsTab() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {integrations.map((integration) => {
        const Icon = integration.icon
        return (
          <div key={integration.name} className="card-interactive p-5">
            <div className="flex items-start justify-between mb-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Icon className="h-5 w-5 text-primary" />
              </div>
              <span
                className={cn(
                  'badge text-xs',
                  integration.connected
                    ? 'bg-success/10 text-success border-success/20'
                    : 'bg-muted text-muted-foreground border-border'
                )}
              >
                {integration.connected ? 'Connected' : 'Not Connected'}
              </span>
            </div>
            <h3 className="font-sans font-semibold text-foreground mb-1">{integration.name}</h3>
            <p className="text-sm text-muted-foreground mb-4">{integration.description}</p>
            <button
              className={cn(
                'text-sm w-full',
                integration.connected ? 'btn-secondary' : 'btn-primary'
              )}
            >
              <Settings className="h-4 w-4" />
              {integration.connected ? 'Configure' : 'Connect'}
            </button>
          </div>
        )
      })}
    </div>
  )
}

function BillingTab() {
  return (
    <div className="space-y-6">
      <div className="card-base">
        <h3 className="font-sans text-lg font-semibold text-foreground mb-4">Current Plan</h3>
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center">
            <ShieldCheck className="h-6 w-6 text-gold" />
          </div>
          <div>
            <div className="font-serif text-xl font-bold text-foreground">Enterprise Plan</div>
            <div className="text-sm text-muted-foreground">Billed annually &middot; Next renewal: Apr 15, 2027</div>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-secondary/50 border border-border">
            <div className="text-sm text-muted-foreground mb-1">Monthly Cost</div>
            <div className="font-serif text-xl font-bold text-foreground">&euro;299/mo</div>
          </div>
          <div className="p-4 rounded-lg bg-secondary/50 border border-border">
            <div className="text-sm text-muted-foreground mb-1">Seats Used</div>
            <div className="font-serif text-xl font-bold text-foreground">
              {users.filter((u) => u.isActive).length} / 25
            </div>
          </div>
        </div>
      </div>

      <div className="card-base">
        <h3 className="font-sans text-lg font-semibold text-foreground mb-4">Usage Meter</h3>
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="text-muted-foreground">AI Queries</span>
              <span className="font-medium text-foreground">847 / 2,000</span>
            </div>
            <div className="w-full h-2.5 bg-secondary rounded-full overflow-hidden">
              <div className="h-full bg-primary rounded-full transition-all duration-500" style={{ width: '42%' }} />
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="text-muted-foreground">Storage</span>
              <span className="font-medium text-foreground">3.2 GB / 50 GB</span>
            </div>
            <div className="w-full h-2.5 bg-secondary rounded-full overflow-hidden">
              <div className="h-full bg-gold rounded-full transition-all duration-500" style={{ width: '6.4%' }} />
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="text-muted-foreground">Email Sends</span>
              <span className="font-medium text-foreground">156 / 5,000</span>
            </div>
            <div className="w-full h-2.5 bg-secondary rounded-full overflow-hidden">
              <div className="h-full bg-primary rounded-full transition-all duration-500" style={{ width: '3.1%' }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function AuditLogTab() {
  return (
    <div className="card-base overflow-hidden p-0">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-secondary/30">
              <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider p-4">
                Timestamp
              </th>
              <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider p-4">
                User
              </th>
              <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider p-4">
                Action
              </th>
              <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider p-4">
                Resource
              </th>
            </tr>
          </thead>
          <tbody>
            {auditEntries.map((entry) => (
              <tr
                key={entry.id}
                className="border-b border-border last:border-0 hover:bg-secondary/50 transition-colors"
              >
                <td className="p-4 text-sm text-muted-foreground font-mono text-xs">
                  {entry.timestamp}
                </td>
                <td className="p-4 text-sm text-foreground font-medium">{entry.user}</td>
                <td className="p-4">
                  <span className="badge bg-primary/10 text-primary border-primary/20 text-xs">
                    {entry.action}
                  </span>
                </td>
                <td className="p-4 text-sm text-muted-foreground">{entry.resource}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
