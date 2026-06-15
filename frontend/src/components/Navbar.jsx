import { useState } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Coins, Menu, X, LogOut, LogIn, UserPlus } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const NAV_LINKS_USER = [
  { to: '/', label: 'Home' },
  { to: '/grade', label: 'AI Grader' },
  { to: '/marketplace', label: 'Marketplace' },
  { to: '/my-activity', label: 'My Activity' },
  { to: '/credits', label: 'Credits' },
]

const NAV_LINKS_ADMIN = [
  { to: '/', label: 'Home' },
  { to: '/admin', label: 'Admin Panel' },
  { to: '/marketplace', label: 'Marketplace' },
  { to: '/dashboard', label: 'Analytics' },
]

const NAV_LINKS_PUBLIC = [
  { to: '/', label: 'Home' },
  { to: '/marketplace', label: 'Marketplace' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { isLoggedIn, user, logout } = useAuth()

  const NAV_LINKS = !isLoggedIn
    ? NAV_LINKS_PUBLIC
    : user?.role === 'admin'
      ? NAV_LINKS_ADMIN
      : NAV_LINKS_USER

  const handleLogout = () => {
    logout()
    navigate('/')
    setMobileOpen(false)
  }

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-2.5 group" end>
          <div className="w-8 h-8 bg-gradient-to-br from-[#0D47A1] to-[#00695C] rounded-lg flex items-center justify-center">
            <span className="text-white text-sm font-bold">♻</span>
          </div>
          <span className="text-lg font-bold text-gray-900 group-hover:text-[#00695C] transition-colors">
            Smart<span className="text-[#00695C]">SecondLife</span>
          </span>
        </NavLink>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = link.to === '/'
              ? location.pathname === '/'
              : location.pathname.startsWith(link.to)

            return (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className="relative px-4 py-2 text-sm font-medium rounded-lg transition-colors"
              >
                <span
                  className={
                    isActive
                      ? 'text-[#0D47A1] font-semibold'
                      : 'text-gray-600 hover:text-gray-900'
                  }
                >
                  {link.label}
                </span>

                {/* Active indicator background */}
                {isActive && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute inset-0 bg-[#0D47A1]/5 rounded-lg -z-10"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}

                {/* Active underline */}
                {isActive && (
                  <motion.div
                    layoutId="navbar-underline"
                    className="absolute bottom-0 left-2 right-2 h-0.5 bg-[#0D47A1] rounded-full"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
              </NavLink>
            )
          })}
        </div>

        {/* Right section: Auth-dependent */}
        <div className="flex items-center gap-3">
          {isLoggedIn ? (
            <>
              {/* Credits Badge */}
              <NavLink
                to="/credits"
                className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 border border-emerald-200 rounded-full hover:bg-emerald-100 transition-colors"
              >
                <Coins className="w-4 h-4 text-emerald-600" />
                <span className="text-sm font-bold text-emerald-700">
                  {user?.green_credits?.toLocaleString() || '0'}
                </span>
              </NavLink>

              {/* User name (desktop) */}
              <span className="hidden md:block text-sm font-medium text-gray-700">
                {user?.name}
              </span>

              {/* Logout button (desktop) */}
              <button
                onClick={handleLogout}
                className="hidden md:flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </>
          ) : (
            <>
              {/* Login button (desktop) */}
              <NavLink
                to="/login"
                className="hidden md:flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-gray-700 hover:text-[#0D47A1] hover:bg-blue-50 rounded-lg transition-colors"
              >
                <LogIn className="w-4 h-4" />
                Login
              </NavLink>

              {/* Sign Up button (desktop) */}
              <NavLink
                to="/signup"
                className="hidden md:flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-[#0D47A1] hover:bg-[#1565C0] rounded-lg transition-colors"
              >
                <UserPlus className="w-4 h-4" />
                Sign Up
              </NavLink>
            </>
          )}

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-white border-b border-gray-100 overflow-hidden"
          >
            <div className="px-4 py-3 space-y-1">
              {NAV_LINKS.map((link) => {
                const isActive = link.to === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(link.to)

                return (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={`block px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#0D47A1]/5 text-[#0D47A1] font-semibold border-l-4 border-[#0D47A1]'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                  >
                    {link.label}
                  </NavLink>
                )
              })}

              {/* Mobile auth actions */}
              <div className="border-t border-gray-100 pt-3 mt-3">
                {isLoggedIn ? (
                  <>
                    <div className="px-4 py-2 text-sm text-gray-500">
                      Signed in as <span className="font-medium text-gray-900">{user?.name}</span>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <NavLink
                      to="/login"
                      onClick={() => setMobileOpen(false)}
                      className="block px-4 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50"
                    >
                      Login
                    </NavLink>
                    <NavLink
                      to="/signup"
                      onClick={() => setMobileOpen(false)}
                      className="block px-4 py-2.5 rounded-lg text-sm font-medium text-[#0D47A1] hover:bg-blue-50"
                    >
                      Sign Up
                    </NavLink>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
