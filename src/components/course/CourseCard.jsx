import { Link } from 'react-router-dom'
import ProgressBar from '../common/ProgressBar'

function CourseCard({ course, showProgress = false, progress = 0 }) {
  const {
    id,
    title,
    description,
    price,
    instructor,
    duration,
    level,
    rating,
    studentsCount,
    thumbnail
  } = course

  return (
    <div className="card hover:shadow-lg transition-shadow duration-200">
      {/* Course Thumbnail */}
      <div className="relative mb-4">
        <div className="aspect-w-16 aspect-h-9 bg-gray-200 rounded-lg overflow-hidden">
          {thumbnail ? (
            <img
              src={thumbnail}
              alt={title}
              className="w-full h-48 object-cover"
            />
          ) : (
            <div className="w-full h-48 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
              <i className="fas fa-book text-4xl text-primary/60" />
            </div>
          )}
        </div>
        
        {/* Price Badge */}
        <div className="absolute top-2 right-2">
          <span className="bg-white px-2 py-1 rounded-full text-sm font-semibold text-primary">
            {price === 0 ? 'Free' : `$${price}`}
          </span>
        </div>
      </div>

      {/* Course Info */}
      <div className="space-y-3">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">
            {title}
          </h3>
          <p className="text-sm text-gray-600 line-clamp-2 mt-1">
            {description}
          </p>
        </div>

        {/* Course Meta */}
        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center space-x-4">
            {instructor && (
              <span className="flex items-center">
                <i className="fas fa-user mr-1" />
                {instructor.name}
              </span>
            )}
            {duration && (
              <span className="flex items-center">
                <i className="fas fa-clock mr-1" />
                {duration}
              </span>
            )}
          </div>
          {level && (
            <span className="px-2 py-1 bg-gray-100 rounded-full text-xs">
              {level}
            </span>
          )}
        </div>

        {/* Rating and Students */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <i
                  key={i}
                  className={`fas fa-star text-sm ${
                    i < Math.floor(rating || 0) ? 'text-yellow-400' : 'text-gray-300'
                  }`}
                />
              ))}
              <span className="ml-1 text-sm text-gray-600">
                {rating ? rating.toFixed(1) : '0.0'}
              </span>
            </div>
          </div>
          <span className="text-sm text-gray-500">
            {studentsCount || 0} students
          </span>
        </div>

        {/* Progress Bar */}
        {showProgress && (
          <div className="pt-2">
            <ProgressBar
              progress={progress}
              size="sm"
              label="Progress"
            />
          </div>
        )}

        {/* Action Button */}
        <div className="pt-2">
          <Link
            to={`/courses/${id}`}
            className="w-full btn-primary text-center block"
          >
            {showProgress ? 'Continue Learning' : 'View Course'}
          </Link>
        </div>
      </div>
    </div>
  )
}

export default CourseCard
