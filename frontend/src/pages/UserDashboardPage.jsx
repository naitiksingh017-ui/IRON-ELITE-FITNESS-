import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import {
  User,
  CreditCard,
  Package,
  Calendar,
  Heart,
  Bookmark,
  Activity,
  ShoppingBag,
  Plus,
  X,
} from 'lucide-react';
import api, { formatINR, formatDate } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

const TABS = [
  { id: 'overview', label: 'Progress & Analytics', Icon: Activity },
  { id: 'membership', label: 'Membership & QR', Icon: CreditCard },
  { id: 'orders', label: 'Orders & Tracking', Icon: Package },
  { id: 'bookings', label: 'Training Sessions', Icon: Calendar },
  { id: 'saved', label: 'Wishlist & Workouts', Icon: Heart },
  { id: 'profile', label: 'Profile & Payments', Icon: User },
];

export default function UserDashboardPage() {
  const { user, refreshUser, toggleWishlist, toggleSavedWorkout } = useAuth();
  const { itemCount } = useCart();
  const { showToast } = useToast();

  const [tab, setTab] = useState('overview');
  const [memberships, setMemberships] = useState([]);
  const [activeMembership, setActiveMembership] = useState(null);
  const [orders, setOrders] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [payments, setPayments] = useState([]);

  const [progressForm, setProgressForm] = useState({
    weightKg: '',
    workoutsCompleted: '',
    caloriesBurned: '',
    notes: '',
  });
  const [profileForm, setProfileForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    fitnessGoal: user?.fitnessGoal || 'General Fitness',
  });
  const [rescheduleModal, setRescheduleModal] = useState(null);
  const [rescheduleForm, setRescheduleForm] = useState({ sessionDate: '', timeSlot: '06:00 AM' });

  const loadDashboard = useCallback(async () => {
    const [memRes, ordRes, bookRes, payRes] = await Promise.all([
      api.get('/memberships/my'),
      api.get('/shop/orders/my'),
      api.get('/training/bookings/my'),
      api.get('/shop/payments/my'),
    ]);
    setMemberships(memRes.data.memberships || []);
    setActiveMembership(memRes.data.activeMembership || null);
    setOrders(ordRes.data.orders || []);
    setBookings(bookRes.data.bookings || []);
    setPayments(payRes.data.payments || []);
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  useEffect(() => {
    if (user) {
      setProfileForm({
        name: user.name || '',
        phone: user.phone || '',
        fitnessGoal: user.fitnessGoal || 'General Fitness',
      });
    }
  }, [user]);

  const chartData = (user?.fitnessProgress || []).map((entry) => ({
    label: new Date(entry.date).toLocaleDateString('en-IN', { month: 'short', day: '2-digit' }),
    weightKg: entry.weightKg || 0,
    workouts: entry.workoutsCompleted || 0,
    calories: entry.caloriesBurned || 0,
  }));

  const handleLogProgress = async (e) => {
    e.preventDefault();
    try {
      await api.post('/auth/progress', progressForm);
      await refreshUser();
      setProgressForm({ weightKg: '', workoutsCompleted: '', caloriesBurned: '', notes: '' });
      showToast('Fitness progress logged!');
    } catch (err) {
      showToast(err.response?.data?.message || 'Could not log progress.', 'error');
    }
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      await api.put('/auth/profile', profileForm);
      await refreshUser();
      showToast('Profile updated successfully.');
    } catch (err) {
      showToast(err.response?.data?.message || 'Update failed.', 'error');
    }
  };

  const handleCancelBooking = async (bookingId) => {
    try {
      await api.put(`/training/bookings/${bookingId}/cancel`);
      showToast('Booking cancelled.');
      loadDashboard();
    } catch (err) {
      showToast(err.response?.data?.message || 'Could not cancel.', 'error');
    }
  };

  const handleReschedule = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/training/bookings/${rescheduleModal._id}/reschedule`, rescheduleForm);
      showToast('Training session rescheduled.');
      setRescheduleModal(null);
      loadDashboard();
    } catch (err) {
      showToast(err.response?.data?.message || 'Reschedule failed.', 'error');
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Top Banner */}
      <div className="flex flex-col justify-between gap-4 border-b border-zinc-800 pb-6 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#FF6B00]">
            Personal Member Portal
          </p>
          <h1 className="section-title mt-1">WELCOME, {user?.name?.split(' ')[0]}</h1>
          <p className="text-xs text-zinc-400">
            Goal: <strong className="text-white">{user?.fitnessGoal}</strong> •{' '}
            {activeMembership ? (
              <span className="text-emerald-400">
                Active {activeMembership.planName} (Expires {formatDate(activeMembership.expiryDate)})
              </span>
            ) : (
              <Link to="/memberships" className="text-[#FF6B00] underline">
                Activate a Membership Plan
              </Link>
            )}
          </p>
        </div>

        <Link to="/cart" className="btn-secondary px-4 py-2.5 text-xs uppercase">
          <ShoppingBag className="h-4 w-4 text-[#FF6B00]" /> Cart ({itemCount})
        </Link>
      </div>

      {/* Navigation Tabs */}
      <div className="mt-6 flex flex-wrap gap-2">
        {TABS.map(({ id, label, Icon }) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition ${
              tab === id
                ? 'bg-[#FF6B00] text-black'
                : 'border border-zinc-800 bg-[#181818] text-zinc-300 hover:border-[#FF6B00]'
            }`}
          >
            <Icon className="h-4 w-4" />
            {label}
          </button>
        ))}
      </div>

      {/* TAB 1: OVERVIEW & RECHARTS PROGRESS */}
      {tab === 'overview' && (
        <div className="mt-8 space-y-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                label: 'Active Plan',
                val: activeMembership ? activeMembership.planName.replace(' MEMBERSHIP', '') : 'None',
              },
              { label: 'Total Orders', val: orders.length },
              {
                label: 'Upcoming Sessions',
                val: bookings.filter((b) => b.status !== 'cancelled').length,
              },
              { label: 'Saved Workouts', val: user?.savedWorkouts?.length || 0 },
            ].map((kpi) => (
              <div key={kpi.label} className="card-surface p-5">
                <p className="text-xs uppercase tracking-wider text-zinc-400">{kpi.label}</p>
                <p className="mt-1 font-display text-3xl font-extrabold text-[#FF6B00]">{kpi.val}</p>
              </div>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {/* Weight Progress Chart */}
            <div className="card-surface p-5">
              <h3 className="font-display text-xl font-bold uppercase text-white">
                Weight Progress (kg)
              </h3>
              <div className="mt-4 h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                    <XAxis dataKey="label" stroke="#a1a1aa" fontSize={11} />
                    <YAxis stroke="#a1a1aa" fontSize={11} domain={['auto', 'auto']} />
                    <Tooltip contentStyle={{ background: '#141414', border: '1px solid #3f3f46' }} />
                    <Line
                      type="monotone"
                      dataKey="weightKg"
                      stroke="#FF6B00"
                      strokeWidth={2.5}
                      dot={{ fill: '#FF6B00' }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Workout Frequency */}
            <div className="card-surface p-5">
              <h3 className="font-display text-xl font-bold uppercase text-white">
                Workout Frequency
              </h3>
              <div className="mt-4 h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                    <XAxis dataKey="label" stroke="#a1a1aa" fontSize={11} />
                    <YAxis stroke="#a1a1aa" fontSize={11} />
                    <Tooltip contentStyle={{ background: '#141414', border: '1px solid #3f3f46' }} />
                    <Bar dataKey="workouts" fill="#FF6B00" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Monthly Fitness Activity */}
            <div className="card-surface p-5">
              <h3 className="font-display text-xl font-bold uppercase text-white">
                Monthly Fitness Activity (kcal)
              </h3>
              <div className="mt-4 h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                    <XAxis dataKey="label" stroke="#a1a1aa" fontSize={11} />
                    <YAxis stroke="#a1a1aa" fontSize={11} />
                    <Tooltip contentStyle={{ background: '#141414', border: '1px solid #3f3f46' }} />
                    <Area
                      type="monotone"
                      dataKey="calories"
                      stroke="#FF6B00"
                      fill="#FF6B00"
                      fillOpacity={0.2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Log Progress Form */}
          <form onSubmit={handleLogProgress} className="card-surface p-6">
            <h3 className="font-display text-2xl font-bold uppercase text-white">
              Log New Fitness Check-In
            </h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-4">
              <input
                type="number"
                step="0.1"
                required
                placeholder="Weight (kg)"
                value={progressForm.weightKg}
                onChange={(e) => setProgressForm({ ...progressForm, weightKg: e.target.value })}
                className="input-dark"
              />
              <input
                type="number"
                required
                placeholder="Workouts This Month"
                value={progressForm.workoutsCompleted}
                onChange={(e) =>
                  setProgressForm({ ...progressForm, workoutsCompleted: e.target.value })
                }
                className="input-dark"
              />
              <input
                type="number"
                required
                placeholder="Active Calories (kcal)"
                value={progressForm.caloriesBurned}
                onChange={(e) =>
                  setProgressForm({ ...progressForm, caloriesBurned: e.target.value })
                }
                className="input-dark"
              />
              <button type="submit" className="btn-primary py-2.5 text-xs uppercase">
                <Plus className="h-4 w-4" /> Save Entry
              </button>
            </div>
          </form>
        </div>
      )}

      {/* TAB 2: MEMBERSHIP & QR */}
      {tab === 'membership' && (
        <div className="mt-8 space-y-6">
          {activeMembership ? (
            <div className="card-surface flex flex-col items-center justify-between gap-6 border-[#FF6B00]/50 p-6 md:flex-row">
              <div>
                <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold uppercase text-emerald-400">
                  Active Digital Card
                </span>
                <h2 className="mt-3 font-display text-3xl font-extrabold uppercase text-white">
                  {activeMembership.planName}
                </h2>
                <p className="mt-1 text-sm text-zinc-300">
                  Member ID: <code className="text-[#FF6B00]">{activeMembership.memberCode}</code>
                </p>
                <p className="mt-1 text-xs text-zinc-400">
                  Valid: {formatDate(activeMembership.startDate)} →{' '}
                  <strong className="text-white">{formatDate(activeMembership.expiryDate)}</strong>
                </p>
                <Link to="/memberships" className="btn-secondary mt-4 px-5 py-2 text-xs uppercase">
                  Renew / Upgrade Membership
                </Link>
              </div>
              <div className="rounded-2xl bg-white p-4 text-center text-black">
                <QRCodeSVG value={activeMembership.qrPayload} size={150} />
                <p className="mt-2 text-xs font-bold">{activeMembership.memberCode}</p>
              </div>
            </div>
          ) : (
            <div className="card-surface p-8 text-center">
              <p className="text-lg font-bold text-white">No Active Gym Membership</p>
              <Link to="/memberships" className="btn-primary mt-4 px-6 py-2.5 text-xs uppercase">
                Explore Membership Plans
              </Link>
            </div>
          )}

          <div className="card-surface overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-zinc-800 bg-[#1a1a1a] uppercase text-zinc-400">
                <tr>
                  <th className="px-4 py-3">Code</th>
                  <th className="px-4 py-3">Plan</th>
                  <th className="px-4 py-3">Start</th>
                  <th className="px-4 py-3">Expiry</th>
                  <th className="px-4 py-3">Paid</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800 text-zinc-200">
                {memberships.map((m) => (
                  <tr key={m._id}>
                    <td className="px-4 py-3 font-mono text-[#FF6B00]">{m.memberCode}</td>
                    <td className="px-4 py-3 font-semibold">{m.planName}</td>
                    <td className="px-4 py-3">{formatDate(m.startDate)}</td>
                    <td className="px-4 py-3">{formatDate(m.expiryDate)}</td>
                    <td className="px-4 py-3 font-bold">{formatINR(m.amountPaid)}</td>
                    <td className="px-4 py-3 uppercase">{m.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: ORDERS */}
      {tab === 'orders' && (
        <div className="mt-8 space-y-4">
          {orders.length === 0 ? (
            <div className="card-surface p-8 text-center text-zinc-400">No orders placed yet.</div>
          ) : (
            orders.map((ord) => (
              <div key={ord._id} className="card-surface p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 pb-3">
                  <div>
                    <span className="font-mono text-sm font-bold text-[#FF6B00]">
                      {ord.orderNumber}
                    </span>
                    <p className="text-xs text-zinc-400">Placed on {formatDate(ord.createdAt)}</p>
                  </div>
                  <div className="text-right">
                    <span className="rounded-full bg-[#FF6B00]/15 px-3 py-1 text-xs font-bold uppercase text-[#FF6B00]">
                      {ord.orderStatus}
                    </span>
                    <p className="mt-1 font-display text-xl font-bold text-white">
                      {formatINR(ord.totalAmount)}
                    </p>
                  </div>
                </div>
                <div className="mt-3 space-y-2 text-xs text-zinc-300">
                  {ord.items.map((it, idx) => (
                    <div key={idx} className="flex justify-between">
                      <span>
                        {it.name} × {it.quantity}
                      </span>
                      <span>{formatINR(it.unitPrice * it.quantity)}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB 4: BOOKED TRAINING SESSIONS */}
      {tab === 'bookings' && (
        <div className="mt-8 space-y-4">
          {bookings.length === 0 ? (
            <div className="card-surface p-8 text-center">
              <p className="text-zinc-400">No training sessions booked yet.</p>
              <Link to="/training" className="btn-primary mt-4 px-5 py-2.5 text-xs uppercase">
                Book a Coach
              </Link>
            </div>
          ) : (
            bookings.map((bk) => (
              <div
                key={bk._id}
                className="card-surface flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
              >
                <div>
                  <span className="rounded bg-[#FF6B00]/15 px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#FF6B00]">
                    {bk.status}
                  </span>
                  <h3 className="mt-1.5 text-base font-bold text-white">{bk.packageName}</h3>
                  <p className="text-xs text-zinc-400">
                    Coach: <strong className="text-white">{bk.trainer?.name}</strong> •{' '}
                    {formatDate(bk.sessionDate)} at <strong className="text-white">{bk.timeSlot}</strong>
                  </p>
                </div>
                {bk.status !== 'cancelled' && bk.status !== 'completed' && (
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setRescheduleModal(bk);
                        setRescheduleForm({
                          sessionDate: new Date(bk.sessionDate).toISOString().slice(0, 10),
                          timeSlot: bk.timeSlot,
                        });
                      }}
                      className="btn-secondary px-4 py-2 text-xs"
                    >
                      Reschedule
                    </button>
                    <button
                      onClick={() => handleCancelBooking(bk._id)}
                      className="rounded-lg border border-red-900/60 bg-red-950/30 px-4 py-2 text-xs font-semibold text-red-400 hover:bg-red-900/40"
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB 5: WISHLIST & SAVED WORKOUTS */}
      {tab === 'saved' && (
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <div className="card-surface p-6">
            <h3 className="flex items-center gap-2 font-display text-2xl font-bold uppercase text-white">
              <Heart className="h-5 w-5 text-[#FF6B00]" /> Wishlist Items
            </h3>
            <div className="mt-4 space-y-3">
              {[
                ...(user?.wishlistProducts || []).map((p) => ({ ...p, _type: 'Product' })),
                ...(user?.wishlistSupplements || []).map((s) => ({ ...s, _type: 'Supplement' })),
              ].map((item) => (
                <div
                  key={item._id}
                  className="flex items-center justify-between rounded-xl border border-zinc-800 bg-[#0d0d0d] p-3 text-xs"
                >
                  <Link
                    to={
                      item._type === 'Supplement'
                        ? `/supplements/${item._id}`
                        : `/equipment/${item._id}`
                    }
                    className="font-semibold text-white hover:text-[#FF6B00]"
                  >
                    {item.name}
                  </Link>
                  <button
                    onClick={() => toggleWishlist(item._type, item._id)}
                    className="text-zinc-400 hover:text-red-400"
                  >
                    Remove
                  </button>
                </div>
              ))}
              {(user?.wishlistProducts?.length || 0) + (user?.wishlistSupplements?.length || 0) ===
                0 && <p className="text-xs text-zinc-400">Your wishlist is empty.</p>}
            </div>
          </div>

          <div className="card-surface p-6">
            <h3 className="flex items-center gap-2 font-display text-2xl font-bold uppercase text-white">
              <Bookmark className="h-5 w-5 text-[#FF6B00]" /> Saved Workouts
            </h3>
            <div className="mt-4 space-y-3">
              {(user?.savedWorkouts || []).map((wk) => (
                <div
                  key={wk._id}
                  className="flex items-center justify-between rounded-xl border border-zinc-800 bg-[#0d0d0d] p-3 text-xs"
                >
                  <div>
                    <p className="font-semibold text-white">{wk.name}</p>
                    <p className="text-zinc-400">
                      {wk.category} • {wk.sets} × {wk.reps}
                    </p>
                  </div>
                  <button
                    onClick={() => toggleSavedWorkout(wk._id)}
                    className="text-zinc-400 hover:text-red-400"
                  >
                    Remove
                  </button>
                </div>
              ))}
              {(user?.savedWorkouts?.length || 0) === 0 && (
                <p className="text-xs text-zinc-400">No saved workouts yet.</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: PROFILE & PAYMENTS */}
      {tab === 'profile' && (
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <form onSubmit={handleUpdateProfile} className="card-surface space-y-4 p-6 lg:col-span-5">
            <h3 className="font-display text-2xl font-bold uppercase text-white">Edit Profile</h3>
            <input
              type="text"
              required
              value={profileForm.name}
              onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
              className="input-dark"
              placeholder="Full Name"
            />
            <input
              type="tel"
              value={profileForm.phone}
              onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
              className="input-dark"
              placeholder="Phone Number"
            />
            <select
              value={profileForm.fitnessGoal}
              onChange={(e) => setProfileForm({ ...profileForm, fitnessGoal: e.target.value })}
              className="input-dark"
            >
              <option value="Muscle Building">Muscle Building</option>
              <option value="Weight Loss">Weight Loss</option>
              <option value="Strength">Strength</option>
              <option value="Endurance">Endurance</option>
              <option value="General Fitness">General Fitness</option>
            </select>
            <button type="submit" className="btn-primary w-full py-2.5 text-xs uppercase">
              Save Changes
            </button>
          </form>

          <div className="card-surface p-6 lg:col-span-7">
            <h3 className="font-display text-2xl font-bold uppercase text-white">
              Payment History
            </h3>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-zinc-800 uppercase text-zinc-400">
                  <tr>
                    <th className="py-2">Date</th>
                    <th className="py-2">Purpose</th>
                    <th className="py-2">Gateway ID</th>
                    <th className="py-2">Amount</th>
                    <th className="py-2">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800 text-zinc-200">
                  {payments.map((p) => (
                    <tr key={p._id}>
                      <td className="py-2.5">{formatDate(p.createdAt)}</td>
                      <td className="py-2.5 uppercase">{p.purpose}</td>
                      <td className="py-2.5 font-mono text-zinc-400">{p.razorpayOrderId}</td>
                      <td className="py-2.5 font-bold">{formatINR(p.amount)}</td>
                      <td className="py-2.5 uppercase text-emerald-400">{p.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Reschedule Modal */}
      {rescheduleModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <form onSubmit={handleReschedule} className="card-surface w-full max-w-md space-y-4 p-6">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-2xl font-bold uppercase text-white">
                Reschedule Session
              </h3>
              <button type="button" onClick={() => setRescheduleModal(null)}>
                <X className="h-5 w-5 text-zinc-400" />
              </button>
            </div>
            <input
              type="date"
              required
              min={new Date().toISOString().slice(0, 10)}
              value={rescheduleForm.sessionDate}
              onChange={(e) =>
                setRescheduleForm({ ...rescheduleForm, sessionDate: e.target.value })
              }
              className="input-dark"
            />
            <select
              value={rescheduleForm.timeSlot}
              onChange={(e) => setRescheduleForm({ ...rescheduleForm, timeSlot: e.target.value })}
              className="input-dark"
            >
              {['06:00 AM', '07:30 AM', '09:00 AM', '04:30 PM', '06:00 PM', '07:30 PM'].map(
                (slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                )
              )}
            </select>
            <button type="submit" className="btn-primary w-full py-2.5 text-xs uppercase">
              Confirm New Slot
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
