import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Calendar, ChevronDown, LogOut, User, LayoutList, Sun, Moon } from 'lucide-react';
import { NAV_LINKS } from '../utils/constants';
import { useUserAuth } from '../context/UserAuthContext';
import { useTheme } from '../context/ThemeContext';
import Button from '../components/Button';
import logo from '../assets/images/logo.jpg';

const servicesDropdown = [
  { name: 'Services', path: '/services' },
  { name: 'Rentals', path: '/rentals' },
  { name: 'Sales', path: '/sales' },
];

export default function Navbar() {
  const { isLoggedIn, currentUser, logout } = useUserAuth();
  const { theme, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isMobileOpen]);

  const goToBooking = () => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    if (!isLoggedIn) {
      navigate('/signup?redirect=/booking');
    } else {
      navigate('/booking');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
    setUserMenuOpen(false);
  };

  const isServicePath = servicesDropdown.some((s) => location.pathname === s.path);

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'bg-brand-dark/90 backdrop-blur-xl border-b border-white/5 py-3'
            : 'bg-transparent py-5'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="container-premium px-6 flex items-center justify-between">
          <Link to="/" className="flex items-center group">
            <img
              src={logo}
              alt="Virtuoso"
              className="w-14 h-14 lg:w-20 lg:h-20 rounded-xl object-cover"
            />
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              if (link.name === 'Services') {
                return (
                  <div
                    key="services"
                    className="relative"
                    onMouseEnter={() => setDropdownOpen(true)}
                    onMouseLeave={() => setDropdownOpen(false)}
                  >
                    <button
                      className="relative px-4 py-2 text-sm font-medium transition-colors duration-300 group flex items-center gap-1"
                    >
                      <span className={`transition-colors duration-300 ${
                        isServicePath ? 'text-cyan' : 'text-gray-400 hover:text-brand-white'
                      }`}>
                        Services
                      </span>
                      <ChevronDown size={14} className={`transition-transform duration-300 ${dropdownOpen ? 'rotate-180' : ''} ${isServicePath ? 'text-cyan' : 'text-gray-400'}`} />
                      {isServicePath && (
                        <motion.div
                          className="absolute bottom-0 left-4 right-4 h-0.5 bg-cyan rounded-full"
                          layoutId="navbar-indicator"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      )}
                    </button>
                    <AnimatePresence>
                      {dropdownOpen && (
                        <motion.div
                          className="absolute left-0 top-full mt-1 w-48 glass rounded-xl py-2 overflow-hidden z-50"
                          initial={{ opacity: 0, y: -8, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -8, scale: 0.96 }}
                          transition={{ duration: 0.2 }}
                        >
                          {servicesDropdown.map((item, i) => (
                            <motion.div
                              key={item.path}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.05 }}
                            >
                              <Link
                                to={item.path}
                                className={`block px-5 py-2.5 text-sm font-medium transition-colors ${
                                  location.pathname === item.path
                                    ? 'text-cyan bg-cyan/5'
                                    : 'text-gray-400 hover:text-brand-white hover:bg-white/5'
                                }`}
                              >
                                {item.name}
                              </Link>
                            </motion.div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className="relative px-4 py-2 text-sm font-medium transition-colors duration-300 group"
                >
                  <span className={`transition-colors duration-300 ${
                    location.pathname === link.path
                      ? 'text-cyan'
                      : 'text-gray-400 hover:text-brand-white'
                  }`}>
                    {link.name}
                  </span>
                  {location.pathname === link.path && (
                    <motion.div
                      className="absolute bottom-0 left-4 right-4 h-0.5 bg-cyan rounded-full"
                      layoutId="navbar-indicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl hover:bg-white/5 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <Moon size={18} className="text-gray-400 hover:text-cyan transition-colors" />
              ) : (
                <Sun size={18} className="text-amber" />
              )}
            </button>
            {isLoggedIn ? (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl glass border border-white/5 hover:border-cyan/20 transition-all"
                >
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-cyan/20 to-lime/20 flex items-center justify-center border border-cyan/20">
                    <User size={14} className="text-cyan" />
                  </div>
                  <span className="text-sm font-medium text-brand-white">{currentUser?.name?.split(' ')[0]}</span>
                  <ChevronDown size={14} className={`text-gray-400 transition-transform ${userMenuOpen ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {userMenuOpen && (
                    <motion.div
                      className="absolute right-0 top-full mt-2 w-56 glass rounded-2xl py-3 overflow-hidden border border-white/5 z-50"
                      initial={{ opacity: 0, y: -8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.96 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="px-5 py-2 border-b border-white/5 mb-2">
                        <p className="text-sm font-semibold text-brand-white truncate">{currentUser?.name}</p>
                        <p className="text-xs text-gray-500 truncate">{currentUser?.email}</p>
                      </div>
                      <button
                        onClick={() => { navigate('/my-bookings'); setUserMenuOpen(false); }}
                        className="w-full flex items-center gap-3 px-5 py-2.5 text-sm text-gray-400 hover:text-cyan hover:bg-white/5 transition-colors"
                      >
                        <LayoutList size={16} />
                        My Bookings
                      </button>
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-5 py-2.5 text-sm text-gray-400 hover:text-rose hover:bg-white/5 transition-colors"
                      >
                        <LogOut size={16} />
                        Logout
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Button size="sm" variant="outline" onClick={() => navigate('/signup')}>
                Sign Up
              </Button>
            )}
            <Button
              size="sm"
              icon={Calendar}
              onClick={goToBooking}
            >
              Book Now
            </Button>
          </div>

          <button
            className="lg:hidden p-2 rounded-xl hover:bg-white/5 transition-colors"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            aria-label="Toggle menu"
          >
            {isMobileOpen ? (
              <X size={24} className="text-brand-white" />
            ) : (
              <Menu size={24} className="text-brand-white" />
            )}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            className="fixed inset-0 z-30 bg-brand-dark/95 backdrop-blur-xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="flex flex-col items-center justify-center h-full gap-8">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    to={link.path}
                    className={`text-2xl font-display font-bold transition-colors duration-300 ${
                      location.pathname === link.path
                        ? 'text-cyan'
                        : 'text-gray-400 hover:text-brand-white'
                    }`}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              {servicesDropdown.filter(s => s.name !== 'Services').map((item, i) => (
                <motion.div
                  key={item.path}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: (NAV_LINKS.length + i) * 0.1 }}
                >
                  <Link
                    to={item.path}
                    className={`text-lg font-medium transition-colors duration-300 ${
                      location.pathname === item.path
                        ? 'text-cyan'
                        : 'text-gray-400 hover:text-brand-white'
                    }`}
                  >
                    {item.name}
                  </Link>
                </motion.div>
              ))}
              {!isLoggedIn ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: (NAV_LINKS.length + servicesDropdown.length) * 0.1 }}
                >
                  <Button size="lg" variant="outline" onClick={() => navigate('/signup')}>
                    Sign Up
                  </Button>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: (NAV_LINKS.length + servicesDropdown.length) * 0.1 }}
                  className="flex flex-col items-center gap-4"
                >
                  <span className="text-brand-white font-medium">{currentUser?.name}</span>
                  <button
                    onClick={() => navigate('/my-bookings')}
                    className="text-lg font-medium text-cyan hover:text-lime transition-colors"
                  >
                    My Bookings
                  </button>
                  <button
                    onClick={handleLogout}
                    className="text-lg font-medium text-gray-400 hover:text-rose transition-colors"
                  >
                    Logout
                  </button>
                </motion.div>
              )}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: (NAV_LINKS.length + servicesDropdown.length + (isLoggedIn ? 3 : 1)) * 0.1 }}
              >
                <Button size="lg" icon={Calendar} onClick={goToBooking}>
                  Book Now
                </Button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
