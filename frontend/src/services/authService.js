import localStorageService from './localStorageService'
import api from './api'
import { USE_LOCAL_STORAGE } from '../config/api'

const authService = {
  async register(name, email, password) {
    try {
      if (USE_LOCAL_STORAGE) {
        const response = localStorageService.register(name, email, password)
        return response
      } else {
        // Use real API
        const response = await api.post('/api/auth/register', { name, email, password })
        const { token, userId } = response.data
        
        // Store token and user info
        localStorage.setItem('token', token)
        localStorage.setItem('user', JSON.stringify({ userId, name, email }))
        
        return response.data
      }
    } catch (error) {
      throw { response: { data: { message: error.response?.data?.message || error.message } } }
    }
  },

  async login(email, password) {
    try {
      if (USE_LOCAL_STORAGE) {
        const response = localStorageService.login(email, password)
        const { token, userId, name } = response
        
        // Store token and user info
        localStorage.setItem('token', token)
        localStorage.setItem('user', JSON.stringify({ userId, name, email }))
        
        return response
      } else {
        // Use real API
        const response = await api.post('/api/auth/login', { email, password })
        const { token, userId, name } = response.data
        
        // Store token and user info
        localStorage.setItem('token', token)
        localStorage.setItem('user', JSON.stringify({ userId, name, email }))
        
        return response.data
      }
    } catch (error) {
      throw { response: { data: { message: error.response?.data?.message || error.message } } }
    }
  },

  logout() {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  },

  getCurrentUser() {
    const userStr = localStorage.getItem('user')
    if (userStr) {
      return JSON.parse(userStr)
    }
    return null
  },

  isAuthenticated() {
    const token = localStorage.getItem('token')
    if (!token) {
      return false
    }
    
    // Check token expiration
    try {
      // JWT token has 3 parts: header.payload.signature
      const parts = token.split('.')
      if (parts.length !== 3) {
        return false
      }
      
      // Decode the payload (middle part)
      const payload = JSON.parse(atob(parts[1]))
      
      // JWT exp is in seconds, Date.now() is in milliseconds
      const currentTime = Math.floor(Date.now() / 1000)
      return payload.exp > currentTime
    } catch (error) {
      console.error('Error checking token:', error)
      return false
    }
  },

  getToken() {
    return localStorage.getItem('token')
  }
}

export default authService
