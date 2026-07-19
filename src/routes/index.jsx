import { lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import MainLayout from '../layouts/MainLayout';
import AdminLayout from '../layouts/AdminLayout';
import ProtectedRoute from '../components/ProtectedRoute';
import UserProtectedRoute from '../components/UserProtectedRoute';

const Home = lazy(() => import('../pages/Home'));
const Services = lazy(() => import('../pages/Services'));
const Rentals = lazy(() => import('../pages/Rentals'));
const Sales = lazy(() => import('../pages/Sales'));
const SaleProduct = lazy(() => import('../pages/SaleProduct'));
const Gallery = lazy(() => import('../pages/Gallery'));
const Booking = lazy(() => import('../pages/Booking'));
const About = lazy(() => import('../pages/About'));
const Contact = lazy(() => import('../pages/Contact'));
const Faq = lazy(() => import('../pages/Faq'));
const NotFound = lazy(() => import('../pages/NotFound'));
const Login = lazy(() => import('../pages/admin/Login'));
const Dashboard = lazy(() => import('../pages/admin/Dashboard'));
const Bookings = lazy(() => import('../pages/admin/Bookings'));
const BookingDetail = lazy(() => import('../pages/admin/BookingDetail'));
const AdminRentals = lazy(() => import('../pages/admin/Rentals'));
const AdminSales = lazy(() => import('../pages/admin/Sales'));
const SaleDetail = lazy(() => import('../pages/admin/SaleDetail'));
const Subscribers = lazy(() => import('../pages/admin/Subscribers'));
const Messages = lazy(() => import('../pages/admin/Messages'));
const MessageDetail = lazy(() => import('../pages/admin/MessageDetail'));
const RentalDetail = lazy(() => import('../pages/admin/RentalDetail'));
const AddRental = lazy(() => import('../pages/admin/AddRental'));
const AddProduct = lazy(() => import('../pages/admin/AddProduct'));
const Inventory = lazy(() => import('../pages/admin/Inventory'));
const Reviews = lazy(() => import('../pages/admin/Reviews'));
const AdminUsers = lazy(() => import('../pages/admin/Users'));
const AuthPage = lazy(() => import('../pages/user/AuthPage'));
const MyBookings = lazy(() => import('../pages/user/MyBookings'));

function RouteLoader() {
  return (
    <div className="min-h-screen bg-brand-dark" aria-label="Loading page" />
  );
}

export default function AppRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Suspense fallback={<RouteLoader />}>
        <Routes location={location} key={location.pathname}>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/rentals" element={<Rentals />} />
            <Route path="/sales" element={<Sales />} />
            <Route path="/sales/:id" element={<SaleProduct />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/login" element={<AuthPage />} />
            <Route path="/signup" element={<AuthPage />} />
            <Route path="/my-bookings" element={<UserProtectedRoute><MyBookings /></UserProtectedRoute>} />
            <Route path="/booking" element={<UserProtectedRoute><Booking /></UserProtectedRoute>} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/faq" element={<Faq />} />
            <Route path="*" element={<NotFound />} />
          </Route>

          <Route path="/admin/login" element={<Login />} />

          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="bookings" element={<Bookings />} />
            <Route path="bookings/:id" element={<BookingDetail />} />
            <Route path="rentals" element={<AdminRentals />} />
            <Route path="rentals/add" element={<AddRental />} />
            <Route path="rentals/:id" element={<RentalDetail />} />
            <Route path="sales" element={<AdminSales />} />
            <Route path="sales/add" element={<AddProduct />} />
            <Route path="sales/:id" element={<SaleDetail />} />
            <Route path="inventory" element={<Inventory />} />
            <Route path="subscribers" element={<Subscribers />} />
            <Route path="reviews" element={<Reviews />} />
            <Route path="messages" element={<Messages />} />
            <Route path="messages/:id" element={<MessageDetail />} />
            <Route path="users" element={<AdminUsers />} />
          </Route>
        </Routes>
      </Suspense>
    </AnimatePresence>
  );
}
