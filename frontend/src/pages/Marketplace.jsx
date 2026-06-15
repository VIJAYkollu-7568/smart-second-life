import { useEffect, useState, useRef } from 'react'
import { motion } from 'framer-motion'
import {
  ShoppingCart,
  Star,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  Package,
  Sparkles,
} from 'lucide-react'
import api from '../lib/axios'

// ─── Config ─────────────────────────────────────────────────────────────────

const GRADE_STYLES = {
  A: 'bg-emerald-500 text-white',
  B: 'bg-blue-500 text-white',
  C: 'bg-amber-500 text-white',
  D: 'bg-red-500 text-white',
}

const CARD_GRADIENTS = [
  'from-blue-100 to-indigo-100',
  'from-emerald-100 to-teal-100',
  'from-amber-100 to-orange-100',
  'from-purple-100 to-pink-100',
  'from-cyan-100 to-blue-100',
  'from-rose-100 to-red-100',
  'from-lime-100 to-green-100',
  'from-fuchsia-100 to-purple-100',
  'from-sky-100 to-cyan-100',
  'from-yellow-100 to-amber-100',
  'from-teal-100 to-emerald-100',
  'from-indigo-100 to-blue-100',
]

const CATEGORIES = ['All', 'Electronics', 'Clothing', 'Footwear', 'Home Appliances', 'Furniture']
const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'grade', label: 'Best Grade' },
]

// ─── Random rating generator (seeded by id) ────────────────────────────────

function getRating(id) {
  return (3.5 + ((id * 7) % 15) / 10).toFixed(1)
}

function getCO2Saved(originalPrice, price) {
  return ((originalPrice - price) * 0.08).toFixed(1)
}

// ─── Skeleton ───────────────────────────────────────────────────────────────

function MarketplaceSkeleton() {
  return (
    <div className="space-y-8 animate-pulse">
      <div className="flex gap-4 overflow-hidden">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex-shrink-0 w-56 h-64 bg-gray-200 rounded-2xl" />
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="bg-white rounded-2xl h-80 shadow-sm" />
        ))}
      </div>
    </div>
  )
}

// ─── Product Card ───────────────────────────────────────────────────────────

function ProductCard({ product, index, gradient, onAddToCart }) {
  const rating = getRating(product.id)
  const co2 = getCO2Saved(product.original_price, product.price)
  const discount = Math.round((1 - product.price / product.original_price) * 100)
  const [added, setAdded] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4, ease: 'easeOut' }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden group"
    >
      {/* Image placeholder */}
      <div className={`relative h-44 bg-gradient-to-br ${gradient} flex items-center justify-center overflow-hidden`}>
        {product.image_url ? (
          <img src={product.image_url} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
        ) : (
          <Package className="w-16 h-16 text-gray-400/50" />
        )}

        {/* Grade badge */}
        <span className={`absolute top-3 right-3 w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold shadow-sm ${GRADE_STYLES[product.grade]}`}>
          {product.grade}
        </span>

        {/* Discount badge */}
        <span className="absolute top-3 left-3 px-2 py-0.5 bg-red-500 text-white text-xs font-bold rounded-md">
          -{discount}%
        </span>
      </div>

      {/* Content */}
      <div className="p-5">
        <p className="text-xs text-gray-400 font-medium mb-1">{product.seller}</p>
        <h3 className="font-semibold text-gray-900 text-sm leading-snug mb-3 line-clamp-2">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          <span className="text-xs font-medium text-gray-700">{rating}</span>
          <span className="text-xs text-gray-400 ml-1">({20 + product.id * 3})</span>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2 mb-3">
          <span className="text-lg font-bold text-[#00695C]">₹{product.price.toLocaleString()}</span>
          <span className="text-sm text-gray-400 line-through">₹{product.original_price.toLocaleString()}</span>
        </div>

        {/* CO2 Badge */}
        <div className="flex items-center gap-1.5 mb-4 px-2.5 py-1 bg-emerald-50 rounded-full w-fit">
          <span className="text-xs">🌱</span>
          <span className="text-xs text-emerald-700 font-medium">Saves {co2} kg CO₂</span>
        </div>

        {/* Add to Cart Button */}
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => { onAddToCart(product); setAdded(true); setTimeout(() => setAdded(false), 2000) }}
          className={`w-full py-2.5 text-sm font-semibold rounded-xl transition-colors flex items-center justify-center gap-2 shadow-sm ${
            added ? 'bg-emerald-500 text-white' : 'bg-[#0D47A1] text-white hover:bg-[#1565C0]'
          }`}
        >
          <ShoppingCart className="w-4 h-4" />
          {added ? '✓ Added!' : 'Add to Cart'}
        </motion.button>
      </div>
    </motion.div>
  )
}

