import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Background from '../components/Background'
import authService from '../services/authService'
import platformService from '../services/platformService'
import postService from '../services/postService'

function Dashboard() {
  const [platforms, setPlatforms] = useState([])
  const [recentPosts, setRecentPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const user = authService.getCurrentUser()

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      setLoading(true)
      const [platformsData, postsData] = await Promise.all([
        platformService.getPlatforms(),
        postService.getPosts()
      ])
      setPlatforms(platformsData)
      setRecentPosts(postsData.slice(0, 3)) // Get last 3 posts
    } catch (err) {
      console.error('Failed to load dashboard data', err)
    } finally {
      setLoading(false)
    }
  }

  const connectedCount = platforms.filter(p => p.connected).length
  const totalPosts = recentPosts.length

  return (
    <Background>
      <Navbar />
      
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-purple-900">
            Welcome back, {user?.name}! 👋
          </h1>
          <p className="mt-2 text-purple-700">
            Here's what's happening with your social media accounts
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Connected Platforms */}
          <div className="bg-white/50 backdrop-blur-sm border border-purple-200/50 rounded-lg p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-purple-600">Connected Platforms</p>
                <p className="text-3xl font-bold text-purple-900 mt-2">{connectedCount}/8</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
            </div>
            <Link to="/settings" className="text-sm text-purple-600 hover:text-purple-700 mt-4 inline-block">
              Manage connections →
            </Link>
          </div>

          {/* Total Posts */}
          <div className="bg-white/50 backdrop-blur-sm border border-purple-200/50 rounded-lg p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-pink-600">Total Posts</p>
                <p className="text-3xl font-bold text-purple-900 mt-2">{totalPosts}</p>
              </div>
              <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
            </div>
            <Link to="/history" className="text-sm text-pink-600 hover:text-pink-700 mt-4 inline-block">
              View all posts →
            </Link>
          </div>

          {/* Quick Action */}
          <div className="bg-gradient-to-br from-purple-500/80 to-pink-500/80 backdrop-blur-sm border border-purple-400/50 rounded-lg p-6 shadow-lg">
            <div className="text-white">
              <p className="text-sm font-medium opacity-90">Ready to post?</p>
              <p className="text-2xl font-bold mt-2">Create New Post</p>
              <Link 
                to="/create-post" 
                className="inline-flex items-center mt-4 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-md text-sm font-medium transition-all duration-200"
              >
                Get Started
                <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Create Post Card */}
          <Link to="/create-post" className="group">
            <div className="bg-white/50 backdrop-blur-sm border border-purple-200/50 rounded-lg p-6 shadow-lg hover:border-purple-300 transition-all duration-200">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center group-hover:bg-purple-200 transition-colors">
                  <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-purple-900">Create New Post</h3>
                  <p className="text-sm text-purple-600">Share content across all platforms</p>
                </div>
              </div>
            </div>
          </Link>

          {/* View History Card */}
          <Link to="/history" className="group">
            <div className="bg-white/50 backdrop-blur-sm border border-purple-200/50 rounded-lg p-6 shadow-lg hover:border-purple-300 transition-all duration-200">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center group-hover:bg-pink-200 transition-colors">
                  <svg className="w-6 h-6 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-purple-900">Post History</h3>
                  <p className="text-sm text-purple-600">View your published posts</p>
                </div>
              </div>
            </div>
          </Link>
        </div>

        {/* Recent Posts */}
        {recentPosts.length > 0 && (
          <div className="bg-white/50 backdrop-blur-sm border border-purple-200/50 rounded-lg p-6 shadow-lg">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-purple-900">Recent Posts</h2>
              <Link to="/history" className="text-sm text-purple-600 hover:text-purple-700">
                View all →
              </Link>
            </div>
            <div className="space-y-4">
              {recentPosts.map(post => (
                <div key={post.id} className="border-b border-purple-200 pb-4 last:border-0">
                  <p className="text-purple-900 mb-2">{post.originalText}</p>
                  <div className="flex items-center space-x-4 text-sm text-purple-600">
                    <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                    <span>•</span>
                    <span>{post.platformPosts.length} platforms</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {!loading && recentPosts.length === 0 && (
          <div className="bg-white/50 backdrop-blur-sm border border-purple-200/50 rounded-lg p-12 text-center shadow-lg">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-purple-900 mb-2">No posts yet</h3>
            <p className="text-purple-600 mb-6">Start by creating your first post</p>
            <Link
              to="/create-post"
              className="inline-flex items-center px-6 py-3 bg-purple-500/80 hover:bg-purple-600/80 text-white rounded-lg font-medium transition-all duration-200"
            >
              Create Post
            </Link>
          </div>
        )}
      </div>
    </Background>
  )
}

export default Dashboard
