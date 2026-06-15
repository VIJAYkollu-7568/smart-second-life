import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { AuthProvider } from './context/AuthContext'
import Navbar from './components/Navbar'
import PageTransition from './components/PageTransition'
import ProtectedRoute from './components/ProtectedRoute'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import Grader from './pages/Grader'
import Marketplace from './pages/Marketplace'
import Credits from './pages/Credits'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Admin from './pages/Admin'
import MyPostings from './pages/MyPostings'

function AnimatedRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        {/* Public routes */}
        <Route path="/" element={<PageTransition><Home /></PageTransition>} />
        <Route path="/login" element={<PageTransition><Login /></PageTransition>} />
        <Route path="/signup" element={<PageTransition><Signup /></PageTransition>} />

        {/* Protected routes (require login) */}
        <Route path="/dashboard" element={
          <PageTransition>
            <ProtectedRoute><Dashboard /></ProtectedRoute>
          </PageTransition>
        } />
        <Route path="/grade" element={
          <PageTransition>
            <ProtectedRoute><Grader /></ProtectedRoute>
          </PageTransition>
        } />
        <Route path="/marketplace" element={
          <PageTransition>
            <ProtectedRoute><Marketplace /></ProtectedRoute>
          </PageTransition>
        } />
        <Route path="/credits" element={
          <PageTransition>
            <ProtectedRoute><Credits /></ProtectedRoute>
          </PageTransition>
        } />
        <Route path="/my-activity" element={
          <PageTransition>
            <ProtectedRoute><MyPostings /></ProtectedRoute>
          </PageTransition>
        } />

        {/* Admin route (requires admin role) */}
        <Route path="/admin" element={
          <PageTransition>
            <ProtectedRoute requireAdmin><Admin /></ProtectedRoute>
          </PageTransition>
        } />
      </Routes>
    </AnimatePresence>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Navbar />
        <main>
          <AnimatedRoutes />
        </main>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