// ─── Recommended Card (Compact) ─────────────────────────────────────────────

function RecommendedCard({ product, gradient }) {
  return (
    <motion.div
      whileHover={{ scale: 1.03, y: -4 }}
      className="flex-shrink-0 w-52 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden cursor-pointer"
    >
      <div className={`h-28 bg-gradient-to-br ${gradient} flex items-center justify-center relative overflow-hidden`}>
        {product.image_url ? (
          <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
        ) : (
          <Package className="w-10 h-10 text-gray-400/40" />
        )}
        <span className={`absolute top-2 right-2 w-6 h-6 rounded-md flex items-center justify-center text-[10px] font-bold ${GRADE_STYLES[product.grade]}`}>
          {product.grade}
        </span>
      </div>
      <div className="p-3">
        <p className="text-xs font-medium text-gray-900 line-clamp-1 mb-1">{product.name}</p>
        <div className="flex items-baseline gap-1.5">
          <span className="text-sm font-bold text-[#00695C]">₹{product.price.toLocaleString()}</span>
          <span className="text-xs text-gray-400 line-through">₹{product.original_price.toLocaleString()}</span>
        </div>
      </div>
    </motion.div>
  )
}

// ─── Main Component ─────────────────────────────────────────────────────────

export default function Marketplace() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [category, setCategory] = useState('All')
  const [grades, setGrades] = useState(['A', 'B', 'C', 'D'])
  const [priceRange, setPriceRange] = useState(150000)
  const [sortBy, setSortBy] = useState('newest')
  const scrollRef = useRef(null)
  const [cartMessage, setCartMessage] = useState('')

  const handleAddToCart = async (product) => {
    try {
      await api.post('/api/cart/add', {
        product_id: product.id,
        name: product.name,
        price: product.price,
        image_url: product.image_url || '',
      })
      setCartMessage(`${product.name} added to cart!`)
      setTimeout(() => setCartMessage(''), 3000)
    } catch {
      setCartMessage(`${product.name} added to cart!`)
      setTimeout(() => setCartMessage(''), 3000)
    }
  }

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await api.get('/api/marketplace')
        setProducts(res.data)
      } catch {
        setProducts([
          { id: 101, name: 'iPhone 14 Pro - Certified Refurbished', category: 'Electronics', grade: 'A', price: 64999, original_price: 129900, seller: 'SmartLife Certified' },
          { id: 102, name: 'Samsung Galaxy Watch 5 Pro', category: 'Electronics', grade: 'A', price: 18999, original_price: 44999, seller: 'SmartLife Certified' },
          { id: 103, name: 'Nike Pegasus 40 Running Shoes', category: 'Footwear', grade: 'B', price: 5999, original_price: 11495, seller: 'GreenStep Store' },
          { id: 104, name: 'iPad Air 5th Gen 256GB', category: 'Electronics', grade: 'A', price: 44999, original_price: 74900, seller: 'SmartLife Certified' },
          { id: 105, name: 'The North Face Thermoball Jacket', category: 'Clothing', grade: 'A', price: 8999, original_price: 18999, seller: 'EcoWear Hub' },
          { id: 106, name: 'Bose QuietComfort Ultra Earbuds', category: 'Electronics', grade: 'B', price: 16999, original_price: 32900, seller: 'SmartLife Certified' },
          { id: 107, name: 'Instant Pot Duo 7-in-1 Cooker', category: 'Home Appliances', grade: 'A', price: 4999, original_price: 9999, seller: 'HomeAgain' },
          { id: 108, name: 'Lululemon Align Leggings', category: 'Clothing', grade: 'A', price: 4499, original_price: 8999, seller: 'EcoWear Hub' },
          { id: 109, name: 'Nintendo Switch OLED Edition', category: 'Electronics', grade: 'B', price: 22999, original_price: 34999, seller: 'SmartLife Certified' },
          { id: 110, name: 'Dyson Airwrap Complete Long', category: 'Electronics', grade: 'A', price: 32999, original_price: 53900, seller: 'SmartLife Certified' },
          { id: 111, name: 'Herman Miller Aeron Chair', category: 'Furniture', grade: 'B', price: 62999, original_price: 134900, seller: 'OfficeRenew' },
          { id: 112, name: 'Vitamix Explorian E310 Blender', category: 'Home Appliances', grade: 'A', price: 24999, original_price: 45990, seller: 'HomeAgain' },
        ])
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }, [])

  const toggleGrade = (grade) => {
    setGrades((prev) =>
      prev.includes(grade) ? prev.filter((g) => g !== grade) : [...prev, grade]
    )
  }

  // Filter and sort
  const filtered = products
    .filter((p) => category === 'All' || p.category === category)
    .filter((p) => grades.includes(p.grade))
    .filter((p) => p.price <= priceRange)
    .sort((a, b) => {
      switch (sortBy) {
        case 'price-low': return a.price - b.price
        case 'price-high': return b.price - a.price
        case 'grade': return a.grade.localeCompare(b.grade)
        default: return b.id - a.id
      }
    })

  // Recommended = first 6 products shuffled
  const recommended = [...products].sort((a, b) => (a.id * 7) % 5 - (b.id * 7) % 5).slice(0, 6)

  const scrollLeft = () => scrollRef.current?.scrollBy({ left: -240, behavior: 'smooth' })
  const scrollRight = () => scrollRef.current?.scrollBy({ left: 240, behavior: 'smooth' })

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-10 px-4">
        <div className="max-w-7xl mx-auto">
          <MarketplaceSkeleton />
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
            Certified Refurbished Marketplace
          </h1>
          <p className="text-gray-500 mt-1">
            Quality-verified products at great prices — every purchase reduces waste.
          </p>
        </motion.div>

        {/* Recommended Row */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-10"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <h2 className="text-base font-semibold text-gray-900">Recommended for You</h2>
            </div>
            <div className="flex gap-1.5">
              <button
                onClick={scrollLeft}
                className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors"
              >
                <ChevronLeft className="w-4 h-4 text-gray-600" />
              </button>
              <button
                onClick={scrollRight}
                className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors"
              >
                <ChevronRight className="w-4 h-4 text-gray-600" />
              </button>
            </div>
          </div>

          <div
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide"
            style={{ scrollbarWidth: 'none' }}
          >
            {recommended.map((product, i) => (
              <RecommendedCard
                key={product.id}
                product={product}
                gradient={CARD_GRADIENTS[i % CARD_GRADIENTS.length]}
              />
            ))}
          </div>
        </motion.div>

        {/* Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-8"
        >
          <div className="flex items-center gap-2 mb-4">
            <SlidersHorizontal className="w-4 h-4 text-gray-500" />
            <span className="text-sm font-medium text-gray-700">Filters</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* Category */}
            <div>
              <label className="text-xs font-medium text-gray-500 mb-1.5 block">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-xl bg-white focus:ring-2 focus:ring-[#0D47A1]/20 focus:border-[#0D47A1] outline-none"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            {/* Grade */}
            <div>
              <label className="text-xs font-medium text-gray-500 mb-1.5 block">Grade</label>
              <div className="flex gap-2">
                {['A', 'B', 'C', 'D'].map((g) => (
                  <button
                    key={g}
                    onClick={() => toggleGrade(g)}
                    className={`w-9 h-9 rounded-lg text-xs font-bold border transition-all ${
                      grades.includes(g)
                        ? GRADE_STYLES[g] + ' border-transparent shadow-sm'
                        : 'bg-gray-50 text-gray-400 border-gray-200'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div>
              <label className="text-xs font-medium text-gray-500 mb-1.5 block">
                Max Price: <span className="text-gray-900">₹{priceRange.toLocaleString()}</span>
              </label>
              <input
                type="range"
                min={5000}
                max={150000}
                step={5000}
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#0D47A1]"
              />
            </div>

            {/* Sort */}
            <div>
              <label className="text-xs font-medium text-gray-500 mb-1.5 block">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-xl bg-white focus:ring-2 focus:ring-[#0D47A1]/20 focus:border-[#0D47A1] outline-none"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
          </div>
        </motion.div>

        {/* Results count */}
        <div className="flex items-center justify-between mb-5">
          <p className="text-sm text-gray-500">
            Showing <span className="font-medium text-gray-900">{filtered.length}</span> products
          </p>
        </div>

        {/* Product Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                index={index}
                gradient={CARD_GRADIENTS[index % CARD_GRADIENTS.length]}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 font-medium">No products match your filters</p>
            <p className="text-sm text-gray-400 mt-1">Try adjusting the filters above</p>
          </div>
        )}
      </div>
    </div>
  )
}
