import React, { useEffect, useState, useCallback } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import {
  BarChart3,
  Dumbbell,
  Pill,
  CreditCard,
  Users,
  ShoppingBag,
  Trash2,
  Plus,
  CheckCircle2,
} from 'lucide-react';
import api, { formatINR, formatDate } from '../services/api';
import { useToast } from '../context/ToastContext';

const PIE_COLORS = ['#FF6B00', '#10B981', '#3B82F6'];

const ADMIN_TABS = [
  { id: 'analytics', label: 'Business Analytics', Icon: BarChart3 },
  { id: 'products', label: 'Equipment', Icon: Dumbbell },
  { id: 'supplements', label: 'Supplements', Icon: Pill },
  { id: 'memberships', label: 'Memberships & Plans', Icon: CreditCard },
  { id: 'training', label: 'Trainers & Bookings', Icon: Users },
  { id: 'orders', label: 'Orders, Users & Queries', Icon: ShoppingBag },
];

export default function AdminDashboardPage() {
  const { showToast } = useToast();
  const [tab, setTab] = useState('analytics');
  const [analytics, setAnalytics] = useState(null);
  const [products, setProducts] = useState([]);
  const [supplements, setSupplements] = useState([]);
  const [plans, setPlans] = useState([]);
  const [memberships, setMemberships] = useState([]);
  const [trainers, setTrainers] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [queries, setQueries] = useState([]);

  // Quick-add forms
  const [newProduct, setNewProduct] = useState({
    name: '',
    brand: 'IRON ELITE PRO',
    category: 'Dumbbells',
    categoryGroup: 'STRENGTH EQUIPMENT',
    description: 'Commercial strength equipment.',
    price: 4999,
    discountPercent: 10,
    stock: 15,
  });

  const [newSupplement, setNewSupplement] = useState({
    name: '',
    brand: 'Optimum Nutrition',
    category: 'Whey Protein Concentrate',
    categoryGroup: 'PROTEIN SUPPLEMENTS',
    proteinType: 'Whey Concentrate',
    description: 'Quality sports nutrition powder.',
    flavour: 'Chocolate',
    weight: '1 kg',
    price: 3499,
    discountPercent: 10,
    stock: 25,
    ingredients: 'Whey Protein Concentrate, Cocoa, Emulsifier (Soy Lecithin).',
    servingSize: '30 g',
    servingsPerContainer: '33',
    caloriesPerServing: '120 kcal',
    proteinPerServing: '24 g',
    allergenInfo: 'CONTAINS MILK AND SOY.',
    directionsForUse: 'Mix 1 scoop in 200 ml cold water.',
    expiryDate: '2028-06-30',
    batchNumber: 'IEF-SUP-2026',
    authenticityInfo: 'Batch verified sealed pack.',
  });

  const [newTrainer, setNewTrainer] = useState({
    name: '',
    email: '',
    experienceYears: 5,
    specialization: 'Strength Training, Muscle Building',
    qualifications: 'ACE Certified Personal Trainer',
    bio: 'Certified strength and conditioning specialist.',
    hourlyRate: 1200,
    photo: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=900&q=80',
  });

  const loadAll = useCallback(async () => {
    const [
      anaRes,
      prodRes,
      supRes,
      planRes,
      memRes,
      trRes,
      bkRes,
      ordRes,
      usrRes,
      qryRes,
    ] = await Promise.all([
      api.get('/admin/analytics'),
      api.get('/products'),
      api.get('/supplements'),
      api.get('/memberships/plans'),
      api.get('/memberships/all'),
      api.get('/training/trainers'),
      api.get('/training/bookings/all'),
      api.get('/shop/orders/all'),
      api.get('/admin/users'),
      api.get('/community/contact'),
    ]);
    setAnalytics(anaRes.data.analytics);
    setProducts(prodRes.data.products || []);
    setSupplements(supRes.data.supplements || []);
    setPlans(planRes.data.plans || []);
    setMemberships(memRes.data.memberships || []);
    setTrainers(trRes.data.trainers || []);
    setBookings(bkRes.data.bookings || []);
    setOrders(ordRes.data.orders || []);
    setUsers(usrRes.data.users || []);
    setQueries(qryRes.data.messages || []);
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      await api.post('/products', newProduct);
      showToast('Equipment added!');
      setNewProduct({ ...newProduct, name: '' });
      loadAll();
    } catch (err) {
      showToast(err.response?.data?.message || 'Error creating product.', 'error');
    }
  };

  const handleDeleteProduct = async (id) => {
    await api.delete(`/products/${id}`);
    showToast('Product deleted.');
    loadAll();
  };

  const handleQuickUpdateProduct = async (prod, deltaStock) => {
    await api.put(`/products/${prod._id}`, { stock: Math.max(0, prod.stock + deltaStock) });
    loadAll();
  };

  const handleAddSupplement = async (e) => {
    e.preventDefault();
    try {
      await api.post('/supplements', {
        ...newSupplement,
        nutritionFacts: {
          servingSize: newSupplement.servingSize,
          servingsPerContainer: newSupplement.servingsPerContainer,
          caloriesPerServing: newSupplement.caloriesPerServing,
          proteinPerServing: newSupplement.proteinPerServing,
        },
      });
      showToast('Supplement added!');
      setNewSupplement({ ...newSupplement, name: '' });
      loadAll();
    } catch (err) {
      showToast(err.response?.data?.message || 'Error creating supplement.', 'error');
    }
  };

  const handleDeleteSupplement = async (id) => {
    await api.delete(`/supplements/${id}`);
    showToast('Supplement deleted.');
    loadAll();
  };

  const handleUpdatePlanPrice = async (plan, newPrice) => {
    await api.put(`/memberships/plans/${plan._id}`, { price: Number(newPrice) });
    showToast(`${plan.name} price updated!`);
    loadAll();
  };

  const handleAddTrainer = async (e) => {
    e.preventDefault();
    try {
      await api.post('/training/trainers', {
        ...newTrainer,
        specialization: newTrainer.specialization.split(',').map((s) => s.trim()),
        qualifications: newTrainer.qualifications.split(',').map((s) => s.trim()),
        availability: [{ day: 'Monday', slots: ['06:00 AM', '05:00 PM'] }],
        trainingPackages: [{ name: 'Single Session', sessionsCount: 1, price: Number(newTrainer.hourlyRate) }],
      });
      showToast('Trainer added!');
      setNewTrainer({ ...newTrainer, name: '', email: '' });
      loadAll();
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to add trainer.', 'error');
    }
  };

  const handleOrderStatus = async (orderId, orderStatus) => {
    await api.put(`/shop/orders/${orderId}/status`, { orderStatus });
    showToast(`Order marked ${orderStatus}.`);
    loadAll();
  };

  const handleResolveQuery = async (id) => {
    await api.put(`/community/contact/${id}`, { status: 'resolved' });
    showToast('Enquiry marked resolved.');
    loadAll();
  };

  const kpis = analytics?.kpis || {};

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="border-b border-zinc-800 pb-6">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#FF6B00]">
          Executive Control Center
        </p>
        <h1 className="section-title mt-1">ADMIN DASHBOARD &amp; ANALYTICS</h1>
      </div>

      {/* Tabs */}
      <div className="mt-6 flex flex-wrap gap-2">
        {ADMIN_TABS.map(({ id, label, Icon }) => (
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

      {/* TAB 1: BUSINESS ANALYTICS */}
      {tab === 'analytics' && analytics && (
        <div className="mt-8 space-y-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: 'Total Revenue', val: formatINR(kpis.totalRevenue) },
              { label: 'Monthly Revenue', val: formatINR(kpis.monthlyRevenue) },
              { label: 'Active Members', val: kpis.activeMembers },
              { label: 'Expired Memberships', val: kpis.expiredMemberships },
              { label: 'Total Paid Orders', val: kpis.totalSales },
              { label: 'Registered Customers', val: kpis.totalRegisteredCustomers },
              { label: 'Training Bookings', val: kpis.trainingBookings },
              { label: 'Open Customer Queries', val: kpis.openQueries },
            ].map((item) => (
              <div key={item.label} className="card-surface p-5">
                <p className="text-xs uppercase tracking-wider text-zinc-400">{item.label}</p>
                <p className="mt-1 font-display text-3xl font-extrabold text-[#FF6B00]">
                  {item.val}
                </p>
              </div>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Monthly Revenue */}
            <div className="card-surface p-5 lg:col-span-7">
              <h3 className="font-display text-xl font-bold uppercase text-white">
                Monthly Revenue (INR)
              </h3>
              <div className="mt-4 h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={analytics.monthlyRevenueSeries}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                    <XAxis dataKey="month" stroke="#a1a1aa" fontSize={11} />
                    <YAxis stroke="#a1a1aa" fontSize={11} />
                    <Tooltip contentStyle={{ background: '#141414', border: '1px solid #3f3f46' }} />
                    <Area
                      type="monotone"
                      dataKey="revenue"
                      stroke="#FF6B00"
                      fill="#FF6B00"
                      fillOpacity={0.25}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Revenue Breakdown Pie */}
            <div className="card-surface p-5 lg:col-span-5">
              <h3 className="font-display text-xl font-bold uppercase text-white">
                Revenue by Stream
              </h3>
              <div className="mt-4 h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={analytics.revenueByPurpose}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      label
                    >
                      {analytics.revenueByPurpose.map((entry, index) => (
                        <Cell key={entry.name} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ background: '#141414', border: '1px solid #3f3f46' }} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Best-Selling Products */}
            <div className="card-surface p-5">
              <h3 className="font-display text-xl font-bold uppercase text-white">
                Best-Selling Equipment &amp; Supplements
              </h3>
              <div className="mt-4 h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={analytics.bestSellingItems} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                    <XAxis type="number" stroke="#a1a1aa" fontSize={11} />
                    <YAxis dataKey="name" type="category" width={130} stroke="#a1a1aa" fontSize={10} />
                    <Tooltip contentStyle={{ background: '#141414', border: '1px solid #3f3f46' }} />
                    <Bar dataKey="sold" fill="#FF6B00" radius={[0, 6, 6, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Popular Membership Plans */}
            <div className="card-surface p-5">
              <h3 className="font-display text-xl font-bold uppercase text-white">
                Popular Membership Plans
              </h3>
              <div className="mt-4 h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={analytics.popularPlans}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                    <XAxis dataKey="planName" stroke="#a1a1aa" fontSize={10} />
                    <YAxis stroke="#a1a1aa" fontSize={11} />
                    <Tooltip contentStyle={{ background: '#141414', border: '1px solid #3f3f46' }} />
                    <Bar dataKey="subscribers" fill="#10B981" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: EQUIPMENT MANAGEMENT */}
      {tab === 'products' && (
        <div className="mt-8 space-y-6">
          <form onSubmit={handleAddProduct} className="card-surface p-6">
            <h3 className="font-display text-2xl font-bold uppercase text-white">
              Add New Equipment Product
            </h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
              <input
                type="text"
                required
                placeholder="Product Name"
                value={newProduct.name}
                onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                className="input-dark sm:col-span-2"
              />
              <input
                type="text"
                required
                placeholder="Category (e.g. Dumbbells)"
                value={newProduct.category}
                onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                className="input-dark"
              />
              <select
                value={newProduct.categoryGroup}
                onChange={(e) => setNewProduct({ ...newProduct, categoryGroup: e.target.value })}
                className="input-dark"
              >
                <option value="STRENGTH EQUIPMENT">STRENGTH EQUIPMENT</option>
                <option value="CARDIO EQUIPMENT">CARDIO EQUIPMENT</option>
                <option value="GYM ACCESSORIES">GYM ACCESSORIES</option>
              </select>
              <input
                type="number"
                required
                placeholder="Price (₹)"
                value={newProduct.price}
                onChange={(e) => setNewProduct({ ...newProduct, price: Number(e.target.value) })}
                className="input-dark"
              />
              <button type="submit" className="btn-primary py-2.5 text-xs uppercase">
                <Plus className="h-4 w-4" /> Add Product
              </button>
            </div>
          </form>

          <div className="card-surface overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-zinc-800 bg-[#1a1a1a] uppercase text-zinc-400">
                <tr>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Price</th>
                  <th className="px-4 py-3">Stock</th>
                  <th className="px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800 text-zinc-200">
                {products.map((p) => (
                  <tr key={p._id}>
                    <td className="px-4 py-3 font-semibold">{p.name}</td>
                    <td className="px-4 py-3 text-zinc-400">{p.category}</td>
                    <td className="px-4 py-3 font-bold text-[#FF6B00]">{formatINR(p.finalPrice)}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleQuickUpdateProduct(p, -1)}
                          className="rounded bg-zinc-800 px-2 py-0.5"
                        >
                          -
                        </button>
                        <span>{p.stock}</span>
                        <button
                          onClick={() => handleQuickUpdateProduct(p, 5)}
                          className="rounded bg-zinc-800 px-2 py-0.5"
                        >
                          +5
                        </button>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => handleDeleteProduct(p._id)}
                        className="text-red-400 hover:text-red-300"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: SUPPLEMENT MANAGEMENT */}
      {tab === 'supplements' && (
        <div className="mt-8 space-y-6">
          <form onSubmit={handleAddSupplement} className="card-surface p-6">
            <h3 className="font-display text-2xl font-bold uppercase text-white">
              Add New Supplement Product
            </h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
              <input
                type="text"
                required
                placeholder="Supplement Name"
                value={newSupplement.name}
                onChange={(e) => setNewSupplement({ ...newSupplement, name: e.target.value })}
                className="input-dark sm:col-span-2"
              />
              <input
                type="text"
                required
                placeholder="Brand"
                value={newSupplement.brand}
                onChange={(e) => setNewSupplement({ ...newSupplement, brand: e.target.value })}
                className="input-dark"
              />
              <input
                type="text"
                required
                placeholder="Flavour"
                value={newSupplement.flavour}
                onChange={(e) => setNewSupplement({ ...newSupplement, flavour: e.target.value })}
                className="input-dark"
              />
              <input
                type="number"
                required
                placeholder="Price (₹)"
                value={newSupplement.price}
                onChange={(e) =>
                  setNewSupplement({ ...newSupplement, price: Number(e.target.value) })
                }
                className="input-dark"
              />
              <button type="submit" className="btn-primary py-2.5 text-xs uppercase">
                <Plus className="h-4 w-4" /> Add Supplement
              </button>
            </div>
          </form>

          <div className="card-surface overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-zinc-800 bg-[#1a1a1a] uppercase text-zinc-400">
                <tr>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Brand</th>
                  <th className="px-4 py-3">Batch &amp; Expiry</th>
                  <th className="px-4 py-3">Price</th>
                  <th className="px-4 py-3">Stock</th>
                  <th className="px-4 py-3">Delete</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800 text-zinc-200">
                {supplements.map((s) => (
                  <tr key={s._id}>
                    <td className="px-4 py-3 font-semibold">{s.name}</td>
                    <td className="px-4 py-3">{s.brand}</td>
                    <td className="px-4 py-3 text-zinc-400">
                      {s.batchNumber} • {formatDate(s.expiryDate)}
                    </td>
                    <td className="px-4 py-3 font-bold text-[#FF6B00]">{formatINR(s.finalPrice)}</td>
                    <td className="px-4 py-3">{s.stock}</td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => handleDeleteSupplement(s._id)}
                        className="text-red-400 hover:text-red-300"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 4: MEMBERSHIP PLANS & MEMBERS */}
      {tab === 'memberships' && (
        <div className="mt-8 space-y-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {plans.map((pl) => (
              <div key={pl._id} className="card-surface p-5">
                <p className="text-xs font-bold uppercase text-[#FF6B00]">{pl.durationLabel}</p>
                <h3 className="mt-1 font-display text-xl font-bold uppercase text-white">
                  {pl.name}
                </h3>
                <div className="mt-3 flex items-center gap-2">
                  <input
                    type="number"
                    defaultValue={pl.price}
                    onBlur={(e) => {
                      if (Number(e.target.value) !== pl.price) {
                        handleUpdatePlanPrice(pl, e.target.value);
                      }
                    }}
                    className="input-dark w-28"
                  />
                  <span className="text-xs text-zinc-400">INR (edit &amp; blur)</span>
                </div>
              </div>
            ))}
          </div>

          <div className="card-surface overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-zinc-800 bg-[#1a1a1a] uppercase text-zinc-400">
                <tr>
                  <th className="px-4 py-3">Member</th>
                  <th className="px-4 py-3">Code</th>
                  <th className="px-4 py-3">Plan</th>
                  <th className="px-4 py-3">Expiry</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800 text-zinc-200">
                {memberships.map((m) => (
                  <tr key={m._id}>
                    <td className="px-4 py-3 font-semibold">{m.user?.name || 'Member'}</td>
                    <td className="px-4 py-3 font-mono text-[#FF6B00]">{m.memberCode}</td>
                    <td className="px-4 py-3">{m.planName}</td>
                    <td className="px-4 py-3">{formatDate(m.expiryDate)}</td>
                    <td className="px-4 py-3 uppercase">
                      <span
                        className={m.status === 'active' ? 'text-emerald-400' : 'text-red-400'}
                      >
                        {m.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 5: TRAINERS & BOOKINGS */}
      {tab === 'training' && (
        <div className="mt-8 space-y-6">
          <form onSubmit={handleAddTrainer} className="card-surface p-6">
            <h3 className="font-display text-2xl font-bold uppercase text-white">Add Trainer</h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-4">
              <input
                type="text"
                required
                placeholder="Trainer Name"
                value={newTrainer.name}
                onChange={(e) => setNewTrainer({ ...newTrainer, name: e.target.value })}
                className="input-dark"
              />
              <input
                type="email"
                required
                placeholder="Email"
                value={newTrainer.email}
                onChange={(e) => setNewTrainer({ ...newTrainer, email: e.target.value })}
                className="input-dark"
              />
              <input
                type="number"
                required
                placeholder="Rate (₹)"
                value={newTrainer.hourlyRate}
                onChange={(e) => setNewTrainer({ ...newTrainer, hourlyRate: e.target.value })}
                className="input-dark"
              />
              <button type="submit" className="btn-primary py-2.5 text-xs uppercase">
                <Plus className="h-4 w-4" /> Add Trainer
              </button>
            </div>
          </form>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {trainers.map((t) => (
              <div key={t._id} className="card-surface p-4 text-xs">
                <p className="font-bold text-white">{t.name}</p>
                <p className="text-[#FF6B00]">{t.experienceYears} yrs exp • {formatINR(t.hourlyRate)}/hr</p>
                <p className="mt-1 text-zinc-400">{t.specialization.join(', ')}</p>
              </div>
            ))}
          </div>

          <div className="card-surface overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-zinc-800 bg-[#1a1a1a] uppercase text-zinc-400">
                <tr>
                  <th className="px-4 py-3">Customer</th>
                  <th className="px-4 py-3">Trainer</th>
                  <th className="px-4 py-3">Package</th>
                  <th className="px-4 py-3">Schedule</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800 text-zinc-200">
                {bookings.map((b) => (
                  <tr key={b._id}>
                    <td className="px-4 py-3 font-semibold">{b.user?.name}</td>
                    <td className="px-4 py-3">{b.trainer?.name}</td>
                    <td className="px-4 py-3">{b.packageName}</td>
                    <td className="px-4 py-3">
                      {formatDate(b.sessionDate)} • {b.timeSlot}
                    </td>
                    <td className="px-4 py-3 uppercase text-[#FF6B00]">{b.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 6: ORDERS, USERS & QUERIES */}
      {tab === 'orders' && (
        <div className="mt-8 space-y-8">
          <div className="card-surface overflow-x-auto">
            <div className="border-b border-zinc-800 px-5 py-3">
              <h3 className="font-display text-xl font-bold uppercase text-white">
                Customer Orders
              </h3>
            </div>
            <table className="w-full text-left text-xs">
              <thead className="border-b border-zinc-800 bg-[#1a1a1a] uppercase text-zinc-400">
                <tr>
                  <th className="px-4 py-3">Order #</th>
                  <th className="px-4 py-3">Customer</th>
                  <th className="px-4 py-3">Total</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800 text-zinc-200">
                {orders.map((o) => (
                  <tr key={o._id}>
                    <td className="px-4 py-3 font-mono text-[#FF6B00]">{o.orderNumber}</td>
                    <td className="px-4 py-3">{o.user?.name}</td>
                    <td className="px-4 py-3 font-bold">{formatINR(o.totalAmount)}</td>
                    <td className="px-4 py-3">
                      <select
                        value={o.orderStatus}
                        onChange={(e) => handleOrderStatus(o._id, e.target.value)}
                        className="rounded border border-zinc-700 bg-[#0d0d0d] px-2 py-1 text-xs"
                      >
                        {['placed', 'confirmed', 'packed', 'shipped', 'delivered', 'cancelled'].map(
                          (st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          )
                        )}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="card-surface p-5">
              <h3 className="font-display text-xl font-bold uppercase text-white">
                Registered Customers ({users.length})
              </h3>
              <div className="mt-4 space-y-2.5 text-xs">
                {users.map((u) => (
                  <div
                    key={u._id}
                    className="flex items-center justify-between rounded-lg border border-zinc-800 bg-[#0d0d0d] p-3"
                  >
                    <div>
                      <p className="font-bold text-white">{u.name}</p>
                      <p className="text-zinc-400">{u.email}</p>
                    </div>
                    <span className="rounded bg-zinc-800 px-2.5 py-0.5 uppercase text-[#FF6B00]">
                      {u.role}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="card-surface p-5">
              <h3 className="font-display text-xl font-bold uppercase text-white">
                Customer Enquiries &amp; Messages
              </h3>
              <div className="mt-4 space-y-3 text-xs">
                {queries.map((q) => (
                  <div
                    key={q._id}
                    className="rounded-lg border border-zinc-800 bg-[#0d0d0d] p-3.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white">{q.subject}</span>
                      <span
                        className={`uppercase ${
                          q.status === 'resolved' ? 'text-emerald-400' : 'text-[#FF6B00]'
                        }`}
                      >
                        {q.status}
                      </span>
                    </div>
                    <p className="mt-1 text-zinc-400">
                      {q.name} ({q.email})
                    </p>
                    <p className="mt-1.5 text-zinc-300">{q.message}</p>
                    {q.status !== 'resolved' && (
                      <button
                        onClick={() => handleResolveQuery(q._id)}
                        className="mt-2 inline-flex items-center gap-1 text-emerald-400 hover:underline"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" /> Mark Resolved
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
