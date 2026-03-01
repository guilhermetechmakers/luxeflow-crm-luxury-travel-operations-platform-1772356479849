import type {
  User, Client, Booking, Resort, RoomType, Task,
  ChatChannel, ChatMessage, KpiMetric, CommandCenterItem,
  PaymentSchedule, Transaction,
} from '@/types'

export const currentUser: User = {
  id: 'u1',
  name: 'Alexandra Chen',
  email: 'alexandra@luxeflow.com',
  role: 'admin',
  phone: '+1 555-0101',
  isActive: true,
  createdAt: '2024-01-15',
}

export const users: User[] = [
  currentUser,
  { id: 'u2', name: 'Marcus Rothwell', email: 'marcus@luxeflow.com', role: 'agent', phone: '+1 555-0102', isActive: true, createdAt: '2024-02-01' },
  { id: 'u3', name: 'Isabella Fontaine', email: 'isabella@luxeflow.com', role: 'agent', phone: '+1 555-0103', isActive: true, createdAt: '2024-02-15' },
  { id: 'u4', name: 'David Nakamura', email: 'david@luxeflow.com', role: 'ops', phone: '+1 555-0104', isActive: true, createdAt: '2024-03-01' },
  { id: 'u5', name: 'Sophie Laurent', email: 'sophie@luxeflow.com', role: 'finance', phone: '+1 555-0105', isActive: true, createdAt: '2024-03-15' },
  { id: 'u6', name: 'James Crawford', email: 'james@luxeflow.com', role: 'agent', phone: '+1 555-0106', isActive: false, createdAt: '2024-04-01' },
]

export const clients: Client[] = [
  { id: 'c1', name: 'Victoria Ashworth', email: 'victoria@ashworth.com', phone: '+44 7700 900001', tier: 'vip', company: 'Ashworth Holdings', nationality: 'British', preferences: ['Suite', 'Ocean View', 'Private Pool', 'Butler Service'], totalBookings: 12, totalSpent: 285000, lastContact: '2026-02-28', createdAt: '2023-06-15', notes: 'Prefers Maldives and French Riviera. Allergic to shellfish.' },
  { id: 'c2', name: 'Robert & Elena Müller', email: 'mueller@family.de', phone: '+49 170 1234567', tier: 'premium', nationality: 'German', preferences: ['Family Suite', 'Kids Club', 'Spa'], totalBookings: 6, totalSpent: 134000, lastContact: '2026-02-25', createdAt: '2024-01-20', notes: 'Family of 4 with twins (age 5). Need interconnecting rooms.' },
  { id: 'c3', name: 'Hiroshi Tanaka', email: 'htanaka@corp.jp', phone: '+81 90 1234 5678', tier: 'vip', company: 'Tanaka Industries', nationality: 'Japanese', preferences: ['Penthouse', 'Golf', 'Wine Cellar', 'Helicopter Transfer'], totalBookings: 8, totalSpent: 420000, lastContact: '2026-02-20', createdAt: '2023-09-01' },
  { id: 'c4', name: 'Amara Osei', email: 'amara.osei@email.com', phone: '+233 24 123 4567', tier: 'premium', nationality: 'Ghanaian', preferences: ['Beach Villa', 'Wellness', 'Cultural Tours'], totalBookings: 4, totalSpent: 89000, lastContact: '2026-02-15', createdAt: '2024-05-10' },
  { id: 'c5', name: 'Pierre & Claire Dubois', email: 'dubois@luxe.fr', phone: '+33 6 12 34 56 78', tier: 'vip', nationality: 'French', preferences: ['Yacht Charter', 'Michelin Dining', 'Art Gallery'], totalBookings: 15, totalSpent: 560000, lastContact: '2026-02-27', createdAt: '2023-03-05' },
  { id: 'c6', name: 'Sarah Mitchell', email: 'sarah.m@email.com', phone: '+1 555-0200', tier: 'standard', nationality: 'American', preferences: ['Budget Luxury', 'Adventure', 'Eco-Resort'], totalBookings: 2, totalSpent: 28000, lastContact: '2026-01-30', createdAt: '2025-06-20' },
  { id: 'c7', name: 'Mohammed Al-Rashid', email: 'alrashid@corp.ae', phone: '+971 50 123 4567', tier: 'vip', company: 'Al-Rashid Group', nationality: 'Emirati', preferences: ['Royal Suite', 'Private Beach', 'Halal Cuisine', 'Privacy'], totalBookings: 10, totalSpent: 780000, lastContact: '2026-02-26', createdAt: '2023-01-10' },
  { id: 'c8', name: 'Lina Bergström', email: 'lina@bergstrom.se', phone: '+46 70 123 4567', tier: 'premium', nationality: 'Swedish', preferences: ['Minimalist Design', 'Nature', 'Wellness', 'Sustainability'], totalBookings: 5, totalSpent: 95000, lastContact: '2026-02-10', createdAt: '2024-08-01' },
]

