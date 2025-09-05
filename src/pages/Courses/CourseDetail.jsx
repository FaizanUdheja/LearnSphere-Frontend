import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { courseApi } from '../../api/courseApi'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../components/common/Toast'
import LessonCard from '../../components/course/LessonCard'
import ProgressBar from '../../components/common/ProgressBar'
import Loader from '../../components/common/Loader'

function CourseDetail() {
  const { id } = useParams()
  const { user } = useAuth()
  const { showSuccess, showError } = useToast()
  const [course, setCourse] = useState(null)
  const [modules, setModules] = useState([])
  const [loading, setLoading] = useState(true)
  const [enrolled, setEnrolled] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    fetchCourseData()
  }, [id])

  const fetchCourseData = async () => {
    try {
      setLoading(true)
      
      // Fetch course details
      const courseResponse = await courseApi.getCourse(id)
      setCourse(courseResponse.data)
      
      // Fetch course modules
      const modulesResponse = await courseApi.getCourseModules(id)
      setModules(modulesResponse.data || [])
      
      // Check enrollment status
      const enrolledResponse = await courseApi.getEnrolledCourses()
      const isEnrolled = enrolledResponse.data?.some(c => c.id === parseInt(id))
      setEnrolled(isEnrolled)
      
      // Fetch progress if enrolled
      if (isEnrolled) {
        const progressResponse = await courseApi.getCourseProgress(id)
        setProgress(progressResponse.data?.progress || 0)
      }
    } catch (error) {
      console.error('Error fetching course data:', error)
      // Mock data for demo
      setCourse({
        id: parseInt(id),
        title: 'React Fundamentals',
        description: 'Learn React from scratch with hands-on projects and real-world applications.',
        price: 49,
        instructor: { name: 'John Doe', avatar: null },
        duration: '8 hours',
        level: 'Beginner',
        rating: 4.8,
        studentsCount: 1250,
        thumbnail: null,
        createdAt: '2024-01-15'
      })
      setModules([
        {
          id: 1,
          name: 'Getting Started',
          lessons: [
            { id: 1, title: 'Introduction to React', type: 'video', duration: 300, completed: true },
            { id: 2, title: 'Setting up Development Environment', type: 'text', duration: 180, completed: true },
            { id: 3, title: 'First React Component', type: 'video', duration: 450, completed: false }
          ]
        },
        {
          id: 2,
          name: 'Components and Props',
          lessons: [
            { id: 4, title: 'Understanding Components', type: 'video', duration: 400, completed: false },
            { id: 5, title: 'Props and State', type: 'video', duration: 500, completed: false },
            { id: 6, title: 'Component Lifecycle', type: 'text', duration: 200, completed: false }
          ]
        }
      ])
      setEnrolled(true)
      setProgress(25)
    } finally {
      setLoading(false)
    }
  }

  const handleEnroll = async () => {
    try {
      await courseApi.enrollCourse(id)
      setEnrolled(true)
      showSuccess('Successfully enrolled in course!')
    } catch (error) {
      showError('Failed to enroll in course')
    }
  }

  const handleLessonComplete = (lessonId) => {
    // Update local state
    setModules(prev => prev.map(module => ({
      ...module,
      lessons: module.lessons.map(lesson => 
        lesson.id === lessonId ? { ...lesson, completed: true } : lesson
      )
    })))
    
    // Recalculate progress
    const totalLessons = modules.reduce((acc, module) => acc + module.lessons.length, 0)
    const completedLessons = modules.reduce((acc, module) => 
      acc + module.lessons.filter(lesson => lesson.completed).length, 0
    ) + 1
    setProgress((completedLessons / totalLessons) * 100)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader size="lg" text="Loading course..." />
      </div>
    )
  }

  if (!course) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Course not found</h2>
        <Link to="/courses" className="btn-primary">
          Back to Courses
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Course Header */}
      <div className="card">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Course Thumbnail */}
          <div className="lg:w-1/3">
            <div className="aspect-w-16 aspect-h-9 bg-gray-200 rounded-xl overflow-hidden">
              {course.thumbnail ? (
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="w-full h-64 object-cover"
                />
              ) : (
                <div className="w-full h-64 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                  <i className="fas fa-book text-6xl text-primary/60" />
                </div>
              )}
            </div>
          </div>

          {/* Course Info */}
          <div className="lg:w-2/3 space-y-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{course.title}</h1>
              <p className="text-lg text-gray-600 mt-2">{course.description}</p>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
              <div className="flex items-center">
                <i className="fas fa-user mr-2" />
                {course.instructor?.name}
              </div>
              <div className="flex items-center">
                <i className="fas fa-clock mr-2" />
                {course.duration}
              </div>
              <div className="flex items-center">
                <i className="fas fa-signal mr-2" />
                {course.level}
              </div>
              <div className="flex items-center">
                <i className="fas fa-star mr-2 text-yellow-400" />
                {course.rating} ({course.studentsCount} students)
              </div>
            </div>

            {/* Progress Bar */}
            {enrolled && (
              <div>
                <ProgressBar
                  progress={progress}
                  label="Course Progress"
                  size="lg"
                />
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3">
              {enrolled ? (
                <>
                  <Link to={`/quizzes?courseId=${id}`} className="btn-primary">
                    <i className="fas fa-question-circle mr-2" />
                    Take Quizzes
                  </Link>
                  <Link to={`/courses/${id}/chat`} className="btn-secondary">
                    <i className="fas fa-comments mr-2" />
                    Course Chat
                  </Link>
                </>
              ) : (
                <button onClick={handleEnroll} className="btn-primary">
                  <i className="fas fa-shopping-cart mr-2" />
                  {course.price === 0 ? 'Enroll for Free' : `Enroll for $${course.price}`}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Course Content */}
      {enrolled && (
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Course Content</h2>
          
          <div className="space-y-6">
            {modules.map((module, moduleIndex) => (
              <div key={module.id} className="border border-gray-200 rounded-xl p-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Module {moduleIndex + 1}: {module.name}
                  </h3>
                  <span className="text-sm text-gray-500">
                    {module.lessons.filter(l => l.completed).length} / {module.lessons.length} completed
                  </span>
                </div>
                
                <div className="space-y-3">
                  {module.lessons.map((lesson) => (
                    <LessonCard
                      key={lesson.id}
                      lesson={lesson}
                      courseId={id}
                      isCompleted={lesson.completed}
                      onComplete={handleLessonComplete}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Course Description */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">About This Course</h2>
        <div className="prose max-w-none">
          <p className="text-gray-600 leading-relaxed">
            {course.description}
          </p>
          <p className="text-gray-600 leading-relaxed mt-4">
            This comprehensive course will take you from beginner to advanced level in React development. 
            You'll learn all the essential concepts, best practices, and modern tools used in professional 
            React development.
          </p>
        </div>
      </div>
    </div>
  )
}

export default CourseDetail
