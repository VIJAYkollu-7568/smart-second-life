import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { LogIn, Mail, Lock, AlertCircle, Smartphone, Headphones, Laptop, ShoppingBag, Recycle } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!email || !password) { setError('Please enter both email and password.'); return }
    setLoading(true)
    try {
      const user = await login(email, password)
      navigate(user.role === 'admin' ? '/admin' : '/dashboard')
    } catch (err) {
      setError(err.response?.data?.detail || 'Login failed. Check your credentials.')
    } finally { setLoading(false) }
  }

  return (
    <div className="min-h-screen bg-white flex">
      {/* Left — Fun Illustration Side */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 items-center justify-center p-12 relative overflow-hidden">
        {/* Floating gadget icons */}
        {[
          { Icon: Smartphone, x: '15%', y: '20%', size: 'w-12 h-12', color: 'text-blue-400' },
          { Icon: Headphones, x: '70%', y: '15%', size: 'w-14 h-14', color: 'text-purple-400' },
          { Icon: Laptop, x: '75%', y: '70%', size: 'w-16 h-16', color: 'text-indigo-400' },
          { Icon: ShoppingBag, x: '20%', y: '75%', size: 'w-10 h-10', color: 'text-pink-400' },
          { Icon: Recycle, x: '50%', y: '45%', size: 'w-20 h-20', color: 'text-emerald-300' },
        ].map(({ Icon, x, y, size, color }, i) => (
          <motion.div
            key={i}
            className={`absolute ${color}`}
            style={{ left: x, top: y }}
            animate={{
              y: [0, -20, 0],
              rotate: [0, i % 2 === 0 ? 15 : -15, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{ duration: 3 + i * 0.7, repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 }}
          >
            <Icon className={size} />
          </motion.div>
        ))}

        {/* Center content */}
        <div className="relative z-10 text-center">
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className="text-8xl mb-6">🛒</div>
          </motion.div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Welcome back!</h2>
          <p className="text-gray-500 max-w-xs">Sign in to grade, sell, and buy refurbished products sustainably.</p>
        </div>

        {/* Background blobs */}
        <div className="absolute top-10 left-10 w-48 h-48 bg-blue-200/30 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-56 h-56 bg-purple-200/30 rounded-full blur-3xl" />
      </div>

      {/* Right — Form Side */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="w-full max-w-md">
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-[#0D47A1] to-[#00695C] rounded-xl flex items-center justify-center">
                <LogIn className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold text-gray-900">Smart<span className="text-[#00695C]">SecondLife</span></span>
            </div>
            <h1 className="text-3xl font-bold text-gray-900">Sign In</h1>
            <p className="text-gray-500 mt-1">Enter your credentials to continue</p>
          </div>

          {error && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 px-4 py-3 mb-6 bg-red-50 border border-red-200 rounded-xl">
              <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
              <p className="text-sm text-red-700">{error}</p>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Email address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-gray-800 placeholder:text-gray-400 focus:ring-2 focus:ring-[#0D47A1]/20 focus:border-[#0D47A1] outline-none" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-gray-800 placeholder:text-gray-400 focus:ring-2 focus:ring-[#0D47A1]/20 focus:border-[#0D47A1] outline-none" />
              </div>
            </div>
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" disabled={loading} className="w-full py-3.5 bg-[#0D47A1] text-white font-semibold rounded-xl shadow-md hover:bg-[#1565C0] disabled:opacity-50 transition-all">
              {loading ? 'Signing in...' : 'Sign In'}
            </motion.button>
          </form>

          <div className="mt-6 p-4 bg-gray-50 rounded-xl">
            <p className="text-xs font-medium text-gray-500 mb-2">🎮 Demo Accounts:</p>
            <div className="grid grid-cols-2 gap-2 text-xs text-gray-600">
              <div><span className="font-medium">Admin:</span><br/>admin@secondlife.com<br/>Admin@123</div>
              <div><span className="font-medium">User:</span><br/>user1@test.com<br/>User@123</div>
            </div>
          </div>

          <p className="text-center text-sm text-gray-500 mt-6">
            New here? <Link to="/signup" className="text-[#0D47A1] font-semibold hover:underline">Create an account</Link>
          </p>
        </motion.div>
      </div>
    </div>
  )
}
