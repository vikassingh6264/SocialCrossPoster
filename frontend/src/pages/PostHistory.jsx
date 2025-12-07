import { useState, useEffect } from 'react'
import postService from '../services/postService'
import Navbar from '../components/Navbar'
import LoadingSpinner from '../components/LoadingSpinner'
import ErrorMessage from '../components/ErrorMessage'
import Background from '../components/Background'

function PostHistory() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchPosts()
  }, [])

  const fetchPosts = async () => {
    try {
      setLoading(true)
      const data = await postService.getPosts()
      setPosts(data)
      setError('')
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load posts')
    } finally {
      setLoading(false)
    }
  }

  const getStatusBadge = (status) => {
    const colors = {
      PENDING: 'bg-yellow-100 text-yellow-700 border border-yellow-300',
      POSTED: 'bg-green-100 text-green-700 border border-green-300',
      FAILED: 'bg-pink-100 text-pink-700 border border-pink-300'
    }
    return colors[status] || 'bg-gray-100 text-gray-700 border border-gray-300'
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

  return (
    <Background>
      <Navbar />
      
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-purple-900">Post History</h1>
          <p className="mt-1 text-sm text-purple-700">
            View all your published and scheduled posts
          </p>
        </div>

        {error && <ErrorMessage message={error} onClose={() => setError('')} />}

        {posts.length === 0 ? (
          <div className="bg-white/50 backdrop-blur-sm border border-purple-200/50 shadow-lg rounded-lg p-12 text-center">
            <p className="text-purple-700">No posts yet. Create your first post!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {posts.map(post => (
              <div key={post.id} className="bg-white/50 backdrop-blur-sm border border-purple-200/50 shadow-lg rounded-lg p-6 transition-all duration-200 hover:border-purple-300">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <p className="text-purple-900 mb-2">{post.originalText}</p>
                    <div className="flex items-center space-x-4 text-sm text-purple-600">
                      <span>
                        {new Date(post.createdAt).toLocaleString()}
                      </span>
                      {post.isScheduled && post.scheduledTime && (
                        <span className="bg-purple-100/80 text-purple-700 border border-purple-300 px-2 py-1 rounded text-xs">
                          Scheduled: {new Date(post.scheduledTime).toLocaleString()}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="border-t border-purple-200 pt-4">
                  <h4 className="text-sm font-medium text-purple-800 mb-2">Platform Status:</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {post.platformPosts.map((pp, idx) => (
                      <div key={idx} className="bg-white/40 border border-purple-200 rounded-lg p-3">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-medium text-sm text-purple-800">{pp.platform}</span>
                          <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusBadge(pp.status)}`}>
                            {pp.status}
                          </span>
                        </div>
                        {pp.postedAt && (
                          <p className="text-xs text-purple-600">
                            Posted: {new Date(pp.postedAt).toLocaleString()}
                          </p>
                        )}
                        {pp.errorMessage && (
                          <p className="text-xs text-pink-600 mt-1">
                            Error: {pp.errorMessage}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Background>
  )
}

export default PostHistory
