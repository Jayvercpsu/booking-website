export const mockBookings = [
  { id: 1, customerName: 'Juan Dela Cruz', email: 'juan@email.com', phone: '09171234567', eventName: 'Juan & Maria Wedding', eventType: 'Wedding', eventDate: '2026-01-15', location: 'Waterfront Hotel, Cebu', amount: 150000, status: 'confirmed', services: ['LED Wall', 'Sound System'], notes: 'Need extra microphone for choir', createdAt: '2025-11-01' },
  { id: 2, customerName: 'Maria Santos', email: 'maria@email.com', phone: '09172345678', eventName: 'Corporate Year-End Party', eventType: 'Corporate', eventDate: '2026-02-20', location: 'Shangri-La Mactan', amount: 280000, status: 'confirmed', services: ['LED Wall', 'Sound System', 'Lighting'], notes: 'Company annual party, need stage setup', createdAt: '2025-11-05' },
  { id: 3, customerName: 'Pedro Gonzales', email: 'pedro@email.com', phone: '09173456789', eventName: 'Outdoor Concert', eventType: 'Concert', eventDate: '2026-03-10', location: 'SRP Grounds, Cebu', amount: 500000, status: 'pending', services: ['Sound System', 'Lighting', 'Stage Setup'], notes: 'Large outdoor event, need generator', createdAt: '2025-11-10' },
  { id: 4, customerName: 'Ana Lim', email: 'ana@email.com', phone: '09174567890', eventName: 'Birthday Celebration', eventType: 'Birthday', eventDate: '2026-01-25', location: 'Private Resort, Lapu-Lapu', amount: 85000, status: 'confirmed', services: ['Sound System', 'Lighting'], notes: 'Garden setup', createdAt: '2025-11-15' },
  { id: 5, customerName: 'Carlos Reyes', email: 'carlos@email.com', phone: '09175678901', eventName: 'School Foundation Day', eventType: 'School Event', eventDate: '2026-02-05', location: 'Cebu Normal University', amount: 120000, status: 'cancelled', services: ['Sound System', 'LED Wall'], notes: 'Cancelled due to schedule conflict', createdAt: '2025-10-20' },
  { id: 6, customerName: 'Lisa Tan', email: 'lisa@email.com', phone: '09176789012', eventName: 'Fashion Show', eventType: 'Corporate', eventDate: '2026-04-01', location: 'Ayala Center Cebu', amount: 320000, status: 'pending', services: ['LED Wall', 'Lighting', 'Stage Setup'], notes: 'Runway lighting is critical', createdAt: '2025-11-20' },
  { id: 7, customerName: 'Ramon Bautista', email: 'ramon@email.com', phone: '09177890123', eventName: 'Music Festival', eventType: 'Festival', eventDate: '2026-05-15', location: 'Plaza Independencia', amount: 750000, status: 'confirmed', services: ['Sound System', 'Lighting', 'LED Wall', 'Stage Setup'], notes: '3-day festival, need full production', createdAt: '2025-09-15' },
  { id: 8, customerName: 'Grace Villanueva', email: 'grace@email.com', phone: '09178901234', eventName: 'Wedding Reception', eventType: 'Wedding', eventDate: '2026-03-20', location: 'Marco Polo Plaza', amount: 180000, status: 'pending', services: ['Sound System', 'Lighting'], notes: 'Indoor ballroom', createdAt: '2025-11-25' },
  { id: 9, customerName: 'Ben Torres', email: 'ben@email.com', phone: '09179012345', eventName: 'Product Launch', eventType: 'Corporate', eventDate: '2026-02-28', location: 'Oakridge Business Park', amount: 200000, status: 'confirmed', services: ['LED Wall', 'Sound System'], notes: 'Need 2 wireless mics', createdAt: '2025-11-28' },
  { id: 10, customerName: 'Diana Mercado', email: 'diana@email.com', phone: '09170123456', eventName: 'Debut Party', eventType: 'Birthday', eventDate: '2026-04-10', location: 'Grand Convention Center', amount: 95000, status: 'cancelled', services: ['Sound System', 'Lighting'], notes: 'Rescheduled to later date', createdAt: '2025-10-10' },
  { id: 11, customerName: 'Kevin Cruz', email: 'kevin@email.com', phone: '09171234568', eventName: 'Battle of the Bands', eventType: 'Concert', eventDate: '2026-06-01', location: 'SM Seaside', amount: 400000, status: 'pending', services: ['Sound System', 'Lighting', 'Stage Setup'], notes: 'Multiple bands, quick changeovers', createdAt: '2025-12-01' },
  { id: 12, customerName: 'Sophia Garcia', email: 'sophia@email.com', phone: '09172345679', eventName: 'Charity Gala', eventType: 'Corporate', eventDate: '2026-03-05', location: 'Radisson Blu', amount: 250000, status: 'confirmed', services: ['LED Wall', 'Sound System', 'Lighting'], notes: 'Formal event, red carpet setup', createdAt: '2025-12-05' },
  { id: 13, customerName: 'Mark Delos Santos', email: 'mark@email.com', phone: '09173456780', eventName: 'Town Fiesta', eventType: 'Festival', eventDate: '2026-05-01', location: 'Argao Town Plaza', amount: 180000, status: 'pending', services: ['Sound System', 'Lighting'], notes: 'Outdoor stage in plaza', createdAt: '2025-12-10' },
  { id: 14, customerName: 'Julia Fernandez', email: 'julia@email.com', phone: '09174567891', eventName: 'Graduation Ball', eventType: 'School Event', eventDate: '2026-04-25', location: 'Waterfront Hotel', amount: 130000, status: 'confirmed', services: ['Sound System', 'Lighting', 'Stage Setup'], notes: 'Formal ball, photo booth area', createdAt: '2025-12-15' },
  { id: 15, customerName: 'Antonio Lopez', email: 'antonio@email.com', phone: '09175678902', eventName: 'Christmas Party', eventType: 'Corporate', eventDate: '2026-12-10', location: 'IT Park Cebu', amount: 160000, status: 'pending', services: ['Sound System', 'LED Wall'], notes: 'Company Christmas party', createdAt: '2025-12-20' },
];

