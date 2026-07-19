import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Outlet } from 'react-router-dom';
import { Bell, LogOut, Sun, Moon } from 'lucide-react';
import AdminSidebar from '../components/admin/AdminSidebar';
import NotificationsModal from '../components/admin/NotificationsModal';
import LogoutModal from '../components/admin/LogoutModal';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { mockNotifications as initialNotifications } from '../utils/mockData';

export default function AdminLayout() {
  const { logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showLogout, setShowLogout] = useState(false);
  const [notifications, setNotifications] = useState(initialNotifications);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const handleDeleteAll = () => {
    setNotifications([]);
  };

  const handleMarkRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-brand-dark" data-theme={theme}>
      <AdminSidebar onLogoutClick={() => setShowLogout(true)} />

      <div className="ml-64">
        <header className="h-16 flex items-center justify-end px-6 gap-3 border-b border-brand-border bg-brand-dark/80 backdrop-blur-sm sticky top-0 z-30">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl hover:bg-brand-dark2/50 transition-colors"
          >
            {theme === 'dark' ? (
              <Moon size={20} className="text-gray-400 hover:text-cyan transition-colors" />
            ) : (
              <Sun size={20} className="text-amber" />
            )}
          </button>

          <button
            onClick={() => setShowNotifications(true)}
            className="relative p-2 rounded-xl hover:bg-brand-dark2/50 transition-colors"
          >
            <Bell size={20} className="text-gray-400 hover:text-cyan transition-colors" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose text-brand-dark text-[10px] font-bold flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setShowLogout(true)}
            className="p-2 rounded-xl hover:bg-brand-dark2/50 transition-colors"
          >
            <LogOut size={20} className="admin-logout-icon transition-colors" />
          </button>
        </header>

        <main className="min-h-[calc(100vh-4rem)]">
          <Outlet />
        </main>
      </div>

      <NotificationsModal
        isOpen={showNotifications}
        onClose={() => setShowNotifications(false)}
        notifications={notifications}
        onMarkAllRead={handleMarkAllRead}
        onDeleteAll={handleDeleteAll}
        onMarkRead={handleMarkRead}
      />

      <LogoutModal
        isOpen={showLogout}
        onClose={() => setShowLogout(false)}
        onConfirm={handleLogout}
      />
    </div>
  );
}
