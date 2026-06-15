import { useState } from 'react'
import { motion } from 'framer-motion'
import { Package, ShoppingBag, Tag, ArrowUpRight, ArrowDownLeft } from 'lucide-react'

const TABS = ['My Listings', 'Purchased', 'Sold']

const MY_LISTINGS = [
  { id: 1, name: 'Sony WH-1000XM4 Headphones', category: 'Electronics', grade: 'A', price: 18990, status: 'Listed', image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=200&h=200&fit=crop', date: '2026-06-12' },
  { id: 2, name: 'Nike Air Max 270', category: 'Footwear', grade: 'B', price: 7499, status: 'Sold', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=200&fit=crop', date: '2026-06-08' },
  { id: 3, name: 'Kindle Paperwhite', category: 'Electronics', grade: 'B', price: 9499, status: 'Under Review', image: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=200&h=200&fit=crop', date: '2026-06-14' },
]

const PURCHASED = [
  { id: 101, name: 'iPad Air 5th Gen', category: 'Electronics', price: 44999, seller: 'SmartLife Certified', image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=200&h=200&fit=crop', date: '2026-06-10' },
  { id: 102, name: 'Bose QuietComfort Ultra', category: 'Electronics', price: 16999, seller: 'SmartLife Certified', image: 'https://images.unsplash.com/photo-1590658268037-6bf12f8f1b9e?w=200&h=200&fit=crop', date: '2026-06-05' },
]

const SOLD = [
  { id: 201, name: 'Nike Air Max 270', category: 'Footwear', price: 7499, buyer: 'Rahul V.', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=200&fit=crop', date: '2026-06-09', credits_earned: 80 },
  { id: 202, name: 'Levi\'s 501 Jeans', category: 'Clothing', price: 2999, buyer: 'Ananya P.', image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=200&h=200&fit=crop', date: '2026-05-28', credits_earned: 45 },
]

const STATUS_STYLES = {
  'Listed': 'bg-blue-50 text-blue-700',
  'Sold': 'bg-emerald-50 text-emerald-700',
  'Under Review': 'bg-amber-50 text-amber-700',
}

export default function MyPostings() {
  const [activeTab, setActiveTab] = useState('My Listings')

  const getData = () => {
    if (activeTab === 'My Listings') return MY_LISTINGS
    if (activeTab === 'Purchased') return PURCHASED
    return SOLD
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">My Activity</h1>
          <p className="text-gray-500 mt-1">Track your listings, purchases, and sales</p>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 bg-white rounded-xl p-1.5 shadow-sm border border-gray-100 w-fit">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab
                  ? 'bg-[#0D47A1] text-white shadow-sm'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="space-y-4">
          {getData().map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center gap-5 hover:shadow-md transition-shadow"
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.name}
                className="w-16 h-16 rounded-xl object-cover flex-shrink-0"
              />

              {/* Info */}
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-900 text-sm truncate">{item.name}</h3>
                <p className="text-xs text-gray-500 mt-0.5">{item.category} · {item.date}</p>
                {activeTab === 'My Listings' && (
                  <span className={`inline-block mt-1.5 px-2.5 py-0.5 text-xs font-medium rounded-full ${STATUS_STYLES[item.status] || 'bg-gray-50 text-gray-600'}`}>
                    {item.status}
                  </span>
                )}
                {activeTab === 'Purchased' && (
                  <p className="text-xs text-gray-400 mt-1">Seller: {item.seller}</p>
                )}
                {activeTab === 'Sold' && (
                  <p className="text-xs text-gray-400 mt-1">Buyer: {item.buyer} · +{item.credits_earned} credits earned</p>
                )}
              </div>

              {/* Price & Icon */}
              <div className="text-right flex-shrink-0">
                <p className="text-lg font-bold text-gray-900">₹{item.price.toLocaleString()}</p>
                <div className="flex items-center justify-end gap-1 mt-1">
                  {activeTab === 'Purchased' ? (
                    <ArrowUpRight className="w-3.5 h-3.5 text-red-400" />
                  ) : (
                    <ArrowDownLeft className="w-3.5 h-3.5 text-emerald-500" />
                  )}
                  <span className={`text-xs font-medium ${activeTab === 'Purchased' ? 'text-red-500' : 'text-emerald-600'}`}>
                    {activeTab === 'Purchased' ? 'Spent' : 'Earned'}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}

          {getData().length === 0 && (
            <div className="text-center py-16">
              <Package className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500 font-medium">Nothing here yet</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
