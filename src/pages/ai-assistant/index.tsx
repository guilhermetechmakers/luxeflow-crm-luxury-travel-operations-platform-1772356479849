import { useState } from 'react'
import {
  BookOpen, ChevronDown, ExternalLink, ListTodo, Mail, MapPin,
  Send, Sparkles, User,
} from 'lucide-react'
import { cn } from '@/lib/utils'

type ContextType = 'general' | 'client' | 'booking' | 'resort'

interface AiMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  citations?: string[]
  actions?: AiAction[]
}

interface AiAction {
  label: string
  icon: 'task' | 'email' | 'resort'
}

const contextOptions: { value: ContextType; label: string }[] = [
  { value: 'general', label: 'General Assistant' },
  { value: 'client', label: 'Client Context' },
  { value: 'booking', label: 'Booking Context' },
  { value: 'resort', label: 'Resort Context' },
]

const sampleConversation: AiMessage[] = [
  {
    id: 'ai-1',
    role: 'user',
    content: 'I need a resort recommendation for the Tanaka family. They love minimalist design, fine dining, and cultural experiences. Budget is around $4,000/night for 5 nights.',
  },
  {
    id: 'ai-2',
    role: 'assistant',
    content: 'Based on Mr. Tanaka\'s preferences and booking history, I recommend Aman Tokyo. Here\'s why:\n\n1. **Minimalist Design** - Aman Tokyo is renowned for its clean, Japanese-inspired aesthetic with natural materials and serene spaces.\n\n2. **Fine Dining** - The resort features a signature Japanese restaurant and an Italian fine-dining venue, both highly rated.\n\n3. **Cultural Experiences** - The hotel offers private tea ceremonies, guided cultural tours, and is perfectly located near the Imperial Palace gardens.\n\n4. **Budget Fit** - The Corner Suite at $3,800/night fits within budget, totaling approximately $19,000 for 5 nights.\n\n5. **Previous Satisfaction** - Mr. Tanaka has previously expressed interest in Aman properties and rated his experience highly.\n\nCommission rate with Aman Tokyo is 10%, yielding approximately $1,900 on this booking.',
    citations: ['Tanaka Client Profile', 'Aman Tokyo Resort Data', 'Booking History Analytics'],
    actions: [
      { label: 'Create Task', icon: 'task' },
      { label: 'Draft Email', icon: 'email' },
      { label: 'View Resort', icon: 'resort' },
    ],
  },
  {
    id: 'ai-3',
    role: 'user',
    content: 'That sounds perfect. Can you draft a proposal email for Mr. Tanaka?',
  },
  {
    id: 'ai-4',
    role: 'assistant',
    content: 'Here\'s a draft proposal email for Mr. Tanaka:\n\n---\n\n**Subject:** Exclusive Aman Tokyo Experience - April 10-15\n\nDear Tanaka-san,\n\nI hope this message finds you well. Following our recent conversation, I\'m delighted to present an exclusive package at Aman Tokyo for your upcoming visit.\n\n**Accommodation:** Corner Suite with panoramic city views\n**Dates:** April 10-15, 2026 (5 nights)\n**Rate:** $3,800 per night\n\n**Included Experiences:**\n- Private welcome tea ceremony\n- Guided tour of the Imperial Palace gardens\n- Reserved seating at the chef\'s table\n- Complimentary spa treatment for two\n\nThe total investment for this exceptional experience is $19,000. As a valued VIP client, we\'ve arranged a complimentary upgrade to the Corner Suite (normally $4,200/night).\n\nShall I proceed with the reservation?\n\nWarm regards,\nMarcus Rothwell\nLuxeFlow Travel',
    citations: ['Aman Tokyo Availability API', 'Tanaka Preferences'],
    actions: [
      { label: 'Create Task', icon: 'task' },
      { label: 'Draft Email', icon: 'email' },
    ],
  },
]

const actionIcons = {
  task: ListTodo,
  email: Mail,
  resort: MapPin,
} as const

