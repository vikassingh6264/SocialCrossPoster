import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import Logo from './Logo'
import authService from '../services/authService'

function Navbar() {
  const navigate = useNavigate()
  const location = useLocation()
  const user = authService.getCurrentUser()
  const isAuthenticated = authService.isAuthenticated()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleLogout = () => {
    authService.logout()
    navigate('/login')
  }

  if (!isAuthenticated) {
    return null
  }

  const isActive = (path) => location.pathname === path

  return (
    <nav className="bg-white/40 backdrop-blur-md border-b border-purple-200/50 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/dashboard" className="flex items-center" onClick={() => setMobileMenuOpen(false)}>
              <Logo size="sm" showText={true} />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-2">
            <Link
              to="/dashboard"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                isActive('/dashboard')
                  ? 'bg-purple-100/80 text-purple-900'
                  : 'text-purple-700 hover:bg-purple-100/50 hover:text-purple-900'
              }`}
            >
              Dashboard
            </Link>
            <Link
              to="/create-post"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                isActive('/create-post')
                  ? 'bg-purple-100/80 text-purple-900'
                  : 'text-purple-700 hover:bg-purple-100/50 hover:text-purple-900'
              }`}
            >
              Create
            </Link>
            <Link
              to="/history"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                isActive('/history')
                  ? 'bg-purple-100/80 text-purple-900'
                  : 'text-purple-700 hover:bg-purple-100/50 hover:text-purple-900'
              }`}
            >
              History
            </Link>
            <Link
              to="/settings"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                isActive('/settings')
                  ? 'bg-purple-100/80 text-purple-900'
                  : 'text-purple-700 hover:bg-purple-100/50 hover:text-purple-900'
              }`}
            >
              Settings
            </Link>
            <span className="text-purple-700 text-sm px-2 hidden lg:inline">
              {user?.name}
            </span>
            <button
              onClick={handleLogout}
              className="bg-purple-500/80 hover:bg-purple-600/80 text-white px-4 py-2 rounded-md text-sm font-medium border border-purple-400/50 transition-all duration-200"
            >
              Logout
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-purple-700 hover:bg-purple-100/50 focus:outline-none"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-purple-200/50 bg-white/40 backdrop-blur-md">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link
              to="/dashboard"
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2 rounded-md text-base font-medium ${
                isActive('/dashboard')
                  ? 'bg-purple-100/80 text-purple-900'
                  : 'text-purple-700 hover:bg-purple-100/50'
              }`}
            >
              Dashboard
            </Link>
            <Link
              to="/create-post"
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2 rounded-md text-base font-medium ${
                isActive('/create-post')
                  ? 'bg-purple-100/80 text-purple-900'
                  : 'text-purple-700 hover:bg-purple-100/50'
              }`}
            >
              Create Post
            </Link>
            <Link
              to="/history"
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2 rounded-md text-base font-medium ${
                isActive('/history')
                  ? 'bg-purple-100/80 text-purple-900'
                  : 'text-purple-700 hover:bg-purple-100/50'
              }`}
            >
              Post History
            </Link>
            <Link
              to="/settings"
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2 rounded-md text-base font-medium ${
                isActive('/settings')
                  ? 'bg-purple-100/80 text-purple-900'
                  : 'text-purple-700 hover:bg-purple-100/50'
              }`}
            >
              Settings
            </Link>
            <div className="border-t border-purple-200/50 pt-2 mt-2">
              <div className="px-3 py-2 text-sm text-purple-700">
                Signed in as <span className="font-medium">{user?.name}</span>
              </div>
              <button
                onClick={() => {
                  handleLogout()
                  setMobileMenuOpen(false)
                }}
                className="w-full text-left px-3 py-2 rounded-md text-base font-medium text-purple-700 hover:bg-purple-100/50"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
