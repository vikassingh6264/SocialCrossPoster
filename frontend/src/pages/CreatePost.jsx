import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import postService from '../services/postService'
import Navbar from '../components/Navbar'
import ErrorMessage from '../components/ErrorMessage'
import Background from '../components/Background'

function CreatePost() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    text: '',
    mediaUrl: '',
    platforms: [],
    isScheduled: false,
    scheduledTime: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [dragActive, setDragActive] = useState(false)
  const [uploadedImage, setUploadedImage] = useState(null)
  const [charCount, setCharCount] = useState(0)

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    
    if (type === 'checkbox' && name === 'platforms') {
      const platform = value
      setFormData(prev => ({
        ...prev,
        platforms: checked
          ? [...prev.platforms, platform]
          : prev.platforms.filter(p => p !== platform)
      }))
    } else if (name === 'postType') {
      setFormData(prev => ({
        ...prev,
        isScheduled: value === 'schedule'
      }))
    } else {
      if (name === 'text') {
        setCharCount(value.length)
      }
      setFormData(prev => ({
        ...prev,
        [name]: value
      }))
    }
    setError('')
  }

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0])
    }
  }

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0])
    }
  }

  const handleFile = (file) => {
    if (file.type.startsWith('image/')) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setUploadedImage(e.target.result)
        // In a real app, you'd upload to a server and get a URL
        setFormData(prev => ({
          ...prev,
          mediaUrl: e.target.result
        }))
      }
      reader.readAsDataURL(file)
    } else {
      setError('Please upload an image file')
    }
  }

  const removeImage = () => {
    setUploadedImage(null)
    setFormData(prev => ({
      ...prev,
      mediaUrl: ''
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!formData.text.trim()) {
      setError('Post text is required')
      return
    }
    
    if (formData.platforms.length === 0) {
      setError('Please select at least one platform')
      return
    }
    
    if (formData.isScheduled && !formData.scheduledTime) {
      setError('Please select a scheduled time')
      return
    }

    setLoading(true)
    setError('')

    try {
      const postData = {
        text: formData.text,
        mediaUrl: formData.mediaUrl || null,
        platforms: formData.platforms,
        isScheduled: formData.isScheduled,
        scheduledTime: formData.isScheduled ? formData.scheduledTime : null
      }
      
      await postService.createPost(postData)
      navigate('/history')
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create post')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Background>
      <Navbar />
      
      <div className="max-w-5xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-purple-900">Create New Post</h1>
          <p className="mt-2 text-purple-700">Share your content across all connected platforms</p>
        </div>

        {error && <ErrorMessage message={error} onClose={() => setError('')} />}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content Area */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Post Text */}
              <div className="bg-white/50 backdrop-blur-md border border-purple-200/50 shadow-lg rounded-lg p-6">
                <div className="flex justify-between items-center mb-3">
                  <label htmlFor="text" className="block text-sm font-medium text-purple-800">
                    What's on your mind?
                  </label>
                  <span className={`text-sm ${charCount > 280 ? 'text-pink-600' : 'text-purple-600'}`}>
                    {charCount} characters
                  </span>
                </div>
                <textarea
                  id="text"
                  name="text"
                  rows="8"
                  maxLength="500"
                  className="w-full px-4 py-3 bg-white/60 border border-purple-200 text-purple-900 placeholder-purple-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 backdrop-blur-sm text-lg resize-none"
                  placeholder="Share your thoughts..."
                  value={formData.text}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>

              {/* Drag and Drop Image Upload */}
              <div className="bg-white/50 backdrop-blur-md border border-purple-200/50 shadow-lg rounded-lg p-6">
                <label className="block text-sm font-medium text-purple-800 mb-3">
                  Add Media
                </label>
                
                {!uploadedImage ? (
                  <div
                    className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-all duration-200 ${
                      dragActive 
                        ? 'border-purple-500 bg-purple-50/50' 
                        : 'border-purple-300 hover:border-purple-400 bg-white/40'
                    }`}
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                  >
                    <input
                      type="file"
                      id="fileInput"
                      className="hidden"
                      accept="image/*"
                      onChange={handleFileInput}
                      disabled={loading}
                    />
                    <div className="space-y-3">
                      <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
                        <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-purple-900 font-medium">
                          Drag and drop your image here
                        </p>
                        <p className="text-sm text-purple-600 mt-1">or</p>
                      </div>
                      <label
                        htmlFor="fileInput"
                        className="inline-flex items-center px-4 py-2 bg-purple-500/80 hover:bg-purple-600/80 text-white rounded-lg font-medium cursor-pointer transition-all duration-200"
                      >
                        Browse Files
                      </label>
                      <p className="text-xs text-purple-600">PNG, JPG, GIF up to 10MB</p>
                    </div>
                  </div>
                ) : (
                  <div className="relative">
                    <img
                      src={uploadedImage}
                      alt="Upload preview"
                      className="w-full h-64 object-cover rounded-lg"
                    />
                    <button
                      type="button"
                      onClick={removeImage}
                      className="absolute top-2 right-2 p-2 bg-pink-500/90 hover:bg-pink-600/90 text-white rounded-full transition-all duration-200"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                )}
              </div>

              {/* Submit Button */}
              <div className="flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => navigate('/dashboard')}
                  className="px-6 py-3 border border-purple-300 rounded-lg text-sm font-medium text-purple-700 hover:bg-purple-100/50 transition-all duration-200"
                  disabled={loading}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading || formData.platforms.length === 0}
                  className="px-6 py-3 bg-purple-500/80 border border-purple-400 text-white rounded-lg text-sm font-medium hover:bg-purple-600/80 disabled:bg-purple-400/60 disabled:cursor-not-allowed transition-all duration-200 flex items-center"
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Publishing...
                    </>
                  ) : (
                    <>
                      {formData.isScheduled ? 'Schedule Post' : 'Publish Now'}
                      <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Platform Selection */}
            <div className="bg-white/50 backdrop-blur-md border border-purple-200/50 shadow-lg rounded-lg p-6">
              <label className="block text-sm font-medium text-purple-800 mb-4">
                Select Platforms
              </label>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {[
                  { name: 'TWITTER', icon: '𝕏', color: 'bg-blue-100 border-blue-300 text-blue-700' },
                  { name: 'LINKEDIN', icon: 'in', color: 'bg-blue-100 border-blue-400 text-blue-800' },
                  { name: 'INSTAGRAM', icon: '📷', color: 'bg-pink-100 border-pink-300 text-pink-700' },
                  { name: 'FACEBOOK', icon: 'f', color: 'bg-blue-100 border-blue-300 text-blue-700' },
                  { name: 'TIKTOK', icon: '🎵', color: 'bg-cyan-100 border-cyan-300 text-cyan-700' },
                  { name: 'YOUTUBE', icon: '▶', color: 'bg-red-100 border-red-300 text-red-700' },
                  { name: 'PINTEREST', icon: '📌', color: 'bg-red-100 border-red-400 text-red-800' },
                  { name: 'THREADS', icon: '@', color: 'bg-gray-100 border-gray-300 text-gray-700' }
                ].map(platform => (
                  <label 
                    key={platform.name} 
                    className={`flex items-center p-3 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                      formData.platforms.includes(platform.name)
                        ? 'bg-purple-100/80 border-purple-400'
                        : 'bg-white/60 border-purple-200 hover:border-purple-300'
                    }`}
                  >
                    <input
                      type="checkbox"
                      name="platforms"
                      value={platform.name}
                      checked={formData.platforms.includes(platform.name)}
                      onChange={handleChange}
                      disabled={loading}
                      className="h-5 w-5 text-purple-600 focus:ring-purple-500 border-purple-300 rounded"
                    />
                    <span className={`ml-3 w-8 h-8 ${platform.color} rounded-full flex items-center justify-center text-sm font-bold`}>
                      {platform.icon}
                    </span>
                    <span className="ml-3 text-sm font-medium text-purple-900">{platform.name}</span>
                    {formData.platforms.includes(platform.name) && (
                      <svg className="ml-auto w-5 h-5 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    )}
                  </label>
                ))}
              </div>
            </div>

            {/* Scheduling Options */}
            <div className="bg-white/50 backdrop-blur-md border border-purple-200/50 shadow-lg rounded-lg p-6">
              <label className="block text-sm font-medium text-purple-800 mb-4">
                When to Post
              </label>
              <div className="space-y-3">
                <label className={`flex items-center p-3 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                  !formData.isScheduled
                    ? 'bg-purple-100/80 border-purple-400'
                    : 'bg-white/60 border-purple-200 hover:border-purple-300'
                }`}>
                  <input
                    type="radio"
                    name="postType"
                    value="now"
                    checked={!formData.isScheduled}
                    onChange={handleChange}
                    disabled={loading}
                    className="h-5 w-5 text-purple-600 focus:ring-purple-500 border-purple-300"
                  />
                  <div className="ml-3">
                    <span className="block text-sm font-medium text-purple-900">Post Now</span>
                    <span className="block text-xs text-purple-600">Publish immediately</span>
                  </div>
                </label>
                <label className={`flex items-center p-3 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                  formData.isScheduled
                    ? 'bg-purple-100/80 border-purple-400'
                    : 'bg-white/60 border-purple-200 hover:border-purple-300'
                }`}>
                  <input
                    type="radio"
                    name="postType"
                    value="schedule"
                    checked={formData.isScheduled}
                    onChange={handleChange}
                    disabled={loading}
                    className="h-5 w-5 text-purple-600 focus:ring-purple-500 border-purple-300"
                  />
                  <div className="ml-3">
                    <span className="block text-sm font-medium text-purple-900">Schedule</span>
                    <span className="block text-xs text-purple-600">Choose date & time</span>
                  </div>
                </label>
              </div>

              {formData.isScheduled && (
                <div className="mt-4">
                  <label htmlFor="scheduledTime" className="block text-xs font-medium text-purple-700 mb-2">
                    Select Date & Time
                  </label>
                  <input
                    type="datetime-local"
                    id="scheduledTime"
                    name="scheduledTime"
                    className="w-full px-3 py-2 bg-white/60 border border-purple-200 text-purple-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 backdrop-blur-sm text-sm"
                    value={formData.scheduledTime}
                    onChange={handleChange}
                    disabled={loading}
                  />
                </div>
              )}
            </div>

            {/* Tips */}
            <div className="bg-gradient-to-br from-purple-100/80 to-pink-100/80 backdrop-blur-sm border border-purple-200/50 shadow-lg rounded-lg p-6">
              <h3 className="text-sm font-semibold text-purple-900 mb-3 flex items-center">
                <svg className="w-5 h-5 mr-2 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
                Pro Tips
              </h3>
              <ul className="space-y-2 text-xs text-purple-700">
                <li className="flex items-start">
                  <span className="mr-2">✨</span>
                  <span>Keep it concise and engaging</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">📸</span>
                  <span>Images boost engagement by 150%</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">⏰</span>
                  <span>Best times: 9-11 AM, 1-3 PM</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">🎯</span>
                  <span>Use relevant hashtags</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Background>
  )
}

export default CreatePost
