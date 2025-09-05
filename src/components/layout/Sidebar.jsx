import { NavLink, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { isAdmin, isInstructor } from '../../utils/authHelpers'

function Sidebar() {
  const { user } = useAuth()
  const location = useLocation()

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: 'fas fa-home' },
    { name: 'Courses', href: '/courses', icon: 'fas fa-book' },
    { name: 'Quizzes', href: '/quizzes', icon: 'fas fa-question-circle' },
    { name: 'Profile', href: '/profile', icon: 'fas fa-user' },
    { name: 'Chat', href: '/chat', icon: 'fas fa-comments' },
    { name: 'Forum', href: '/forum', icon: 'fas fa-comments-alt' },
    { name: 'Analytics', href: '/analytics', icon: 'fas fa-chart-bar' },
  ]

  // Add admin/instructor specific routes
  if (isAdmin() || isInstructor()) {
    navigation.splice(2, 0, { name: 'Create Course', href: '/courses/create', icon: 'fas fa-plus' })
  }

  return (
    <div className="hidden md:flex md:w-64 md:flex-col">
      <div className="flex flex-col flex-grow pt-5 bg-white overflow-y-auto border-r border-gray-200">
        <div className="flex items-center flex-shrink-0 px-4">
          <h1 className="text-xl font-bold text-primary">LearnSphere</h1>
        </div>
        <div className="mt-5 flex-grow flex flex-col">
          <nav className="flex-1 px-2 space-y-1">
            {navigation.map((item) => {
              const isActive = location.pathname === item.href
              return (
                <NavLink
                  key={item.name}
                  to={item.href}
                  className={`${
                    isActive
                      ? 'bg-primary text-white'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  } group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors`}
                >
                  <i className={`${item.icon} mr-3 flex-shrink-0 h-5 w-5`} />
                  {item.name}
                </NavLink>
              )
            })}
          </nav>
        </div>
        
        {/* User Info */}
        <div className="flex-shrink-0 flex border-t border-gray-200 p-4">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
                <span className="text-white text-sm font-medium">
                  {user?.name?.charAt(0) || 'U'}
                </span>
              </div>
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-700">{user?.name || 'User'}</p>
              <p className="text-xs text-gray-500">{user?.role || 'Student'}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Sidebar
