import { useEffect, useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  Coins,
  Gift,
  Truck,
  TreePine,
  TrendingUp,
  ArrowUpRight,
  ArrowDownLeft,
  Award,
  Sparkles,
  Clock,
} from 'lucide-react'
import api from '../lib/axios'

// ─── Animated Counter ───────────────────────────────────────────────────────

function AnimatedCounter({ value, duration = 1.5 }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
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

  return <span ref={ref}>{Math.floor(count).toLocaleString()}</span>
}

// ─── Tier Config ────────────────────────────────────────────────────────────

const TIERS = [
  { name: 'Bronze', min: 0, max: 1000, color: 'from-amber-600 to-amber-700', bg: 'bg-amber-100', text: 'text-amber-700' },
  { name: 'Silver', min: 1000, max: 3000, color: 'from-gray-400 to-gray-500', bg: 'bg-gray-100', text: 'text-gray-600' },
  { name: 'Gold', min: 3000, max: 10000, color: 'from-yellow-400 to-yellow-500', bg: 'bg-yellow-100', text: 'text-yellow-700' },
]

function getCurrentTier(balance) {
  if (balance >= 3000) return TIERS[2]
  if (balance >= 1000) return TIERS[1]
  return TIERS[0]
}

function getTierProgress(balance) {
  const tier = getCurrentTier(balance)
  const range = tier.max - tier.min
  const progress = Math.min(((balance - tier.min) / range) * 100, 100)
  return progress
}

// ─── Rewards Store ──────────────────────────────────────────────────────────

const REWARDS = [
  {
    id: 1,
    title: 'Amazon Voucher',
    description: '₹500 off your next purchase on Amazon marketplace',
    cost: 500,
    icon: Gift,
    gradient: 'from-purple-500 to-indigo-600',
  },
  {
    id: 2,
    title: 'Free Shipping',
    description: 'Free delivery on your next 3 orders, no minimum',
    cost: 300,
    icon: Truck,
    gradient: 'from-blue-500 to-cyan-600',
  },
  {
    id: 3,
    title: 'Plant a Tree',
    description: 'Fund the planting of a tree in your name via our partner',
    cost: 200,
    icon: TreePine,
    gradient: 'from-emerald-500 to-green-600',
  },
]

// ─── Floating Coins Animation ───────────────────────────────────────────────

function FloatingCoins() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ left: `${15 + i * 18}%`, top: `${30 + (i % 2) * 20}%` }}
          animate={{
            y: [0, -15, 0],
            rotate: [0, 10, -10, 0],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 3 + i * 0.6,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.4,
          }}
        >
          <Coins className="w-5 h-5 text-yellow-400/60" />
        </motion.div>
      ))}
    </div>
  )
}

// ─── Skeleton ───────────────────────────────────────────────────────────────

function CreditsSkeleton() {
  return (
    <div className="space-y-8 animate-pulse">
      <div className="bg-white rounded-3xl h-52 shadow-sm" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="bg-white rounded-2xl h-56 shadow-sm" />
        ))}
      </div>
      <div className="bg-white rounded-2xl h-64 shadow-sm" />
    </div>
  )
}

// ─── Main Component ─────────────────────────────────────────────────────────

