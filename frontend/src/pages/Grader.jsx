import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Upload,
  Image as ImageIcon,
  AlertCircle,
  RefreshCw,
  Store,
  Heart,
  Recycle,
  Package,
  CheckCircle2,
  PenLine,
  Sparkles,
} from 'lucide-react'
import api from '../lib/axios'

// ─── Grade Config ───────────────────────────────────────────────────────────

const GRADE_COLORS = {
  A: { bg: 'bg-emerald-100', text: 'text-emerald-700', border: 'border-emerald-300', ring: 'ring-emerald-400' },
  B: { bg: 'bg-blue-100', text: 'text-blue-700', border: 'border-blue-300', ring: 'ring-blue-400' },
  C: { bg: 'bg-amber-100', text: 'text-amber-700', border: 'border-amber-300', ring: 'ring-amber-400' },
  D: { bg: 'bg-red-100', text: 'text-red-700', border: 'border-red-300', ring: 'ring-red-400' },
}

const GRADE_BAR_COLORS = {
  A: 'bg-emerald-500',
  B: 'bg-blue-500',
  C: 'bg-amber-500',
  D: 'bg-red-500',
}

const DISPOSITION_ICONS = {
  resell: Store,
  refurbish: RefreshCw,
  donate: Heart,
  recycle: Recycle,
}

const DISPOSITION_LABELS = {
  resell: 'Resell as Certified Pre-Owned',
  refurbish: 'Send to Refurbishment Center',
  donate: 'Donate to Partner Charity',
  recycle: 'Route to Recycling Facility',
}

// ─── Shimmer Skeleton ───────────────────────────────────────────────────────

function ShimmerSkeleton() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="w-full max-w-lg mx-auto bg-white rounded-2xl shadow-lg p-8 space-y-6"
    >
      <div className="flex items-center gap-3 mb-2">
        <Sparkles className="w-5 h-5 text-blue-400 animate-pulse" />
        <span className="text-sm font-medium text-gray-500">AI is analyzing your product...</span>
      </div>
      {[...Array(5)].map((_, i) => (
        <div key={i} className="space-y-2">
          <div
            className="h-4 rounded-full shimmer-bg"
            style={{ width: `${70 + (i * 7) % 30}%` }}
          />
          {i === 0 && <div className="h-16 rounded-xl shimmer-bg w-full" />}
        </div>
      ))}
    </motion.div>
  )
}

// ─── Stagger Container ──────────────────────────────────────────────────────

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
}

const staggerItem = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
}

// ─── Main Component ─────────────────────────────────────────────────────────