export const mockSubscribers = [
  { id: 1, email: 'juan@email.com', subscribedAt: '2025-06-15', status: 'active' },
  { id: 2, email: 'maria@email.com', subscribedAt: '2025-07-20', status: 'active' },
  { id: 3, email: 'pedro@email.com', subscribedAt: '2025-08-01', status: 'active' },
  { id: 4, email: 'ana@email.com', subscribedAt: '2025-08-15', status: 'unsubscribed' },
  { id: 5, email: 'carlos@email.com', subscribedAt: '2025-09-01', status: 'active' },
  { id: 6, email: 'lisa@email.com', subscribedAt: '2025-09-10', status: 'active' },
  { id: 7, email: 'grace@email.com', subscribedAt: '2025-10-01', status: 'active' },
  { id: 8, email: 'ben@email.com', subscribedAt: '2025-10-15', status: 'unsubscribed' },
  { id: 9, email: 'diana@email.com', subscribedAt: '2025-11-01', status: 'active' },
  { id: 10, email: 'kevin@email.com', subscribedAt: '2025-11-10', status: 'active' },
  { id: 11, email: 'sophia@email.com', subscribedAt: '2025-11-20', status: 'active' },
  { id: 12, email: 'mark@email.com', subscribedAt: '2025-12-01', status: 'active' },
  { id: 13, email: 'julia@email.com', subscribedAt: '2025-12-05', status: 'active' },
  { id: 14, email: 'antonio@email.com', subscribedAt: '2025-12-10', status: 'unsubscribed' },
];

export const mockNotifications = [
  { id: 1, title: 'New Booking', message: 'Pedro Gonzales booked Outdoor Concert - ₱500,000', time: '2 hours ago', read: false },
  { id: 2, title: 'Payment Received', message: 'Juan Dela Cruz completed payment for Wedding - ₱150,000', time: '5 hours ago', read: false },
  { id: 3, title: 'New Subscriber', message: 'julia@email.com subscribed to newsletter', time: '1 day ago', read: true },
  { id: 4, title: 'Booking Cancelled', message: 'Carlos Reyes cancelled School Foundation Day booking', time: '2 days ago', read: true },
  { id: 5, title: 'Booking Confirmed', message: 'Ramon Bautista\'s Music Festival booking has been confirmed', time: '3 days ago', read: true },
];

export const dashboardStats = {
  totalRevenue: 2850000,
  totalBookings: 15,
  confirmedBookings: 8,
  pendingBookings: 5,
  cancelledBookings: 2,
  activeSubscribers: 10,
  unreadMessages: 4,
  revenueGrowth: 12.5,
  bookingGrowth: 8.3,
  subscriberGrowth: 15.2,
  monthlyRevenue: [
    { month: 'Aug', amount: 320000 },
    { month: 'Sep', amount: 480000 },
    { month: 'Oct', amount: 250000 },
    { month: 'Nov', amount: 560000 },
    { month: 'Dec', amount: 720000 },
    { month: 'Jan', amount: 520000 },
  ],
};