export default function Credits() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchCredits() {
      try {
        const res = await api.get('/api/credits/balance')
        setData(res.data)
      } catch {
        setData({
          balance: 350,
          tier: "Silver",
          lifetime_earned: 1280,
          lifetime_redeemed: 930,
          history: [
            { id: 1, type: 'earned', amount: 120, description: 'Sony WH-1000XM4 return — Grade A', date: '2026-06-12T14:30:00' },
            { id: 2, type: 'earned', amount: 80, description: 'Nike Air Max 270 return — Grade B', date: '2026-06-10T09:15:00' },
            { id: 3, type: 'redeemed', amount: -200, description: 'Redeemed: ₹500 Amazon voucher', date: '2026-06-08T16:45:00' },
            { id: 4, type: 'earned', amount: 150, description: 'Samsung Galaxy S23 return — Grade A', date: '2026-06-05T11:20:00' },
            { id: 5, type: 'bonus', amount: 200, description: 'Milestone bonus: 5 sustainable returns', date: '2026-06-01T09:00:00' },
          ],
        })
      } finally {
        setLoading(false)
      }
    }
    fetchCredits()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-10 px-4">
        <div className="max-w-5xl mx-auto"><CreditsSkeleton /></div>
      </div>
    )
  }

  const tier = getCurrentTier(data.balance)
  const tierProgress = getTierProgress(data.balance)
  const nextTier = TIERS[TIERS.indexOf(tier) + 1]

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Green Credits</h1>
          <p className="text-gray-500 mt-1">Earn credits for sustainable returns, redeem for rewards</p>
        </motion.div>

        {/* Balance Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="relative bg-gradient-to-br from-[#0D47A1] to-[#00695C] rounded-3xl p-8 md:p-10 text-white shadow-xl mb-8 overflow-hidden"
        >
          <FloatingCoins />

          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <Coins className="w-5 h-5 text-yellow-300" />
              <span className="text-sm font-medium text-white/80">Available Balance</span>
            </div>

            <div className="text-5xl md:text-6xl font-bold mb-6">
              <AnimatedCounter value={data.balance} duration={1.5} />
              <span className="text-2xl ml-2 font-normal text-white/70">credits</span>
            </div>

            <div className="grid grid-cols-2 gap-6 md:w-2/3">
              <div>
                <p className="text-xs text-white/60 mb-0.5">Lifetime Earned</p>
                <p className="text-lg font-semibold flex items-center gap-1">
                  <TrendingUp className="w-4 h-4 text-emerald-300" />
                  {data.lifetime_earned.toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-xs text-white/60 mb-0.5">Lifetime Redeemed</p>
                <p className="text-lg font-semibold">
                  {data.lifetime_redeemed.toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          {/* Decorative circle */}
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/5 rounded-full" />
          <div className="absolute -right-5 -bottom-12 w-32 h-32 bg-white/5 rounded-full" />
        </motion.div>

        {/* Tier Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-8"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-500" />
              <h3 className="font-semibold text-gray-900">Tier Status</h3>
            </div>
            <span className={`px-3 py-1 rounded-full text-xs font-bold ${tier.bg} ${tier.text}`}>
              {tier.name}
            </span>
          </div>

          {/* Progress bar */}
          <div className="mb-3">
            <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${tierProgress}%` }}
                transition={{ duration: 1.2, delay: 0.5, ease: 'easeOut' }}
                className={`h-full rounded-full bg-gradient-to-r ${tier.color}`}
              />
            </div>
          </div>

          <div className="flex justify-between text-xs text-gray-500">
            <span>{tier.name} ({tier.min.toLocaleString()})</span>
            {nextTier ? (
              <span>{nextTier.name} ({nextTier.min.toLocaleString()} credits to unlock)</span>
            ) : (
              <span>Max tier reached! 🎉</span>
            )}
          </div>
        </motion.div>

        {/* Rewards Store */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-8"
        >
          <div className="flex items-center gap-2 mb-5">
            <Sparkles className="w-5 h-5 text-purple-500" />
            <h2 className="text-lg font-semibold text-gray-900">Rewards Store</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {REWARDS.map((reward, index) => {
              const Icon = reward.icon
              const canAfford = data.balance >= reward.cost
              return (
                <motion.div
                  key={reward.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  whileHover={{ y: -5, transition: { duration: 0.2 } }}
                  className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
                >
                  {/* Icon header */}
                  <div className={`h-24 bg-gradient-to-br ${reward.gradient} flex items-center justify-center`}>
                    <Icon className="w-10 h-10 text-white" />
                  </div>

                  <div className="p-5">
                    <h3 className="font-semibold text-gray-900 mb-1">{reward.title}</h3>
                    <p className="text-sm text-gray-500 mb-4 leading-relaxed">{reward.description}</p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <Coins className="w-4 h-4 text-yellow-500" />
                        <span className="text-sm font-bold text-gray-900">{reward.cost}</span>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        disabled={!canAfford}
                        className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors ${
                          canAfford
                            ? 'bg-[#00695C] text-white hover:bg-[#00796B]'
                            : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        }`}
                      >
                        {canAfford ? 'Redeem' : 'Not enough'}
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Transaction History */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
        >
          <div className="p-6 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-gray-400" />
              <h2 className="text-lg font-semibold text-gray-900">Earning History</h2>
            </div>
          </div>

          <div className="divide-y divide-gray-50">
            {data.history.map((item, index) => {
              const isEarned = item.type === 'earned' || item.type === 'bonus'
              const date = new Date(item.date)
              const formattedDate = date.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })
              const formattedTime = date.toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
              })

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.05 }}
                  className="flex items-center gap-4 px-6 py-4 hover:bg-gray-50/50 transition-colors"
                >
                  {/* Icon */}
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                    isEarned ? 'bg-emerald-50' : 'bg-red-50'
                  }`}>
                    {item.type === 'bonus' ? (
                      <Award className="w-5 h-5 text-amber-500" />
                    ) : isEarned ? (
                      <ArrowDownLeft className="w-5 h-5 text-emerald-500" />
                    ) : (
                      <ArrowUpRight className="w-5 h-5 text-red-500" />
                    )}
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {item.description}
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {formattedDate} · {formattedTime}
                    </p>
                  </div>

                  {/* Amount */}
                  <div className={`text-sm font-bold ${isEarned ? 'text-emerald-600' : 'text-red-500'}`}>
                    {isEarned ? '+' : ''}{Math.abs(item.amount)}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
