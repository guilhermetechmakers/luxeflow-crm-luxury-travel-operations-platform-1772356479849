export type UserRole = 'admin' | 'agent' | 'ops' | 'finance'

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  avatar?: string
  phone?: string
  isActive: boolean
  createdAt: string
}

export type ClientTier = 'vip' | 'premium' | 'standard'

export interface Client {
  id: string
  name: string
  email: string
  phone: string
  tier: ClientTier
  avatar?: string
  company?: string
  nationality?: string
  passportNumber?: string
  preferences: string[]
  totalBookings: number
  totalSpent: number
  lastContact: string
  createdAt: string
  notes?: string
}

export type BookingStatus = 'quote' | 'confirmed' | 'pre-arrival' | 'in-stay' | 'post-stay' | 'cancelled'

export interface Booking {
  id: string
  clientId: string
  clientName: string
  resortId: string
  resortName: string
  status: BookingStatus
  checkIn: string
  checkOut: string
  roomType: string
  guests: number
  totalAmount: number
  commission: number
  commissionRate: number
  paidAmount: number
  agentId: string
  agentName: string
  notes?: string
  createdAt: string
}

export interface PaymentSchedule {
  id: string
  bookingId: string
  amount: number
  dueDate: string
  status: 'pending' | 'paid' | 'overdue'
  paidAt?: string
}

export type ResortCategory = 'beach' | 'mountain' | 'city' | 'island' | 'safari' | 'wellness'

export interface Resort {
  id: string
  name: string
  location: string
  country: string
  category: ResortCategory
  starRating: number
  description: string
  transferTime: string
  tags: string[]
  amenities: string[]
  priceRange: { min: number; max: number }
  contactEmail: string
  contactPhone: string
  imageUrl: string
  roomTypes: RoomType[]
  isPartner: boolean
  commissionRate: number
}

export interface RoomType {
  id: string
  name: string
  maxGuests: number
  baseRate: number
  description: string
}

export type TaskPriority = 'low' | 'medium' | 'high' | 'urgent'
export type TaskStatus = 'todo' | 'in-progress' | 'done'

export interface Task {
  id: string
  title: string
  description?: string
  status: TaskStatus
  priority: TaskPriority
  assigneeId: string
  assigneeName: string
  dueDate: string
  bookingId?: string
  clientId?: string
  createdAt: string
}

export interface ChatChannel {
  id: string
  name: string
  type: 'channel' | 'dm'
  lastMessage?: string
  lastMessageAt?: string
  unreadCount: number
  members: string[]
}

export interface ChatMessage {
  id: string
  channelId: string
  senderId: string
  senderName: string
  senderAvatar?: string
  content: string
  timestamp: string
  bookingRef?: string
  clientRef?: string
}

export interface KpiMetric {
  label: string
  value: string | number
  change: number
  changeLabel: string
  trend: 'up' | 'down' | 'neutral'
}

export interface CommandCenterItem {
  id: string
  type: 'check-in' | 'check-out' | 'payment' | 'task' | 'approval'
  title: string
  subtitle: string
  dueDate: string
  priority: TaskPriority
  linkedId: string
  linkedType: 'booking' | 'client' | 'task'
}

export interface Transaction {
  id: string
  bookingId: string
  clientName: string
  amount: number
  type: 'payment' | 'refund' | 'commission'
  status: 'completed' | 'pending' | 'failed'
  method: string
  date: string
}
