import { useState, useEffect } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { quizApi } from '../../api/quizApi'
import QuizCard from '../../components/quiz/QuizCard'
import Loader from '../../components/common/Loader'

function QuizList() {
  const [searchParams] = useSearchParams()
  const courseId = searchParams.get('courseId')
  const [quizzes, setQuizzes] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchQuizzes()
  }, [courseId])

  const fetchQuizzes = async () => {
    try {
      setLoading(true)
      const response = await quizApi.getQuizzes(courseId)
      setQuizzes(response.data || [])
    } catch (error) {
      console.error('Error fetching quizzes:', error)
      // Mock data for demo
      setQuizzes([
        {
          id: 1,
          title: 'React Fundamentals Quiz',
          description: 'Test your knowledge of React basics',
          questionCount: 10,
          timeLimit: 30,
          difficulty: 'Easy',
          maxAttempts: 3,
          attemptsCount: 1,
          bestScore: 80,
          isPassed: false
        },
        {
          id: 2,
          title: 'JavaScript ES6 Quiz',
          description: 'Advanced JavaScript concepts and ES6 features',
          questionCount: 15,
          timeLimit: 45,
          difficulty: 'Medium',
          maxAttempts: 2,
          attemptsCount: 0,
          bestScore: 0,
          isPassed: false
        },
        {
          id: 3,
          title: 'CSS Grid and Flexbox',
          description: 'Modern CSS layout techniques',
          questionCount: 12,
          timeLimit: 25,
          difficulty: 'Easy',
          maxAttempts: 5,
          attemptsCount: 3,
          bestScore: 95,
          isPassed: true
        }
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Quizzes</h1>
          <p className="mt-1 text-sm text-gray-500">
            Test your knowledge and track your progress
          </p>
        </div>
        {courseId && (
          <Link to={`/courses/${courseId}`} className="btn-secondary">
            <i className="fas fa-arrow-left mr-2" />
            Back to Course
          </Link>
        )}
      </div>

      {/* Quiz Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-blue-100 text-blue-600">
              <i className="fas fa-question-circle text-xl" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Quizzes</p>
              <p className="text-2xl font-bold text-gray-900">{quizzes.length}</p>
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
              <p className="text-2xl font-bold text-gray-900">
                {quizzes.filter(q => q.isPassed).length}
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-yellow-100 text-yellow-600">
              <i className="fas fa-clock text-xl" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">In Progress</p>
              <p className="text-2xl font-bold text-gray-900">
                {quizzes.filter(q => q.attemptsCount > 0 && !q.isPassed).length}
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-purple-100 text-purple-600">
              <i className="fas fa-star text-xl" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Average Score</p>
              <p className="text-2xl font-bold text-gray-900">
                {quizzes.length > 0 
                  ? Math.round(quizzes.reduce((acc, q) => acc + q.bestScore, 0) / quizzes.length)
                  : 0}%
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Quiz List */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900">
            {loading ? 'Loading...' : 'Available Quizzes'}
          </h2>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-500">Filter:</span>
            <select className="text-sm border border-gray-300 rounded-md px-2 py-1">
              <option value="all">All Quizzes</option>
              <option value="not-attempted">Not Attempted</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader size="lg" text="Loading quizzes..." />
          </div>
        ) : quizzes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {quizzes.map(quiz => (
              <QuizCard key={quiz.id} quiz={quiz} courseId={courseId} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <i className="fas fa-question-circle text-4xl text-gray-300 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No quizzes available</h3>
            <p className="text-gray-500">
              {courseId 
                ? 'This course doesn\'t have any quizzes yet.' 
                : 'No quizzes found. Try selecting a course first.'
              }
            </p>
          </div>
        )}
      </div>

      {/* Study Tips */}
      <div className="card">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Study Tips</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-start space-x-3">
            <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
              <i className="fas fa-lightbulb text-sm" />
            </div>
            <div>
              <h3 className="font-medium text-gray-900">Read Carefully</h3>
              <p className="text-sm text-gray-600">Take your time to understand each question before answering.</p>
            </div>
          </div>
          
          <div className="flex items-start space-x-3">
            <div className="p-2 bg-green-100 text-green-600 rounded-lg">
              <i className="fas fa-clock text-sm" />
            </div>
            <div>
              <h3 className="font-medium text-gray-900">Manage Time</h3>
              <p className="text-sm text-gray-600">Keep an eye on the timer and pace yourself accordingly.</p>
            </div>
          </div>
          
          <div className="flex items-start space-x-3">
            <div className="p-2 bg-yellow-100 text-yellow-600 rounded-lg">
              <i className="fas fa-redo text-sm" />
            </div>
            <div>
              <h3 className="font-medium text-gray-900">Review Answers</h3>
              <p className="text-sm text-gray-600">Double-check your answers before submitting the quiz.</p>
            </div>
          </div>
          
          <div className="flex items-start space-x-3">
            <div className="p-2 bg-purple-100 text-purple-600 rounded-lg">
              <i className="fas fa-book text-sm" />
            </div>
            <div>
              <h3 className="font-medium text-gray-900">Study Materials</h3>
              <p className="text-sm text-gray-600">Review course materials before attempting quizzes.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default QuizList
