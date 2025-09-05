import { Link } from 'react-router-dom'

function QuizCard({ quiz, courseId, showAttemptButton = true }) {
  const {
    id,
    title,
    description,
    questionCount,
    timeLimit,
    difficulty,
    maxAttempts,
    attemptsCount = 0,
    bestScore = 0,
    isPassed = false
  } = quiz

  const getDifficultyColor = (level) => {
    switch (level?.toLowerCase()) {
      case 'easy':
        return 'bg-green-100 text-green-800'
      case 'medium':
        return 'bg-yellow-100 text-yellow-800'
      case 'hard':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusColor = () => {
    if (isPassed) return 'text-green-600'
    if (attemptsCount > 0) return 'text-yellow-600'
    return 'text-gray-600'
  }

  const getStatusText = () => {
    if (isPassed) return 'Passed'
    if (attemptsCount > 0) return `${attemptsCount}/${maxAttempts} attempts`
    return 'Not attempted'
  }

  return (
    <div className="card hover:shadow-lg transition-shadow duration-200">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900">
              {title}
            </h3>
            {description && (
              <p className="text-sm text-gray-600 mt-1">
                {description}
              </p>
            )}
          </div>
          
          {difficulty && (
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(difficulty)}`}>
              {difficulty}
            </span>
          )}
        </div>

        {/* Quiz Stats */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-center text-gray-600">
            <i className="fas fa-question-circle mr-2" />
            <span>{questionCount || 0} questions</span>
          </div>
          
          {timeLimit && (
            <div className="flex items-center text-gray-600">
              <i className="fas fa-clock mr-2" />
              <span>{timeLimit} min</span>
            </div>
          )}
        </div>

        {/* Progress and Status */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Status</span>
            <span className={`font-medium ${getStatusColor()}`}>
              {getStatusText()}
            </span>
          </div>
          
          {bestScore > 0 && (
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Best Score</span>
              <span className="font-medium text-primary">
                {bestScore}%
              </span>
            </div>
          )}
        </div>

        {/* Action Button */}
        {showAttemptButton && (
          <div className="pt-2">
            {isPassed ? (
              <div className="flex space-x-2">
                <Link
                  to={`/quiz/${id}`}
                  className="flex-1 btn-secondary text-center"
                >
                  Review
                </Link>
                {attemptsCount < maxAttempts && (
                  <Link
                    to={`/quiz/${id}`}
                    className="flex-1 btn-primary text-center"
                  >
                    Retake
                  </Link>
                )}
              </div>
            ) : (
              <Link
                to={`/quiz/${id}`}
                className="w-full btn-primary text-center"
              >
                {attemptsCount > 0 ? 'Continue' : 'Start Quiz'}
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default QuizCard
