import { useState, useMemo, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft, CalendarDays, Hash, MessageCircle, Search, Send, User, Users,
} from 'lucide-react'
import { chatChannels, chatMessages, currentUser, bookings, clients } from '@/data/seed'
import { cn, getInitials } from '@/lib/utils'
import { format } from 'date-fns'
import type { ChatChannel } from '@/types'

export default function ChatPage() {
  const [activeChannelId, setActiveChannelId] = useState<string>('ch2')
  const [channelSearch, setChannelSearch] = useState('')
  const [messageInput, setMessageInput] = useState('')
  const [showChannelList, setShowChannelList] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const activeChannel = chatChannels.find((ch) => ch.id === activeChannelId) ?? chatChannels[0]

  const filteredChannels = useMemo(() => {
    if (!channelSearch) return chatChannels
    return chatChannels.filter((ch) =>
      ch.name.toLowerCase().includes(channelSearch.toLowerCase())
    )
  }, [channelSearch])

  const activeMessages = useMemo(() => {
    return chatMessages.filter((m) => m.channelId === activeChannelId)
  }, [activeChannelId])

  const getBookingRef = (bookingRef?: string) => {
    if (!bookingRef) return null
    return bookings.find((b) => b.id === bookingRef) ?? null
  }

  const getClientRefData = (clientRef?: string) => {
    if (!clientRef) return null
    return clients.find((c) => c.id === clientRef) ?? null
  }

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [activeMessages])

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

  const selectChannel = (ch: ChatChannel) => {
    setActiveChannelId(ch.id)
    setShowChannelList(false)
  }

  return (
    <div className="page-container !p-0 h-[calc(100vh-4rem)]">
      <div className="flex h-full border border-border rounded-lg overflow-hidden bg-card m-4 lg:m-6 shadow-card">
        {/* Channel List - Left Panel */}
        <div
          className={cn(
            'w-full md:w-80 flex-shrink-0 border-r border-border flex flex-col bg-secondary/30',
            showChannelList ? 'block' : 'hidden md:flex'
          )}
        >
          {/* Channel List Header */}
          <div className="p-4 border-b border-border">
            <h2 className="font-serif text-lg font-semibold text-foreground mb-3">Messages</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search channels..."
                className="input-base pl-10 text-sm"
                value={channelSearch}
                onChange={(e) => setChannelSearch(e.target.value)}
              />
            </div>
          </div>

          {/* Channels */}
          <div className="flex-1 overflow-y-auto scrollbar-thin">
            <div className="p-2">
              <div className="px-3 py-1.5 text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
                Channels
              </div>
              {filteredChannels
                .filter((ch) => ch.type === 'channel')
                .map((ch) => (
                  <button
                    key={ch.id}
                    onClick={() => selectChannel(ch)}
                    className={cn(
                      'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all duration-200',
                      ch.id === activeChannelId
                        ? 'bg-primary/10 text-primary'
                        : 'text-foreground hover:bg-secondary'
                    )}
                  >
                    <Hash className="h-4 w-4 flex-shrink-0 text-muted-foreground" />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium truncate">{ch.name}</div>
                      {ch.lastMessage && (
                        <div className="text-xs text-muted-foreground truncate">{ch.lastMessage}</div>
                      )}
                    </div>
                    {ch.unreadCount > 0 && (
                      <span className="flex-shrink-0 w-5 h-5 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center">
                        {ch.unreadCount}
                      </span>
                    )}
                  </button>
                ))}

              <div className="px-3 py-1.5 mt-3 text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
                Direct Messages
              </div>
              {filteredChannels
                .filter((ch) => ch.type === 'dm')
                .map((ch) => (
                  <button
                    key={ch.id}
                    onClick={() => selectChannel(ch)}
                    className={cn(
                      'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all duration-200',
                      ch.id === activeChannelId
                        ? 'bg-primary/10 text-primary'
                        : 'text-foreground hover:bg-secondary'
                    )}
                  >
                    <div className="w-7 h-7 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                      <span className="text-[10px] font-semibold text-gold">
                        {getInitials(ch.name)}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium truncate">{ch.name}</div>
                      {ch.lastMessage && (
                        <div className="text-xs text-muted-foreground truncate">{ch.lastMessage}</div>
                      )}
                    </div>
                    {ch.unreadCount > 0 && (
                      <span className="flex-shrink-0 w-5 h-5 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center">
                        {ch.unreadCount}
                      </span>
                    )}
                  </button>
                ))}
            </div>
          </div>
        </div>

        {/* Message Thread - Right Panel */}
        <div
          className={cn(
            'flex-1 flex flex-col min-w-0',
            showChannelList ? 'hidden md:flex' : 'flex'
          )}
        >
          {/* Channel Header */}
          <div className="flex items-center gap-3 px-4 py-3 border-b border-border bg-card">
            {/* Mobile back button */}
            <button
              onClick={() => setShowChannelList(true)}
              className="md:hidden btn-ghost px-2 py-1"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>

            {activeChannel.type === 'channel' ? (
              <Hash className="h-5 w-5 text-primary flex-shrink-0" />
            ) : (
              <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                <span className="text-xs font-semibold text-gold">
                  {getInitials(activeChannel.name)}
                </span>
              </div>
            )}
            <div className="flex-1 min-w-0">
              <h3 className="font-sans text-sm font-semibold text-foreground truncate">
                {activeChannel.type === 'channel' ? `#${activeChannel.name}` : activeChannel.name}
              </h3>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Users className="h-3 w-3" />
                {activeChannel.members.length} members
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto scrollbar-thin p-4 space-y-4">
            {activeMessages.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center">
                <MessageCircle className="h-12 w-12 text-muted-foreground/30 mb-3" />
                <h3 className="font-sans text-sm font-semibold text-foreground mb-1">No messages yet</h3>
                <p className="text-xs text-muted-foreground">Start the conversation!</p>
              </div>
            ) : (
              activeMessages.map((msg, i) => {
                const isCurrentUser = msg.senderId === currentUser.id
                const booking = getBookingRef(msg.bookingRef)
                const client = getClientRefData(msg.clientRef)

                return (
                  <div
                    key={msg.id}
                    className={cn(
                      'flex gap-3 animate-fade-in-up opacity-0',
                      isCurrentUser && 'flex-row-reverse'
                    )}
                    style={{ animationDelay: `${0.05 * i}s` }}
                  >
                    {/* Avatar */}
                    <div className={cn(
                      'w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0',
                      isCurrentUser ? 'bg-primary/10' : 'bg-gold/10'
                    )}>
                      <span className={cn(
                        'text-[10px] font-semibold',
                        isCurrentUser ? 'text-primary' : 'text-gold'
                      )}>
                        {getInitials(msg.senderName)}
                      </span>
                    </div>

                    {/* Bubble */}
                    <div className={cn(
                      'max-w-[70%] min-w-0',
                      isCurrentUser ? 'text-right' : 'text-left'
                    )}>
                      <div className="flex items-center gap-2 mb-1">
                        {!isCurrentUser && (
                          <span className="text-xs font-semibold text-foreground">
                            {msg.senderName}
                          </span>
                        )}
                        <span className="text-[10px] text-muted-foreground">
                          {format(new Date(msg.timestamp), 'h:mm a')}
                        </span>
                      </div>
                      <div className={cn(
                        'rounded-lg px-3.5 py-2.5 text-sm leading-relaxed inline-block text-left',
                        isCurrentUser
                          ? 'bg-primary text-primary-foreground rounded-tr-sm'
                          : 'bg-secondary text-foreground rounded-tl-sm'
                      )}>
                        {msg.content}
                      </div>

                      {/* Reference badges */}
                      {(booking || client) && (
                        <div className={cn(
                          'flex gap-1.5 mt-1.5 flex-wrap',
                          isCurrentUser ? 'justify-end' : 'justify-start'
                        )}>
                          {booking && (
                            <Link
                              to={`/dashboard/bookings/${booking.id}`}
                              className="rounded-full bg-primary/10 text-primary px-2.5 py-0.5 text-[10px] font-medium hover:bg-primary/20 transition-colors inline-flex items-center gap-1"
                            >
                              <CalendarDays className="h-2.5 w-2.5" />
                              {booking.resortName}
                            </Link>
                          )}
                          {client && (
                            <Link
                              to={`/dashboard/clients/${client.id}`}
                              className="rounded-full bg-gold/10 text-gold px-2.5 py-0.5 text-[10px] font-medium hover:bg-gold/20 transition-colors inline-flex items-center gap-1"
                            >
                              <User className="h-2.5 w-2.5" />
                              {client.name.split(' ')[0]}
                            </Link>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                )
              })
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Composer */}
          <div className="border-t border-border p-4 bg-card">
            <div className="flex items-center gap-3">
              <input
                type="text"
                placeholder={`Message ${activeChannel.type === 'channel' ? '#' : ''}${activeChannel.name}...`}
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
          </div>
        </div>
      </div>
    </div>
  )
}

