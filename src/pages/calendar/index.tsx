import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  CalendarDays, ChevronLeft, ChevronRight, LogIn, LogOut, CreditCard,
} from 'lucide-react'
import { startOfWeek, addDays, format, isSameDay, isToday, addWeeks, subWeeks } from 'date-fns'
import { calendarEvents } from '@/data/seed'
import { cn } from '@/lib/utils'

type EventType = 'check-in' | 'check-out' | 'payment'

const eventTypeStyles: Record<EventType, string> = {
  'check-in': 'bg-success/10 text-success border-success/20 hover:bg-success/20',
  'check-out': 'bg-primary/10 text-primary border-primary/20 hover:bg-primary/20',
  payment: 'bg-warning/10 text-warning border-warning/20 hover:bg-warning/20',
}

const eventTypeLabels: Record<EventType, string> = {
  'check-in': 'Check-in',
  'check-out': 'Check-out',
  payment: 'Payment',
}

const eventTypeIcons: Record<EventType, typeof LogIn> = {
  'check-in': LogIn,
  'check-out': LogOut,
  payment: CreditCard,
}

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date('2026-03-01'))

  const weekStart = useMemo(() => startOfWeek(currentDate, { weekStartsOn: 1 }), [currentDate])

  const weekDays = useMemo(() => {
    return Array.from({ length: 7 }, (_, i) => addDays(weekStart, i))
  }, [weekStart])

  const eventsForDay = (day: Date) => {
    return calendarEvents.filter((ev) => isSameDay(new Date(ev.date), day))
  }

  const goToPrevWeek = () => setCurrentDate((d) => subWeeks(d, 1))
  const goToNextWeek = () => setCurrentDate((d) => addWeeks(d, 1))
  const goToToday = () => setCurrentDate(new Date('2026-03-01'))

  const weekLabel = `${format(weekDays[0], 'MMM d')} - ${format(weekDays[6], 'MMM d, yyyy')}`

  return (
    <div className="page-container">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="section-title">Calendar</h1>
          <p className="text-sm text-muted-foreground">Week view &middot; Bookings &amp; events</p>
        </div>
        <div className="flex items-center gap-2">
          <CalendarDays className="h-5 w-5 text-primary" />
          <span className="text-sm font-medium text-foreground">{weekLabel}</span>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button onClick={goToPrevWeek} className="btn-ghost px-3 py-2">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button onClick={goToToday} className="btn-secondary text-sm px-4 py-2">
            Today
          </button>
          <button onClick={goToNextWeek} className="btn-ghost px-3 py-2">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Legend */}
        <div className="hidden sm:flex items-center gap-4">
          {(['check-in', 'check-out', 'payment'] as const).map((type) => {
            const Icon = eventTypeIcons[type]
            return (
              <div key={type} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <div className={cn('w-5 h-5 rounded flex items-center justify-center', eventTypeStyles[type])}>
                  <Icon className="h-3 w-3" />
                </div>
                {eventTypeLabels[type]}
              </div>
            )
          })}
        </div>
      </div>

      {/* Week Grid */}
      <div className="grid grid-cols-7 gap-3 animate-fade-in">
        {weekDays.map((day, i) => {
          const dayEvents = eventsForDay(day)
          const todayHighlight = isToday(day) || isSameDay(day, new Date('2026-03-01'))

          return (
            <div
              key={i}
              className={cn(
                'card-base p-0 overflow-hidden flex flex-col min-h-[200px] animate-fade-in-up opacity-0',
                todayHighlight && 'ring-2 ring-primary/30 border-primary/40'
              )}
              style={{ animationDelay: `${0.05 * i}s` }}
            >
              {/* Day Header */}
              <div
                className={cn(
                  'px-3 py-2.5 border-b border-border text-center',
                  todayHighlight ? 'bg-primary/10' : 'bg-secondary/50'
                )}
              >
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">
                  {format(day, 'EEE')}
                </div>
                <div
                  className={cn(
                    'text-lg font-serif font-semibold',
                    todayHighlight ? 'text-primary' : 'text-foreground'
                  )}
                >
                  {format(day, 'd')}
                </div>
                {todayHighlight && (
                  <span className="badge bg-primary text-primary-foreground text-[9px] px-1.5 py-0">
                    Today
                  </span>
                )}
              </div>

              {/* Events */}
              <div className="flex-1 p-2 space-y-1.5">
                {dayEvents.length === 0 ? (
                  <div className="h-full flex items-center justify-center">
                    <span className="text-[10px] text-muted-foreground/50">No events</span>
                  </div>
                ) : (
                  dayEvents.map((event) => {
                    const Icon = eventTypeIcons[event.type]
                    return (
                      <Link
                        key={event.id}
                        to={`/dashboard/bookings/${event.bookingId}`}
                        className={cn(
                          'block rounded-md border px-2 py-1.5 transition-all duration-200 group',
                          eventTypeStyles[event.type]
                        )}
                      >
                        <div className="flex items-center gap-1.5 mb-0.5">
                          <Icon className="h-3 w-3 flex-shrink-0" />
                          <span className={cn(
                            'badge text-[8px] px-1.5 py-0 border',
                            eventTypeStyles[event.type]
                          )}>
                            {eventTypeLabels[event.type]}
                          </span>
                        </div>
                        <div className="text-[11px] font-medium leading-tight truncate">
                          {event.title}
                        </div>
                      </Link>
                    )
                  })
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Upcoming Events Summary */}
      <div className="card-base">
        <h2 className="font-sans text-lg font-semibold text-foreground mb-4">
          This Week&apos;s Events
        </h2>
        <div className="space-y-2">
          {calendarEvents
            .filter((ev) => {
              const evDate = new Date(ev.date)
              return evDate >= weekDays[0] && evDate <= weekDays[6]
            })
            .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
            .map((event) => {
              const Icon = eventTypeIcons[event.type]
              return (
                <Link
                  key={event.id}
                  to={`/dashboard/bookings/${event.bookingId}`}
                  className="flex items-center gap-3 p-3 rounded-lg border border-border hover:border-primary/20 hover:bg-primary/5 transition-all duration-200 group"
                >
                  <div className={cn(
                    'w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0',
                    eventTypeStyles[event.type]
                  )}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-sm text-foreground truncate">{event.title}</div>
                    <div className="text-xs text-muted-foreground capitalize">
                      {event.type.replace('-', ' ')}
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="text-sm font-medium text-foreground">
                      {format(new Date(event.date), 'EEE, MMM d')}
                    </div>
                  </div>
                </Link>
              )
            })}
          {calendarEvents.filter((ev) => {
            const evDate = new Date(ev.date)
            return evDate >= weekDays[0] && evDate <= weekDays[6]
          }).length === 0 && (
            <div className="py-8 text-center text-sm text-muted-foreground">
              No events this week.
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
