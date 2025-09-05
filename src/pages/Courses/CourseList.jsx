import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { courseApi } from '../../api/courseApi'
import CourseCard from '../../components/course/CourseCard'
import Loader from '../../components/common/Loader'

function CourseList() {
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    level: '',
    price: 'all'
  })

  useEffect(() => {
    fetchCourses()
  }, [filters])

  const fetchCourses = async () => {
    try {
      setLoading(true)
      const response = await courseApi.getCourses(filters)
      setCourses(response.data || [])
    } catch (error) {
      console.error('Error fetching courses:', error)
      // Mock data for demo
      setCourses([
        {
          id: 1,
          title: 'React Fundamentals',
          description: 'Learn React from scratch with hands-on projects',
          price: 49,
          instructor: { name: 'John Doe' },
          duration: '8 hours',
          level: 'Beginner',
          rating: 4.8,
          studentsCount: 1250,
          thumbnail: null
        },
        {
          id: 2,
          title: 'Advanced JavaScript',
          description: 'Master advanced JavaScript concepts and patterns',
          price: 79,
          instructor: { name: 'Jane Smith' },
          duration: '12 hours',
          level: 'Advanced',
          rating: 4.9,
          studentsCount: 890,
          thumbnail: null
        },
        {
          id: 3,
          title: 'Python for Data Science',
          description: 'Complete guide to Python for data analysis',
          price: 0,
          instructor: { name: 'Mike Johnson' },
          duration: '15 hours',
          level: 'Intermediate',
          rating: 4.7,
          studentsCount: 2100,
          thumbnail: null
        }
      ])
    } finally {
      setLoading(false)
    }
  }

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }))
  }

  const categories = ['Web Development', 'Data Science', 'Mobile Development', 'Design', 'Business']
  const levels = ['Beginner', 'Intermediate', 'Advanced']
  const priceRanges = [
    { value: 'all', label: 'All Prices' },
    { value: 'free', label: 'Free' },
    { value: 'paid', label: 'Paid' }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Courses</h1>
          <p className="mt-1 text-sm text-gray-500">
            Discover and enroll in courses to advance your skills
          </p>
        </div>
        <Link to="/courses/create" className="mt-4 sm:mt-0 btn-primary">
          <i className="fas fa-plus mr-2" />
          Create Course
        </Link>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Search
            </label>
            <input
              type="text"
              placeholder="Search courses..."
              value={filters.search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
              className="input-field"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Category
            </label>
            <select
              value={filters.category}
              onChange={(e) => handleFilterChange('category', e.target.value)}
              className="input-field"
            >
              <option value="">All Categories</option>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Level
            </label>
            <select
              value={filters.level}
              onChange={(e) => handleFilterChange('level', e.target.value)}
              className="input-field"
            >
              <option value="">All Levels</option>
              {levels.map(level => (
                <option key={level} value={level}>{level}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Price
            </label>
            <select
              value={filters.price}
              onChange={(e) => handleFilterChange('price', e.target.value)}
              className="input-field"
            >
              {priceRanges.map(range => (
                <option key={range.value} value={range.value}>{range.label}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900">
            {loading ? 'Loading...' : `${courses.length} courses found`}
          </h2>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-500">Sort by:</span>
            <select className="text-sm border border-gray-300 rounded-md px-2 py-1">
              <option value="newest">Newest</option>
              <option value="popular">Most Popular</option>
              <option value="rating">Highest Rated</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader size="lg" text="Loading courses..." />
          </div>
        ) : courses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map(course => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <i className="fas fa-search text-4xl text-gray-300 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No courses found</h3>
            <p className="text-gray-500 mb-4">Try adjusting your search criteria</p>
            <button
              onClick={() => setFilters({ search: '', category: '', level: '', price: 'all' })}
              className="btn-secondary"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default CourseList
