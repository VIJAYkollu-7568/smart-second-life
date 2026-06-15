import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  Brain,
  ArrowRightLeft,
  Coins,
  Store,
  ShieldCheck,
  Users,
  Recycle,
  ArrowRight,
  Play,
  ChevronRight,
} from 'lucide-react'

// ─── Typewriter Hook ────────────────────────────────────────────────────────

function useTypewriter(text, speed = 60) {
  const [displayed, setDisplayed] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    let i = 0
    setDisplayed('')
    setDone(false)
    const interval = setInterval(() => {
      if (i < text.length) {
        setDisplayed(text.slice(0, i + 1))
        i++
      } else {
        setDone(true)
        clearInterval(interval)
      }
    }, speed)
    return () => clearInterval(interval)
  }, [text, speed])

  return { displayed, done }
}

// ─── Animated Counter ───────────────────────────────────────────────────────

function AnimatedCounter({ value, suffix = '', prefix = '', duration = 2 }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isInView) return

    let start = 0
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

  const formatNumber = (num) => {
    if (num >= 1000 && suffix !== 'Cr' && suffix !== '%') {
      return num.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
    }
    if (Number.isInteger(parseFloat(value))) return Math.floor(num).toLocaleString()
    return num.toFixed(1)
  }

  return (
    <span ref={ref}>
      {prefix}{formatNumber(count)}{suffix}
    </span>
  )
}

// ─── Features Data ──────────────────────────────────────────────────────────

const features = [
  {
    icon: Brain,
    title: 'AI Quality Grading',
    description: 'Computer vision and ML models instantly assess product condition, assigning accurate A-D grades in seconds.',
  },
  {
    icon: ArrowRightLeft,
    title: 'Smart Disposition',
    description: 'Intelligent routing decides whether to resell, refurbish, donate, or recycle each returned item for maximum value.',
  },
  {
    icon: Coins,
    title: 'Green Credits',
    description: 'Customers earn sustainability credits for responsible returns, redeemable across the marketplace ecosystem.',
  },
  {
    icon: Store,
    title: 'Refurb Marketplace',
    description: 'Certified refurbished products at great prices, complete with quality guarantees and warranty coverage.',
  },
  {
    icon: ShieldCheck,
    title: 'Return Prevention',
    description: 'Predictive analytics identify likely returns before purchase, reducing waste through better product matching.',
  },
  {
    icon: Users,
    title: 'P2P Resale',
    description: 'Peer-to-peer platform enables direct resale between customers, extending product lifecycles effortlessly.',
  },
]

// ─── How It Works Data ──────────────────────────────────────────────────────

const steps = [
  {
    number: '01',
    title: 'Product Returned',
    description: 'Customer initiates a return through the platform with item photos.',
  },
  {
    number: '02',
    title: 'AI Assessment',
    description: 'Our AI engine grades condition and determines optimal disposition path.',
  },
  {
    number: '03',
    title: 'Smart Routing',
    description: 'Items are routed to resell, refurbish, donate, or recycle channels.',
  },
  {
    number: '04',
    title: 'Value Recovery',
    description: 'Revenue is recovered, credits issued, and environmental impact tracked.',
  },
]

// ─── Stats Data ─────────────────────────────────────────────────────────────

const stats = [
  { value: '2.4', suffix: 'M', label: 'Products Saved' },
  { value: '840', prefix: '₹', suffix: 'Cr', label: 'Recovered' },
  { value: '18000', suffix: '', label: 'Tonnes CO₂ Prevented' },
  { value: '94', suffix: '%', label: 'Customer Satisfaction' },
]

// ─── Component ──────────────────────────────────────────────────────────────

