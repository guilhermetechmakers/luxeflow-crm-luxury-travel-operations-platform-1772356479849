import { useState } from 'react'
import {
  Bell, Calendar, Copy, Eye, EyeOff, Key, Mail,
  MessageSquare, RefreshCw, Save, Sparkles, User,
} from 'lucide-react'
import { currentUser } from '@/data/seed'
import { getInitials } from '@/lib/utils'

export default function SettingsPage() {
  const [name, setName] = useState(currentUser.name)
  const [email, setEmail] = useState(currentUser.email)
  const [phone, setPhone] = useState(currentUser.phone ?? '')
  const [showToken, setShowToken] = useState(false)

  const [emailNotifications, setEmailNotifications] = useState(true)
  const [inAppNotifications, setInAppNotifications] = useState(true)
  const [smsNotifications, setSmsNotifications] = useState(false)

  const maskedToken = 'lxf_sk_••••••••••••••••••••••••abcd1234'
  const fullToken = 'lxf_sk_7f3a9b2c4e6d8f1a3b5c7d9e2f4a6b8cabcd1234'

  return (
    <div className="page-container">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="section-title">Settings</h1>
          <p className="text-sm text-muted-foreground">
            Manage your profile, notifications, and preferences.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Column - Profile */}
        <div className="lg:col-span-2 space-y-6">
          {/* Profile Section */}
          <div className="card-base animate-fade-in-up opacity-0" style={{ animationDelay: '0.1s' }}>
            <div className="flex items-center gap-2 mb-6">
              <User className="h-5 w-5 text-primary" />
              <h2 className="font-sans text-lg font-semibold text-foreground">Profile</h2>
            </div>

            <div className="flex items-center gap-6 mb-6">
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <span className="text-xl font-bold text-primary">
                  {getInitials(currentUser.name)}
                </span>
              </div>
              <div>
                <div className="font-serif text-xl font-bold text-foreground">{currentUser.name}</div>
                <div className="text-sm text-muted-foreground capitalize">{currentUser.role}</div>
                <button className="btn-ghost text-xs mt-1 text-primary">Change avatar</button>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="label-base">Full Name</label>
                <input
                  type="text"
                  className="input-base"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div>
                <label className="label-base">Email</label>
                <input
                  type="email"
                  className="input-base"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div>
                <label className="label-base">Phone</label>
                <input
                  type="tel"
                  className="input-base"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
              <div>
                <label className="label-base">Role</label>
                <div className="input-base bg-secondary/50 text-muted-foreground capitalize cursor-not-allowed">
                  {currentUser.role}
                </div>
              </div>
            </div>
          </div>

          {/* Notification Preferences */}
          <div className="card-base animate-fade-in-up opacity-0" style={{ animationDelay: '0.2s' }}>
            <div className="flex items-center gap-2 mb-6">
              <Bell className="h-5 w-5 text-primary" />
              <h2 className="font-sans text-lg font-semibold text-foreground">
                Notification Preferences
              </h2>
            </div>

            <div className="space-y-4">
              <NotificationToggle
                icon={Mail}
                label="Email Notifications"
                description="Receive booking updates, payment alerts, and reports via email."
                enabled={emailNotifications}
                onToggle={() => setEmailNotifications(!emailNotifications)}
              />
              <NotificationToggle
                icon={Bell}
                label="In-App Notifications"
                description="Show notifications within the LuxeFlow dashboard."
                enabled={inAppNotifications}
                onToggle={() => setInAppNotifications(!inAppNotifications)}
              />
              <NotificationToggle
                icon={MessageSquare}
                label="SMS Notifications"
                description="Get urgent alerts via text message."
                enabled={smsNotifications}
                onToggle={() => setSmsNotifications(!smsNotifications)}
              />
            </div>
          </div>

          {/* API Tokens */}
          <div className="card-base animate-fade-in-up opacity-0" style={{ animationDelay: '0.3s' }}>
            <div className="flex items-center gap-2 mb-6">
              <Key className="h-5 w-5 text-primary" />
              <h2 className="font-sans text-lg font-semibold text-foreground">API Tokens</h2>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50 border border-border">
              <div className="flex-1 font-mono text-sm text-foreground truncate">
                {showToken ? fullToken : maskedToken}
              </div>
              <button
                onClick={() => setShowToken(!showToken)}
                className="btn-ghost p-1.5 rounded-lg"
                title={showToken ? 'Hide token' : 'Show token'}
              >
                {showToken ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
              <button
                onClick={() => navigator.clipboard.writeText(fullToken)}
                className="btn-ghost p-1.5 rounded-lg"
                title="Copy token"
              >
                <Copy className="h-4 w-4" />
              </button>
              <button className="btn-secondary text-xs">
                <RefreshCw className="h-3 w-3" />
                Regenerate
              </button>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Use this token to access the LuxeFlow API. Keep it secret and never share it publicly.
            </p>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Calendar Sync */}
          <div className="card-base animate-fade-in-up opacity-0" style={{ animationDelay: '0.15s' }}>
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="h-5 w-5 text-primary" />
              <h2 className="font-sans text-lg font-semibold text-foreground">Calendar Sync</h2>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Connect your Google Calendar to automatically sync bookings, check-ins, and deadlines.
            </p>
            <button className="btn-primary text-sm w-full">
              <Calendar className="h-4 w-4" />
              Connect Google Calendar
            </button>
          </div>

          {/* AI Usage */}
          <div className="card-base animate-fade-in-up opacity-0" style={{ animationDelay: '0.2s' }}>
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="h-5 w-5 text-gold" />
              <h2 className="font-sans text-lg font-semibold text-foreground">AI Usage</h2>
            </div>
            <div className="mb-3">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-muted-foreground">Queries Used</span>
                <span className="font-medium text-foreground">147 / 500</span>
              </div>
              <div className="w-full h-2.5 bg-secondary rounded-full overflow-hidden">
                <div
                  className="h-full bg-gold rounded-full transition-all duration-500"
                  style={{ width: '29.4%' }}
                />
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              Your AI query limit resets on the 1st of each month.
            </p>
          </div>

          {/* Save Button */}
          <button className="btn-primary w-full text-sm">
            <Save className="h-4 w-4" />
            Save Changes
          </button>
        </div>
      </div>
    </div>
  )
}

function NotificationToggle({
  icon: Icon,
  label,
  description,
  enabled,
  onToggle,
}: {
  icon: typeof Mail
  label: string
  description: string
  enabled: boolean
  onToggle: () => void
}) {
  return (
    <div className="flex items-center justify-between p-3 rounded-lg border border-border hover:border-primary/20 transition-colors">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
          <Icon className="h-4 w-4 text-primary" />
        </div>
        <div>
          <div className="text-sm font-medium text-foreground">{label}</div>
          <div className="text-xs text-muted-foreground">{description}</div>
        </div>
      </div>
      <button onClick={onToggle} className="flex-shrink-0 ml-4">
        {enabled ? (
          <div className="flex items-center gap-1 text-primary">
            <span className="text-xs font-medium">On</span>
            <div className="w-10 h-5 bg-primary rounded-full relative">
              <div className="w-4 h-4 bg-white rounded-full absolute right-0.5 top-0.5 shadow-sm" />
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-1 text-muted-foreground">
            <span className="text-xs font-medium">Off</span>
            <div className="w-10 h-5 bg-muted rounded-full relative">
              <div className="w-4 h-4 bg-white rounded-full absolute left-0.5 top-0.5 shadow-sm" />
            </div>
          </div>
        )}
      </button>
    </div>
  )
}
