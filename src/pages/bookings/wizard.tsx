import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft, ArrowRight, CalendarDays, Check, CreditCard,
  FileText, Hotel, MapPin, Save, Search, Trash2, User, Users,
} from 'lucide-react'
import { clients, resorts } from '@/data/seed'
import { cn, formatCurrency } from '@/lib/utils'
import type { RoomType } from '@/types'

const steps = [
  { label: 'Client', icon: User },
  { label: 'Resort', icon: Hotel },
  { label: 'Rates', icon: CreditCard },
  { label: 'Payment', icon: CalendarDays },
  { label: 'Itinerary', icon: MapPin },
  { label: 'Review', icon: FileText },
] as const

interface PaymentEntry {
  id: string
  date: string
  amount: number
}

export default function BookingWizardPage() {
  const [currentStep, setCurrentStep] = useState(0)

  // Step 1: Client
  const [clientSearch, setClientSearch] = useState('')
  const [selectedClientId, setSelectedClientId] = useState<string | null>(null)

  // Step 2: Resort
  const [resortSearch, setResortSearch] = useState('')
  const [selectedResortId, setSelectedResortId] = useState<string | null>(null)
  const [selectedRoomType, setSelectedRoomType] = useState<RoomType | null>(null)

  // Step 3: Rates
  const [nights, setNights] = useState(7)
  const [guests, setGuests] = useState(2)

  // Step 4: Payment
  const [payments, setPayments] = useState<PaymentEntry[]>([
    { id: '1', date: '', amount: 0 },
  ])

  // Step 5: Itinerary
  const [itineraryNotes, setItineraryNotes] = useState('')

  const selectedClient = clients.find((c) => c.id === selectedClientId) ?? null
  const selectedResort = resorts.find((r) => r.id === selectedResortId) ?? null

  const filteredClients = useMemo(() => {
    if (!clientSearch) return clients
    const q = clientSearch.toLowerCase()
    return clients.filter(
      (c) => c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q)
    )
  }, [clientSearch])

  const filteredResorts = useMemo(() => {
    if (!resortSearch) return resorts
    const q = resortSearch.toLowerCase()
    return resorts.filter(
      (r) => r.name.toLowerCase().includes(q) || r.location.toLowerCase().includes(q) || r.country.toLowerCase().includes(q)
    )
  }, [resortSearch])

  const baseRate = selectedRoomType?.baseRate ?? 0
  const subtotal = baseRate * nights
  const commissionRate = selectedResort?.commissionRate ?? 0
  const commissionAmount = Math.round(subtotal * (commissionRate / 100))
  const totalAmount = subtotal

  const addPayment = () => {
    setPayments((prev) => [
      ...prev,
      { id: String(Date.now()), date: '', amount: 0 },
    ])
  }

  const removePayment = (id: string) => {
    setPayments((prev) => prev.filter((p) => p.id !== id))
  }

  const updatePayment = (id: string, field: 'date' | 'amount', value: string | number) => {
    setPayments((prev) =>
      prev.map((p) => (p.id === id ? { ...p, [field]: value } : p))
    )
  }

  const canProceed = (): boolean => {
    switch (currentStep) {
      case 0: return selectedClientId !== null
      case 1: return selectedResortId !== null && selectedRoomType !== null
      case 2: return nights > 0 && guests > 0
      case 3: return payments.length > 0
      case 4: return true
      case 5: return true
      default: return false
    }
  }

  const goNext = () => {
    if (currentStep < steps.length - 1 && canProceed()) {
      setCurrentStep((s) => s + 1)
    }
  }

  const goBack = () => {
    if (currentStep > 0) {
      setCurrentStep((s) => s - 1)
    }
  }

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

      <div className="page-header">
        <div>
          <h1 className="section-title">New Booking</h1>
          <p className="text-sm text-muted-foreground">Create a new luxury travel booking</p>
        </div>
      </div>

      {/* Step Indicator */}
      <div className="card-base p-6 animate-fade-in">
        <div className="flex items-center justify-between">
          {steps.map((step, i) => {
            const isActive = i === currentStep
            const isCompleted = i < currentStep
            const StepIcon = step.icon
            return (
              <div key={step.label} className="flex-1 flex items-center">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={cn(
                      'w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all',
                      isCompleted
                        ? 'bg-primary text-primary-foreground'
                        : isActive
                          ? 'bg-gold text-white ring-4 ring-gold/20'
                          : 'bg-secondary text-muted-foreground'
                    )}
                  >
                    {isCompleted ? <Check className="h-5 w-5" /> : <StepIcon className="h-5 w-5" />}
                  </div>
                  <span
                    className={cn(
                      'text-xs mt-2 font-medium',
                      isActive ? 'text-gold' : isCompleted ? 'text-primary' : 'text-muted-foreground'
                    )}
                  >
                    {step.label}
                  </span>
                </div>
                {i < steps.length - 1 && (
                  <div
                    className={cn(
                      'h-0.5 flex-1 mx-2 rounded-full',
                      i < currentStep ? 'bg-primary' : 'bg-border'
                    )}
                  />
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Step Content */}
      <div className="animate-fade-in">
        {/* Step 1: Client */}
        {currentStep === 0 && (
          <div className="card-base">
            <h2 className="font-sans text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <User className="h-5 w-5 text-primary" />
              Select Client
            </h2>
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search clients by name or email..."
                className="input-base pl-10"
                value={clientSearch}
                onChange={(e) => setClientSearch(e.target.value)}
              />
            </div>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {filteredClients.map((client) => (
                <button
                  key={client.id}
                  onClick={() => setSelectedClientId(client.id)}
                  className={cn(
                    'w-full text-left p-4 rounded-lg border transition-all duration-200',
                    selectedClientId === client.id
                      ? 'border-primary bg-primary/5 ring-1 ring-primary/20'
                      : 'border-border hover:border-primary/20 hover:bg-secondary/50'
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Users className="h-4 w-4 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-sm text-foreground">{client.name}</div>
                      <div className="text-xs text-muted-foreground">{client.email}</div>
                    </div>
                    <span className={cn(
                      'badge text-[10px] capitalize',
                      client.tier === 'vip' ? 'badge-gold' : client.tier === 'premium' ? 'badge-primary' : 'bg-muted text-muted-foreground'
                    )}>
                      {client.tier}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Resort */}
        {currentStep === 1 && (
          <div className="card-base">
            <h2 className="font-sans text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <Hotel className="h-5 w-5 text-primary" />
              Select Resort &amp; Room
            </h2>
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search resorts by name, location, or country..."
                className="input-base pl-10"
                value={resortSearch}
                onChange={(e) => setResortSearch(e.target.value)}
              />
            </div>
            <div className="space-y-2 max-h-64 overflow-y-auto mb-6">
              {filteredResorts.map((resort) => (
                <button
                  key={resort.id}
                  onClick={() => {
                    setSelectedResortId(resort.id)
                    setSelectedRoomType(null)
                  }}
                  className={cn(
                    'w-full text-left p-4 rounded-lg border transition-all duration-200',
                    selectedResortId === resort.id
                      ? 'border-primary bg-primary/5 ring-1 ring-primary/20'
                      : 'border-border hover:border-primary/20 hover:bg-secondary/50'
                  )}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-sm text-foreground">{resort.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {resort.location}, {resort.country}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-muted-foreground">
                        {formatCurrency(resort.priceRange.min)} &ndash; {formatCurrency(resort.priceRange.max)}
                      </div>
                      <div className="flex items-center gap-1 justify-end">
                        {Array.from({ length: resort.starRating }).map((_, si) => (
                          <span key={si} className="text-gold text-xs">&#9733;</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Room Type Selection */}
            {selectedResort && (
              <div>
                <h3 className="font-sans font-semibold text-foreground mb-3">Select Room Type</h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {selectedResort.roomTypes.map((room) => (
                    <button
                      key={room.id}
                      onClick={() => setSelectedRoomType(room)}
                      className={cn(
                        'text-left p-4 rounded-lg border transition-all duration-200',
                        selectedRoomType?.id === room.id
                          ? 'border-primary bg-primary/5 ring-1 ring-primary/20'
                          : 'border-border hover:border-primary/20 hover:bg-secondary/50'
                      )}
                    >
                      <div className="font-medium text-sm text-foreground">{room.name}</div>
                      <div className="text-xs text-muted-foreground mt-1">{room.description}</div>
                      <div className="flex items-center justify-between mt-2 pt-2 border-t border-border">
                        <span className="text-xs text-muted-foreground">
                          Up to {room.maxGuests} guests
                        </span>
                        <span className="text-sm font-semibold text-foreground">
                          {formatCurrency(room.baseRate)}/night
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Step 3: Rates */}
        {currentStep === 2 && (
          <div className="card-base">
            <h2 className="font-sans text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-primary" />
              Rate Calculation
            </h2>
            <div className="grid sm:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="label-base">Number of Nights</label>
                <input
                  type="number"
                  min={1}
                  max={90}
                  className="input-base"
                  value={nights}
                  onChange={(e) => setNights(Math.max(1, parseInt(e.target.value) || 1))}
                />
              </div>
              <div>
                <label className="label-base">Number of Guests</label>
                <input
                  type="number"
                  min={1}
                  max={selectedRoomType?.maxGuests ?? 10}
                  className="input-base"
                  value={guests}
                  onChange={(e) => setGuests(Math.max(1, parseInt(e.target.value) || 1))}
                />
              </div>
            </div>

            <div className="bg-secondary/50 rounded-lg p-6 space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Room</span>
                <span className="text-sm text-foreground">{selectedRoomType?.name ?? '\u2014'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Nightly Rate</span>
                <span className="text-sm text-foreground">{formatCurrency(baseRate)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Nights</span>
                <span className="text-sm text-foreground">{nights}</span>
              </div>
              <div className="flex justify-between pt-3 border-t border-border">
                <span className="text-sm font-semibold text-foreground">Subtotal</span>
                <span className="text-sm font-bold text-foreground">{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Commission ({commissionRate}%)</span>
                <span className="text-sm text-gold font-medium">{formatCurrency(commissionAmount)}</span>
              </div>
              <div className="flex justify-between pt-3 border-t border-border">
                <span className="text-base font-bold text-foreground">Total</span>
                <span className="font-serif text-xl font-bold text-foreground">{formatCurrency(totalAmount)}</span>
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Payment */}
        {currentStep === 3 && (
          <div className="card-base">
            <h2 className="font-sans text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <CalendarDays className="h-5 w-5 text-primary" />
              Payment Schedule
            </h2>
            <p className="text-sm text-muted-foreground mb-4">
              Total to schedule: <span className="font-semibold text-foreground">{formatCurrency(totalAmount)}</span>
            </p>
            <div className="space-y-3">
              {payments.map((payment, i) => (
                <div key={payment.id} className="flex items-end gap-3 p-4 rounded-lg border border-border">
                  <div className="flex-1">
                    <label className="label-base">Payment {i + 1} - Due Date</label>
                    <input
                      type="date"
                      className="input-base"
                      value={payment.date}
                      onChange={(e) => updatePayment(payment.id, 'date', e.target.value)}
                    />
                  </div>
                  <div className="flex-1">
                    <label className="label-base">Amount</label>
                    <input
                      type="number"
                      min={0}
                      className="input-base"
                      value={payment.amount || ''}
                      onChange={(e) => updatePayment(payment.id, 'amount', parseFloat(e.target.value) || 0)}
                    />
                  </div>
                  {payments.length > 1 && (
                    <button
                      onClick={() => removePayment(payment.id)}
                      className="btn-ghost text-destructive p-2"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
            <button onClick={addPayment} className="btn-secondary text-sm mt-4">
              Add Payment Installment
            </button>
            <div className="mt-4 pt-4 border-t border-border text-sm text-muted-foreground">
              Scheduled: <span className="font-semibold text-foreground">
                {formatCurrency(payments.reduce((s, p) => s + p.amount, 0))}
              </span>{' '}
              of {formatCurrency(totalAmount)}
            </div>
          </div>
        )}

        {/* Step 5: Itinerary */}
        {currentStep === 4 && (
          <div className="card-base">
            <h2 className="font-sans text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <MapPin className="h-5 w-5 text-primary" />
              Itinerary Notes
            </h2>
            <p className="text-sm text-muted-foreground mb-4">
              Add travel plans, special requests, and activity notes.
            </p>
            <textarea
              className="input-base min-h-[200px] resize-y"
              placeholder="Enter itinerary details, special requests, transfers, activities..."
              value={itineraryNotes}
              onChange={(e) => setItineraryNotes(e.target.value)}
            />
          </div>
        )}

        {/* Step 6: Review */}
        {currentStep === 5 && (
          <div className="card-base">
            <h2 className="font-sans text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              Booking Summary
            </h2>
            <div className="space-y-6">
              {/* Client */}
              <div className="p-4 rounded-lg bg-secondary/50">
                <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Client</h3>
                <div className="text-sm font-semibold text-foreground">
                  {selectedClient?.name ?? 'Not selected'}
                </div>
                {selectedClient && (
                  <div className="text-xs text-muted-foreground mt-1">{selectedClient.email} &middot; {selectedClient.phone}</div>
                )}
              </div>

              {/* Resort & Room */}
              <div className="p-4 rounded-lg bg-secondary/50">
                <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Resort &amp; Room</h3>
                <div className="text-sm font-semibold text-foreground">
                  {selectedResort?.name ?? 'Not selected'}
                </div>
                {selectedResort && (
                  <div className="text-xs text-muted-foreground mt-1">
                    {selectedResort.location}, {selectedResort.country}
                  </div>
                )}
                {selectedRoomType && (
                  <div className="text-xs text-foreground mt-1">
                    Room: {selectedRoomType.name} &middot; {formatCurrency(selectedRoomType.baseRate)}/night
                  </div>
                )}
              </div>

              {/* Rates */}
              <div className="p-4 rounded-lg bg-secondary/50">
                <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Rates</h3>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <span className="text-muted-foreground">Nights:</span>
                  <span className="text-foreground font-medium">{nights}</span>
                  <span className="text-muted-foreground">Guests:</span>
                  <span className="text-foreground font-medium">{guests}</span>
                  <span className="text-muted-foreground">Total:</span>
                  <span className="text-foreground font-bold">{formatCurrency(totalAmount)}</span>
                  <span className="text-muted-foreground">Commission:</span>
                  <span className="text-gold font-medium">{formatCurrency(commissionAmount)} ({commissionRate}%)</span>
                </div>
              </div>

              {/* Payment Schedule */}
              <div className="p-4 rounded-lg bg-secondary/50">
                <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Payment Schedule</h3>
                {payments.filter((p) => p.amount > 0).length === 0 ? (
                  <p className="text-sm text-muted-foreground">No payments scheduled</p>
                ) : (
                  <div className="space-y-1">
                    {payments.filter((p) => p.amount > 0).map((p, i) => (
                      <div key={p.id} className="flex justify-between text-sm">
                        <span className="text-muted-foreground">
                          Payment {i + 1}{p.date ? ` (${p.date})` : ''}
                        </span>
                        <span className="text-foreground font-medium">{formatCurrency(p.amount)}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Itinerary */}
              {itineraryNotes && (
                <div className="p-4 rounded-lg bg-secondary/50">
                  <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Itinerary Notes</h3>
                  <p className="text-sm text-foreground whitespace-pre-wrap">{itineraryNotes}</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between pt-2">
        <button
          onClick={goBack}
          disabled={currentStep === 0}
          className={cn(
            'btn-secondary text-sm',
            currentStep === 0 && 'opacity-50 cursor-not-allowed'
          )}
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>
        <div className="flex gap-2">
          <button className="btn-secondary text-sm">
            <Save className="h-4 w-4" />
            Save as Quote
          </button>
          {currentStep < steps.length - 1 ? (
            <button
              onClick={goNext}
              disabled={!canProceed()}
              className={cn(
                'btn-primary text-sm',
                !canProceed() && 'opacity-50 cursor-not-allowed'
              )}
            >
              Next
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button className="btn-primary text-sm">
              <Check className="h-4 w-4" />
              Create Booking
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
