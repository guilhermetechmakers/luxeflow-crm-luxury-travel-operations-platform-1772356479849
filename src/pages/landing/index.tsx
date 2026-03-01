import { Link } from 'react-router-dom'
import {
  ArrowRight, BarChart3, Building2, Calendar, CheckCircle2,
  Globe, MessageCircle, Shield, Sparkles, Star, Users, Zap,
} from 'lucide-react'

const features = [
  {
    icon: BarChart3,
    title: 'Operations Command Center',
    description: 'Real-time 7-day horizon view of check-ins, payments, tasks, and approvals. Never miss a critical deadline.',
  },
  {
    icon: Building2,
    title: 'Resort Bible',
    description: 'Searchable resort knowledgebase with faceted filters. Find the perfect property in seconds, not hours.',
  },
  {
    icon: Sparkles,
    title: 'AI Assistant',
    description: 'AI-powered proposal generation, resort recommendations, and itinerary drafting using your internal data.',
  },
  {
    icon: Calendar,
    title: 'Booking Lifecycle',
    description: 'End-to-end booking management from quote to post-stay with payment schedules and commission tracking.',
  },
  {
    icon: MessageCircle,
    title: 'Team Collaboration',
    description: 'Contextual chat linked to bookings and clients. Create tasks directly from conversations.',
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'Role-based access, SSO, 2FA, audit logs, and GDPR compliance built in from day one.',
  },
]

const testimonials = [
  {
    quote: 'LuxeFlow transformed how we manage our high-net-worth clients. The Command Center alone saved us from missing critical check-in deadlines.',
    author: 'Charlotte Beaumont',
    role: 'Director of Operations, Prestige Travel Group',
    rating: 5,
  },
  {
    quote: 'The Resort Bible is a game-changer. Our advisors can find the perfect property for any client preference in under a minute.',
    author: 'James Wellington',
    role: 'Senior Travel Advisor, Mayfair Journeys',
    rating: 5,
  },
  {
    quote: 'Commission reconciliation that used to take days now happens automatically. The finance team is thrilled.',
    author: 'Sophia Marchetti',
    role: 'CFO, Luxuria Voyages',
    rating: 5,
  },
]

const integrations = [
  'Stripe', 'Google Calendar', 'SendGrid', 'Algolia', 'OpenAI', 'Twilio', 'AWS S3', 'Slack',
]

