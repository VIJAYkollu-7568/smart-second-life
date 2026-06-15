import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Shield,
  Users,
  Package,
  TrendingUp,
  DollarSign,
  Leaf,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Eye,
  Ban,
} from 'lucide-react'
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell,
} from 'recharts'
import { useAuth } from '../context/AuthContext'
import api from '../lib/axios'

const PIE_COLORS = ['#0D47A1', '#00695C', '#F59E0B', '#EF4444', '#8B5CF6']

const USERS_LIST = [
  { id: 1, name: 'Admin', email: 'admin@secondlife.com', role: 'admin', credits: 5000, purchases: 42, status: 'active' },
  { id: 2, name: 'Priya Sharma', email: 'user1@test.com', role: 'user', credits: 350, purchases: 8, status: 'active' },
  { id: 3, name: 'Rahul Verma', email: 'user2@test.com', role: 'user', credits: 720, purchases: 15, status: 'active' },
  { id: 4, name: 'Ananya Patel', email: 'user3@test.com', role: 'user', credits: 180, purchases: 3, status: 'active' },
]

const RECENT_ACTIVITY = [
  { id: 1, action: 'New listing', detail: 'Sony WH-1000XM4 listed by Priya', time: '2 min ago', type: 'listing' },
  { id: 2, action: 'Purchase', detail: 'iPad Air bought by Rahul', time: '15 min ago', type: 'purchase' },
  { id: 3, action: 'Grading', detail: 'Nike Air Max graded B by AI', time: '32 min ago', type: 'grading' },
  { id: 4, action: 'New user', detail: 'ananya@test.com registered', time: '1 hr ago', type: 'user' },
  { id: 5, action: 'Flagged', detail: 'Canon EOS R6 flagged for review', time: '2 hr ago', type: 'flag' },
]

const DISPOSITION_DATA = [
  { name: 'Resell', value: 45 },
  { name: 'Refurbish', value: 28 },
  { name: 'Donate', value: 15 },
  { name: 'Recycle', value: 8 },
  { name: 'Pending', value: 4 },
]

