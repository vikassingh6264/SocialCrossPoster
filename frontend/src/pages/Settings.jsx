import { useState, useEffect } from 'react'
import platformService from '../services/platformService'
import authService from '../services/authService'
import ErrorMessage from '../components/ErrorMessage'
import LoadingSpinner from '../components/LoadingSpinner'
import Navbar from '../components/Navbar'
import Background from '../components/Background'

// Extended platform data with more social media platforms
const PLATFORM_DATA = {
  TWITTER: {
    name: 'Twitter (X)',
    icon: '𝕏',
    color: 'from-blue-400 to-blue-600',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-300',
    textColor: 'text-blue-700',
    description: 'Share quick updates and engage in real-time conversations',
    features: ['280 characters', 'Trending topics', 'Retweets']
  },
  LINKEDIN: {
    name: 'LinkedIn',
    icon: 'in',
    color: 'from-blue-600 to-blue-800',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-400',
    textColor: 'text-blue-800',
    description: 'Connect with professionals and share industry insights',
    features: ['Professional network', 'Articles', 'Job opportunities']
  },
  INSTAGRAM: {
    name: 'Instagram',
    icon: '📷',
    color: 'from-pink-500 to-purple-600',
    bgColor: 'bg-pink-50',
    borderColor: 'border-pink-300',
    textColor: 'text-pink-700',
    description: 'Share visual stories and connect through photos',
    features: ['Photos & Videos', 'Stories', 'Reels']
  },
  FACEBOOK: {
    name: 'Facebook',
    icon: 'f',
    color: 'from-blue-500 to-blue-700',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-300',
    textColor: 'text-blue-700',
    description: 'Connect with friends and share life updates',
    features: ['Wide reach', 'Groups', 'Events']
  },
  TIKTOK: {
    name: 'TikTok',
    icon: '🎵',
    color: 'from-cyan-400 to-pink-500',
    bgColor: 'bg-cyan-50',
    borderColor: 'border-cyan-300',
    textColor: 'text-cyan-700',
    description: 'Create and share short-form video content',
    features: ['Short videos', 'Trending sounds', 'Viral content']
  },
  YOUTUBE: {
    name: 'YouTube',
    icon: '▶',
    color: 'from-red-500 to-red-700',
    bgColor: 'bg-red-50',
    borderColor: 'border-red-300',
    textColor: 'text-red-700',
    description: 'Share long-form video content and build audience',
    features: ['Video content', 'Monetization', 'Subscribers']
  },
  PINTEREST: {
    name: 'Pinterest',
    icon: '📌',
    color: 'from-red-600 to-red-800',
    bgColor: 'bg-red-50',
    borderColor: 'border-red-400',
    textColor: 'text-red-800',
    description: 'Discover and save creative ideas',
    features: ['Visual discovery', 'Boards', 'Inspiration']
  },
  THREADS: {
    name: 'Threads',
    icon: '@',
    color: 'from-gray-700 to-gray-900',
    bgColor: 'bg-gray-50',
    borderColor: 'border-gray-300',
    textColor: 'text-gray-700',
    description: 'Share text updates and join conversations',
    features: ['Text-based', 'Instagram integration', 'Conversations']
  }
}

