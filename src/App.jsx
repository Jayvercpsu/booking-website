import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { BookingProvider } from './context/BookingContext';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { UserAuthProvider } from './context/UserAuthContext';
import AppRoutes from './routes';
import ScrollToTop from './components/ScrollToTop';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ThemeProvider>
          <UserAuthProvider>
          <BookingProvider>
          <AppRoutes />
          <ScrollToTop />
          <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#2a1520',
              color: '#FEFEFE',
              border: '1px solid rgba(34, 220, 217, 0.15)',
              borderRadius: '12px',
            },
            success: {
              iconTheme: { primary: '#22DCD9', secondary: '#15030F' },
            },
            error: {
              iconTheme: { primary: '#ef4444', secondary: '#fff' },
            },
          }}
        />
        </BookingProvider>
        </UserAuthProvider>
        </ThemeProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
