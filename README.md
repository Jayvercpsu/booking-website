# Virtuoso - Audio Visual Booking Website

A professional booking website for Virtuoso Audio Visual Solutions, an AV equipment rental company based in Cebu, Philippines. Built with React, Vite, and Tailwind CSS.

## Tech Stack

- **React** ^19.2.7 — UI framework
- **Vite** ^8.1.1 — Build tool & dev server
- **React Router DOM** ^7.18.1 — Client-side routing
- **Tailwind CSS** ^4.3.2 — Utility-first CSS
- **Framer Motion** ^12.42.2 — Animations
- **Swiper** ^14.0.5 — Touch carousels
- **Lucide React** ^1.24.0 — Icons
- **React Hook Form** ^7.81.0 — Form management
- **Zod** ^4.4.3 — Schema validation
- **React Hot Toast** ^2.6.0 — Notifications

## Features

### Public Site
- **Home** — Hero carousel, services preview, animated stats, gallery, testimonials, CTA
- **Services** — Overview of LED walls, sound systems, lighting, stage & trusses
- **Rentals** — Equipment catalog with search and category filters
- **Sales** — Products for sale catalog with stock tracking
- **Gallery** — Masonry image gallery with lightbox viewer
- **Booking** — Multi-step wizard (Customer Info Event Info Select Services Review)
- **About** — Company story, mission/vision, values, timeline
- **Contact** — Contact form, info cards, Google Maps embed
- **FAQ** — Accordion-style Q&A

### User Account
- **Sign Up / Login** — Combined page with animated toggle between sign up and login
- **My Bookings** — View, edit, and cancel your bookings

### Admin Panel (`/admin/login`)
- **Dashboard** — Revenue analytics, booking stats, trends, recent bookings
- **Bookings** — Full CRUD management with status tracking
- **Users** — List of registered users
- **Rentals** — Manage rental equipment inventory
- **Sales** — Manage products for sale
- **Inventory** — Combined stock management with inline quantity controls
- **Subscribers** — Newsletter subscriber list with Excel export
- **Reviews** — Approve/reject/delete customer reviews
- **Messages** — Contact form submissions

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── assets/images/        # Static images
├── components/
│   ├── admin/            # Admin-specific components (Sidebar, DataTable, etc.)
│   └── *.jsx             # Shared components (Button, Input, Modal, etc.)
├── context/              # React context providers
│   ├── AuthContext.jsx       # Admin authentication
│   ├── UserAuthContext.jsx   # User authentication & booking management
│   ├── BookingContext.jsx    # Booking form state
│   └── ThemeContext.jsx      # Admin theme (dark/light)
├── hooks/                # Custom hooks
├── layouts/              # Page layouts (MainLayout, AdminLayout)
├── pages/
│   ├── admin/            # Admin pages (Dashboard, Bookings, Users, etc.)
│   ├── user/             # User pages (AuthPage, MyBookings)
│   └── *.jsx             # Public pages (Home, Services, Booking, etc.)
├── routes/               # Route definitions
├── services/             # API client
└── utils/                # Constants, mock data, animations
```

## Routes

### Public Routes
| Path | Page |
|------|------|
| `/` | Home |
| `/services` | Services |
| `/rentals` | Rentals |
| `/sales` | Sales |
| `/sales/:id` | Product Detail |
| `/gallery` | Gallery |
| `/booking` | Booking (requires login) |
| `/signup` | Sign Up / Login |
| `/login` | Sign Up / Login |
| `/my-bookings` | My Bookings (requires login) |
| `/about` | About |
| `/contact` | Contact |
| `/faq` | FAQ |

### Admin Routes
| Path | Page |
|------|------|
| `/admin/login` | Admin Login |
| `/admin` | Dashboard |
| `/admin/bookings` | Manage Bookings |
| `/admin/bookings/:id` | Booking Detail |
| `/admin/users` | Registered Users |
| `/admin/rentals` | Manage Rentals |
| `/admin/rentals/add` | Add Rental |
| `/admin/rentals/:id` | Rental Detail |
| `/admin/sales` | Manage Sales |
| `/admin/sales/add` | Add Product |
| `/admin/sales/:id` | Sale Detail |
| `/admin/inventory` | Inventory Management |
| `/admin/subscribers` | Subscribers |
| `/admin/reviews` | Reviews |
| `/admin/messages` | Messages |
| `/admin/messages/:id` | Message Detail |

## Credentials

See `jayver-note.txt` for all login credentials.