function Settings() {
  const [platforms, setPlatforms] = useState([])
  const [loading, setLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState(null)
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const user = authService.getCurrentUser()

  useEffect(() => {
    fetchPlatforms()
    
    // Check for OAuth callback messages in URL
    const urlParams = new URLSearchParams(window.location.search)
    const successMsg = urlParams.get('success')
    const errorMsg = urlParams.get('error')
    
    if (successMsg) {
      setSuccessMessage(successMsg)
      setTimeout(() => setSuccessMessage(''), 5000)
      // Clean URL
      window.history.replaceState({}, document.title, window.location.pathname)
    }
    
    if (errorMsg) {
      setError(errorMsg)
      // Clean URL
      window.history.replaceState({}, document.title, window.location.pathname)
    }
  }, [])

  const fetchPlatforms = async () => {
    try {
      setLoading(true)
      const data = await platformService.getPlatforms()
      
      // Merge with extended platform data
      const extendedPlatforms = Object.keys(PLATFORM_DATA).map(key => {
        const existing = data.find(p => p.platform === key)
        return {
          platform: key,
          connected: existing?.connected || false,
          connectedAt: existing?.connectedAt || null,
          ...PLATFORM_DATA[key]
        }
      })
      
      setPlatforms(extendedPlatforms)
      setError('')
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load platforms')
    } finally {
      setLoading(false)
    }
  }

  const handleConnect = async (platformKey) => {
    try {
      setActionLoading(platformKey)
      
      // Get the token for authentication
      const token = authService.getToken()
      
      // Redirect to OAuth endpoint
      const oauthUrl = `http://localhost:8080/api/oauth/connect/${platformKey}`
      window.location.href = `${oauthUrl}?token=${token}`
      
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to connect platform')
      setActionLoading(null)
    }
  }

  const handleDisconnect = async (platformKey) => {
    try {
      setActionLoading(platformKey)
      await platformService.disconnectPlatform(platformKey)
      await fetchPlatforms()
      setSuccessMessage(`Disconnected from ${PLATFORM_DATA[platformKey].name}`)
      setTimeout(() => setSuccessMessage(''), 3000)
      setError('')
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to disconnect platform')
    } finally {
      setActionLoading(null)
    }
  }

  if (loading) {
    return (
      <Background>
        <Navbar />
        <div className="flex items-center justify-center h-96">
          <LoadingSpinner />
        </div>
      </Background>
    )
  }

  const connectedCount = platforms.filter(p => p.connected).length

  if (loading) {
    return (
      <Background>
        <Navbar />
        <div className="flex items-center justify-center h-96">
          <LoadingSpinner />
        </div>
      </Background>
    )
  }

  return (
    <Background>
      <Navbar />
      
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Header with Stats */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-purple-900">Social Media Connections</h1>
              <p className="mt-2 text-purple-700">
                Connect your accounts to start cross-posting
              </p>
            </div>
            <div className="bg-white/50 backdrop-blur-sm border border-purple-200/50 rounded-lg px-6 py-4 shadow-lg">
              <div className="text-center">
                <p className="text-sm text-purple-600 font-medium">Connected</p>
                <p className="text-3xl font-bold text-purple-900">{connectedCount}/{platforms.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Success Message */}
        {successMessage && (
          <div className="mb-6 rounded-md bg-green-100/80 border border-green-300 p-4">
            <div className="flex items-center">
              <svg className="h-5 w-5 text-green-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <p className="text-sm font-medium text-green-800">{successMessage}</p>
            </div>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <ErrorMessage message={error} onClose={() => setError('')} />
        )}

        {/* Platform Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {platforms.map((platform) => (
            <div
              key={platform.platform}
              className={`bg-white/50 backdrop-blur-sm border-2 rounded-xl shadow-lg transition-all duration-300 overflow-hidden ${
                platform.connected 
                  ? 'border-green-400 shadow-green-200/50' 
                  : 'border-purple-200/50 hover:border-purple-300'
              }`}
            >
              {/* Platform Header */}
              <div className={`bg-gradient-to-r ${platform.color} p-4 relative`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center text-2xl font-bold shadow-lg">
                      {platform.icon}
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-lg">{platform.name}</h3>
                      {platform.connected && (
                        <span className="text-xs text-white/90 bg-white/20 px-2 py-0.5 rounded-full">
                          Connected
                        </span>
                      )}
                    </div>
                  </div>
                  {platform.connected && (
                    <div className="absolute top-2 right-2">
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}
                </div>
              </div>

              {/* Platform Body */}
              <div className="p-4">
                <p className="text-sm text-purple-700 mb-3">{platform.description}</p>
                
                {/* Features */}
                <div className="mb-4">
                  <p className="text-xs font-semibold text-purple-600 mb-2">Features:</p>
                  <div className="flex flex-wrap gap-1">
                    {platform.features.map((feature, idx) => (
                      <span
                        key={idx}
                        className="text-xs bg-purple-100/80 text-purple-700 px-2 py-1 rounded-full"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Connection Info */}
                {platform.connected && platform.connectedAt && (
                  <div className="mb-3 text-xs text-purple-600 flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Connected {new Date(platform.connectedAt).toLocaleDateString()}
                  </div>
                )}

                {/* Action Button */}
                <button
                  onClick={() => platform.connected ? handleDisconnect(platform.platform) : handleConnect(platform.platform)}
                  disabled={actionLoading === platform.platform}
                  className={`w-full py-2.5 px-4 rounded-lg font-medium text-sm transition-all duration-200 flex items-center justify-center ${
                    platform.connected
                      ? 'bg-pink-500/80 hover:bg-pink-600/80 text-white border border-pink-400'
                      : 'bg-purple-500/80 hover:bg-purple-600/80 text-white border border-purple-400'
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  {actionLoading === platform.platform ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      {platform.connected ? 'Disconnecting...' : 'Connecting...'}
                    </>
                  ) : (
                    <>
                      {platform.connected ? (
                        <>
                          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                          Disconnect
                        </>
                      ) : (
                        <>
                          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                          </svg>
                          Connect
                        </>
                      )}
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Help Section */}
        <div className="mt-8 bg-gradient-to-r from-purple-100/80 to-pink-100/80 backdrop-blur-sm border border-purple-200/50 rounded-lg p-6">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <svg className="w-8 h-8 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-purple-900 mb-2">How to Connect Your Accounts</h3>
              <ul className="space-y-2 text-sm text-purple-700">
                <li className="flex items-start">
                  <span className="mr-2">1.</span>
                  <span>Click the "Connect" button on any platform card</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">2.</span>
                  <span>You'll be redirected to authorize the connection (OAuth)</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">3.</span>
                  <span>Once connected, you can post to that platform from the Create Post page</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">4.</span>
                  <span>You can disconnect anytime by clicking the "Disconnect" button</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Background>
  )
}

export default Settings
