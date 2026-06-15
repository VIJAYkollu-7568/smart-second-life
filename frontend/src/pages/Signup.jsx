import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { UserPlus, Mail, Lock, User, AlertCircle, Leaf, TreePine, Heart, Sparkles, Gift } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function Signup() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { register } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!name || !email || !password) { setError('Please fill in all fields.'); return }
    if (password.length < 6) { setError('Password must be at least 6 characters.'); return }
    setLoading(true)
    try {
      await register(name, email, password)
      navigate('/grade')
    } catch (err) {
      setError(err.response?.data?.detail || 'Registration failed. Try again.')
    } finally { setLoading(false) }
  }

  return (
    <div className="min-h-screen bg-white flex">
      {/* Left — Form Side */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="w-full max-w-md">
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-[#00695C] to-[#0D47A1] rounded-xl flex items-center justify-center">
                <UserPlus className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold text-gray-900">Smart<span className="text-[#00695C]">SecondLife</span></span>
            </div>
            <h1 className="text-3xl font-bold text-gray-900">Create Account</h1>
            <p className="text-gray-500 mt-1">Join and start giving products a second life</p>
          </div>

          {error && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 px-4 py-3 mb-6 bg-red-50 border border-red-200 rounded-xl">
              <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
              <p className="text-sm text-red-700">{error}</p>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-gray-800 placeholder:text-gray-400 focus:ring-2 focus:ring-[#00695C]/20 focus:border-[#00695C] outline-none" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Email address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-gray-800 placeholder:text-gray-400 focus:ring-2 focus:ring-[#00695C]/20 focus:border-[#00695C] outline-none" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Min 6 characters" className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-gray-800 placeholder:text-gray-400 focus:ring-2 focus:ring-[#00695C]/20 focus:border-[#00695C] outline-none" />
              </div>
            </div>
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" disabled={loading} className="w-full py-3.5 bg-[#00695C] text-white font-semibold rounded-xl shadow-md hover:bg-[#00796B] disabled:opacity-50 transition-all">
              {loading ? 'Creating...' : 'Create Account'}
            </motion.button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-6">
            Already have an account? <Link to="/login" className="text-[#0D47A1] font-semibold hover:underline">Sign In</Link>
          </p>
        </motion.div>
      </div>

      {/* Right — Fun Eco Illustration Side */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 items-center justify-center p-12 relative overflow-hidden">
        {/* Floating eco icons */}
        {[
          { Icon: Leaf, x: '20%', y: '18%', size: 'w-12 h-12', color: 'text-emerald-400' },
          { Icon: TreePine, x: '72%', y: '20%', size: 'w-14 h-14', color: 'text-green-400' },
          { Icon: Heart, x: '78%', y: '72%', size: 'w-10 h-10', color: 'text-pink-400' },
          { Icon: Gift, x: '15%', y: '78%', size: 'w-11 h-11', color: 'text-amber-400' },
          { Icon: Sparkles, x: '55%', y: '50%', size: 'w-16 h-16', color: 'text-yellow-300' },
        ].map(({ Icon, x, y, size, color }, i) => (
          <motion.div
            key={i}
            className={`absolute ${color}`}
            style={{ left: x, top: y }}
            animate={{
              y: [0, -15, 0],
              rotate: [0, i % 2 === 0 ? -10 : 12, 0],
              scale: [1, 1.15, 1],
            }}
            transition={{ duration: 3.5 + i * 0.5, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }}
          >
            <Icon className={size} />
          </motion.div>
        ))}

        {/* Center content */}
        <div className="relative z-10 text-center">
          <motion.div
            animate={{ y: [0, -12, 0], rotate: [0, 5, -5, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className="text-8xl mb-6">🌍</div>
          </motion.div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Join the green revolution!</h2>
          <p className="text-gray-500 max-w-xs">Every product you save is a step towards a sustainable planet. 🌱</p>
        </div>

        {/* Background blobs */}
        <div className="absolute top-20 right-10 w-40 h-40 bg-emerald-200/30 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-52 h-52 bg-teal-200/30 rounded-full blur-3xl" />
      </div>
    </div>
  )
}
