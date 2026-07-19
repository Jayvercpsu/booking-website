import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { LogIn, UserPlus, Mail, Lock, User, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { useUserAuth } from '../../context/UserAuthContext';
import Button from '../../components/Button';
import Input from '../../components/Input';
import toast from 'react-hot-toast';

export default function AuthPage() {
  const { login, signup } = useUserAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirect = searchParams.get('redirect') || '/my-bookings';

  const [mode, setMode] = useState('signup');
  const [form, setForm] = useState({ username: '', name: '', email: '', password: '', confirmPassword: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const toggleMode = () => {
    setMode((prev) => (prev === 'signup' ? 'login' : 'signup'));
    setForm({ username: '', name: '', email: '', password: '', confirmPassword: '' });
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    if (!form.username || !form.name || !form.email || !form.password || !form.confirmPassword) {
      toast.error('Please fill in all fields');
      return;
    }
    if (form.password !== form.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    if (form.password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setLoading(true);
    const result = signup(form.username, form.name, form.email, form.password);
    setLoading(false);
    if (result.success) {
      toast.success('Account created!');
      navigate(redirect);
    } else {
      toast.error(result.error);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!form.username || !form.password) {
      toast.error('Please fill in all fields');
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setLoading(true);
    const result = login(form.username, form.password);
    setLoading(false);
    if (result.success) {
      toast.success('Welcome back!');
      navigate(redirect);
    } else {
      toast.error(result.error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-brand-dark via-brand-dark2 to-brand-dark" />
      <FloatingShape delay={0} size={300} position="top-20 -left-20" />
      <FloatingShape delay={3} size={200} position="bottom-20 -right-20" />

      <motion.div
        className="relative z-10 w-full max-w-md"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="glass rounded-3xl p-8 md:p-10 border border-white/5">
          <AnimatePresence mode="wait">
            {mode === 'signup' ? (
              <motion.div
                key="signup"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 30 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-center mb-8">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan/20 to-lime/20 flex items-center justify-center mx-auto mb-4 border border-cyan/20">
                    <UserPlus size={28} className="text-cyan" />
                  </div>
                  <h1 className="text-3xl font-display font-bold text-brand-white">Create Account</h1>
                  <p className="text-gray-400 mt-2">Sign up to start booking</p>
                </div>

                <form onSubmit={handleSignUp} className="space-y-5">
                  <Input
                    label="Username"
                    icon={User}
                    placeholder="Choose a username"
                    value={form.username}
                    onChange={(e) => setForm({ ...form, username: e.target.value })}
                  />
                  <Input
                    label="Full Name"
                    icon={User}
                    placeholder="Enter your full name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                  <Input
                    label="Email"
                    type="email"
                    icon={Mail}
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                  <div className="relative">
                    <Input
                      label="Password"
                      type={showPassword ? 'text' : 'password'}
                      icon={Lock}
                      placeholder="At least 6 characters"
                      value={form.password}
                      onChange={(e) => setForm({ ...form, password: e.target.value })}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-cyan transition-colors"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                  <Input
                    label="Confirm Password"
                    type={showPassword ? 'text' : 'password'}
                    icon={Lock}
                    placeholder="Repeat your password"
                    value={form.confirmPassword}
                    onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                  />

                  <Button type="submit" size="lg" className="w-full!" icon={ArrowRight} iconPosition="right" disabled={loading}>
                    {loading ? 'Creating Account...' : 'Create Account'}
                  </Button>
                </form>

                <p className="text-center text-gray-400 text-sm mt-8">
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={toggleMode}
                    className="text-cyan hover:text-lime transition-colors font-semibold"
                  >
                    Sign In
                  </button>
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="login"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-center mb-8">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan/20 to-lime/20 flex items-center justify-center mx-auto mb-4 border border-cyan/20">
                    <LogIn size={28} className="text-cyan" />
                  </div>
                  <h1 className="text-3xl font-display font-bold text-brand-white">Welcome Back</h1>
                  <p className="text-gray-400 mt-2">Sign in to manage your bookings</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-5">
                  <Input
                    label="Username"
                    icon={User}
                    placeholder="Enter your username"
                    value={form.username}
                    onChange={(e) => setForm({ ...form, username: e.target.value })}
                  />
                  <div className="relative">
                    <Input
                      label="Password"
                      type={showPassword ? 'text' : 'password'}
                      icon={Lock}
                      placeholder="Enter your password"
                      value={form.password}
                      onChange={(e) => setForm({ ...form, password: e.target.value })}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-cyan transition-colors"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>

                  <Button type="submit" size="lg" className="w-full!" icon={ArrowRight} iconPosition="right" disabled={loading}>
                    {loading ? 'Signing in...' : 'Sign In'}
                  </Button>
                </form>

                <p className="text-center text-gray-400 text-sm mt-8">
                  Don't have an account?{' '}
                  <button
                    type="button"
                    onClick={toggleMode}
                    className="text-cyan hover:text-lime transition-colors font-semibold"
                  >
                    Sign Up
                  </button>
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}

function FloatingShape({ delay, size, position }) {
  return (
    <motion.div
      className={`absolute ${position} rounded-full opacity-10 pointer-events-none`}
      style={{ width: size, height: size, background: 'linear-gradient(135deg, #22DCD9, #ECFF05)' }}
      animate={{ y: [0, -30, 0], rotate: [0, 180, 360], scale: [1, 1.1, 1] }}
      transition={{ duration: 8 + delay, repeat: Infinity, ease: 'easeInOut', delay }}
    />
  );
}
