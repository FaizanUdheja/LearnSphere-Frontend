import api from './client'

export const courseApi = {
  // Get all courses
  getCourses: (params = {}) => api.get('/courses', { params }),
  
  // Get course by ID
  getCourse: (id) => api.get(`/courses/${id}`),
  
  // Create new course
  createCourse: (courseData) => api.post('/courses', courseData),
  
  // Update course
  updateCourse: (id, courseData) => api.put(`/courses/${id}`, courseData),
  
  // Delete course
  deleteCourse: (id) => api.delete(`/courses/${id}`),
  
  // Enroll in course
  enrollCourse: (id) => api.post(`/courses/${id}/enroll`),
  
  // Get user's enrolled courses
  getEnrolledCourses: () => api.get('/courses/enrolled'),
  
  // Get course modules
  getCourseModules: (id) => api.get(`/courses/${id}/modules`),
  
  // Get course lessons
  getCourseLessons: (id, moduleId) => api.get(`/courses/${id}/modules/${moduleId}/lessons`),
  
  // Mark lesson as complete
  markLessonComplete: (courseId, lessonId) => api.post(`/courses/${courseId}/lessons/${lessonId}/complete`),
  
  // Get course progress
  getCourseProgress: (id) => api.get(`/courses/${id}/progress`),
}