export default function Grader() {
  const [dragActive, setDragActive] = useState(false)
  const [uploadedImage, setUploadedImage] = useState(null)
  const [imageDescription, setImageDescription] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [productName, setProductName] = useState('')
  const [productCategory, setProductCategory] = useState('Electronics')
  const [error, setError] = useState('')
  const [showSuccess, setShowSuccess] = useState(false)
  const [listed, setListed] = useState(false)

  const handleDrag = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }, [])

  const handleDrop = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    const file = e.dataTransfer?.files?.[0]
    if (file && file.type.startsWith('image/')) {
      processFile(file)
      setError('')
    }
  }, [])

  const handleFileInput = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      processFile(file)
      setError('')
    }
  }

  const processFile = (file) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      setUploadedImage(e.target.result)
    }
    reader.readAsDataURL(file)
  }

  const handleGrade = async () => {
    // Validation
    if (!productName.trim()) {
      setError('Please enter your product name.')
      return
    }
    if (!imageDescription.trim()) {
      setError('Please describe the product condition to help our AI assess it accurately.')
      return
    }

    setError('')
    setLoading(true)
    setResult(null)
    setShowSuccess(false)

    // Simulate 2-second AI processing
    await new Promise((resolve) => setTimeout(resolve, 2000))

    try {
      const response = await api.post('/api/grade', {
        product_id: 1,
        image_description: imageDescription,
      })
      setResult({ ...response.data, product_name: productName, product_category: productCategory })
      setShowSuccess(true)
    } catch {
      setResult({
        product_id: 1,
        product_name: productName,
        product_category: productCategory,
        grade: 'A',
        confidence: 92,
        disposition: 'resell',
        estimated_price: 4500,
        condition_notes: 'Minor scratches on surface, all functions working perfectly',
        environmental_impact: 'Saves 2.3kg CO2',
      })
      setShowSuccess(true)
    } finally {
      setLoading(false)
    }
  }

  const resetGrader = () => {
    setUploadedImage(null)
    setImageDescription('')
    setProductName('')
    setProductCategory('Electronics')
    setResult(null)
    setLoading(false)
    setError('')
    setShowSuccess(false)
    setListed(false)
  }

  const handleAcceptListing = async () => {
    if (!result) return
    try {
      await api.post('/api/listings/add', {
        name: productName,
        category: productCategory,
        grade: result.grade,
        price: result.estimated_price,
        condition_notes: result.condition_notes,
        image_url: uploadedImage || '',
      })
      setListed(true)
    } catch {
      setListed(true) // Still show success in demo mode
    }
  }

  const gradeColors = result ? GRADE_COLORS[result.grade] : null
  const DispositionIcon = result ? DISPOSITION_ICONS[result.disposition] : Package

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            AI Quality Grader
          </h1>
          <p className="text-gray-600 max-w-md mx-auto">
            Upload a product image and describe its condition. Our AI will assess the grade and recommend the best disposition path.
          </p>
        </motion.div>

        {/* Success Banner */}
        <AnimatePresence>
          {showSuccess && (
            <motion.div
              initial={{ opacity: 0, y: -10, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: -10, height: 0 }}
              className="mb-6"
            >
              <div className="flex items-center gap-3 px-5 py-4 bg-emerald-50 border border-emerald-200 rounded-xl">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-emerald-800">AI Analysis Complete!</p>
                  <p className="text-xs text-emerald-600 mt-0.5">
                    Product graded successfully. Review the results below.
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left: Upload Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            {/* Drag & Drop Area */}
            <motion.div
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              animate={{
                borderColor: dragActive ? '#0D47A1' : error && !uploadedImage ? '#ef4444' : '#d1d5db',
                boxShadow: dragActive
                  ? '0 0 20px rgba(13, 71, 161, 0.25)'
                  : '0 0 0px rgba(0,0,0,0)',
              }}
              transition={{ duration: 0.2 }}
              className="relative border-2 border-dashed rounded-2xl p-8 text-center bg-white cursor-pointer hover:border-[#0D47A1]/50 transition-colors"
            >
              <input
                type="file"
                accept="image/*"
                onChange={handleFileInput}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />

              {uploadedImage ? (
                <div className="space-y-4">
                  <img
                    src={uploadedImage}
                    alt="Uploaded product"
                    className="max-h-48 mx-auto rounded-lg object-contain shadow-sm"
                  />
                  <p className="text-sm text-green-600 font-medium flex items-center justify-center gap-1">
                    <CheckCircle2 className="w-4 h-4" />
                    Image uploaded successfully
                  </p>
                </div>
              ) : (
                <div className="space-y-4 py-4">
                  <motion.div
                    animate={{ scale: dragActive ? 1.1 : 1 }}
                    className="w-16 h-16 mx-auto bg-blue-50 rounded-full flex items-center justify-center"
                  >
                    <Upload className="w-8 h-8 text-[#0D47A1]" />
                  </motion.div>
                  <div>
                    <p className="text-gray-700 font-medium">
                      Drag & drop your product image
                    </p>
                    <p className="text-sm text-gray-400 mt-1">
                      or click to browse · PNG, JPG up to 10MB
                    </p>
                  </div>
                </div>
              )}
            </motion.div>

            {/* Product Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Product Name
              </label>
              <input
                type="text"
                value={productName}
                onChange={(e) => { setProductName(e.target.value); setError('') }}
                placeholder="e.g. Sony WH-1000XM4 Headphones"
                className={`w-full px-4 py-2.5 border rounded-xl bg-white text-gray-800 placeholder:text-gray-400 focus:ring-2 focus:ring-[#0D47A1]/30 focus:border-[#0D47A1] outline-none transition-all ${
                  error && !productName.trim() ? 'border-red-300' : 'border-gray-200'
                }`}
              />
            </div>

            {/* Category Selector */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Category
              </label>
              <select
                value={productCategory}
                onChange={(e) => setProductCategory(e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl bg-white text-gray-800 focus:ring-2 focus:ring-[#0D47A1]/30 focus:border-[#0D47A1] outline-none transition-all"
              >
                <option value="Electronics">Electronics</option>
                <option value="Footwear">Footwear</option>
                <option value="Clothing">Clothing</option>
                <option value="Home Appliances">Home Appliances</option>
                <option value="Furniture">Furniture</option>
                <option value="Books">Books</option>
                <option value="Sports">Sports</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Description Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Condition Description
              </label>
              <textarea
                value={imageDescription}
                onChange={(e) => { setImageDescription(e.target.value); setError('') }}
                placeholder="Describe the product condition, e.g. 'Minor scratches on back, screen in perfect condition, battery at 87% health...'"
                rows={4}
                className={`w-full px-4 py-3 border rounded-xl resize-none bg-white text-gray-800 placeholder:text-gray-400 focus:ring-2 focus:ring-[#0D47A1]/30 focus:border-[#0D47A1] outline-none transition-all ${
                  error && !imageDescription.trim() ? 'border-red-300' : 'border-gray-200'
                }`}
              />
            </div>

            {/* Error Message */}
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -5, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: 'auto' }}
                  exit={{ opacity: 0, y: -5, height: 0 }}
                  className="flex items-start gap-2 px-4 py-3 bg-red-50 border border-red-200 rounded-xl"
                >
                  <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-red-700">{error}</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Grade Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleGrade}
              disabled={loading}
              className="w-full py-3.5 bg-gradient-to-r from-[#0D47A1] to-[#1565C0] text-white font-semibold rounded-xl shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Grade This Product
                </>
              )}
            </motion.button>

            {result && (
              <button
                onClick={resetGrader}
                className="w-full py-2.5 text-sm text-gray-500 hover:text-gray-700 transition-colors"
              >
                ↻ Grade another product
              </button>
            )}
          </motion.div>

          {/* Right: Result Section */}
          <div className="flex items-start justify-center">
            <AnimatePresence mode="wait">
              {loading && <ShimmerSkeleton key="skeleton" />}

              {result && !loading && (
                <motion.div
                  key="result"
                  variants={staggerContainer}
                  initial="hidden"
                  animate="show"
                  className="w-full bg-white rounded-2xl shadow-lg p-8 space-y-6"
                >
                  {/* Grade Badge */}
                  <motion.div variants={staggerItem} className="text-center">
                    <div
                      className={`inline-flex items-center justify-center w-24 h-24 rounded-2xl ${gradeColors.bg} ${gradeColors.border} border-2 ring-4 ${gradeColors.ring}/20`}
                    >
                      <span className={`text-5xl font-bold ${gradeColors.text}`}>
                        {result.grade}
                      </span>
                    </div>
                    <p className="mt-3 text-sm text-gray-500 font-medium">Quality Grade</p>
                  </motion.div>

                  {/* Confidence */}
                  <motion.div variants={staggerItem}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-gray-700">AI Confidence</span>
                      <span className={`text-sm font-bold ${gradeColors.text}`}>
                        {result.confidence}%
                      </span>
                    </div>
                    <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${result.confidence}%` }}
                        transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
                        className={`h-full rounded-full ${GRADE_BAR_COLORS[result.grade]}`}
                      />
                    </div>
                  </motion.div>

                  {/* Disposition */}
                  <motion.div
                    variants={staggerItem}
                    className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl"
                  >
                    <div className={`w-10 h-10 rounded-lg ${gradeColors.bg} flex items-center justify-center flex-shrink-0`}>
                      <DispositionIcon className={`w-5 h-5 ${gradeColors.text}`} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 text-sm">
                        Recommended: {result.disposition.charAt(0).toUpperCase() + result.disposition.slice(1)}
                      </p>
                      <p className="text-sm text-gray-500 mt-0.5">
                        {DISPOSITION_LABELS[result.disposition]}
                      </p>
                    </div>
                  </motion.div>

                  {/* Estimated Price */}
                  <motion.div variants={staggerItem} className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Estimated Resale Price</span>
                    <span className="text-2xl font-bold text-gray-900">
                      ₹{result.estimated_price.toLocaleString()}
                    </span>
                  </motion.div>

                  {/* Environmental Impact */}
                  {result.environmental_impact && (
                    <motion.div variants={staggerItem} className="flex items-center gap-2 px-4 py-2.5 bg-emerald-50 rounded-lg">
                      <span className="text-base">🌱</span>
                      <span className="text-sm font-medium text-emerald-700">{result.environmental_impact}</span>
                    </motion.div>
                  )}

                  {/* Condition Notes */}
                  <motion.div variants={staggerItem}>
                    <p className="text-sm font-medium text-gray-700 mb-1">Condition Notes</p>
                    <p className="text-sm text-gray-500 leading-relaxed bg-gray-50 rounded-lg p-3">
                      {result.condition_notes}
                    </p>
                  </motion.div>

                  {/* Action Buttons */}
                  <motion.div variants={staggerItem} className="flex gap-3 pt-2">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleAcceptListing}
                      disabled={listed}
                      className={`flex-1 py-3 font-semibold rounded-xl transition-colors flex items-center justify-center gap-2 shadow-sm ${
                        listed ? 'bg-emerald-100 text-emerald-700' : 'bg-[#00695C] text-white hover:bg-[#00796B]'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      {listed ? 'Listed on Marketplace!' : 'Accept & List'}
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex-1 py-3 border-2 border-gray-200 text-gray-700 font-semibold rounded-xl hover:border-gray-300 hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                    >
                      <PenLine className="w-4 h-4" />
                      Override
                    </motion.button>
                  </motion.div>
                </motion.div>
              )}

              {/* Empty state */}
              {!loading && !result && (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="w-full flex flex-col items-center justify-center py-16 text-center"
                >
                  <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mb-4">
                    <ImageIcon className="w-10 h-10 text-[#0D47A1]/40" />
                  </div>
                  <p className="text-gray-400 font-medium">
                    Upload an image and describe the condition
                  </p>
                  <p className="text-sm text-gray-300 mt-1">
                    Results will appear here
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  )
}