const roomTypes: Record<string, RoomType[]> = {
  r1: [
    { id: 'rt1', name: 'Overwater Villa', maxGuests: 2, baseRate: 2800, description: 'Stunning overwater bungalow with glass floor panels' },
    { id: 'rt2', name: 'Beach Suite', maxGuests: 4, baseRate: 3500, description: 'Spacious beachfront suite with private pool' },
    { id: 'rt3', name: 'Royal Residence', maxGuests: 6, baseRate: 8500, description: 'Three-bedroom residence with butler service' },
  ],
  r2: [
    { id: 'rt4', name: 'Garden Room', maxGuests: 2, baseRate: 1200, description: 'Elegant room overlooking tropical gardens' },
    { id: 'rt5', name: 'Ocean Suite', maxGuests: 3, baseRate: 2200, description: 'Premium suite with panoramic ocean views' },
    { id: 'rt6', name: 'Presidential Villa', maxGuests: 4, baseRate: 5500, description: 'Private villa with infinity pool' },
  ],
  r3: [
    { id: 'rt7', name: 'Classic Room', maxGuests: 2, baseRate: 950, description: 'Refined room with Eiffel Tower glimpses' },
    { id: 'rt8', name: 'Prestige Suite', maxGuests: 3, baseRate: 2800, description: 'Lavish suite with private terrace' },
    { id: 'rt9', name: 'Royal Suite', maxGuests: 4, baseRate: 12000, description: 'The ultimate Parisian luxury experience' },
  ],
}