export default function AiAssistantPage() {
  const [context, setContext] = useState<ContextType>('general')
  const [messageInput, setMessageInput] = useState('')
  const [messages] = useState<AiMessage[]>(sampleConversation)

  const queriesUsed = 35
  const queriesTotal = 100
  const usagePercent = (queriesUsed / queriesTotal) * 100

  const handleSend = () => {
    if (!messageInput.trim()) return
    setMessageInput('')
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="page-container !p-0 h-[calc(100vh-4rem)]">
      <div className="flex flex-col h-full m-4 lg:m-6">
        {/* Top Bar */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Sparkles className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h1 className="font-serif text-xl font-semibold text-foreground">AI Assistant</h1>
              <p className="text-xs text-muted-foreground">Powered by LuxeFlow Intelligence</p>
            </div>
          </div>

          {/* Usage Meter */}
          <div className="hidden sm:flex items-center gap-3">
            <div className="text-right">
              <div className="text-xs text-muted-foreground">Monthly Usage</div>
              <div className="text-sm font-medium text-foreground">
                {queriesUsed}/{queriesTotal} queries
              </div>
            </div>
            <div className="w-32 h-2 rounded-full bg-secondary overflow-hidden">
              <div
                className="h-full rounded-full bg-primary transition-all duration-500"
                style={{ width: `${usagePercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col card-base p-0 overflow-hidden">
          {/* Context Selector */}
          <div className="flex items-center gap-3 px-4 py-3 border-b border-border bg-secondary/30">
            <Sparkles className="h-4 w-4 text-primary flex-shrink-0" />
            <span className="text-xs text-muted-foreground">Context:</span>
            <div className="relative">
              <select
                value={context}
                onChange={(e) => setContext(e.target.value as ContextType)}
                className="input-base pr-8 py-1.5 text-xs appearance-none cursor-pointer bg-card"
              >
                {contextOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3 w-3 text-muted-foreground pointer-events-none" />
            </div>
            <div className="flex-1" />
            <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
              <BookOpen className="h-3 w-3" />
              {messages.length} messages
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto scrollbar-thin p-4 lg:p-6 space-y-6">
            {messages.map((msg, i) => (
              <div
                key={msg.id}
                className={cn(
                  'flex gap-3 animate-fade-in-up opacity-0',
                  msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'
                )}
                style={{ animationDelay: `${0.1 * i}s` }}
              >
                {/* Avatar */}
                {msg.role === 'user' ? (
                  <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                    <User className="h-4 w-4 text-gold" />
                  </div>
                ) : (
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Sparkles className="h-4 w-4 text-primary" />
                  </div>
                )}

                {/* Message Content */}
                <div className={cn('max-w-[75%] min-w-0', msg.role === 'user' ? 'text-right' : 'text-left')}>
                  {/* Sender label */}
                  <div className={cn(
                    'text-[10px] text-muted-foreground mb-1',
                    msg.role === 'user' ? 'text-right' : 'text-left'
                  )}>
                    {msg.role === 'user' ? 'You' : 'LuxeFlow AI'}
                  </div>

                  {/* Bubble */}
                  <div
                    className={cn(
                      'rounded-lg px-4 py-3 text-sm leading-relaxed inline-block text-left',
                      msg.role === 'user'
                        ? 'bg-primary text-primary-foreground rounded-tr-sm'
                        : 'bg-secondary/80 text-foreground rounded-tl-sm border border-border'
                    )}
                  >
                    {msg.role === 'assistant' ? (
                      <div
                        className="prose prose-sm max-w-none [&_strong]:text-foreground [&_p]:text-foreground [&_li]:text-foreground"
                        dangerouslySetInnerHTML={{
                          __html: msg.content
                            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                            .replace(/\n\n---\n\n/g, '<hr class="my-3 border-border">')
                            .replace(/\n\n/g, '<br /><br />')
                            .replace(/\n(\d+\.)/g, '<br />$1')
                            .replace(/\n- /g, '<br />- ')
                        }}
                      />
                    ) : (
                      msg.content
                    )}
                  </div>

                  {/* Citations */}
                  {msg.citations && msg.citations.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {msg.citations.map((citation) => (
                        <span
                          key={citation}
                          className="badge bg-primary/10 text-primary text-[10px] gap-1"
                        >
                          <BookOpen className="h-2.5 w-2.5" />
                          {citation}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Action Buttons */}
                  {msg.actions && msg.actions.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {msg.actions.map((action) => {
                        const Icon = actionIcons[action.icon]
                        return (
                          <button
                            key={action.label}
                            className="btn-secondary text-xs px-3 py-1.5 gap-1.5"
                          >
                            <Icon className="h-3.5 w-3.5" />
                            {action.label}
                            <ExternalLink className="h-2.5 w-2.5 text-muted-foreground" />
                          </button>
                        )
                      })}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Input Area */}
          <div className="border-t border-border p-4 bg-card">
            <div className="flex items-center gap-3">
              <Sparkles className="h-4 w-4 text-primary flex-shrink-0" />
              <input
                type="text"
                placeholder="Ask about clients, bookings, resorts, or get recommendations..."
                className="input-base flex-1"
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                onKeyDown={handleKeyDown}
              />
              <button
                onClick={handleSend}
                disabled={!messageInput.trim()}
                className="btn-primary px-3 py-2.5"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
            <div className="flex items-center justify-between mt-2 px-1">
              <span className="text-[10px] text-muted-foreground">
                Press Enter to send &middot; Shift+Enter for new line
              </span>
              <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                <Sparkles className="h-2.5 w-2.5" />
                {queriesTotal - queriesUsed} queries remaining
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
