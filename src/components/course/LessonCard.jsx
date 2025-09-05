import { useState } from 'react'
import { courseApi } from '../../api/courseApi'
import { useToast } from '../common/Toast'

function LessonCard({ 
  lesson, 
  courseId, 
  isCompleted = false, 
  onComplete = null 
}) {
  const { showSuccess, showError } = useToast()
  const [loading, setLoading] = useState(false)
  const [completed, setCompleted] = useState(isCompleted)

  const handleMarkComplete = async () => {
    if (completed) return

    setLoading(true)
    try {
      await courseApi.markLessonComplete(courseId, lesson.id)
      setCompleted(true)
      showSuccess('Lesson marked as complete!')
      if (onComplete) onComplete(lesson.id)
    } catch (error) {
      showError('Failed to mark lesson as complete')
    } finally {
      setLoading(false)
    }
  }

  const getLessonIcon = (type) => {
    switch (type) {
      case 'video':
        return 'fas fa-play-circle text-red-500'
      case 'text':
        return 'fas fa-file-alt text-blue-500'
      case 'quiz':
        return 'fas fa-question-circle text-yellow-500'
      case 'assignment':
        return 'fas fa-tasks text-green-500'
      default:
        return 'fas fa-file text-gray-500'
    }
  }

  const getDuration = (duration) => {
    if (!duration) return null
    const minutes = Math.floor(duration / 60)
    const seconds = duration % 60
    return `${minutes}:${seconds.toString().padStart(2, '0')}`
  }

  return (
    <div className={`border rounded-xl p-4 transition-colors ${
      completed 
        ? 'bg-green-50 border-green-200' 
        : 'bg-white border-gray-200 hover:border-gray-300'
    }`}>
      <div className="flex items-start space-x-3">
        {/* Lesson Icon */}
        <div className="flex-shrink-0">
          <i className={`${getLessonIcon(lesson.type)} text-xl`} />
        </div>

        {/* Lesson Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h4 className="text-sm font-medium text-gray-900">
                {lesson.title}
              </h4>
              {lesson.description && (
                <p className="text-sm text-gray-600 mt-1">
                  {lesson.description}
                </p>
              )}
              
              {/* Lesson Meta */}
              <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                {lesson.duration && (
                  <span className="flex items-center">
                    <i className="fas fa-clock mr-1" />
                    {getDuration(lesson.duration)}
                  </span>
                )}
                {lesson.type && (
                  <span className="capitalize">{lesson.type}</span>
                )}
              </div>
            </div>

            {/* Complete Button */}
            <div className="flex-shrink-0 ml-4">
              {completed ? (
                <div className="flex items-center text-green-600">
                  <i className="fas fa-check-circle mr-1" />
                  <span className="text-sm font-medium">Complete</span>
                </div>
              ) : (
                <button
                  onClick={handleMarkComplete}
                  disabled={loading}
                  className="btn-secondary text-sm disabled:opacity-50"
                >
                  {loading ? 'Marking...' : 'Mark Complete'}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LessonCard
