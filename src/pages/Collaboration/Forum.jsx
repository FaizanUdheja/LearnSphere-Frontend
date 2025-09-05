import { useState, useEffect } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../components/common/Toast'
import Loader from '../../components/common/Loader'

function Forum() {
  const { user } = useAuth()
  const { showSuccess, showError } = useToast()
  const [threads, setThreads] = useState([])
  const [loading, setLoading] = useState(true)
  const [showNewThread, setShowNewThread] = useState(false)
  const [newThread, setNewThread] = useState({
    title: '',
    content: '',
    category: 'General'
  })
  const [selectedThread, setSelectedThread] = useState(null)
  const [replies, setReplies] = useState([])
  const [newReply, setNewReply] = useState('')

  useEffect(() => {
    fetchThreads()
  }, [])

  const fetchThreads = async () => {
    try {
      setLoading(true)
      // Mock data for demo
      setThreads([
        {
          id: 1,
          title: 'How to structure React components effectively?',
          content: 'I\'m working on a large React application and struggling with component organization. What are some best practices for structuring components?',
          author: { name: 'John Doe', avatar: null },
          category: 'React',
          replies: 8,
          views: 156,
          createdAt: '2024-01-15T10:30:00Z',
          lastReply: '2024-01-15T14:20:00Z'
        },
        {
          id: 2,
          title: 'Best resources for learning JavaScript ES6+',
          content: 'Can anyone recommend good resources for learning modern JavaScript features? I\'m particularly interested in async/await and modules.',
          author: { name: 'Jane Smith', avatar: null },
          category: 'JavaScript',
          replies: 12,
          views: 234,
          createdAt: '2024-01-14T16:45:00Z',
          lastReply: '2024-01-15T09:15:00Z'
        },
        {
          id: 3,
          title: 'CSS Grid vs Flexbox - When to use which?',
          content: 'I understand both CSS Grid and Flexbox, but I\'m not sure when to use one over the other. Any guidelines?',
          author: { name: 'Mike Johnson', avatar: null },
          category: 'CSS',
          replies: 15,
          views: 189,
          createdAt: '2024-01-13T11:20:00Z',
          lastReply: '2024-01-14T18:30:00Z'
        }
      ])
    } catch (error) {
      console.error('Error fetching threads:', error)
      showError('Failed to load forum threads')
    } finally {
      setLoading(false)
    }
  }

  const fetchReplies = async (threadId) => {
    try {
      // Mock replies data
      setReplies([
        {
          id: 1,
          content: 'I recommend using a folder structure based on features rather than file types. Group related components together.',
          author: { name: 'Sarah Wilson', avatar: null },
          createdAt: '2024-01-15T11:15:00Z',
          isInstructor: true
        },
        {
          id: 2,
          content: 'Also consider using custom hooks to share logic between components. This helps keep components clean and reusable.',
          author: { name: 'Alex Chen', avatar: null },
          createdAt: '2024-01-15T12:30:00Z',
          isInstructor: false
        }
      ])
    } catch (error) {
      console.error('Error fetching replies:', error)
    }
  }

  const handleCreateThread = async (e) => {
    e.preventDefault()
    try {
      const thread = {
        id: Date.now(),
        title: newThread.title,
        content: newThread.content,
        author: { name: user?.name, avatar: user?.avatar },
        category: newThread.category,
        replies: 0,
        views: 0,
        createdAt: new Date().toISOString(),
        lastReply: new Date().toISOString()
      }
      
      setThreads(prev => [thread, ...prev])
      setNewThread({ title: '', content: '', category: 'General' })
      setShowNewThread(false)
      showSuccess('Thread created successfully!')
    } catch (error) {
      showError('Failed to create thread')
    }
  }

  const handleReply = async (e) => {
    e.preventDefault()
    if (!newReply.trim()) return

    try {
      const reply = {
        id: Date.now(),
        content: newReply.trim(),
        author: { name: user?.name, avatar: user?.avatar },
        createdAt: new Date().toISOString(),
        isInstructor: user?.role === 'INSTRUCTOR'
      }
      
      setReplies(prev => [...prev, reply])
      setNewReply('')
      showSuccess('Reply posted!')
    } catch (error) {
      showError('Failed to post reply')
    }
  }

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleDateString([], {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const categories = ['General', 'React', 'JavaScript', 'CSS', 'Node.js', 'Python', 'Data Science', 'Design']

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader size="lg" text="Loading forum..." />
      </div>
    )
  }

  if (selectedThread) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Thread Header */}
        <div className="card">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">{selectedThread.title}</h1>
              <div className="flex items-center space-x-4 text-sm text-gray-500">
                <span>By {selectedThread.author.name}</span>
                <span>•</span>
                <span>{formatTime(selectedThread.createdAt)}</span>
                <span>•</span>
                <span>{selectedThread.replies} replies</span>
                <span>•</span>
                <span>{selectedThread.views} views</span>
              </div>
            </div>
            <button
              onClick={() => setSelectedThread(null)}
              className="btn-secondary"
            >
              <i className="fas fa-arrow-left mr-2" />
              Back to Forum
            </button>
          </div>
          
          <div className="prose max-w-none">
            <p className="text-gray-700 leading-relaxed">{selectedThread.content}</p>
          </div>
        </div>

        {/* Replies */}
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Replies ({replies.length})</h2>
          
          <div className="space-y-4">
            {replies.map((reply) => (
              <div key={reply.id} className="border-l-4 border-gray-200 pl-4">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-sm font-medium">
                    {reply.author.name?.charAt(0) || 'U'}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="font-medium text-gray-900">{reply.author.name}</span>
                      {reply.isInstructor && (
                        <span className="px-2 py-1 text-xs bg-blue-100 text-blue-600 rounded-full">
                          Instructor
                        </span>
                      )}
                      <span className="text-sm text-gray-500">{formatTime(reply.createdAt)}</span>
                    </div>
                    <p className="text-gray-700">{reply.content}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Reply Form */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <form onSubmit={handleReply} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Your Reply
                </label>
                <textarea
                  value={newReply}
                  onChange={(e) => setNewReply(e.target.value)}
                  rows={4}
                  className="input-field"
                  placeholder="Share your thoughts..."
                  required
                />
              </div>
              <div className="flex justify-end">
                <button type="submit" className="btn-primary">
                  Post Reply
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="card">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Community Forum</h1>
            <p className="text-gray-600 mt-1">Ask questions, share knowledge, and connect with fellow learners</p>
          </div>
          <button
            onClick={() => setShowNewThread(true)}
            className="btn-primary"
          >
            <i className="fas fa-plus mr-2" />
            New Thread
          </button>
        </div>
      </div>

      {/* New Thread Modal */}
      {showNewThread && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-2xl max-h-96 overflow-y-auto">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Create New Thread</h2>
            <form onSubmit={handleCreateThread} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Title
                </label>
                <input
                  type="text"
                  value={newThread.title}
                  onChange={(e) => setNewThread(prev => ({ ...prev, title: e.target.value }))}
                  className="input-field"
                  placeholder="What's your question or topic?"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Category
                </label>
                <select
                  value={newThread.category}
                  onChange={(e) => setNewThread(prev => ({ ...prev, category: e.target.value }))}
                  className="input-field"
                >
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Content
                </label>
                <textarea
                  value={newThread.content}
                  onChange={(e) => setNewThread(prev => ({ ...prev, content: e.target.value }))}
                  rows={4}
                  className="input-field"
                  placeholder="Describe your question or share your knowledge..."
                  required
                />
              </div>
              
              <div className="flex justify-end space-x-4">
                <button
                  type="button"
                  onClick={() => setShowNewThread(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Create Thread
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Threads List */}
      <div className="card">
        <div className="space-y-4">
          {threads.map((thread) => (
            <div
              key={thread.id}
              onClick={() => {
                setSelectedThread(thread)
                fetchReplies(thread.id)
              }}
              className="p-4 border border-gray-200 rounded-xl hover:border-primary hover:bg-primary/5 cursor-pointer transition-colors"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{thread.title}</h3>
                  <p className="text-gray-600 text-sm line-clamp-2">{thread.content}</p>
                  <div className="flex items-center space-x-4 mt-3 text-sm text-gray-500">
                    <span className="flex items-center">
                      <i className="fas fa-user mr-1" />
                      {thread.author.name}
                    </span>
                    <span className="flex items-center">
                      <i className="fas fa-comments mr-1" />
                      {thread.replies} replies
                    </span>
                    <span className="flex items-center">
                      <i className="fas fa-eye mr-1" />
                      {thread.views} views
                    </span>
                    <span>{formatTime(thread.createdAt)}</span>
                  </div>
                </div>
                <div className="ml-4">
                  <span className="px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded-full">
                    {thread.category}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Forum
