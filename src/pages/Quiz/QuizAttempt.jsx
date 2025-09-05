import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { quizApi } from '../../api/quizApi'
import { useToast } from '../../components/common/Toast'
import Loader from '../../components/common/Loader'

function QuizAttempt() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { showSuccess, showError } = useToast()
  const [quiz, setQuiz] = useState(null)
  const [questions, setQuestions] = useState([])
  const [answers, setAnswers] = useState({})
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [timeLeft, setTimeLeft] = useState(0)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [score, setScore] = useState(null)

  useEffect(() => {
    fetchQuiz()
  }, [id])

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
      return () => clearTimeout(timer)
    } else if (timeLeft === 0 && !submitted) {
      handleSubmit()
    }
  }, [timeLeft])

  const fetchQuiz = async () => {
    try {
      setLoading(true)
      const response = await quizApi.getQuiz(id)
      const quizData = response.data
      setQuiz(quizData)
      setQuestions(quizData.questions || [])
      setTimeLeft(quizData.timeLimit * 60) // Convert minutes to seconds
    } catch (error) {
      console.error('Error fetching quiz:', error)
      // Mock data for demo
      setQuiz({
        id: parseInt(id),
        title: 'React Fundamentals Quiz',
        description: 'Test your knowledge of React basics',
        timeLimit: 30,
        questionCount: 5
      })
      setQuestions([
        {
          id: 1,
          type: 'MCQ',
          question: 'What is React?',
          options: ['A library for building user interfaces', 'A database', 'A programming language', 'A framework'],
          correctAnswer: 0
        },
        {
          id: 2,
          type: 'TF',
          question: 'React uses a virtual DOM.',
          options: ['True', 'False'],
          correctAnswer: 0
        },
        {
          id: 3,
          type: 'MCQ',
          question: 'Which hook is used to manage state in functional components?',
          options: ['useEffect', 'useState', 'useContext', 'useReducer'],
          correctAnswer: 1
        },
        {
          id: 4,
          type: 'SA',
          question: 'What does JSX stand for?',
          correctAnswer: 'JavaScript XML'
        },
        {
          id: 5,
          type: 'MCQ',
          question: 'What is the correct way to create a component in React?',
          options: ['function MyComponent() {}', 'class MyComponent {}', 'const MyComponent = () => {}', 'All of the above'],
          correctAnswer: 3
        }
      ])
      setTimeLeft(30 * 60)
    } finally {
      setLoading(false)
    }
  }

  const handleAnswerChange = (questionId, answer) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }))
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const handleSubmit = async () => {
    if (submitted) return

    setSubmitting(true)
    try {
      const response = await quizApi.submitQuiz(id, answers)
      setScore(response.data)
      setSubmitted(true)
      showSuccess('Quiz submitted successfully!')
    } catch (error) {
      showError('Failed to submit quiz')
    } finally {
      setSubmitting(false)
    }
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const getQuestionTypeIcon = (type) => {
    switch (type) {
      case 'MCQ':
        return 'fas fa-list-ul text-blue-500'
      case 'TF':
        return 'fas fa-toggle-on text-green-500'
      case 'SA':
        return 'fas fa-edit text-purple-500'
      default:
        return 'fas fa-question text-gray-500'
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader size="lg" text="Loading quiz..." />
      </div>
    )
  }

  if (!quiz) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Quiz not found</h2>
        <button onClick={() => navigate('/quizzes')} className="btn-primary">
          Back to Quizzes
        </button>
      </div>
    )
  }

  if (submitted && score) {
    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="card text-center">
          <div className="mb-6">
            <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full text-4xl font-bold ${
              score.percentage >= 70 ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
            }`}>
              {score.percentage}%
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mt-4">
              {score.percentage >= 70 ? 'Congratulations!' : 'Keep Learning!'}
            </h2>
            <p className="text-gray-600 mt-2">
              You scored {score.correctAnswers} out of {score.totalQuestions} questions correctly.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm text-gray-600">Correct Answers</p>
              <p className="text-2xl font-bold text-green-600">{score.correctAnswers}</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm text-gray-600">Incorrect Answers</p>
              <p className="text-2xl font-bold text-red-600">{score.incorrectAnswers}</p>
            </div>
          </div>

          <div className="flex justify-center space-x-4">
            <button
              onClick={() => navigate('/quizzes')}
              className="btn-secondary"
            >
              Back to Quizzes
            </button>
            <button
              onClick={() => window.location.reload()}
              className="btn-primary"
            >
              Retake Quiz
            </button>
          </div>
        </div>
      </div>
    )
  }

  const currentQ = questions[currentQuestion]

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Quiz Header */}
      <div className="card">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{quiz.title}</h1>
            <p className="text-gray-600 mt-1">{quiz.description}</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-primary">
              {formatTime(timeLeft)}
            </div>
            <div className="text-sm text-gray-500">Time Remaining</div>
          </div>
        </div>
      </div>

      {/* Progress */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-medium text-gray-700">
            Question {currentQuestion + 1} of {questions.length}
          </span>
          <span className="text-sm text-gray-500">
            {Object.keys(answers).length} answered
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Question */}
      <div className="card">
        <div className="flex items-start space-x-4 mb-6">
          <div className="flex-shrink-0">
            <i className={`${getQuestionTypeIcon(currentQ?.type)} text-2xl`} />
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              {currentQ?.question}
            </h2>

            {/* Answer Options */}
            <div className="space-y-3">
              {currentQ?.type === 'MCQ' && currentQ.options?.map((option, index) => (
                <label key={index} className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:border-primary hover:bg-primary/5 cursor-pointer">
                  <input
                    type="radio"
                    name={`question_${currentQ.id}`}
                    value={index}
                    checked={answers[currentQ.id] === index}
                    onChange={() => handleAnswerChange(currentQ.id, index)}
                    className="text-primary focus:ring-primary"
                  />
                  <span className="text-gray-700">{option}</span>
                </label>
              ))}

              {currentQ?.type === 'TF' && currentQ.options?.map((option, index) => (
                <label key={index} className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:border-primary hover:bg-primary/5 cursor-pointer">
                  <input
                    type="radio"
                    name={`question_${currentQ.id}`}
                    value={index}
                    checked={answers[currentQ.id] === index}
                    onChange={() => handleAnswerChange(currentQ.id, index)}
                    className="text-primary focus:ring-primary"
                  />
                  <span className="text-gray-700">{option}</span>
                </label>
              ))}

              {currentQ?.type === 'SA' && (
                <textarea
                  value={answers[currentQ.id] || ''}
                  onChange={(e) => handleAnswerChange(currentQ.id, e.target.value)}
                  className="w-full input-field"
                  rows={4}
                  placeholder="Enter your answer here..."
                />
              )}
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between">
          <button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <i className="fas fa-arrow-left mr-2" />
            Previous
          </button>

          <div className="flex space-x-2">
            {currentQuestion === questions.length - 1 ? (
              <button
                onClick={handleSubmit}
                disabled={submitting}
                className="btn-primary"
              >
                {submitting ? (
                  <>
                    <Loader size="sm" text="" />
                    <span className="ml-2">Submitting...</span>
                  </>
                ) : (
                  'Submit Quiz'
                )}
              </button>
            ) : (
              <button
                onClick={handleNext}
                className="btn-primary"
              >
                Next
                <i className="fas fa-arrow-right ml-2" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Question Navigation */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Question Navigation</h3>
        <div className="grid grid-cols-5 md:grid-cols-10 gap-2">
          {questions.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentQuestion(index)}
              className={`p-2 rounded-lg text-sm font-medium ${
                index === currentQuestion
                  ? 'bg-primary text-white'
                  : answers[index] !== undefined
                  ? 'bg-green-100 text-green-700'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {index + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default QuizAttempt
