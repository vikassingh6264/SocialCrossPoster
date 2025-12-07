import api from './api'

const postService = {
  async createPost(postData) {
    const response = await api.post('/api/posts', postData)
    return response.data
  },

  async getPosts() {
    const response = await api.get('/api/posts')
    return response.data
  },

  async getPost(id) {
    const response = await api.get(`/api/posts/${id}`)
    return response.data
  }
}

export default postService
