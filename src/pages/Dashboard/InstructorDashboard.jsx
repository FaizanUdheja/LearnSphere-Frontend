import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { courseApi } from '../../api/courseApi'
import { useAuth } from '../../context/AuthContext'
import CourseCard from '../../components/course/CourseCard'
import Loader from '../../components/common/Loader'

function InstructorDashboard() {
  const { user } = useAuth()
  const [stats, setStats] = useState({
    totalCourses: 0,
    totalStudents: 0,
    totalRevenue: 0,
    averageRating: 0
  })
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      setLoading(true)
      
      // Fetch instructor's courses
      const coursesResponse = await courseApi.getCourses({ instructor: user?.id })
      setCourses(coursesResponse.data || [])
      
      // Mock stats - replace with actual API call
      setStats({
        totalCourses: coursesResponse.data?.length || 0,
        totalStudents: 156,
        totalRevenue: 2450,
        averageRating: 4.7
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
          Welcome back, {user?.name || 'Instructor'}!
        </h1>
        <p className="text-primary-100 mt-1">
          Manage your courses and track student progress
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
              <p className="text-sm font-medium text-gray-600">Total Courses</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalCourses}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-green-100 text-green-600">
              <i className="fas fa-users text-xl" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Students</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalStudents}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-yellow-100 text-yellow-600">
              <i className="fas fa-dollar-sign text-xl" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Revenue</p>
              <p className="text-2xl font-bold text-gray-900">${stats.totalRevenue}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-purple-100 text-purple-600">
              <i className="fas fa-star text-xl" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Average Rating</p>
              <p className="text-2xl font-bold text-gray-900">{stats.averageRating}</p>
            </div>
          </div>
        </div>
      </div>

      {/* My Courses */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">My Courses</h2>
          <Link to="/courses/create" className="btn-primary">
            <i className="fas fa-plus mr-2" />
            Create Course
          </Link>
        </div>
        
        {courses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <div key={course.id} className="relative">
                <CourseCard course={course} />
                <div className="mt-2 flex space-x-2">
                  <Link
                    to={`/courses/${course.id}`}
                    className="flex-1 btn-secondary text-center text-sm"
                  >
                    View
                  </Link>
                  <Link
                    to={`/courses/${course.id}/edit`}
                    className="flex-1 btn-primary text-center text-sm"
                  >
                    Edit
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <i className="fas fa-book text-4xl text-gray-300 mb-4" />
            <p className="text-gray-500 mb-4">No courses created yet</p>
            <Link to="/courses/create" className="btn-primary">
              Create Your First Course
            </Link>
          </div>
        )}
      </div>

      {/* Recent Activity */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Recent Activity</h2>
        <div className="space-y-4">
          <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
            <div className="p-2 bg-green-100 text-green-600 rounded-full">
              <i className="fas fa-user-plus text-sm" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">New student enrolled</p>
              <p className="text-xs text-gray-500">John Doe enrolled in "React Fundamentals"</p>
            </div>
            <span className="text-xs text-gray-500">2 hours ago</span>
          </div>
          
          <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
            <div className="p-2 bg-blue-100 text-blue-600 rounded-full">
              <i className="fas fa-star text-sm" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">Course rated</p>
              <p className="text-xs text-gray-500">"JavaScript Basics" received 5 stars</p>
            </div>
            <span className="text-xs text-gray-500">1 day ago</span>
          </div>
          
          <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
            <div className="p-2 bg-yellow-100 text-yellow-600 rounded-full">
              <i className="fas fa-graduation-cap text-sm" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">Course completed</p>
              <p className="text-xs text-gray-500">Student completed "HTML & CSS"</p>
            </div>
            <span className="text-xs text-gray-500">2 days ago</span>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            to="/courses/create"
            className="flex items-center p-4 border border-gray-200 rounded-xl hover:border-primary hover:bg-primary/5 transition-colors"
          >
            <i className="fas fa-plus text-primary text-xl mr-3" />
            <div>
              <p className="font-medium">Create Course</p>
              <p className="text-sm text-gray-600">Start a new course</p>
            </div>
          </Link>
          
          <Link
            to="/analytics"
            className="flex items-center p-4 border border-gray-200 rounded-xl hover:border-primary hover:bg-primary/5 transition-colors"
          >
            <i className="fas fa-chart-bar text-primary text-xl mr-3" />
            <div>
              <p className="font-medium">View Analytics</p>
              <p className="text-sm text-gray-600">Track performance</p>
            </div>
          </Link>
          
          <Link
            to="/profile"
            className="flex items-center p-4 border border-gray-200 rounded-xl hover:border-primary hover:bg-primary/5 transition-colors"
          >
            <i className="fas fa-cog text-primary text-xl mr-3" />
            <div>
              <p className="font-medium">Settings</p>
              <p className="text-sm text-gray-600">Manage account</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default InstructorDashboard
