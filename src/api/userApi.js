import api from './client'

export const userApi = {
  // Get user profile
  getProfile: (id) => api.get(`/users/${id}`),
  
  // Update user profile
  updateProfile: (id, userData) => api.put(`/users/${id}`, userData),
  
  // Get all users (admin only)
  getUsers: (params = {}) => api.get('/users', { params }),
  
  // Create user (admin only)
  createUser: (userData) => api.post('/users', userData),
  
  // Update user (admin only)
  updateUser: (id, userData) => api.put(`/users/${id}`, userData),
  
  // Delete user (admin only)
  deleteUser: (id) => api.delete(`/users/${id}`),
  
  // Get user statistics
  getUserStats: (id) => api.get(`/users/${id}/stats`),
  
  // Get user's course progress
  getUserProgress: (id) => api.get(`/users/${id}/progress`),
  
  // Get user's quiz scores
  getUserScores: (id) => api.get(`/users/${id}/scores`),
  
  // Upload profile picture
  uploadProfilePicture: (id, file) => {
    const formData = new FormData()
    formData.append('file', file)
    return api.post(`/users/${id}/avatar`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
  },
}
