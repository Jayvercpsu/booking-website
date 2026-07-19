import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { BookingProvider } from './context/BookingContext';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { UserAuthProvider } from './context/UserAuthContext';
import AppRoutes from './routes';
import ScrollToTop from './components/ScrollToTop';

function ThemedToaster() {
  const { theme } = useTheme();
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        style: {
          background: theme === 'dark' ? '#2a1520' : '#ffffff',
          color: theme === 'dark' ? '#FEFEFE' : '#1d1d1f',
          border: theme === 'dark' ? '1px solid rgba(34, 220, 217, 0.15)' : '1px solid rgba(0, 0, 0, 0.08)',
          borderRadius: '12px',
        },
        success: {
          iconTheme: { primary: '#22DCD9', secondary: theme === 'dark' ? '#15030F' : '#ffffff' },
        },
        error: {
          iconTheme: { primary: '#ef4444', secondary: '#fff' },
        },
      }}
    />
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ThemeProvider>
          <UserAuthProvider>
          <BookingProvider>
          <AppRoutes />
          <ScrollToTop />
          <ThemedToaster />
        </BookingProvider>
        </UserAuthProvider>
        </ThemeProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
