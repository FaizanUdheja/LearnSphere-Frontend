// Token management
export const getToken = () => localStorage.getItem('ls_token')
export const setToken = (token) => {
  if (token) {
    localStorage.setItem('ls_token', token)
  } else {
    localStorage.removeItem('ls_token')
  }
}
export const clearToken = () => localStorage.removeItem('ls_token')

// Role management
export const getRole = () => localStorage.getItem('ls_role')
export const setRole = (role) => {
  if (role) {
    localStorage.setItem('ls_role', role)
  } else {
    localStorage.removeItem('ls_role')
  }
}
export const clearRole = () => localStorage.removeItem('ls_role')

// User data management
export const getUser = () => {
  const userStr = localStorage.getItem('ls_user')
  return userStr ? JSON.parse(userStr) : null
}
export const setUser = (user) => {
  if (user) {
    localStorage.setItem('ls_user', JSON.stringify(user))
  } else {
    localStorage.removeItem('ls_user')
  }
}
export const clearUser = () => localStorage.removeItem('ls_user')

// Auth state helpers
export const isAuthenticated = () => {
  const token = getToken()
  const role = getRole()
  return !!(token && role)
}

export const hasRole = (requiredRoles) => {
  const userRole = getRole()
  if (Array.isArray(requiredRoles)) {
    return requiredRoles.includes(userRole)
  }
  return userRole === requiredRoles
}

export const isAdmin = () => hasRole('ADMIN')
export const isInstructor = () => hasRole('INSTRUCTOR')
export const isStudent = () => hasRole('STUDENT')

// Clear all auth data
export const clearAuth = () => {
  clearToken()
  clearRole()
  clearUser()
}

// Format role for display
export const formatRole = (role) => {
  const roleMap = {
    ADMIN: 'Administrator',
    INSTRUCTOR: 'Instructor',
    STUDENT: 'Student'
  }
  return roleMap[role] || role
}