export default function Admin() {
  const { user } = useAuth()
  const [analytics, setAnalytics] = useState(null)
  const [listings, setListings] = useState([])

  useEffect(() => {
    async function fetchData() {
      try {
        const [res, listRes] = await Promise.all([
          api.get('/api/analytics/dashboard'),
          api.get('/api/admin/all-listings'),
        ])
        setAnalytics(res.data)
        setListings(listRes.data)
      } catch {
        setAnalytics({
          total_returns: 2840,
          revenue_recovered: 1240000,
          co2_saved: 18400,
          credits_issued: 94200,
          category_data: [
            { category: 'Electronics', returns: 980 },
            { category: 'Clothing', returns: 640 },
            { category: 'Home', returns: 450 },
            { category: 'Footwear', returns: 420 },
            { category: 'Furniture', returns: 350 },
          ],
          monthly_data: [
            { month: 'Jan', revenue: 78000 },
            { month: 'Feb', revenue: 92000 },
            { month: 'Mar', revenue: 108000 },
            { month: 'Apr', revenue: 118000 },
            { month: 'May', revenue: 134000 },
            { month: 'Jun', revenue: 152000 },
          ],
        })
      }
    }
    fetchData()
  }, [])

  const handleRemoveListing = async (id) => {
    try {
      await api.delete(`/api/admin/listings/${id}`)
    } catch { /* ignore */ }
    setListings((prev) => prev.filter((l) => l.id !== id))
  }

  const kpis = [
    { label: 'Total Returns', value: analytics?.total_returns || 0, icon: Package, color: 'from-blue-500 to-blue-600', prefix: '' },
    { label: 'Revenue Recovered', value: analytics?.revenue_recovered || 0, icon: DollarSign, color: 'from-emerald-500 to-emerald-600', prefix: '₹' },
    { label: 'CO₂ Saved (kg)', value: analytics?.co2_saved || 0, icon: Leaf, color: 'from-teal-500 to-teal-600', prefix: '' },
    { label: 'Registered Users', value: 4, icon: Users, color: 'from-purple-500 to-purple-600', prefix: '' },
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
              <p className="text-sm text-gray-500">Welcome back, {user?.name}</p>
            </div>
          </div>
          <span className="px-3 py-1 bg-purple-100 text-purple-700 text-xs font-bold rounded-full">ADMIN</span>
        </motion.div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {kpis.map((kpi, i) => {
            const Icon = kpi.icon
            return (
              <motion.div key={kpi.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">{kpi.label}</span>
                  <div className={`w-9 h-9 bg-gradient-to-br ${kpi.color} rounded-lg flex items-center justify-center`}>
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                </div>
                <p className="text-2xl font-bold text-gray-900">{kpi.prefix}{kpi.value.toLocaleString()}</p>
                <p className="text-xs text-emerald-600 mt-1 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" /> +12% this month
                </p>
              </motion.div>
            )
          })}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Revenue Line Chart */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-sm font-semibold text-gray-900 mb-1">Revenue Trend</h3>
            <p className="text-xs text-gray-400 mb-4">Monthly revenue recovery</p>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={analytics?.monthly_data?.slice(-6) || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e5e7eb' }} />
                <Line type="monotone" dataKey="revenue" stroke="#0D47A1" strokeWidth={2.5} dot={{ r: 4, fill: '#0D47A1' }} />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Disposition Pie Chart */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-sm font-semibold text-gray-900 mb-1">Disposition Split</h3>
            <p className="text-xs text-gray-400 mb-4">How items are routed</p>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie data={DISPOSITION_DATA} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="value" paddingAngle={3}>
                  {DISPOSITION_DATA.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap gap-2 mt-2">
              {DISPOSITION_DATA.map((d, i) => (
                <span key={d.name} className="flex items-center gap-1 text-[10px] text-gray-600">
                  <span className="w-2 h-2 rounded-full" style={{ background: PIE_COLORS[i] }} />
                  {d.name}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Users + Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Users Table */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-5 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-gray-900">Registered Users</h3>
              <span className="text-xs text-gray-400">{USERS_LIST.length} total</span>
            </div>
            <div className="divide-y divide-gray-50">
              {USERS_LIST.map((u) => (
                <div key={u.id} className="flex items-center gap-3 px-5 py-3 hover:bg-gray-50/50 transition-colors">
                  <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-xs font-bold text-gray-600">
                    {u.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{u.name}</p>
                    <p className="text-xs text-gray-400">{u.email}</p>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    u.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-blue-50 text-blue-700'
                  }`}>
                    {u.role}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Recent Activity */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-5 border-b border-gray-100">
              <h3 className="text-sm font-semibold text-gray-900">Recent Activity</h3>
            </div>
            <div className="divide-y divide-gray-50">
              {RECENT_ACTIVITY.map((a) => (
                <div key={a.id} className="flex items-center gap-3 px-5 py-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    a.type === 'listing' ? 'bg-blue-50' : a.type === 'purchase' ? 'bg-emerald-50' : a.type === 'flag' ? 'bg-red-50' : 'bg-gray-50'
                  }`}>
                    {a.type === 'listing' && <Package className="w-3.5 h-3.5 text-blue-600" />}
                    {a.type === 'purchase' && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
                    {a.type === 'grading' && <Eye className="w-3.5 h-3.5 text-gray-600" />}
                    {a.type === 'user' && <Users className="w-3.5 h-3.5 text-gray-600" />}
                    {a.type === 'flag' && <AlertTriangle className="w-3.5 h-3.5 text-red-500" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">{a.action}</p>
                    <p className="text-xs text-gray-400 truncate">{a.detail}</p>
                  </div>
                  <span className="text-[10px] text-gray-400 flex-shrink-0">{a.time}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Listings Management */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="mt-8 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-5 border-b border-gray-100 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-gray-900">Marketplace Listings</h3>
            <span className="text-xs text-gray-400">{listings.length} products</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50/80">
                  <th className="text-left px-5 py-2.5 text-xs font-medium text-gray-500">Product</th>
                  <th className="text-left px-5 py-2.5 text-xs font-medium text-gray-500">Category</th>
                  <th className="text-center px-5 py-2.5 text-xs font-medium text-gray-500">Grade</th>
                  <th className="text-right px-5 py-2.5 text-xs font-medium text-gray-500">Price</th>
                  <th className="text-left px-5 py-2.5 text-xs font-medium text-gray-500">Seller</th>
                  <th className="text-center px-5 py-2.5 text-xs font-medium text-gray-500">Action</th>
                </tr>
              </thead>
              <tbody>
                {listings.map((item) => (
                  <tr key={item.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                    <td className="px-5 py-3 font-medium text-gray-900 max-w-[200px] truncate">{item.name}</td>
                    <td className="px-5 py-3 text-gray-500">{item.category}</td>
                    <td className="px-5 py-3 text-center">
                      <span className={`inline-block w-7 h-7 rounded-md text-xs font-bold leading-7 text-center ${
                        item.grade === 'A' ? 'bg-emerald-100 text-emerald-700' :
                        item.grade === 'B' ? 'bg-blue-100 text-blue-700' :
                        item.grade === 'C' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
                      }`}>{item.grade}</span>
                    </td>
                    <td className="px-5 py-3 text-right font-medium">₹{item.price?.toLocaleString()}</td>
                    <td className="px-5 py-3 text-gray-500">{item.seller}</td>
                    <td className="px-5 py-3 text-center">
                      <button
                        onClick={() => handleRemoveListing(item.id)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition-colors"
                      >
                        <Ban className="w-3 h-3" />
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {listings.length === 0 && (
              <div className="text-center py-10 text-gray-400 text-sm">No listings found</div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
