import { useEffect, useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  Package,
  DollarSign,
  Leaf,
  Coins,
  Eye,
  TrendingUp,
} from 'lucide-react'
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'
import api from '../lib/axios'

// ─── Animated Counter ───────────────────────────────────────────────────────

function AnimatedCounter({ value, prefix = '', suffix = '', decimals = 0, duration = 2 }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isInView) return
    const end = parseFloat(value)
    const increment = end / (duration * 60)
    let current = 0

    const timer = setInterval(() => {
      current += increment
      if (current >= end) {
        setCount(end)
        clearInterval(timer)
      } else {
        setCount(current)
      }
    }, 1000 / 60)

    return () => clearInterval(timer)
  }, [isInView, value, duration])

  const formatted = decimals > 0
    ? count.toFixed(decimals)
    : Math.floor(count).toLocaleString()

  return (
    <span ref={ref}>
      {prefix}{formatted}{suffix}
    </span>
  )
}

// ─── Skeleton Loader ────────────────────────────────────────────────────────

function DashboardSkeleton() {
  return (
    <div className="space-y-8 animate-pulse">
      {/* KPI row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="h-4 w-20 bg-gray-200 rounded mb-4" />
            <div className="h-8 w-32 bg-gray-200 rounded mb-2" />
            <div className="h-3 w-24 bg-gray-100 rounded" />
          </div>
        ))}
      </div>
      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {[...Array(2)].map((_, i) => (
          <div key={i} className="bg-white rounded-2xl p-6 shadow-sm h-72">
            <div className="h-4 w-40 bg-gray-200 rounded mb-6" />
            <div className="h-48 bg-gray-100 rounded-xl" />
          </div>
        ))}
      </div>
      {/* Table */}
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <div className="h-4 w-48 bg-gray-200 rounded mb-6" />
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex gap-4 py-3 border-b border-gray-100">
            <div className="h-4 w-32 bg-gray-100 rounded" />
            <div className="h-4 w-20 bg-gray-100 rounded" />
            <div className="h-4 w-12 bg-gray-100 rounded" />
            <div className="h-4 w-24 bg-gray-100 rounded" />
            <div className="h-4 w-16 bg-gray-100 rounded" />
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Grade Badge ────────────────────────────────────────────────────────────

const GRADE_STYLES = {
  A: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  B: 'bg-blue-100 text-blue-700 border-blue-200',
  C: 'bg-amber-100 text-amber-700 border-amber-200',
  D: 'bg-red-100 text-red-700 border-red-200',
}

function GradeBadge({ grade }) {
  return (
    <span className={`inline-flex items-center justify-center w-8 h-8 rounded-lg border text-sm font-bold ${GRADE_STYLES[grade] || 'bg-gray-100 text-gray-600'}`}>
      {grade}
    </span>
  )
}

// ─── Status Badge ───────────────────────────────────────────────────────────

const STATUS_STYLES = {
  'Graded': 'bg-blue-50 text-blue-700',
  'Listed': 'bg-emerald-50 text-emerald-700',
  'Pending Review': 'bg-amber-50 text-amber-700',
  'Refurbishing': 'bg-purple-50 text-purple-700',
  'Recycling': 'bg-red-50 text-red-700',
}

function StatusBadge({ status }) {
  return (
    <span className={`inline-block px-2.5 py-1 text-xs font-medium rounded-full ${STATUS_STYLES[status] || 'bg-gray-50 text-gray-600'}`}>
      {status}
    </span>
  )
}

// ─── KPI Card ───────────────────────────────────────────────────────────────

const KPI_CONFIG = [
  { key: 'total_returns', label: 'Total Returns', icon: Package, color: 'from-blue-500 to-blue-600', prefix: '', suffix: '', decimals: 0 },
  { key: 'revenue_recovered', label: 'Revenue Recovered', icon: DollarSign, color: 'from-emerald-500 to-emerald-600', prefix: '₹', suffix: '', decimals: 0 },
  { key: 'co2_saved', label: 'CO₂ Saved (kg)', icon: Leaf, color: 'from-teal-500 to-teal-600', prefix: '', suffix: '', decimals: 1 },
  { key: 'credits_issued', label: 'Credits Issued', icon: Coins, color: 'from-amber-500 to-amber-600', prefix: '', suffix: '', decimals: 0 },
]

// ─── Main Component ─────────────────────────────────────────────────────────

export default function Dashboard() {
  const [analytics, setAnalytics] = useState(null)
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchData() {
      try {
        const [analyticsRes, productsRes] = await Promise.all([
          api.get('/api/analytics/dashboard'),
          api.get('/api/products'),
        ])
        setAnalytics(analyticsRes.data)
        setProducts(productsRes.data)
      } catch {
        // Fallback mock data
        setAnalytics({
          total_returns: 2840,
          revenue_recovered: 1240000,
          co2_saved: 18400,
          credits_issued: 94200,
          category_data: [
            { category: 'Electronics', returns: 980, revenue: 520000 },
            { category: 'Clothing', returns: 640, revenue: 185000 },
            { category: 'Home Appliances', returns: 450, revenue: 210000 },
            { category: 'Footwear', returns: 420, revenue: 145000 },
            { category: 'Furniture', returns: 350, revenue: 180000 },
          ],
          monthly_data: [
            { month: 'Jan', returns: 180, revenue: 78000 },
            { month: 'Feb', returns: 210, revenue: 92000 },
            { month: 'Mar', returns: 245, revenue: 108000 },
            { month: 'Apr', returns: 278, revenue: 118000 },
            { month: 'May', returns: 312, revenue: 134000 },
            { month: 'Jun', returns: 356, revenue: 152000 },
          ],
        })
        setProducts([
          { id: 1, name: 'Sony WH-1000XM4 Headphones', category: 'Electronics', grade: 'A', status: 'Graded', refurb_price: 18990 },
          { id: 2, name: 'Nike Air Max 270', category: 'Footwear', grade: 'B', status: 'Refurbishing', refurb_price: 7499 },
          { id: 3, name: 'Samsung Galaxy S23 Ultra', category: 'Electronics', grade: 'A', status: 'Listed', refurb_price: 89999 },
          { id: 4, name: "Levi's 501 Original Jeans", category: 'Clothing', grade: 'A', status: 'Listed', refurb_price: 2999 },
          { id: 5, name: 'MacBook Air M2', category: 'Electronics', grade: 'C', status: 'Pending Review', refurb_price: 74900 },
          { id: 6, name: 'Dyson V15 Detect Vacuum', category: 'Home Appliances', grade: 'B', status: 'Graded', refurb_price: 38900 },
          { id: 7, name: 'Canon EOS R6 Mark II', category: 'Electronics', grade: 'D', status: 'Recycling', refurb_price: 0 },
          { id: 8, name: 'Adidas Ultraboost 22', category: 'Footwear', grade: 'A', status: 'Listed', refurb_price: 10999 },
          { id: 9, name: 'Kindle Paperwhite 2024', category: 'Electronics', grade: 'B', status: 'Refurbishing', refurb_price: 9499 },
          { id: 10, name: 'IKEA MARKUS Office Chair', category: 'Furniture', grade: 'C', status: 'Pending Review', refurb_price: 8990 },
        ])
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const DISPOSITION_MAP = { A: 'Resell', B: 'Refurbish', C: 'Donate', D: 'Recycle' }

  // Monthly chart data (last 6 months)
  const monthlyData = analytics?.monthly_data?.slice(-6) || []

  // Category data from API
  const categoryData = analytics?.category_data || []

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-10 px-4">
        <div className="max-w-7xl mx-auto">
          <DashboardSkeleton />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
            Analytics Dashboard
          </h1>
          <p className="text-gray-500 mt-1">Real-time insights into your returns recovery pipeline</p>
        </motion.div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {KPI_CONFIG.map((kpi, index) => {
            const Icon = kpi.icon
            const value = analytics?.[kpi.key] || 0
            return (
              <motion.div
                key={kpi.key}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-medium text-gray-500">{kpi.label}</span>
                  <div className={`w-9 h-9 bg-gradient-to-br ${kpi.color} rounded-lg flex items-center justify-center`}>
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                </div>
                <div className="text-2xl md:text-3xl font-bold text-gray-900">
                  <AnimatedCounter
                    value={value}
                    prefix={kpi.prefix}
                    suffix={kpi.suffix}
                    decimals={kpi.decimals}
                    duration={1.5}
                  />
                </div>
                <div className="flex items-center gap-1 mt-2">
                  <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />
                  <span className="text-xs text-emerald-600 font-medium">+12% vs last month</span>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Bar Chart - Returns by Category */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
          >
            <h3 className="text-base font-semibold text-gray-900 mb-1">Returns by Category</h3>
            <p className="text-xs text-gray-400 mb-6">Volume of returns across product categories</p>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={categoryData} barSize={36}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis
                  dataKey="category"
                  tick={{ fontSize: 12, fill: '#6b7280' }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 12, fill: '#6b7280' }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '12px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                  }}
                />
                <Bar dataKey="returns" fill="#0D47A1" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Line Chart - Monthly Recovery */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
          >
            <h3 className="text-base font-semibold text-gray-900 mb-1">Monthly Recovery Rate</h3>
            <p className="text-xs text-gray-400 mb-6">Revenue recovered over the last 6 months</p>
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis
                  dataKey="month"
                  tick={{ fontSize: 12, fill: '#6b7280' }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 12, fill: '#6b7280' }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '12px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                  }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '12px' }} />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#00695C"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: '#00695C' }}
                  activeDot={{ r: 6 }}
                  name="Revenue (₹)"
                />
                <Line
                  type="monotone"
                  dataKey="returns"
                  stroke="#0D47A1"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: '#0D47A1' }}
                  activeDot={{ r: 6 }}
                  name="Returns"
                  yAxisId={0}
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Product Pipeline Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
        >
          <div className="p-6 border-b border-gray-100">
            <h3 className="text-base font-semibold text-gray-900">Product Pipeline</h3>
            <p className="text-xs text-gray-400 mt-0.5">Recently returned products and their processing status</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50/80">
                  <th className="text-left px-6 py-3 font-medium text-gray-500">Product Name</th>
                  <th className="text-left px-6 py-3 font-medium text-gray-500">Category</th>
                  <th className="text-center px-6 py-3 font-medium text-gray-500">Grade</th>
                  <th className="text-left px-6 py-3 font-medium text-gray-500">Disposition</th>
                  <th className="text-right px-6 py-3 font-medium text-gray-500">Est. Price</th>
                  <th className="text-center px-6 py-3 font-medium text-gray-500">Status</th>
                  <th className="text-center px-6 py-3 font-medium text-gray-500">Action</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product, index) => (
                  <motion.tr
                    key={product.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 + index * 0.05 }}
                    className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors"
                  >
                    <td className="px-6 py-4 font-medium text-gray-900">{product.name}</td>
                    <td className="px-6 py-4 text-gray-600">{product.category}</td>
                    <td className="px-6 py-4 text-center">
                      <GradeBadge grade={product.grade} />
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      {DISPOSITION_MAP[product.grade]}
                    </td>
                    <td className="px-6 py-4 text-right font-medium text-gray-900">
                      {(product.refurb_price || product.price) > 0 ? `₹${(product.refurb_price || product.price).toLocaleString()}` : '—'}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <StatusBadge status={product.status} />
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-[#0D47A1] bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
                        <Eye className="w-3.5 h-3.5" />
                        View
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
