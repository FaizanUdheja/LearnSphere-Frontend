import { useState, useEffect } from 'react'
import { useAuth } from '../../context/AuthContext'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts'
import Loader from '../../components/common/Loader'

function Analytics() {
  const { user } = useAuth()
  const [loading, setLoading] = useState(true)
  const [timeRange, setTimeRange] = useState('30d')
  const [analytics, setAnalytics] = useState({
    courseProgress: [],
    quizScores: [],
    studyTime: [],
    achievements: []
  })

  useEffect(() => {
    fetchAnalytics()
  }, [timeRange])

  const fetchAnalytics = async () => {
    try {
      setLoading(true)
      // Mock data for demo
      setAnalytics({
        courseProgress: [
          { name: 'Week 1', progress: 20 },
          { name: 'Week 2', progress: 35 },
          { name: 'Week 3', progress: 50 },
          { name: 'Week 4', progress: 65 },
          { name: 'Week 5', progress: 80 },
          { name: 'Week 6', progress: 90 },
          { name: 'Week 7', progress: 95 },
          { name: 'Week 8', progress: 100 }
        ],
        quizScores: [
          { name: 'Quiz 1', score: 85 },
          { name: 'Quiz 2', score: 92 },
          { name: 'Quiz 3', score: 78 },
          { name: 'Quiz 4', score: 88 },
          { name: 'Quiz 5', score: 95 },
          { name: 'Quiz 6', score: 90 }
        ],
        studyTime: [
          { name: 'Mon', hours: 2.5 },
          { name: 'Tue', hours: 3.2 },
          { name: 'Wed', hours: 1.8 },
          { name: 'Thu', hours: 4.1 },
          { name: 'Fri', hours: 2.9 },
          { name: 'Sat', hours: 5.2 },
          { name: 'Sun', hours: 3.7 }
        ],
        achievements: [
          { name: 'Course Completion', value: 8, color: '#4f46e5' },
          { name: 'Quiz Master', value: 12, color: '#22c55e' },
          { name: 'Study Streak', value: 15, color: '#f59e0b' },
          { name: 'Perfect Scores', value: 5, color: '#ef4444' }
        ]
      })
    } catch (error) {
      console.error('Error fetching analytics:', error)
    } finally {
      setLoading(false)
    }
  }

  const COLORS = ['#4f46e5', '#22c55e', '#f59e0b', '#ef4444', '#8b5cf6']

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader size="lg" text="Loading analytics..." />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="card">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Learning Analytics</h1>
            <p className="text-gray-600 mt-1">Track your progress and performance</p>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-500">Time Range:</span>
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="text-sm border border-gray-300 rounded-md px-2 py-1"
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
              <option value="1y">Last year</option>
            </select>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-blue-100 text-blue-600">
              <i className="fas fa-book text-xl" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Courses Completed</p>
              <p className="text-2xl font-bold text-gray-900">8</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-green-100 text-green-600">
              <i className="fas fa-star text-xl" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Average Score</p>
              <p className="text-2xl font-bold text-gray-900">88%</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-yellow-100 text-yellow-600">
              <i className="fas fa-clock text-xl" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Study Hours</p>
              <p className="text-2xl font-bold text-gray-900">127</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-purple-100 text-purple-600">
              <i className="fas fa-trophy text-xl" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Achievements</p>
              <p className="text-2xl font-bold text-gray-900">15</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Course Progress Chart */}
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Course Progress Over Time</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={analytics.courseProgress}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="progress" 
                  stroke="#4f46e5" 
                  strokeWidth={2}
                  dot={{ fill: '#4f46e5', strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quiz Scores Chart */}
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quiz Performance</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics.quizScores}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Bar dataKey="score" fill="#22c55e" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Study Time Chart */}
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Weekly Study Time</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics.studyTime}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="hours" fill="#f59e0b" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Achievements Distribution */}
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Achievements Breakdown</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={analytics.achievements}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {analytics.achievements.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Learning Insights */}
      <div className="card">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Learning Insights</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="p-4 bg-blue-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <i className="fas fa-trending-up text-blue-600 text-xl" />
              <div>
                <h3 className="font-medium text-gray-900">Consistent Progress</h3>
                <p className="text-sm text-gray-600">Your learning curve shows steady improvement</p>
              </div>
            </div>
          </div>

          <div className="p-4 bg-green-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <i className="fas fa-clock text-green-600 text-xl" />
              <div>
                <h3 className="font-medium text-gray-900">Peak Study Time</h3>
                <p className="text-sm text-gray-600">You're most productive on weekends</p>
              </div>
            </div>
          </div>

          <div className="p-4 bg-yellow-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <i className="fas fa-star text-yellow-600 text-xl" />
              <div>
                <h3 className="font-medium text-gray-900">Strong Performance</h3>
                <p className="text-sm text-gray-600">Above average quiz scores across all topics</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <div className="card">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Recommendations</h2>
        <div className="space-y-4">
          <div className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
            <i className="fas fa-lightbulb text-yellow-500 text-lg mt-1" />
            <div>
              <h3 className="font-medium text-gray-900">Focus on Weak Areas</h3>
              <p className="text-sm text-gray-600">
                Consider reviewing JavaScript fundamentals to improve your quiz scores in that area.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
            <i className="fas fa-calendar text-blue-500 text-lg mt-1" />
            <div>
              <h3 className="font-medium text-gray-900">Maintain Study Schedule</h3>
              <p className="text-sm text-gray-600">
                Your weekend study sessions are highly effective. Try to maintain this routine.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
            <i className="fas fa-trophy text-purple-500 text-lg mt-1" />
            <div>
              <h3 className="font-medium text-gray-900">New Challenges</h3>
              <p className="text-sm text-gray-600">
                You're ready for more advanced courses. Check out our intermediate level offerings.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Analytics
