import { createContext, useContext, useReducer, useEffect } from 'react'
import { authApi } from '../api/authApi'
import { getToken, setToken, clearToken, getRole, setRole, clearRole } from '../utils/authHelpers'

const AuthContext = createContext()

const initialState = {
  user: null,
  loading: true,
  error: null
}

function authReducer(state, action) {
  switch (action.type) {
    case 'LOGIN_START':
      return { ...state, loading: true, error: null }
    case 'LOGIN_SUCCESS':
      return { ...state, user: action.payload, loading: false, error: null }
    case 'LOGIN_FAILURE':
      return { ...state, user: null, loading: false, error: action.payload }
    case 'LOGOUT':
      return { ...state, user: null, loading: false, error: null }
    case 'SET_LOADING':
      return { ...state, loading: action.payload }
    default:
      return state
  }
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState)

  useEffect(() => {
    const initAuth = async () => {
      const token = getToken()
      const role = getRole()
      
      if (token && role) {
        try {
          // Verify token with backend
          const response = await authApi.verifyToken()
          dispatch({
            type: 'LOGIN_SUCCESS',
            payload: { ...response.data, role }
          })
        } catch (error) {
          // Token invalid, clear storage
          clearToken()
          clearRole()
          dispatch({ type: 'LOGOUT' })
        }
      } else {
        dispatch({ type: 'SET_LOADING', payload: false })
      }
    }

    initAuth()
  }, [])

  const login = async (credentials) => {
    dispatch({ type: 'LOGIN_START' })
    try {
      const response = await authApi.login(credentials)
      const { token, user, role } = response.data
      
      setToken(token)
      setRole(role)
      
      dispatch({
        type: 'LOGIN_SUCCESS',
        payload: { ...user, role }
      })
      
      return { success: true }
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Login failed'
      dispatch({
        type: 'LOGIN_FAILURE',
        payload: errorMessage
      })
      return { success: false, error: errorMessage }
    }
  }

  const register = async (userData) => {
    dispatch({ type: 'LOGIN_START' })
    try {
      const response = await authApi.register(userData)
      const { token, user, role } = response.data
      
      setToken(token)
      setRole(role)
      
      dispatch({
        type: 'LOGIN_SUCCESS',
        payload: { ...user, role }
      })
      
      return { success: true }
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Registration failed'
      dispatch({
        type: 'LOGIN_FAILURE',
        payload: errorMessage
      })
      return { success: false, error: errorMessage }
    }
  }

  const logout = () => {
    clearToken()
    clearRole()
    dispatch({ type: 'LOGOUT' })
  }

  const value = {
    ...state,
    login,
    register,
    logout
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
