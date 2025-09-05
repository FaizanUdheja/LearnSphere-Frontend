import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { courseApi } from '../../api/courseApi'
import { useAuth } from '../../context/AuthContext'
import CourseCard from '../../components/course/CourseCard'
import ProgressBar from '../../components/common/ProgressBar'
import Loader from '../../components/common/Loader'

function StudentDashboard() {
  const { user } = useAuth()
  const [stats, setStats] = useState({
    enrolledCourses: 0,
    completedCourses: 0,
    totalPoints: 0,
    badges: 0
  })
  const [enrolledCourses, setEnrolledCourses] = useState([])
  const [recommendedCourses, setRecommendedCourses] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      setLoading(true)
      
      // Fetch enrolled courses
      const enrolledResponse = await courseApi.getEnrolledCourses()
      setEnrolledCourses(enrolledResponse.data || [])
      
      // Fetch recommended courses
      const recommendedResponse = await courseApi.getCourses({ recommended: true })
      setRecommendedCourses(recommendedResponse.data || [])
      
      // Mock stats - replace with actual API call
      setStats({
        enrolledCourses: enrolledResponse.data?.length || 0,
        completedCourses: 2,
        totalPoints: 850,
        badges: 3
      })
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader size="lg" text="Loading dashboard..." />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-primary to-accent rounded-2xl p-6 text-white">
        <h1 className="text-2xl font-bold">
          Welcome back, {user?.name || 'Student'}!
        </h1>
        <p className="text-primary-100 mt-1">
          Continue your learning journey
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-blue-100 text-blue-600">
              <i className="fas fa-book text-xl" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Enrolled Courses</p>
              <p className="text-2xl font-bold text-gray-900">{stats.enrolledCourses}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-green-100 text-green-600">
              <i className="fas fa-check-circle text-xl" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Completed</p>
              <p className="text-2xl font-bold text-gray-900">{stats.completedCourses}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-yellow-100 text-yellow-600">
              <i className="fas fa-star text-xl" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Points</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalPoints}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-purple-100 text-purple-600">
              <i className="fas fa-trophy text-xl" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Badges</p>
              <p className="text-2xl font-bold text-gray-900">{stats.badges}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Enrolled Courses */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">My Courses</h2>
          <Link to="/courses" className="text-primary hover:text-primary/80">
            View all
          </Link>
        </div>
        
        {enrolledCourses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {enrolledCourses.slice(0, 6).map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                showProgress={true}
                progress={course.progress || 0}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <i className="fas fa-book text-4xl text-gray-300 mb-4" />
            <p className="text-gray-500 mb-4">No courses enrolled yet</p>
            <Link to="/courses" className="btn-primary">
              Browse Courses
            </Link>
          </div>
        )}
      </div>

      {/* Recommended Courses */}
      {recommendedCourses.length > 0 && (
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Recommended for You</h2>
            <Link to="/courses" className="text-primary hover:text-primary/80">
              View all
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recommendedCourses.slice(0, 3).map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            to="/courses"
            className="flex items-center p-4 border border-gray-200 rounded-xl hover:border-primary hover:bg-primary/5 transition-colors"
          >
            <i className="fas fa-search text-primary text-xl mr-3" />
            <div>
              <p className="font-medium">Browse Courses</p>
              <p className="text-sm text-gray-600">Discover new topics</p>
            </div>
          </Link>
          
          <Link
            to="/quizzes"
            className="flex items-center p-4 border border-gray-200 rounded-xl hover:border-primary hover:bg-primary/5 transition-colors"
          >
            <i className="fas fa-question-circle text-primary text-xl mr-3" />
            <div>
              <p className="font-medium">Take Quizzes</p>
              <p className="text-sm text-gray-600">Test your knowledge</p>
            </div>
          </Link>
          
          <Link
            to="/analytics"
            className="flex items-center p-4 border border-gray-200 rounded-xl hover:border-primary hover:bg-primary/5 transition-colors"
          >
            <i className="fas fa-chart-bar text-primary text-xl mr-3" />
            <div>
              <p className="font-medium">View Progress</p>
              <p className="text-sm text-gray-600">Track your learning</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default StudentDashboard
