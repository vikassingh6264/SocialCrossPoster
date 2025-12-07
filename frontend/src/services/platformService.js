import localStorageService from './localStorageService'
import authService from './authService'
import api from './api'
import { USE_LOCAL_STORAGE } from '../config/api'

const platformService = {
  async getPlatforms() {
    try {
      if (USE_LOCAL_STORAGE) {
        const user = authService.getCurrentUser()
        if (!user) {
          throw new Error('Not authenticated')
        }
        
        const platforms = localStorageService.getPlatforms(user.userId)
        return platforms
      } else {
        // Use real API
        const response = await api.get('/api/settings/platforms')
        return response.data
      }
    } catch (error) {
      throw { response: { data: { message: error.response?.data?.message || error.message } } }
    }
  },

  async connectPlatform(platform) {
    try {
      if (USE_LOCAL_STORAGE) {
        const user = authService.getCurrentUser()
        if (!user) {
          throw new Error('Not authenticated')
        }
        
        const response = localStorageService.connectPlatform(user.userId, platform)
        return response
      } else {
        // Use real API
        const response = await api.post(`/api/settings/connect/${platform}`)
        return response.data
      }
    } catch (error) {
      throw { response: { data: { message: error.response?.data?.message || error.message } } }
    }
  },

  async disconnectPlatform(platform) {
    try {
      if (USE_LOCAL_STORAGE) {
        const user = authService.getCurrentUser()
        if (!user) {
          throw new Error('Not authenticated')
        }
        
        const response = localStorageService.disconnectPlatform(user.userId, platform)
        return response
      } else {
        // Use real API
        const response = await api.delete(`/api/settings/disconnect/${platform}`)
        return response.data
      }
    } catch (error) {
      throw { response: { data: { message: error.response?.data?.message || error.message } } }
    }
  }
}

export default platformService
