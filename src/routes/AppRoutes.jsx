import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Layout from '../components/layout/Layout'
import ProtectedRoute from '../components/layout/ProtectedRoute'

// Auth Pages
import Login from '../pages/Auth/Login'
import Register from '../pages/Auth/Register'

// Dashboard Pages
import AdminDashboard from '../pages/Dashboard/AdminDashboard'
import InstructorDashboard from '../pages/Dashboard/InstructorDashboard'
import StudentDashboard from '../pages/Dashboard/StudentDashboard'

// Course Pages
import CourseList from '../pages/Courses/CourseList'
import CourseDetail from '../pages/Courses/CourseDetail'
import CreateCourse from '../pages/Courses/CreateCourse'

// Quiz Pages
import QuizList from '../pages/Quiz/QuizList'
import QuizAttempt from '../pages/Quiz/QuizAttempt'

// Other Pages
import ProfilePage from '../pages/Profile/ProfilePage'
import Chat from '../pages/Collaboration/Chat'
import Forum from '../pages/Collaboration/Forum'
import Analytics from '../pages/Analytics/Analytics'
import Checkout from '../pages/Checkout/Checkout'

function AppRoutes() {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={!user ? <Login /> : <Navigate to="/dashboard" replace />} />
      <Route path="/register" element={!user ? <Register /> : <Navigate to="/dashboard" replace />} />
      
      {/* Protected Routes */}
      <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        
        {/* Dashboard Routes */}
        <Route path="dashboard" element={
          user?.role === 'ADMIN' ? <AdminDashboard /> :
          user?.role === 'INSTRUCTOR' ? <InstructorDashboard /> :
          <StudentDashboard />
        } />
        
        {/* Course Routes */}
        <Route path="courses" element={<CourseList />} />
        <Route path="courses/create" element={<CreateCourse />} />
        <Route path="courses/:id" element={<CourseDetail />} />
        
        {/* Quiz Routes */}
        <Route path="quizzes" element={<QuizList />} />
        <Route path="quiz/:id" element={<QuizAttempt />} />
        
        {/* Other Routes */}
        <Route path="profile" element={<ProfilePage />} />
        <Route path="chat" element={<Chat />} />
        <Route path="forum" element={<Forum />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="checkout" element={<Checkout />} />
      </Route>
      
      {/* Catch all route */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default AppRoutes
