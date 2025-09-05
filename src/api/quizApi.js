import api from './client'

export const quizApi = {
  // Get quizzes for a course
  getQuizzes: (courseId) => api.get(`/quizzes?courseId=${courseId}`),
  
  // Get quiz by ID
  getQuiz: (id) => api.get(`/quizzes/${id}`),
  
  // Create new quiz
  createQuiz: (quizData) => api.post('/quizzes', quizData),
  
  // Update quiz
  updateQuiz: (id, quizData) => api.put(`/quizzes/${id}`, quizData),
  
  // Delete quiz
  deleteQuiz: (id) => api.delete(`/quizzes/${id}`),
  
  // Submit quiz answers
  submitQuiz: (id, answers) => api.post(`/quizzes/${id}/submit`, { answers }),
  
  // Get quiz results
  getQuizResults: (id) => api.get(`/quizzes/${id}/results`),
  
  // Get user's quiz attempts
  getQuizAttempts: (userId) => api.get(`/quizzes/attempts?userId=${userId}`),
  
  // Get quiz statistics
  getQuizStats: (id) => api.get(`/quizzes/${id}/stats`),
}
