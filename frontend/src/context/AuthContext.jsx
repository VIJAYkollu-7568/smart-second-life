import { createContext, useContext, useState, useEffect } from 'react'
import api from '../lib/axios'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(null)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [loading, setLoading] = useState(true)

  // On app load, check localStorage for existing token and restore session
  useEffect(() => {
    const savedToken = localStorage.getItem('ssl_token')
    const savedUser = localStorage.getItem('ssl_user')

    if (savedToken && savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser)
        setToken(savedToken)
        setUser(parsedUser)
        setIsLoggedIn(true)
        // Set default auth header
        api.defaults.headers.common['Authorization'] = `Bearer ${savedToken}`
      } catch {
        // Invalid stored data, clear it
        localStorage.removeItem('ssl_token')
        localStorage.removeItem('ssl_user')
      }
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    const response = await api.post('/api/auth/login', { email, password })
    const { access_token, user: userData } = response.data

    // Save to state
    setToken(access_token)
    setUser(userData)
    setIsLoggedIn(true)

    // Save to localStorage
    localStorage.setItem('ssl_token', access_token)
    localStorage.setItem('ssl_user', JSON.stringify(userData))

    // Set default auth header
    api.defaults.headers.common['Authorization'] = `Bearer ${access_token}`

    return userData
  }

  const register = async (name, email, password) => {
    const response = await api.post('/api/auth/register', { name, email, password })
    const { access_token, user: userData } = response.data

    // Save to state
    setToken(access_token)
    setUser(userData)
    setIsLoggedIn(true)

    // Save to localStorage
    localStorage.setItem('ssl_token', access_token)
    localStorage.setItem('ssl_user', JSON.stringify(userData))

    // Set default auth header
    api.defaults.headers.common['Authorization'] = `Bearer ${access_token}`

    return userData
  }

  const logout = () => {
    // Clear state
    setToken(null)
    setUser(null)
    setIsLoggedIn(false)

    // Clear localStorage
    localStorage.removeItem('ssl_token')
    localStorage.removeItem('ssl_user')

    // Remove auth header
    delete api.defaults.headers.common['Authorization']
  }

  const value = {
    user,
    token,
    isLoggedIn,
    loading,
    login,
    register,
    logout,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export default AuthContext