export const resorts: Resort[] = [
  { id: 'r1', name: 'Soneva Fushi', location: 'Baa Atoll', country: 'Maldives', category: 'island', starRating: 5, description: 'Barefoot luxury on a private island in the UNESCO Biosphere Reserve. Overwater and beach villas with stunning coral reef access.', transferTime: '30 min seaplane', tags: ['family-friendly', 'eco-luxury', 'diving', 'all-inclusive option'], amenities: ['Spa', 'Kids Club', 'Water Sports', 'Observatory', 'Cinema', 'Wine Cellar'], priceRange: { min: 2800, max: 8500 }, contactEmail: 'res@soneva.com', contactPhone: '+960 660 0304', imageUrl: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800', roomTypes: roomTypes.r1, isPartner: true, commissionRate: 12 },
  { id: 'r2', name: 'Amanpuri', location: 'Phuket', country: 'Thailand', category: 'beach', starRating: 5, description: 'The original Aman resort set on a coconut plantation above a pristine private beach.', transferTime: '25 min from airport', tags: ['adults-preferred', 'wellness', 'fine-dining', 'cultural'], amenities: ['Spa', 'Yoga', 'Thai Cooking Class', 'Private Beach', 'Tennis', 'Fitness'], priceRange: { min: 1200, max: 5500 }, contactEmail: 'res@aman.com', contactPhone: '+66 76 324 333', imageUrl: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800', roomTypes: roomTypes.r2, isPartner: true, commissionRate: 10 },
  { id: 'r3', name: 'Le Bristol Paris', location: 'Paris', country: 'France', category: 'city', starRating: 5, description: 'A palace hotel on Rue du Faubourg Saint-Honoré, embodying Parisian elegance since 1925.', transferTime: '45 min from CDG', tags: ['historic', 'fine-dining', 'shopping', 'art'], amenities: ['Michelin Restaurant', 'Spa', 'Rooftop Pool', 'Garden', 'Concierge', 'Kids Program'], priceRange: { min: 950, max: 12000 }, contactEmail: 'res@lebristolparis.com', contactPhone: '+33 1 53 43 43 00', imageUrl: 'https://images.unsplash.com/photo-1549294413-26f195200c16?w=800', roomTypes: roomTypes.r3, isPartner: true, commissionRate: 8 },
  { id: 'r4', name: 'Singita Grumeti', location: 'Serengeti', country: 'Tanzania', category: 'safari', starRating: 5, description: 'Exclusive safari lodge in a private 350,000-acre concession bordering the Serengeti.', transferTime: '2 hr charter flight', tags: ['safari', 'wildlife', 'exclusive', 'conservation'], amenities: ['Game Drives', 'Bush Walks', 'Spa', 'Wine Cellar', 'Pool', 'Stargazing'], priceRange: { min: 3500, max: 9000 }, contactEmail: 'res@singita.com', contactPhone: '+27 21 683 3424', imageUrl: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800', roomTypes: [{ id: 'rt10', name: 'Suite', maxGuests: 2, baseRate: 3500, description: 'Luxury tent suite with bush views' }, { id: 'rt11', name: 'Villa', maxGuests: 6, baseRate: 9000, description: 'Private villa with dedicated safari guide' }], isPartner: false, commissionRate: 15 },
  { id: 'r5', name: 'Aman Tokyo', location: 'Tokyo', country: 'Japan', category: 'city', starRating: 5, description: 'Urban sanctuary occupying the top floors of the Otemachi Tower with panoramic city views.', transferTime: '60 min from NRT', tags: ['minimalist', 'wellness', 'fine-dining', 'cultural'], amenities: ['Spa', 'Pool', 'Japanese Garden', 'Tea Room', 'Fitness', 'Library'], priceRange: { min: 1500, max: 6000 }, contactEmail: 'res@aman.com', contactPhone: '+81 3 5224 3333', imageUrl: 'https://images.unsplash.com/photo-1480796927426-f609979314bd?w=800', roomTypes: [{ id: 'rt12', name: 'Deluxe Room', maxGuests: 2, baseRate: 1500, description: 'Serene room with Mount Fuji views' }, { id: 'rt13', name: 'Corner Suite', maxGuests: 3, baseRate: 3800, description: 'Panoramic suite with Japanese aesthetics' }], isPartner: true, commissionRate: 10 },
  { id: 'r6', name: 'SHA Wellness Clinic', location: 'Alicante', country: 'Spain', category: 'wellness', starRating: 5, description: 'World-leading wellness retreat combining ancient Eastern therapies with modern Western medicine.', transferTime: '20 min from Alicante airport', tags: ['wellness', 'detox', 'medical-spa', 'nutrition'], amenities: ['Medical Spa', 'Nutrition Center', 'Fitness', 'Pool', 'Healthy Cuisine', 'Sleep Center'], priceRange: { min: 800, max: 3500 }, contactEmail: 'res@shawellness.com', contactPhone: '+34 966 811 199', imageUrl: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800', roomTypes: [{ id: 'rt14', name: 'Suite', maxGuests: 2, baseRate: 800, description: 'Modern suite with Mediterranean views' }, { id: 'rt15', name: 'Royal Suite', maxGuests: 2, baseRate: 3500, description: 'Premium suite with private treatment room' }], isPartner: true, commissionRate: 10 },
  { id: 'r7', name: 'Cheval Blanc St-Barth', location: 'St. Barthélemy', country: 'France', category: 'beach', starRating: 5, description: 'LVMH\'s Caribbean jewel perched on Baie des Flamands with art-infused tropical luxury.', transferTime: '10 min from airport', tags: ['beach', 'art', 'fine-dining', 'exclusive'], amenities: ['Beach', 'Spa', 'Pool', 'Water Sports', 'Art Gallery', 'Kids Club'], priceRange: { min: 2500, max: 15000 }, contactEmail: 'res@chevalblanc.com', contactPhone: '+590 590 27 66 61', imageUrl: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800', roomTypes: [{ id: 'rt16', name: 'Garden Room', maxGuests: 2, baseRate: 2500, description: 'Tropical garden setting with pool access' }, { id: 'rt17', name: 'Beach Front Suite', maxGuests: 4, baseRate: 8000, description: 'Direct beach access with private pool' }], isPartner: false, commissionRate: 8 },
  { id: 'r8', name: 'Alpina Gstaad', location: 'Gstaad', country: 'Switzerland', category: 'mountain', starRating: 5, description: 'Alpine chalet luxury combining Swiss tradition with contemporary elegance in the heart of the Bernese Oberland.', transferTime: '90 min from Geneva', tags: ['ski', 'mountain', 'spa', 'family-friendly'], amenities: ['Ski Concierge', 'Spa', 'Pool', 'Cinema', 'Kids Club', 'Wine Cellar'], priceRange: { min: 1800, max: 7000 }, contactEmail: 'res@thealpinagstaad.ch', contactPhone: '+41 33 888 98 88', imageUrl: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800', roomTypes: [{ id: 'rt18', name: 'Alpine Suite', maxGuests: 2, baseRate: 1800, description: 'Mountain view suite with fireplace' }, { id: 'rt19', name: 'Panorama Penthouse', maxGuests: 4, baseRate: 7000, description: 'Top-floor penthouse with 360° views' }], isPartner: true, commissionRate: 10 },
]

export const bookings: Booking[] = [
  { id: 'b1', clientId: 'c1', clientName: 'Victoria Ashworth', resortId: 'r1', resortName: 'Soneva Fushi', status: 'confirmed', checkIn: '2026-03-05', checkOut: '2026-03-12', roomType: 'Royal Residence', guests: 2, totalAmount: 59500, commission: 7140, commissionRate: 12, paidAmount: 29750, agentId: 'u2', agentName: 'Marcus Rothwell', createdAt: '2026-01-15' },
  { id: 'b2', clientId: 'c2', clientName: 'Robert & Elena Müller', resortId: 'r8', resortName: 'Alpina Gstaad', status: 'pre-arrival', checkIn: '2026-03-02', checkOut: '2026-03-09', roomType: 'Panorama Penthouse', guests: 4, totalAmount: 49000, commission: 4900, commissionRate: 10, paidAmount: 49000, agentId: 'u3', agentName: 'Isabella Fontaine', createdAt: '2025-12-20' },
  { id: 'b3', clientId: 'c3', clientName: 'Hiroshi Tanaka', resortId: 'r5', resortName: 'Aman Tokyo', status: 'quote', checkIn: '2026-04-10', checkOut: '2026-04-15', roomType: 'Corner Suite', guests: 2, totalAmount: 19000, commission: 1900, commissionRate: 10, paidAmount: 0, agentId: 'u2', agentName: 'Marcus Rothwell', createdAt: '2026-02-25' },
  { id: 'b4', clientId: 'c5', clientName: 'Pierre & Claire Dubois', resortId: 'r7', resortName: 'Cheval Blanc St-Barth', status: 'in-stay', checkIn: '2026-02-26', checkOut: '2026-03-05', roomType: 'Beach Front Suite', guests: 2, totalAmount: 56000, commission: 4480, commissionRate: 8, paidAmount: 56000, agentId: 'u3', agentName: 'Isabella Fontaine', createdAt: '2025-11-10' },
  { id: 'b5', clientId: 'c7', clientName: 'Mohammed Al-Rashid', resortId: 'r1', resortName: 'Soneva Fushi', status: 'confirmed', checkIn: '2026-03-15', checkOut: '2026-03-25', roomType: 'Royal Residence', guests: 6, totalAmount: 85000, commission: 10200, commissionRate: 12, paidAmount: 42500, agentId: 'u2', agentName: 'Marcus Rothwell', createdAt: '2026-01-05' },
  { id: 'b6', clientId: 'c4', clientName: 'Amara Osei', resortId: 'r4', resortName: 'Singita Grumeti', status: 'confirmed', checkIn: '2026-03-20', checkOut: '2026-03-27', roomType: 'Suite', guests: 2, totalAmount: 24500, commission: 3675, commissionRate: 15, paidAmount: 12250, agentId: 'u3', agentName: 'Isabella Fontaine', createdAt: '2026-02-01' },
  { id: 'b7', clientId: 'c8', clientName: 'Lina Bergström', resortId: 'r6', resortName: 'SHA Wellness Clinic', status: 'quote', checkIn: '2026-04-01', checkOut: '2026-04-08', roomType: 'Royal Suite', guests: 1, totalAmount: 24500, commission: 2450, commissionRate: 10, paidAmount: 0, agentId: 'u2', agentName: 'Marcus Rothwell', createdAt: '2026-02-28' },
  { id: 'b8', clientId: 'c1', clientName: 'Victoria Ashworth', resortId: 'r3', resortName: 'Le Bristol Paris', status: 'post-stay', checkIn: '2026-01-10', checkOut: '2026-01-15', roomType: 'Prestige Suite', guests: 2, totalAmount: 14000, commission: 1120, commissionRate: 8, paidAmount: 14000, agentId: 'u2', agentName: 'Marcus Rothwell', createdAt: '2025-10-20' },
]

export const paymentSchedules: PaymentSchedule[] = [
  { id: 'ps1', bookingId: 'b1', amount: 29750, dueDate: '2026-01-20', status: 'paid', paidAt: '2026-01-18' },
  { id: 'ps2', bookingId: 'b1', amount: 29750, dueDate: '2026-02-20', status: 'overdue' },
  { id: 'ps3', bookingId: 'b5', amount: 42500, dueDate: '2026-01-15', status: 'paid', paidAt: '2026-01-14' },
  { id: 'ps4', bookingId: 'b5', amount: 42500, dueDate: '2026-03-01', status: 'overdue' },
  { id: 'ps5', bookingId: 'b6', amount: 12250, dueDate: '2026-02-10', status: 'paid', paidAt: '2026-02-09' },
  { id: 'ps6', bookingId: 'b6', amount: 12250, dueDate: '2026-03-10', status: 'pending' },
]

export const tasks: Task[] = [
  { id: 't1', title: 'Pre-arrival briefing for Ashworth', description: 'Prepare VIP welcome package and coordinate with Soneva Fushi concierge.', status: 'todo', priority: 'high', assigneeId: 'u4', assigneeName: 'David Nakamura', dueDate: '2026-03-03', bookingId: 'b1', clientId: 'c1', createdAt: '2026-02-25' },
  { id: 't2', title: 'Confirm Müller family transfers', description: 'Arrange private car from Geneva airport to Gstaad. Confirm car seats for twins.', status: 'in-progress', priority: 'urgent', assigneeId: 'u4', assigneeName: 'David Nakamura', dueDate: '2026-03-01', bookingId: 'b2', clientId: 'c2', createdAt: '2026-02-20' },
  { id: 't3', title: 'Send proposal to Tanaka', description: 'Draft and send luxury package proposal for Aman Tokyo stay.', status: 'todo', priority: 'medium', assigneeId: 'u2', assigneeName: 'Marcus Rothwell', dueDate: '2026-03-05', bookingId: 'b3', clientId: 'c3', createdAt: '2026-02-26' },
  { id: 't4', title: 'Process Dubois checkout', description: 'Coordinate Cheval Blanc checkout, arrange airport transfer, send feedback survey.', status: 'todo', priority: 'high', assigneeId: 'u4', assigneeName: 'David Nakamura', dueDate: '2026-03-05', bookingId: 'b4', clientId: 'c5', createdAt: '2026-02-27' },
  { id: 't5', title: 'Collect overdue payment - Ashworth', description: 'Follow up on second installment of €29,750 for Soneva Fushi booking.', status: 'todo', priority: 'urgent', assigneeId: 'u5', assigneeName: 'Sophie Laurent', dueDate: '2026-03-01', bookingId: 'b1', clientId: 'c1', createdAt: '2026-02-21' },
  { id: 't6', title: 'Al-Rashid dietary requirements', description: 'Confirm halal catering and dietary preferences with Soneva Fushi kitchen.', status: 'done', priority: 'medium', assigneeId: 'u4', assigneeName: 'David Nakamura', dueDate: '2026-02-28', bookingId: 'b5', clientId: 'c7', createdAt: '2026-02-15' },
  { id: 't7', title: 'Bergström wellness consultation', description: 'Schedule pre-arrival wellness consultation call with SHA clinic.', status: 'todo', priority: 'low', assigneeId: 'u3', assigneeName: 'Isabella Fontaine', dueDate: '2026-03-15', bookingId: 'b7', clientId: 'c8', createdAt: '2026-02-28' },
  { id: 't8', title: 'Monthly commission reconciliation', description: 'Reconcile February commissions across all bookings and generate finance report.', status: 'in-progress', priority: 'high', assigneeId: 'u5', assigneeName: 'Sophie Laurent', dueDate: '2026-03-05', createdAt: '2026-02-28' },
]

export const chatChannels: ChatChannel[] = [
  { id: 'ch1', name: 'general', type: 'channel', lastMessage: 'Team meeting at 3pm today', lastMessageAt: '2026-03-01T09:00:00Z', unreadCount: 2, members: ['u1', 'u2', 'u3', 'u4', 'u5'] },
  { id: 'ch2', name: 'bookings', type: 'channel', lastMessage: 'Ashworth VIP arrival confirmed for March 5th', lastMessageAt: '2026-03-01T08:30:00Z', unreadCount: 5, members: ['u1', 'u2', 'u3', 'u4'] },
  { id: 'ch3', name: 'operations', type: 'channel', lastMessage: 'All pre-arrival checklists updated', lastMessageAt: '2026-02-28T17:00:00Z', unreadCount: 0, members: ['u1', 'u4', 'u5'] },
  { id: 'ch4', name: 'Marcus Rothwell', type: 'dm', lastMessage: 'Can you review the Tanaka proposal?', lastMessageAt: '2026-03-01T07:15:00Z', unreadCount: 1, members: ['u1', 'u2'] },
]

export const chatMessages: ChatMessage[] = [
  { id: 'm1', channelId: 'ch2', senderId: 'u2', senderName: 'Marcus Rothwell', content: 'Ashworth VIP arrival confirmed for March 5th. Soneva Fushi has the Royal Residence ready.', timestamp: '2026-03-01T08:30:00Z', bookingRef: 'b1' },
  { id: 'm2', channelId: 'ch2', senderId: 'u4', senderName: 'David Nakamura', content: 'Great, I\'ll coordinate the seaplane transfer and welcome package. Any special requests?', timestamp: '2026-03-01T08:35:00Z' },
  { id: 'm3', channelId: 'ch2', senderId: 'u2', senderName: 'Marcus Rothwell', content: 'Yes - she wants the sunset dinner setup on arrival night. Also remember, no shellfish.', timestamp: '2026-03-01T08:38:00Z', clientRef: 'c1' },
  { id: 'm4', channelId: 'ch2', senderId: 'u4', senderName: 'David Nakamura', content: 'Noted. I\'ll create the ops tasks now. Payment status?', timestamp: '2026-03-01T08:40:00Z' },
  { id: 'm5', channelId: 'ch2', senderId: 'u5', senderName: 'Sophie Laurent', content: 'Second installment of €29,750 is overdue. Following up with Victoria today.', timestamp: '2026-03-01T08:45:00Z', bookingRef: 'b1' },
  { id: 'm6', channelId: 'ch1', senderId: 'u1', senderName: 'Alexandra Chen', content: 'Team meeting at 3pm today. We\'ll review the March pipeline and upcoming check-ins.', timestamp: '2026-03-01T09:00:00Z' },
  { id: 'm7', channelId: 'ch1', senderId: 'u3', senderName: 'Isabella Fontaine', content: 'I\'ll have the Müller pre-arrival update ready by then.', timestamp: '2026-03-01T09:05:00Z' },
]

export const kpiMetrics: KpiMetric[] = [
  { label: 'Total Revenue', value: '€331,500', change: 12.5, changeLabel: 'vs last month', trend: 'up' },
  { label: 'Active Bookings', value: 6, change: 3, changeLabel: 'new this week', trend: 'up' },
  { label: 'Pipeline Value', value: '€43,500', change: -8.2, changeLabel: 'vs last month', trend: 'down' },
  { label: 'Avg Commission', value: '10.4%', change: 0.5, changeLabel: 'vs last month', trend: 'up' },
]

export const commandCenterItems: CommandCenterItem[] = [
  { id: 'cc1', type: 'check-in', title: 'Müller Family Check-in', subtitle: 'Alpina Gstaad • Panorama Penthouse', dueDate: '2026-03-02', priority: 'urgent', linkedId: 'b2', linkedType: 'booking' },
  { id: 'cc2', type: 'payment', title: 'Overdue: Ashworth 2nd Installment', subtitle: '€29,750 • Soneva Fushi booking', dueDate: '2026-02-20', priority: 'urgent', linkedId: 'b1', linkedType: 'booking' },
  { id: 'cc3', type: 'check-in', title: 'Ashworth VIP Arrival', subtitle: 'Soneva Fushi • Royal Residence', dueDate: '2026-03-05', priority: 'high', linkedId: 'b1', linkedType: 'booking' },
  { id: 'cc4', type: 'check-out', title: 'Dubois Departure', subtitle: 'Cheval Blanc St-Barth • Beach Front Suite', dueDate: '2026-03-05', priority: 'high', linkedId: 'b4', linkedType: 'booking' },
  { id: 'cc5', type: 'payment', title: 'Overdue: Al-Rashid 2nd Installment', subtitle: '€42,500 • Soneva Fushi booking', dueDate: '2026-03-01', priority: 'high', linkedId: 'b5', linkedType: 'booking' },
  { id: 'cc6', type: 'task', title: 'Confirm Müller family transfers', subtitle: 'Assigned to David Nakamura', dueDate: '2026-03-01', priority: 'urgent', linkedId: 't2', linkedType: 'task' },
  { id: 'cc7', type: 'payment', title: 'Osei Payment Due', subtitle: '€12,250 • Singita booking', dueDate: '2026-03-10', priority: 'medium', linkedId: 'b6', linkedType: 'booking' },
  { id: 'cc8', type: 'check-in', title: 'Al-Rashid VIP Arrival', subtitle: 'Soneva Fushi • Royal Residence', dueDate: '2026-03-15', priority: 'medium', linkedId: 'b5', linkedType: 'booking' },
]

export const transactions: Transaction[] = [
  { id: 'tx1', bookingId: 'b1', clientName: 'Victoria Ashworth', amount: 29750, type: 'payment', status: 'completed', method: 'Wire Transfer', date: '2026-01-18' },
  { id: 'tx2', bookingId: 'b2', clientName: 'Robert & Elena Müller', amount: 49000, type: 'payment', status: 'completed', method: 'Credit Card', date: '2025-12-28' },
  { id: 'tx3', bookingId: 'b4', clientName: 'Pierre & Claire Dubois', amount: 56000, type: 'payment', status: 'completed', method: 'Wire Transfer', date: '2025-11-20' },
  { id: 'tx4', bookingId: 'b5', clientName: 'Mohammed Al-Rashid', amount: 42500, type: 'payment', status: 'completed', method: 'Wire Transfer', date: '2026-01-14' },
  { id: 'tx5', bookingId: 'b6', clientName: 'Amara Osei', amount: 12250, type: 'payment', status: 'completed', method: 'Credit Card', date: '2026-02-09' },
  { id: 'tx6', bookingId: 'b8', clientName: 'Victoria Ashworth', amount: 14000, type: 'payment', status: 'completed', method: 'Wire Transfer', date: '2025-10-25' },
  { id: 'tx7', bookingId: 'b8', clientName: 'Victoria Ashworth', amount: 1120, type: 'commission', status: 'completed', method: 'Internal', date: '2026-01-20' },
  { id: 'tx8', bookingId: 'b2', clientName: 'Robert & Elena Müller', amount: 4900, type: 'commission', status: 'pending', method: 'Internal', date: '2026-03-10' },
]

export const revenueChartData = [
  { month: 'Sep', revenue: 95000, bookings: 4 },
  { month: 'Oct', revenue: 120000, bookings: 5 },
  { month: 'Nov', revenue: 145000, bookings: 6 },
  { month: 'Dec', revenue: 180000, bookings: 8 },
  { month: 'Jan', revenue: 210000, bookings: 7 },
  { month: 'Feb', revenue: 250000, bookings: 9 },
  { month: 'Mar', revenue: 331500, bookings: 6 },
]

export const bookingsByStatus = [
  { name: 'Quote', value: 2, color: '#888888' },
  { name: 'Confirmed', value: 3, color: '#8A9A5B' },
  { name: 'Pre-Arrival', value: 1, color: '#C6AB62' },
  { name: 'In-Stay', value: 1, color: '#22A366' },
  { name: 'Post-Stay', value: 1, color: '#6B7280' },
]

export const calendarEvents = [
  { id: 'ev1', title: 'Müller Check-in', date: '2026-03-02', type: 'check-in' as const, bookingId: 'b2' },
  { id: 'ev2', title: 'Dubois Check-out', date: '2026-03-05', type: 'check-out' as const, bookingId: 'b4' },
  { id: 'ev3', title: 'Ashworth Check-in', date: '2026-03-05', type: 'check-in' as const, bookingId: 'b1' },
  { id: 'ev4', title: 'Ashworth Check-out', date: '2026-03-12', type: 'check-out' as const, bookingId: 'b1' },
  { id: 'ev5', title: 'Al-Rashid Check-in', date: '2026-03-15', type: 'check-in' as const, bookingId: 'b5' },
  { id: 'ev6', title: 'Osei Check-in', date: '2026-03-20', type: 'check-in' as const, bookingId: 'b6' },
  { id: 'ev7', title: 'Al-Rashid Check-out', date: '2026-03-25', type: 'check-out' as const, bookingId: 'b5' },
  { id: 'ev8', title: 'Osei Check-out', date: '2026-03-27', type: 'check-out' as const, bookingId: 'b6' },
  { id: 'ev9', title: 'Payment Due: Osei', date: '2026-03-10', type: 'payment' as const, bookingId: 'b6' },
]
