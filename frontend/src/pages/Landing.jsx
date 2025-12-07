import { Link, useNavigate } from 'react-router-dom'
import Background from '../components/Background'
import Logo from '../components/Logo'
import authService from '../services/authService'

function Landing() {
  const navigate = useNavigate()
  const isAuthenticated = authService.isAuthenticated()
  const user = authService.getCurrentUser()

  const handleLogout = () => {
    authService.logout()
    window.location.reload() // Refresh to update the UI
  }

  return (
    <Background>
      <div className="min-h-screen flex flex-col">
        {/* Header */}
        <nav className="bg-white/40 backdrop-blur-md border-b border-purple-200/50 shadow-lg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex items-center">
                <Link to="/" className="flex items-center">
                  <Logo size="sm" showText={true} />
                </Link>
              </div>
              <div className="flex items-center space-x-4">
                {isAuthenticated ? (
                  <>
                    <span className="text-purple-700 text-sm">
                      Welcome, {user?.name}
                    </span>
                    <Link
                      to="/dashboard"
                      className="text-purple-700 hover:text-purple-900 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200"
                    >
                      Dashboard
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="bg-pink-500/80 hover:bg-pink-600/80 text-white px-4 py-2 rounded-md text-sm font-medium border border-pink-400/50 transition-all duration-200"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      to="/login"
                      className="text-purple-700 hover:text-purple-900 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200"
                    >
                      Sign In
                    </Link>
                    <Link
                      to="/register"
                      className="bg-purple-500/80 hover:bg-purple-600/80 text-white px-4 py-2 rounded-md text-sm font-medium border border-purple-400/50 transition-all duration-200"
                    >
                      Get Started
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            {/* Large Logo */}
            <div className="flex justify-center mb-8">
              <Logo size="lg" showText={false} />
            </div>
            
            <h1 className="text-5xl md:text-6xl font-extrabold text-purple-900 mb-6">
              Post Once,
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600">
                Share Everywhere
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-purple-700 mb-8 max-w-2xl mx-auto">
              Streamline your social media presence. Create, schedule, and publish content across Twitter, LinkedIn, and Instagram from one beautiful dashboard.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {isAuthenticated ? (
                <>
                  <Link
                    to="/dashboard"
                    className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-lg font-medium rounded-lg text-white bg-purple-500/80 hover:bg-purple-600/80 transition-all duration-200 shadow-lg"
                  >
                    Go to Dashboard
                    <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </Link>
                  <Link
                    to="/create-post"
                    className="inline-flex items-center justify-center px-8 py-4 border border-purple-300 text-lg font-medium rounded-lg text-purple-700 bg-white/50 hover:bg-white/70 transition-all duration-200"
                  >
                    Create Post
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    to="/register"
                    className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-lg font-medium rounded-lg text-white bg-purple-500/80 hover:bg-purple-600/80 transition-all duration-200 shadow-lg"
                  >
                    Start Free Today
                    <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </Link>
                  <Link
                    to="/login"
                    className="inline-flex items-center justify-center px-8 py-4 border border-purple-300 text-lg font-medium rounded-lg text-purple-700 bg-white/50 hover:bg-white/70 transition-all duration-200"
                  >
                    Sign In
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-purple-900 mb-12">
              Everything You Need to Manage Social Media
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Feature 1 */}
              <div className="bg-white/50 backdrop-blur-sm border border-purple-200/50 rounded-lg p-6 text-center hover:border-purple-300 transition-all duration-200">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-purple-900 mb-2">Create Once</h3>
                <p className="text-purple-700">
                  Write your content once and publish it across all your connected platforms simultaneously.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="bg-white/50 backdrop-blur-sm border border-purple-200/50 rounded-lg p-6 text-center hover:border-purple-300 transition-all duration-200">
                <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-purple-900 mb-2">Schedule Smart</h3>
                <p className="text-purple-700">
                  Plan your content calendar and schedule posts for optimal engagement times.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="bg-white/50 backdrop-blur-sm border border-purple-200/50 rounded-lg p-6 text-center hover:border-purple-300 transition-all duration-200">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-purple-900 mb-2">Track Performance</h3>
                <p className="text-purple-700">
                  Monitor your post history and see what's working across all platforms.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="bg-white/40 backdrop-blur-md border-t border-purple-200/50 py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-purple-700">
              © 2024 Social Cross-Poster. Simplify your social media management.
            </p>
          </div>
        </footer>
      </div>
    </Background>
  )
}

export default Landing
