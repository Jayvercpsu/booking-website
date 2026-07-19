import { useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, CalendarCheck, Users, MessageSquare, Package, ShoppingBag, ClipboardList, Star, LogOut, UserCheck } from 'lucide-react';
import logo from '../../assets/images/logo.jpg';

const navLinks = [
  { path: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/admin/bookings', label: 'Bookings', icon: CalendarCheck },
  { path: '/admin/rentals', label: 'Rentals', icon: Package },
  { path: '/admin/sales', label: 'Sales', icon: ShoppingBag },
  { path: '/admin/inventory', label: 'Inventory', icon: ClipboardList },
  { path: '/admin/users', label: 'Users', icon: UserCheck },
  { path: '/admin/subscribers', label: 'Subscribers', icon: Users },
  { path: '/admin/reviews', label: 'Reviews', icon: Star },
  { path: '/admin/messages', label: 'Messages', icon: MessageSquare },
];

export default function AdminSidebar({ onLogoutClick }) {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-brand-dark border-r border-brand-border flex flex-col z-40">
      <div className="border-b border-brand-border px-6 py-6">
        <div
          className="flex cursor-pointer items-center gap-4"
          onClick={() => navigate('/admin')}
        >
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan/20 to-lime/20 flex items-center justify-center border border-cyan/20 flex-shrink-0">
            <img src={logo} alt="Logo" className="w-16 h-16 rounded-xl object-cover" />
          </div>
          <div>
            <p className="text-xl font-display font-bold text-brand-white leading-tight">Virtuoso</p>
            <span className="text-[11px] font-semibold tracking-[0.25em] uppercase text-cyan">Admin</span>
          </div>
        </div>
      </div>

      <nav className="flex-1 py-4">
        {navLinks.map((link) => {
          const isActive = link.path === '/admin'
            ? location.pathname === '/admin'
            : location.pathname.startsWith(link.path);
          const Icon = link.icon;
          return (
            <button
              key={link.path}
              onClick={() => navigate(link.path)}
              className={`w-full flex items-center gap-3 px-6 py-3 text-sm font-medium transition-all ${
                isActive
                  ? 'text-cyan bg-cyan/10 border-r-2 border-r-cyan'
                  : 'text-gray-400 hover:text-brand-white hover:bg-brand-dark2/50'
              }`}
            >
              <Icon size={20} />
              {link.label}
            </button>
          );
        })}
      </nav>

      <div className="px-6 py-4 border-t border-brand-border flex justify-center">
        <button
          onClick={onLogoutClick}
          className="flex items-center gap-2 text-sm font-medium text-gray-400 hover:text-rose transition-colors"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </aside>
  );
}