export const mockMessages = [
  { id: 1, name: 'Elena Rodriguez', email: 'elena@email.com', phone: '09171234501', subject: 'Wedding Package Inquiry', message: 'Good day! We are interested in your full wedding AV package for our December wedding. Can you provide a quote for LED wall and sound system?', date: '2026-01-10', read: false },
  { id: 2, name: 'Michael Tan', email: 'michael@email.com', phone: '09171234502', subject: 'Corporate Event Booking', message: 'We need AV setup for our annual sales conference. Expected audience of 500 people. Please send us your available packages.', date: '2026-01-12', read: false },
  { id: 3, name: 'Sofia Reyes', email: 'sofia@email.com', phone: '09171234503', subject: 'Equipment Rental', message: 'Hi! Do you offer standalone equipment rental without technicians? We have our own team but need additional LED panels.', date: '2026-01-14', read: false },
  { id: 4, name: 'David Cruz', email: 'david@email.com', phone: '09171234504', subject: 'Concert Sound System', message: 'Looking for a high-end sound system for a 2000-capacity outdoor concert in March. Please quote your top-tier package.', date: '2026-01-15', read: true },
  { id: 5, name: 'Angela Villanueva', email: 'angela@email.com', phone: '09171234505', subject: 'School Event Discount', message: 'We are a public school organizing our foundation day. Do you offer special rates or discounts for educational institutions?', date: '2026-01-16', read: false },
  { id: 6, name: 'Robert Lim', email: 'robert@email.com', phone: '09171234506', subject: 'Technical Specifications', message: 'Can you send me the technical specs of your LED wall products? Specifically interested in pixel pitch and brightness ratings.', date: '2026-01-18', read: true },
  { id: 7, name: 'Catherine Santos', email: 'catherine@email.com', phone: '09171234507', subject: 'Birthday Party Setup', message: 'Planning a 50th birthday celebration for 150 guests. Need sound system and basic lighting. Please send package options and pricing.', date: '2026-01-20', read: false },
  { id: 8, name: 'Jose Fernandez', email: 'jose@email.com', phone: '09171234508', subject: 'Festival Production', message: 'We are organizing a 3-day music festival and need full production support including stage, sound, lighting, and LED walls. Looking for a production partner.', date: '2026-01-22', read: true },
  { id: 9, name: 'Maria Gonzales', email: 'maria.g@email.com', phone: '09171234509', subject: 'Booking Confirmation', message: 'I just submitted a booking online but haven\'t received any confirmation. Can you check on the status of my reservation?', date: '2026-01-25', read: false },
  { id: 10, name: 'Antonio Lee', email: 'antonio.lee@email.com', phone: '09171234510', subject: 'Partnership Inquiry', message: 'We are an event planning company looking for a reliable AV partner. Would love to discuss potential collaboration opportunities.', date: '2026-01-28', read: false },
];

