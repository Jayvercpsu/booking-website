import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CalendarCheck, Users, DollarSign, TrendingUp, ArrowRight, BarChart3, PieChart, TrendingDown, Activity, UserCheck } from 'lucide-react';
import AdminStatsCard from '../../components/admin/AdminStatsCard';
import DataTable from '../../components/admin/DataTable';
import { mockBookings, dashboardStats } from '../../utils/mockData';
import { useUserAuth } from '../../context/UserAuthContext';

const statusBadge = (status) => {
  const map = {
    confirmed: 'bg-cyan/10 text-cyan',
    pending: 'bg-amber/10 text-amber',
    cancelled: 'bg-rose/10 text-rose',
  };
  return map[status] || 'bg-gray-500/10 text-gray-400';
};

const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP', minimumFractionDigits: 0 }).format(amount);

export default function Dashboard() {
  const navigate = useNavigate();
  const { users } = useUserAuth();
  const [recentBookings] = useState(() => mockBookings.slice(0, 5));

  const maxRevenue = useMemo(
    () => Math.max(...dashboardStats.monthlyRevenue.map((m) => m.amount)),
    []
  );
  const totalMonthlyRevenue = useMemo(
    () => dashboardStats.monthlyRevenue.reduce((sum, item) => sum + item.amount, 0),
    []
  );
  const averageMonthlyRevenue = totalMonthlyRevenue / dashboardStats.monthlyRevenue.length;
  const bestMonth = useMemo(
    () => dashboardStats.monthlyRevenue.reduce((best, item) => (item.amount > best.amount ? item : best)),
    []
  );
  const bookingStatus = [
    { label: 'Confirmed', value: dashboardStats.confirmedBookings, color: 'bg-cyan', text: 'text-cyan' },
    { label: 'Pending', value: dashboardStats.pendingBookings, color: 'bg-amber', text: 'text-amber' },
    { label: 'Cancelled', value: dashboardStats.cancelledBookings, color: 'bg-rose', text: 'text-rose' },
  ];
  const revenueTrend = useMemo(() => {
    const changes = dashboardStats.monthlyRevenue.slice(1).map((item, index) => {
      const previous = dashboardStats.monthlyRevenue[index];
      const change = item.amount - previous.amount;
      const percent = (change / previous.amount) * 100;
      return {
        month: item.month,
        previousMonth: previous.month,
        change,
        percent,
      };
    });
    const totalChange = dashboardStats.monthlyRevenue.at(-1).amount - dashboardStats.monthlyRevenue[0].amount;
    const totalPercent = (totalChange / dashboardStats.monthlyRevenue[0].amount) * 100;
    const strongestGain = changes.reduce((best, item) => (item.change > best.change ? item : best), changes[0]);
    const steepestDrop = changes.reduce((worst, item) => (item.change < worst.change ? item : worst), changes[0]);

    return { changes, totalChange, totalPercent, strongestGain, steepestDrop };
  }, []);

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-display font-bold text-brand-white">Dashboard</h1>
          <p className="text-gray-400 text-sm mt-1">Overview of your business analytics</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
        <AdminStatsCard
          icon={DollarSign}
          value={formatCurrency(dashboardStats.totalRevenue)}
          label="Total Revenue"
          trend={dashboardStats.revenueGrowth}
          trendLabel="vs last month"
          color="cyan"
        />
        <AdminStatsCard
          icon={CalendarCheck}
          value={dashboardStats.totalBookings}
          label="Total Bookings"
          trend={dashboardStats.bookingGrowth}
          trendLabel="vs last month"
          color="violet"
        />
        <AdminStatsCard
          icon={Users}
          value={dashboardStats.activeSubscribers}
          label="Active Subscribers"
          trend={dashboardStats.subscriberGrowth}
          trendLabel="vs last month"
          color="amber"
        />
        <AdminStatsCard
          icon={TrendingUp}
          value={dashboardStats.pendingBookings}
          label="Pending Bookings"
          trend={-5.2}
          trendLabel="vs last month"
          color="rose"
        />
        <AdminStatsCard
          icon={UserCheck}
          value={users.length}
          label="Registered Users"
          trend={15}
          trendLabel="total signups"
          color="violet"
        />
      </div>

      <div className="grid xl:grid-cols-3 gap-8 mb-8">
        <motion.div
          className="xl:col-span-2 glass rounded-2xl p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between mb-6">
            <div>
              <div className="flex items-center gap-2">
                <BarChart3 size={20} className="text-cyan" />
                <h3 className="text-lg font-display font-bold text-brand-white">Monthly Revenue</h3>
              </div>
              <p className="text-sm text-gray-400 mt-1">Revenue trend for the last 6 months</p>
            </div>
            <div className="grid grid-cols-2 sm:flex gap-3">
              <div className="rounded-xl bg-brand-dark2/60 border border-brand-border px-4 py-3">
                <p className="text-[11px] uppercase tracking-wider text-gray-500">Average</p>
                <p className="text-sm font-bold text-brand-white">{formatCurrency(averageMonthlyRevenue)}</p>
              </div>
              <div className="rounded-xl bg-brand-dark2/60 border border-brand-border px-4 py-3">
                <p className="text-[11px] uppercase tracking-wider text-gray-500">Best Month</p>
                <p className="text-sm font-bold text-cyan">{bestMonth.month} {formatCurrency(bestMonth.amount)}</p>
              </div>
            </div>
          </div>

          <div className="relative h-72 rounded-2xl border border-brand-border bg-brand-dark2/35 p-4 sm:p-6">
            <div className="absolute inset-x-4 top-6 bottom-12 sm:inset-x-6">
              {[0, 1, 2, 3].map((line) => (
                <div
                  key={line}
                  className="absolute left-0 right-0 border-t border-brand-border/60"
                  style={{ top: `${line * 33.33}%` }}
                />
              ))}
            </div>

            <div className="relative z-10 flex h-full items-end gap-3 sm:gap-5 pb-10">
              {dashboardStats.monthlyRevenue.map((m, i) => {
                const height = Math.max((m.amount / maxRevenue) * 100, 8);
                return (
                  <div key={m.month} className="group flex flex-1 flex-col items-center justify-end gap-3">
                    <div className="relative flex h-full w-full items-end justify-center">
                      <motion.div
                        className="w-full max-w-16 rounded-t-xl bg-gradient-to-t from-cyan via-cyan-light to-lime shadow-lg shadow-cyan/10"
                        initial={{ height: 0 }}
                        animate={{ height: `${height}%` }}
                        transition={{ delay: 0.25 + i * 0.08, duration: 0.55, ease: 'easeOut' }}
                      />
                      <div className="pointer-events-none absolute bottom-[calc(100%+0.5rem)] hidden rounded-lg bg-brand-card px-3 py-2 text-xs font-semibold text-brand-white shadow-xl ring-1 ring-brand-border group-hover:block">
                        {formatCurrency(m.amount)}
                      </div>
                    </div>
                    <div className="absolute bottom-4 text-center">
                      <p className="text-xs font-semibold text-brand-white">{m.month}</p>
                      <p className="hidden text-[11px] text-gray-500 sm:block">{formatCurrency(m.amount)}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>

        <motion.div
          className="glass rounded-2xl p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center gap-2 mb-5">
            <PieChart size={20} className="text-cyan" />
            <h3 className="text-lg font-display font-bold text-brand-white">Booking Analytics</h3>
          </div>

          <div className="rounded-2xl bg-brand-dark2/40 border border-brand-border p-5 mb-5">
            <p className="text-sm text-gray-400">Confirmation Rate</p>
            <div className="flex items-end gap-2 mt-2">
              <span className="text-4xl font-bold text-brand-white">
                {Math.round((dashboardStats.confirmedBookings / dashboardStats.totalBookings) * 100)}%
              </span>
              <span className="text-sm text-cyan mb-1">active bookings</span>
            </div>
          </div>

          <div className="space-y-5">
            {bookingStatus.map((item) => {
              const percent = (item.value / dashboardStats.totalBookings) * 100;
              return (
                <div key={item.label}>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-gray-400">{item.label}</span>
                    <span className={`font-semibold ${item.text}`}>{item.value} / {dashboardStats.totalBookings}</span>
                  </div>
                  <div className="h-3 w-full rounded-full bg-brand-dark2 overflow-hidden">
                    <motion.div
                      className={`h-full rounded-full ${item.color}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${percent}%` }}
                      transition={{ delay: 0.35, duration: 0.55, ease: 'easeOut' }}
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">{Math.round(percent)}% of total bookings</p>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <motion.div
          className="glass rounded-2xl p-6"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
        >
          <p className="text-sm text-gray-400">Total Tracked Revenue</p>
          <p className="text-2xl font-bold text-brand-white mt-2">{formatCurrency(totalMonthlyRevenue)}</p>
          <p className="text-xs text-cyan mt-2">From displayed monthly data</p>
        </motion.div>
        <motion.div
          className="glass rounded-2xl p-6"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <p className="text-sm text-gray-400">Average Booking Value</p>
          <p className="text-2xl font-bold text-brand-white mt-2">
            {formatCurrency(dashboardStats.totalRevenue / dashboardStats.totalBookings)}
          </p>
          <p className="text-xs text-amber mt-2">Based on all mock bookings</p>
        </motion.div>
        <motion.div
          className="glass rounded-2xl p-6"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
        >
          <p className="text-sm text-gray-400">Pending Pipeline</p>
          <p className="text-2xl font-bold text-brand-white mt-2">{dashboardStats.pendingBookings}</p>
          <p className="text-xs text-rose mt-2">Bookings still waiting for action</p>
        </motion.div>
      </div>

      <motion.div
        className="glass rounded-2xl p-6 mb-8"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between mb-6">
          <div>
            <div className="flex items-center gap-2">
              <Activity size={20} className="text-cyan" />
              <h3 className="text-lg font-display font-bold text-brand-white">Trend Analysis</h3>
            </div>
            <p className="text-sm text-gray-400 mt-1">Month-over-month revenue movement and business momentum</p>
          </div>
          <div className={`rounded-2xl border px-5 py-4 ${
            revenueTrend.totalChange >= 0
              ? 'border-cyan/30 bg-cyan/10'
              : 'border-rose/30 bg-rose/10'
          }`}>
            <div className="flex items-center gap-2">
              {revenueTrend.totalChange >= 0 ? (
                <TrendingUp size={18} className="text-cyan" />
              ) : (
                <TrendingDown size={18} className="text-rose" />
              )}
              <span className={`text-sm font-semibold ${
                revenueTrend.totalChange >= 0 ? 'text-cyan' : 'text-rose'
              }`}>
                {revenueTrend.totalChange >= 0 ? '+' : ''}{revenueTrend.totalPercent.toFixed(1)}%
              </span>
            </div>
            <p className="text-xs text-gray-400 mt-1">Overall from first to latest month</p>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          <div className="rounded-2xl bg-brand-dark2/40 border border-brand-border p-5">
            <p className="text-xs uppercase tracking-wider text-gray-500">Strongest Gain</p>
            <p className="text-xl font-bold text-brand-white mt-2">
              {revenueTrend.strongestGain.previousMonth} to {revenueTrend.strongestGain.month}
            </p>
            <p className="text-sm text-cyan mt-1">
              +{formatCurrency(revenueTrend.strongestGain.change)} ({revenueTrend.strongestGain.percent.toFixed(1)}%)
            </p>
          </div>
          <div className="rounded-2xl bg-brand-dark2/40 border border-brand-border p-5">
            <p className="text-xs uppercase tracking-wider text-gray-500">Steepest Drop</p>
            <p className="text-xl font-bold text-brand-white mt-2">
              {revenueTrend.steepestDrop.previousMonth} to {revenueTrend.steepestDrop.month}
            </p>
            <p className="text-sm text-rose mt-1">
              {formatCurrency(revenueTrend.steepestDrop.change)} ({revenueTrend.steepestDrop.percent.toFixed(1)}%)
            </p>
          </div>
          <div className="rounded-2xl bg-brand-dark2/40 border border-brand-border p-5">
            <p className="text-xs uppercase tracking-wider text-gray-500">Latest Movement</p>
            <p className="text-xl font-bold text-brand-white mt-2">
              {revenueTrend.changes.at(-1).previousMonth} to {revenueTrend.changes.at(-1).month}
            </p>
            <p className={`text-sm mt-1 ${revenueTrend.changes.at(-1).change >= 0 ? 'text-cyan' : 'text-rose'}`}>
              {revenueTrend.changes.at(-1).change >= 0 ? '+' : ''}{formatCurrency(revenueTrend.changes.at(-1).change)}
              {' '}({revenueTrend.changes.at(-1).percent.toFixed(1)}%)
            </p>
          </div>
        </div>

        <div className="mt-6 space-y-3">
          {revenueTrend.changes.map((item) => {
            const isUp = item.change >= 0;
            const width = Math.min(Math.abs(item.percent), 100);
            return (
              <div key={`${item.previousMonth}-${item.month}`} className="grid gap-2 sm:grid-cols-[120px_1fr_120px] sm:items-center">
                <div className="text-sm font-medium text-brand-white">
                  {item.previousMonth} to {item.month}
                </div>
                <div className="h-3 rounded-full bg-brand-dark2 overflow-hidden">
                  <motion.div
                    className={`h-full rounded-full ${isUp ? 'bg-cyan' : 'bg-rose'}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${width}%` }}
                    transition={{ delay: 0.55, duration: 0.5, ease: 'easeOut' }}
                  />
                </div>
                <div className={`flex items-center gap-1 text-sm font-semibold sm:justify-end ${isUp ? 'text-cyan' : 'text-rose'}`}>
                  {isUp ? <TrendingUp size={15} /> : <TrendingDown size={15} />}
                  {isUp ? '+' : ''}{item.percent.toFixed(1)}%
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>

      <motion.div
        className="glass rounded-2xl p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-display font-bold text-brand-white">Recent Bookings</h3>
          <button
            onClick={() => navigate('/admin/bookings')}
            className="flex items-center gap-1 text-sm text-cyan hover:text-lime transition-colors"
          >
            View All <ArrowRight size={16} />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-brand-border">
                <th className="pb-3 px-3 text-xs font-semibold uppercase text-gray-400">Customer</th>
                <th className="pb-3 px-3 text-xs font-semibold uppercase text-gray-400">Event</th>
                <th className="pb-3 px-3 text-xs font-semibold uppercase text-gray-400">Date</th>
                <th className="pb-3 px-3 text-xs font-semibold uppercase text-gray-400">Amount</th>
                <th className="pb-3 px-3 text-xs font-semibold uppercase text-gray-400">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentBookings.map((b) => (
                <tr
                  key={b.id}
                  className="border-b border-brand-border/50 cursor-pointer hover:bg-brand-dark2/30 transition-colors"
                  onClick={() => navigate(`/admin/bookings/${b.id}`)}
                >
                  <td className="py-3 px-3 text-sm text-gray-300">{b.customerName}</td>
                  <td className="py-3 px-3 text-sm text-gray-300">{b.eventName}</td>
                  <td className="py-3 px-3 text-sm text-gray-300">{b.eventDate}</td>
                  <td className="py-3 px-3 text-sm text-gray-300">{formatCurrency(b.amount)}</td>
                  <td className="py-3 px-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusBadge(b.status)}`}>
                      {b.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