export default function Home() {
  const { displayed, done } = useTypewriter('Every Product Deserves a Second Life', 50)

  return (
    <div className="min-h-screen overflow-hidden">
      {/* Hero Section — Clean White Split Layout */}
      <section className="relative min-h-screen bg-white flex items-center overflow-hidden">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle, #0D47A1 1px, transparent 1px)', backgroundSize: '30px 30px' }} />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left — Text */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
            >
              {/* Badge */}
              <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-emerald-50 border border-emerald-200 rounded-full text-emerald-700 text-sm font-medium mb-6">
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                Sustainable Commerce Platform
              </span>

              {/* Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                {displayed}
                {!done && <span className="typewriter-cursor text-[#0D47A1]">|</span>}
              </h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 0.8 }}
                className="text-lg text-gray-600 max-w-lg mb-8 leading-relaxed"
              >
                AI-powered grading, smart marketplace, and green credits — transforming product returns into a sustainable circular economy.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.5, duration: 0.5 }}
                className="flex flex-col sm:flex-row items-start gap-4"
              >
                <button className="group px-7 py-3.5 bg-[#0D47A1] text-white font-semibold rounded-xl shadow-lg hover:shadow-xl hover:bg-[#1565C0] transition-all flex items-center gap-2">
                  Get Started
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="px-7 py-3.5 border-2 border-gray-200 text-gray-700 font-semibold rounded-xl hover:border-gray-300 hover:bg-gray-50 transition-all flex items-center gap-2">
                  <Play className="w-4 h-4" />
                  Watch Demo
                </button>
              </motion.div>

              {/* Trust badges */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 3, duration: 0.5 }}
                className="flex items-center gap-6 mt-10 pt-8 border-t border-gray-100"
              >
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-900">2.4M+</p>
                  <p className="text-xs text-gray-500">Products Saved</p>
                </div>
                <div className="w-px h-10 bg-gray-200" />
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-900">94%</p>
                  <p className="text-xs text-gray-500">Satisfaction</p>
                </div>
                <div className="w-px h-10 bg-gray-200" />
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-900">18K</p>
                  <p className="text-xs text-gray-500">Tonnes CO₂ Saved</p>
                </div>
              </motion.div>
            </motion.div>

            {/* Right — Image */}
            <motion.div
              initial={{ opacity: 0, x: 30, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80"
                  alt="Sustainable shopping experience"
                  className="w-full h-[500px] object-cover"
                />
                {/* Floating card overlay */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.5, duration: 0.5 }}
                  className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-lg rounded-2xl p-4 shadow-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center">
                      <Recycle className="w-5 h-5 text-emerald-600" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">AI Graded & Listed</p>
                      <p className="text-xs text-gray-500">iPhone 14 Pro • Grade A • ₹64,999</p>
                    </div>
                    <span className="ml-auto px-2.5 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-full">✓ Live</span>
                  </div>
                </motion.div>
              </div>

              {/* Decorative blur circles */}
              <div className="absolute -top-8 -right-8 w-32 h-32 bg-[#0D47A1]/10 rounded-full blur-3xl" />
              <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-emerald-500/10 rounded-full blur-3xl" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-[#0D47A1] mb-2">
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    prefix={stat.prefix || ''}
                    duration={2}
                  />
                </div>
                <p className="text-gray-600 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Powered by Intelligence
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Six integrated modules working together to create a circular economy for returned products.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
                  className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 cursor-pointer transition-colors duration-300 hover:border-[#00695C]/30"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-[#0D47A1]/10 to-[#00695C]/10 rounded-xl flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6 text-[#00695C]" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From return to recovery in four intelligent steps.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {/* Connecting line (desktop) */}
            <div className="hidden md:block absolute top-16 left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-[#0D47A1] to-[#00695C]" />

            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
                className="relative text-center"
              >
                {/* Step number circle */}
                <div className="w-14 h-14 mx-auto mb-6 bg-gradient-to-br from-[#0D47A1] to-[#00695C] rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg relative z-10">
                  {step.number}
                </div>

                {/* Arrow between steps (mobile) */}
                {index < steps.length - 1 && (
                  <div className="md:hidden flex justify-center my-2">
                    <ChevronRight className="w-5 h-5 text-[#00695C] rotate-90" />
                  </div>
                )}

                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 hero-gradient">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Transform Your Returns?
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
              Join the sustainable commerce revolution. Start recovering value from every return today.
            </p>
            <button className="px-10 py-4 bg-white text-[#0D47A1] font-semibold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
              Start Free Trial
            </button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
            {/* Brand */}
            <div className="md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <Recycle className="w-7 h-7 text-[#00695C]" />
                <span className="text-white text-lg font-bold">Smart Second Life</span>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed">
                AI-powered sustainable commerce platform transforming returns into opportunities.
              </p>
            </div>

            {/* Product */}
            <div>
              <h4 className="text-white font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">AI Grading</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Marketplace</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Green Credits</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Analytics</a></li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-500">
            <p>© 2026 Smart Second Life. All rights reserved. Built for a sustainable future.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
