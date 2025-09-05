import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { courseApi } from '../../api/courseApi'
import { useToast } from '../../components/common/Toast'
import Loader from '../../components/common/Loader'

function CreateCourse() {
  const navigate = useNavigate()
  const { showSuccess, showError } = useToast()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: 0,
    level: 'Beginner',
    category: 'Web Development',
    duration: '',
    thumbnail: null,
    video: null,
    pdf: null
  })

  const handleChange = (e) => {
    const { name, value, files } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: files ? files[0] : value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const courseData = new FormData()
      courseData.append('title', formData.title)
      courseData.append('description', formData.description)
      courseData.append('price', formData.price)
      courseData.append('level', formData.level)
      courseData.append('category', formData.category)
      courseData.append('duration', formData.duration)
      
      if (formData.thumbnail) {
        courseData.append('thumbnail', formData.thumbnail)
      }
      if (formData.video) {
        courseData.append('video', formData.video)
      }
      if (formData.pdf) {
        courseData.append('pdf', formData.pdf)
      }

      const response = await courseApi.createCourse(courseData)
      showSuccess('Course created successfully!')
      navigate(`/courses/${response.data.id}`)
    } catch (error) {
      showError('Failed to create course')
    } finally {
      setLoading(false)
    }
  }

  const categories = [
    'Web Development',
    'Data Science',
    'Mobile Development',
    'Design',
    'Business',
    'Marketing',
    'Photography',
    'Music'
  ]

  const levels = ['Beginner', 'Intermediate', 'Advanced']

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Create New Course</h1>
        <p className="mt-1 text-sm text-gray-500">
          Share your knowledge and create an engaging learning experience
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Information */}
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
                Course Title *
              </label>
              <input
                type="text"
                id="title"
                name="title"
                required
                value={formData.title}
                onChange={handleChange}
                className="input-field"
                placeholder="Enter course title"
              />
            </div>

            <div className="md:col-span-2">
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                Course Description *
              </label>
              <textarea
                id="description"
                name="description"
                required
                rows={4}
                value={formData.description}
                onChange={handleChange}
                className="input-field"
                placeholder="Describe what students will learn in this course"
              />
            </div>

            <div>
              <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
                Category *
              </label>
              <select
                id="category"
                name="category"
                required
                value={formData.category}
                onChange={handleChange}
                className="input-field"
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="level" className="block text-sm font-medium text-gray-700 mb-1">
                Level *
              </label>
              <select
                id="level"
                name="level"
                required
                value={formData.level}
                onChange={handleChange}
                className="input-field"
              >
                {levels.map(level => (
                  <option key={level} value={level}>{level}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-1">
                Price ($)
              </label>
              <input
                type="number"
                id="price"
                name="price"
                min="0"
                value={formData.price}
                onChange={handleChange}
                className="input-field"
                placeholder="0"
              />
            </div>

            <div>
              <label htmlFor="duration" className="block text-sm font-medium text-gray-700 mb-1">
                Duration (hours)
              </label>
              <input
                type="number"
                id="duration"
                name="duration"
                min="1"
                value={formData.duration}
                onChange={handleChange}
                className="input-field"
                placeholder="8"
              />
            </div>
          </div>
        </div>

        {/* Media Upload */}
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Course Media</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label htmlFor="thumbnail" className="block text-sm font-medium text-gray-700 mb-1">
                Course Thumbnail
              </label>
              <input
                type="file"
                id="thumbnail"
                name="thumbnail"
                accept="image/*"
                onChange={handleChange}
                className="input-field"
              />
              <p className="text-xs text-gray-500 mt-1">Recommended: 1280x720px</p>
            </div>

            <div>
              <label htmlFor="video" className="block text-sm font-medium text-gray-700 mb-1">
                Intro Video
              </label>
              <input
                type="file"
                id="video"
                name="video"
                accept="video/*"
                onChange={handleChange}
                className="input-field"
              />
              <p className="text-xs text-gray-500 mt-1">MP4, MOV, or AVI format</p>
            </div>

            <div>
              <label htmlFor="pdf" className="block text-sm font-medium text-gray-700 mb-1">
                Course Materials (PDF)
              </label>
              <input
                type="file"
                id="pdf"
                name="pdf"
                accept=".pdf"
                onChange={handleChange}
                className="input-field"
              />
              <p className="text-xs text-gray-500 mt-1">Optional course materials</p>
            </div>
          </div>
        </div>

        {/* Course Outline */}
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Course Outline</h2>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-2">
              You can add modules and lessons after creating the course.
            </p>
            <p className="text-sm text-gray-500">
              Go to the course page to organize your content into modules and lessons.
            </p>
          </div>
        </div>

        {/* Submit Buttons */}
        <div className="flex justify-end space-x-4">
          <button
            type="button"
            onClick={() => navigate('/courses')}
            className="btn-secondary"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="btn-primary flex items-center"
          >
            {loading ? (
              <>
                <Loader size="sm" text="" />
                <span className="ml-2">Creating...</span>
              </>
            ) : (
              'Create Course'
            )}
          </button>
        </div>
      </form>
    </div>
  )
}

export default CreateCourse
