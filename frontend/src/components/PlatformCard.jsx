function PlatformCard({ platform, connected, connectedAt, onConnect, onDisconnect, loading }) {
  const platformColors = {
    TWITTER: 'bg-purple-100/80 border-purple-300',
    LINKEDIN: 'bg-purple-100/80 border-purple-300',
    INSTAGRAM: 'bg-purple-100/80 border-purple-300'
  }

  const platformNames = {
    TWITTER: 'Twitter',
    LINKEDIN: 'LinkedIn',
    INSTAGRAM: 'Instagram'
  }

  return (
    <div className="bg-white/50 backdrop-blur-sm border border-purple-200/50 rounded-lg shadow-lg p-6 hover:border-purple-300 transition-all duration-200">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`w-12 h-12 ${platformColors[platform]} border rounded-full flex items-center justify-center text-purple-700 font-bold text-xl`}>
            {platformNames[platform][0]}
          </div>
          <div>
            <h3 className="text-lg font-semibold text-purple-900">{platformNames[platform]}</h3>
            {connected && connectedAt && (
              <p className="text-xs text-purple-600">
                Connected {new Date(connectedAt).toLocaleDateString()}
              </p>
            )}
          </div>
        </div>
        <div className="text-2xl">
          {connected ? (
            <span className="text-green-500">✅</span>
          ) : (
            <span className="text-pink-500">❌</span>
          )}
        </div>
      </div>
      
      <div className="mt-4">
        {connected ? (
          <button
            onClick={() => onDisconnect(platform)}
            disabled={loading}
            className="w-full px-4 py-2 bg-pink-500/80 text-white border border-pink-400 rounded-md hover:bg-pink-600/80 focus:outline-none focus:ring-2 focus:ring-pink-500 disabled:bg-pink-400/60 disabled:cursor-not-allowed transition-all duration-200"
          >
            {loading ? 'Disconnecting...' : 'Disconnect'}
          </button>
        ) : (
          <button
            onClick={() => onConnect(platform)}
            disabled={loading}
            className="w-full px-4 py-2 bg-purple-500/80 text-white border border-purple-400 rounded-md hover:bg-purple-600/80 focus:outline-none focus:ring-2 focus:ring-purple-500 disabled:bg-purple-400/60 disabled:cursor-not-allowed transition-all duration-200"
          >
            {loading ? 'Connecting...' : 'Connect'}
          </button>
        )}
      </div>
    </div>
  )
}

export default PlatformCard