export const mockRentals = [
  { id: 1, name: 'LED Panel P2.9', category: 'LED Wall', pricePerDay: 15000, status: 'available', image: 'https://images.unsplash.com/photo-1550684376-efcbd6e3f031?w=200&q=60' },
  { id: 2, name: 'LED Panel P4.8', category: 'LED Wall', pricePerDay: 12000, status: 'available', image: 'https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=200&q=60' },
  { id: 3, name: 'Line Array Speaker System', category: 'Sound', pricePerDay: 25000, status: 'rented', image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=200&q=60' },
  { id: 4, name: 'Active PA Speaker Pair', category: 'Sound', pricePerDay: 8000, status: 'available', image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=200&q=60' },
  { id: 5, name: 'Moving Head Beam Light', category: 'Lighting', pricePerDay: 5000, status: 'available', image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=200&q=60' },
  { id: 6, name: 'LED Wash Light Bar', category: 'Lighting', pricePerDay: 3500, status: 'maintenance', image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=200&q=60' },
  { id: 7, name: 'Stage Platform 4x4', category: 'Stage', pricePerDay: 4000, status: 'available', image: 'https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?w=200&q=60' },
  { id: 8, name: 'Truss System Kit', category: 'Stage', pricePerDay: 10000, status: 'rented', image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=200&q=60' },
];

export const mockReviews = [
  { id: 1, name: 'Sarah Johnson', email: 'sarah@email.com', rating: 5, content: 'Virtuoso transformed our gala night with their incredible LED wall and lighting setup. The visual quality was breathtaking and their team was exceptionally professional.', eventType: 'Gala', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80', role: 'Event Director', company: 'Prestige Events Co.', status: 'approved', submittedAt: '2026-01-15' },
  { id: 2, name: 'Michael Chen', email: 'michael@email.com', rating: 5, content: 'Best sound system we have ever rented. The clarity and coverage were phenomenal. Our audience was blown away by the audio quality.', eventType: 'Concert', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80', role: 'Music Festival Organizer', company: 'SoundWave Productions', status: 'approved', submittedAt: '2026-01-20' },
  { id: 3, name: 'Emily Rodriguez', email: 'emily@email.com', rating: 5, content: 'The lighting design for our client wedding was absolutely magical. Virtuoso understood our vision perfectly and delivered beyond expectations.', eventType: 'Wedding', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80', role: 'Wedding Planner', company: 'Dream Day Weddings', status: 'approved', submittedAt: '2026-02-01' },
  { id: 4, name: 'David Kim', email: 'david@email.com', rating: 5, content: 'Flawless execution for our annual conference. The stage setup and AV integration were world-class. Highly recommended for corporate events.', eventType: 'Corporate', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&q=80', role: 'Corporate Event Manager', company: 'TechVentures Inc.', status: 'approved', submittedAt: '2026-02-10' },
  { id: 5, name: 'Lisa Thompson', email: 'lisa@email.com', rating: 5, content: 'Working with Virtuoso was a game-changer for our concert series. Their technical expertise and equipment quality are second to none.', eventType: 'Concert', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&q=80', role: 'Concert Promoter', company: 'LiveNation PH', status: 'approved', submittedAt: '2026-02-15' },
  { id: 6, name: 'Carlos Reyes', email: 'carlos@email.com', rating: 4, content: 'Great service for our school event. The sound system was clear and the team was very accommodating with our budget constraints.', eventType: 'School Event', avatar: '', status: 'pending', submittedAt: '2026-03-01' },
  { id: 7, name: 'Maria Gonzales', email: 'maria.g@email.com', rating: 3, content: 'The LED wall was nice but we had some minor setup delays. Overall still a good experience.', eventType: 'Birthday', avatar: '', status: 'pending', submittedAt: '2026-03-05' },
];

export const mockUsers = [
  { id: 1, username: 'user', name: 'User', email: 'user@email.com', password: 'user', createdAt: '2026-01-01' },
];

export const mockSales = [
  { id: 1, name: 'Wireless Handheld Microphone', type: 'individual', category: 'Audio Equipment', price: 8500, stock: 15, status: 'in-stock', image: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=200&q=60' },
  { id: 2, name: 'Wireless Headset Microphone', type: 'individual', category: 'Audio Equipment', price: 12000, stock: 8, status: 'in-stock', image: 'https://images.unsplash.com/photo-1590650151152-662c6b653b39?w=200&q=60' },
  { id: 3, name: '15" Active PA Speaker', type: 'individual', category: 'Audio Equipment', price: 35000, stock: 5, status: 'in-stock', image: 'https://images.unsplash.com/photo-1545454675-3531f5430b87?w=200&q=60' },
  { id: 4, name: '18" Powered Subwoofer', type: 'individual', category: 'Audio Equipment', price: 55000, stock: 3, status: 'in-stock', image: 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=200&q=60' },
  { id: 5, name: 'DMX Lighting Controller', type: 'individual', category: 'Lighting Gear', price: 28000, stock: 4, status: 'low-stock', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=200&q=60' },
  { id: 6, name: 'Pro Cable Kit (10m)', type: 'individual', category: 'Accessories', price: 2500, stock: 50, status: 'in-stock', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=200&q=60' },
  { id: 7, name: 'Complete Wedding Package', type: 'package', category: 'Event Packages', price: 85000, stock: 10, status: 'in-stock', image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=200&q=60' },
  { id: 8, name: 'Full Concert Production Package', type: 'package', category: 'Event Packages', price: 250000, stock: 3, status: 'in-stock', image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=200&q=60' },
  { id: 9, name: 'Corporate Event Package', type: 'package', category: 'Event Packages', price: 65000, stock: 8, status: 'in-stock', image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=200&q=60' },
];
