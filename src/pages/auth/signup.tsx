import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Building, Eye, EyeOff, Lock, Mail, Sparkles, User } from 'lucide-react'

export default function SignupPage() {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    orgName: '', name: '', email: '', password: '', plan: 'professional', tos: false,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      navigate('/dashboard')
    }, 1000)
  }

  const plans = [
    { id: 'starter', label: 'Starter', price: '€199/mo' },
    { id: 'professional', label: 'Professional', price: '€499/mo' },
    { id: 'enterprise', label: 'Enterprise', price: 'Custom' },
  ]

  return (
    <div className="min-h-screen flex">
      {/* Left - Decorative */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary/10 via-gold/5 to-background relative overflow-hidden items-center justify-center p-12">
        <div className="absolute top-20 left-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-gold/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />
        <div className="relative text-center max-w-md">
          <Sparkles className="h-16 w-16 text-primary mx-auto mb-8 animate-pulse-soft" />
          <h2 className="font-serif text-4xl font-bold text-foreground mb-4">
            Join LuxeFlow
          </h2>
          <p className="text-muted-foreground text-lg">
            Start your 14-day free trial. No credit card required. Set up your organization in minutes.
          </p>
        </div>
      </div>

      {/* Right - Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md animate-fade-in">
          <div className="mb-8">
            <Link to="/" className="font-serif text-2xl font-bold text-foreground">
              Luxe<span className="text-primary">Flow</span>
            </Link>
            <h1 className="font-serif text-3xl font-bold text-foreground mt-6 mb-2">Create Account</h1>
            <p className="text-muted-foreground">Set up your organization and start your free trial.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="orgName" className="label-base mb-1.5 block">Organization Name</label>
              <div className="relative">
                <Building className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  id="orgName"
                  type="text"
                  placeholder="Your agency name"
                  className="input-base pl-10"
                  value={formData.orgName}
                  onChange={(e) => setFormData({ ...formData, orgName: e.target.value })}
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="name" className="label-base mb-1.5 block">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  id="name"
                  type="text"
                  placeholder="Your full name"
                  className="input-base pl-10"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="label-base mb-1.5 block">Work Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  id="email"
                  type="email"
                  placeholder="you@agency.com"
                  className="input-base pl-10"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="label-base mb-1.5 block">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Min. 8 characters"
                  className="input-base pl-10 pr-10"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                  minLength={8}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {formData.password.length > 0 && (
                <div className="mt-2 flex gap-1">
                  {[1, 2, 3, 4].map((level) => (
                    <div
                      key={level}
                      className={`h-1 flex-1 rounded-full transition-colors ${
                        formData.password.length >= level * 3
                          ? level <= 2 ? 'bg-warning' : 'bg-success'
                          : 'bg-muted'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>

            <div>
              <label className="label-base mb-2 block">Plan</label>
              <div className="grid grid-cols-3 gap-2">
                {plans.map((plan) => (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() => setFormData({ ...formData, plan: plan.id })}
                    className={`rounded-lg border p-3 text-center transition-all duration-200 ${
                      formData.plan === plan.id
                        ? 'border-primary bg-primary/5 ring-1 ring-primary'
                        : 'border-border hover:border-primary/30'
                    }`}
                  >
                    <div className="text-sm font-medium">{plan.label}</div>
                    <div className="text-xs text-muted-foreground">{plan.price}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-start gap-2">
              <input
                id="tos"
                type="checkbox"
                className="mt-1 h-4 w-4 rounded border-border text-primary focus:ring-primary"
                checked={formData.tos}
                onChange={(e) => setFormData({ ...formData, tos: e.target.checked })}
                required
              />
              <label htmlFor="tos" className="text-sm text-muted-foreground">
                I agree to the{' '}
                <Link to="/terms" className="text-primary hover:underline">Terms of Service</Link>
                {' '}and{' '}
                <Link to="/privacy" className="text-primary hover:underline">Privacy Policy</Link>
              </label>
            </div>

            <button
              type="submit"
              className="btn-primary w-full py-3"
              disabled={isLoading || !formData.tos}
            >
              {isLoading ? (
                <div className="h-5 w-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
              ) : (
                'Create Organization'
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already have an account?{' '}
            <Link to="/login" className="text-primary font-medium hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
