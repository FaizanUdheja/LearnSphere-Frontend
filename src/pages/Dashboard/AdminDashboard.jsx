import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { courseApi } from '../../api/courseApi'
import { userApi } from '../../api/userApi'
import Loader from '../../components/common/Loader'

function AdminDashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalCourses: 0,
    totalEnrollments: 0,
    totalRevenue: 0
  })
  const [recentUsers, setRecentUsers] = useState([])
  const [recentCourses, setRecentCourses] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      setLoading(true)
      
      // Fetch users
      const usersResponse = await userApi.getUsers({ limit: 5 })
      setRecentUsers(usersResponse.data || [])
      
      // Fetch courses
      const coursesResponse = await courseApi.getCourses({ limit: 5 })
      setRecentCourses(coursesResponse.data || [])
      
      // Mock stats - replace with actual API call
      setStats({
        totalUsers: 1247,
        totalCourses: 89,
        totalEnrollments: 3456,
        totalRevenue: 45670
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
          Admin Dashboard
        </h1>
        <p className="text-primary-100 mt-1">
          Manage the LearnSphere platform
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-blue-100 text-blue-600">
              <i className="fas fa-users text-xl" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Users</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalUsers.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-green-100 text-green-600">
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
            <div className="p-3 rounded-full bg-yellow-100 text-yellow-600">
              <i className="fas fa-graduation-cap text-xl" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Enrollments</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalEnrollments.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-purple-100 text-purple-600">
              <i className="fas fa-dollar-sign text-xl" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Revenue</p>
              <p className="text-2xl font-bold text-gray-900">${stats.totalRevenue.toLocaleString()}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Users */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Recent Users</h2>
            <Link to="/admin/users" className="text-primary hover:text-primary/80">
              View all
            </Link>
          </div>
          
          <div className="space-y-4">
            {recentUsers.map((user) => (
              <div key={user.id} className="flex items-center space-x-3">
                <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center">
                  <span className="text-white text-sm font-medium">
                    {user.name?.charAt(0) || 'U'}
                  </span>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{user.name}</p>
                  <p className="text-sm text-gray-500">{user.email}</p>
                </div>
                <span className="px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded-full">
                  {user.role}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Courses */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Recent Courses</h2>
            <Link to="/admin/courses" className="text-primary hover:text-primary/80">
              View all
            </Link>
          </div>
          
          <div className="space-y-4">
            {recentCourses.map((course) => (
              <div key={course.id} className="flex items-center space-x-3">
                <div className="h-10 w-10 rounded-lg bg-gray-200 flex items-center justify-center">
                  <i className="fas fa-book text-gray-500" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{course.title}</p>
                  <p className="text-sm text-gray-500">{course.instructor?.name}</p>
                </div>
                <span className="px-2 py-1 text-xs bg-green-100 text-green-600 rounded-full">
                  ${course.price || 0}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Management Actions */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Management</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            to="/admin/users"
            className="flex items-center p-4 border border-gray-200 rounded-xl hover:border-primary hover:bg-primary/5 transition-colors"
          >
            <i className="fas fa-users text-primary text-xl mr-3" />
            <div>
              <p className="font-medium">Manage Users</p>
              <p className="text-sm text-gray-600">View and edit user accounts</p>
            </div>
          </Link>
          
          <Link
            to="/admin/courses"
            className="flex items-center p-4 border border-gray-200 rounded-xl hover:border-primary hover:bg-primary/5 transition-colors"
          >
            <i className="fas fa-book text-primary text-xl mr-3" />
            <div>
              <p className="font-medium">Manage Courses</p>
              <p className="text-sm text-gray-600">Review and approve courses</p>
            </div>
          </Link>
          
          <Link
            to="/analytics"
            className="flex items-center p-4 border border-gray-200 rounded-xl hover:border-primary hover:bg-primary/5 transition-colors"
          >
            <i className="fas fa-chart-bar text-primary text-xl mr-3" />
            <div>
              <p className="font-medium">Platform Analytics</p>
              <p className="text-sm text-gray-600">View detailed reports</p>
            </div>
          </Link>
        </div>
      </div>

      {/* System Status */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">System Status</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
            <div className="flex items-center">
              <i className="fas fa-check-circle text-green-500 mr-2" />
              <span className="text-sm font-medium">API Status</span>
            </div>
            <span className="text-sm text-green-600">Online</span>
          </div>
          
          <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
            <div className="flex items-center">
              <i className="fas fa-check-circle text-green-500 mr-2" />
              <span className="text-sm font-medium">Database</span>
            </div>
            <span className="text-sm text-green-600">Healthy</span>
          </div>
          
          <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
            <div className="flex items-center">
              <i className="fas fa-check-circle text-green-500 mr-2" />
              <span className="text-sm font-medium">Storage</span>
            </div>
            <span className="text-sm text-green-600">Normal</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