const stats = [
  { value: '40%', label: 'Faster Proposals' },
  { value: '98%', label: 'On-time Operations' },
  { value: '3x', label: 'Booking Conversion' },
  { value: '€2.4M', label: 'Revenue Managed' },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-gold/5 to-background animate-gradient-shift bg-[length:200%_200%]" />
        <div className="absolute top-20 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-gold/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-8 animate-fade-in">
              <Sparkles className="h-4 w-4" />
              AI-Powered Luxury Travel CRM
            </div>

            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-6 animate-fade-in-up opacity-0" style={{ animationDelay: '0.1s' }}>
              Elevate Every
              <span className="block bg-gradient-to-r from-primary to-gold bg-clip-text text-transparent">
                Guest Experience
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-in-up opacity-0" style={{ animationDelay: '0.2s' }}>
              The operations-first CRM built for luxury travel agencies. Centralize clients, bookings,
              resort knowledge, and AI-assisted workflows in one premium platform.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up opacity-0" style={{ animationDelay: '0.3s' }}>
              <Link
                to="/signup"
                className="btn-primary text-base px-8 py-3 shadow-lg hover:shadow-xl"
              >
                Start Free Trial
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                to="/login"
                className="btn-secondary text-base px-8 py-3"
              >
                Book a Demo
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="border-y border-border bg-secondary/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={stat.label} className="text-center animate-fade-in-up opacity-0" style={{ animationDelay: `${0.1 * i}s` }}>
                <div className="font-serif text-3xl sm:text-4xl font-bold text-primary mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Everything You Need, Beautifully Integrated
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Purpose-built for luxury travel operations. Every feature designed to reduce friction and elevate service.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <div
                key={feature.title}
                className="group card-interactive p-8 animate-fade-in-up opacity-0"
                style={{ animationDelay: `${0.1 * i}s` }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors duration-200">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-sans text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Trusted by Leading Agencies
            </h2>
            <p className="text-muted-foreground text-lg">
              See what luxury travel professionals say about LuxeFlow.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, i) => (
              <div
                key={testimonial.author}
                className="card-base p-8 animate-fade-in-up opacity-0"
                style={{ animationDelay: `${0.15 * i}s` }}
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-gold text-gold" />
                  ))}
                </div>
                <p className="text-foreground italic mb-6 leading-relaxed">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <div>
                  <div className="font-medium text-foreground">{testimonial.author}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Integrations */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Seamless Integrations
            </h2>
            <p className="text-muted-foreground text-lg">
              Connect with the tools your team already uses.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {integrations.map((integration, i) => (
              <div
                key={integration}
                className="flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-medium text-foreground hover:border-primary/30 hover:bg-primary/5 transition-all duration-200 animate-fade-in opacity-0"
                style={{ animationDelay: `${0.05 * i}s` }}
              >
                <Globe className="h-4 w-4 text-primary" />
                {integration}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Teaser */}
      <section className="py-24 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Plans That Scale With You
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { name: 'Starter', price: '€199', period: '/month', features: ['Up to 5 users', '500 client profiles', 'Basic Resort Bible', 'Email support'], cta: 'Start Trial' },
              { name: 'Professional', price: '€499', period: '/month', features: ['Up to 20 users', 'Unlimited clients', 'Full Resort Bible + AI', 'Command Center', 'Priority support'], cta: 'Start Trial', featured: true },
              { name: 'Enterprise', price: 'Custom', period: '', features: ['Unlimited users', 'Custom integrations', 'Dedicated CSM', 'SLA guarantee', 'On-premise option'], cta: 'Contact Sales' },
            ].map((plan) => (
              <div
                key={plan.name}
                className={`card-base p-8 text-center ${plan.featured ? 'ring-2 ring-primary relative' : ''}`}
              >
                {plan.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-medium text-primary-foreground">
                    Most Popular
                  </div>
                )}
                <h3 className="font-sans text-lg font-semibold mb-2">{plan.name}</h3>
                <div className="mb-6">
                  <span className="font-serif text-4xl font-bold text-foreground">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
                <ul className="space-y-3 mb-8 text-left">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-foreground">
                      <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/signup"
                  className={plan.featured ? 'btn-primary w-full' : 'btn-secondary w-full'}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="card-base p-12 bg-gradient-to-br from-primary/5 via-background to-gold/5">
            <Zap className="h-10 w-10 text-primary mx-auto mb-6" />
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Ready to Transform Your Operations?
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
              Join luxury travel agencies already using LuxeFlow to deliver exceptional experiences.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/signup" className="btn-primary text-base px-8 py-3">
                Start Free Trial
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link to="/login" className="btn-ghost text-base px-8 py-3">
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <div className="font-serif text-xl font-bold text-foreground mb-4">LuxeFlow</div>
              <p className="text-sm text-muted-foreground">
                The premium CRM for luxury travel operations.
              </p>
            </div>
            <div>
              <h4 className="font-sans text-sm font-semibold text-foreground mb-3 uppercase tracking-wider">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="/login" className="hover:text-primary transition-colors">Features</Link></li>
                <li><Link to="/login" className="hover:text-primary transition-colors">Pricing</Link></li>
                <li><Link to="/login" className="hover:text-primary transition-colors">Integrations</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-sans text-sm font-semibold text-foreground mb-3 uppercase tracking-wider">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="/help" className="hover:text-primary transition-colors">About</Link></li>
                <li><Link to="/help" className="hover:text-primary transition-colors">Contact</Link></li>
                <li><Link to="/help" className="hover:text-primary transition-colors">Careers</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-sans text-sm font-semibold text-foreground mb-3 uppercase tracking-wider">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
                <li><Link to="/terms" className="hover:text-primary transition-colors">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
            <Users className="h-4 w-4 inline mr-1" />
            &copy; 2026 LuxeFlow. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}
