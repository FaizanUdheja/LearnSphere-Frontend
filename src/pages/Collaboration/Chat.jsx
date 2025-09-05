import { useState, useEffect, useRef } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../components/common/Toast'

function Chat() {
  const { user } = useAuth()
  const { showError } = useToast()
  const [messages, setMessages] = useState([])
  const [newMessage, setNewMessage] = useState('')
  const [connected, setConnected] = useState(false)
  const [onlineUsers, setOnlineUsers] = useState([])
  const messagesEndRef = useRef(null)
  const wsRef = useRef(null)

  useEffect(() => {
    connectWebSocket()
    return () => {
      if (wsRef.current) {
        wsRef.current.close()
      }
    }
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const connectWebSocket = () => {
    const wsUrl = import.meta.env.VITE_WS_BASE_URL || 'ws://localhost:8080/ws'
    
    try {
      wsRef.current = new WebSocket(wsUrl)
      
      wsRef.current.onopen = () => {
        setConnected(true)
        console.log('Connected to chat server')
      }
      
      wsRef.current.onmessage = (event) => {
        const data = JSON.parse(event.data)
        handleIncomingMessage(data)
      }
      
      wsRef.current.onclose = () => {
        setConnected(false)
        console.log('Disconnected from chat server')
        // Attempt to reconnect after 3 seconds
        setTimeout(connectWebSocket, 3000)
      }
      
      wsRef.current.onerror = (error) => {
        console.error('WebSocket error:', error)
        showError('Failed to connect to chat server')
      }
    } catch (error) {
      console.error('Error connecting to WebSocket:', error)
      showError('Chat service unavailable')
    }
  }

  const handleIncomingMessage = (data) => {
    switch (data.type) {
      case 'message':
        setMessages(prev => [...prev, data.message])
        break
      case 'user_joined':
        setOnlineUsers(prev => [...prev, data.user])
        break
      case 'user_left':
        setOnlineUsers(prev => prev.filter(u => u.id !== data.userId))
        break
      case 'online_users':
        setOnlineUsers(data.users)
        break
      default:
        break
    }
  }

  const sendMessage = () => {
    if (!newMessage.trim() || !connected) return

    const message = {
      id: Date.now(),
      text: newMessage.trim(),
      user: {
        id: user?.id,
        name: user?.name,
        avatar: user?.avatar
      },
      timestamp: new Date().toISOString()
    }

    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({
        type: 'message',
        message: message
      }))
    }

    setMessages(prev => [...prev, message])
    setNewMessage('')
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    })
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="card">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Course Chat</h1>
            <p className="text-gray-600 mt-1">Connect with fellow learners and instructors</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className={`w-3 h-3 rounded-full ${connected ? 'bg-green-500' : 'bg-red-500'}`} />
              <span className="text-sm text-gray-600">
                {connected ? 'Connected' : 'Disconnected'}
              </span>
            </div>
            <div className="text-sm text-gray-500">
              {onlineUsers.length} online
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Chat Messages */}
        <div className="lg:col-span-3">
          <div className="card h-96 flex flex-col">
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.length === 0 ? (
                <div className="text-center text-gray-500 mt-8">
                  <i className="fas fa-comments text-4xl mb-4" />
                  <p>No messages yet. Start the conversation!</p>
                </div>
              ) : (
                messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.user.id === user?.id ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                        message.user.id === user?.id
                          ? 'bg-primary text-white'
                          : 'bg-gray-100 text-gray-900'
                      }`}
                    >
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="text-sm font-medium">
                          {message.user.name}
                        </span>
                        <span className="text-xs opacity-75">
                          {formatTime(message.timestamp)}
                        </span>
                      </div>
                      <p className="text-sm">{message.text}</p>
                    </div>
                  </div>
                ))
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Message Input */}
            <div className="border-t border-gray-200 p-4">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message..."
                  className="flex-1 input-field"
                  disabled={!connected}
                />
                <button
                  onClick={sendMessage}
                  disabled={!newMessage.trim() || !connected}
                  className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <i className="fas fa-paper-plane" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Online Users */}
        <div className="lg:col-span-1">
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Online Users</h3>
            <div className="space-y-3">
              {onlineUsers.map((user) => (
                <div key={user.id} className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-sm font-medium">
                    {user.name?.charAt(0) || 'U'}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{user.name}</p>
                    <p className="text-xs text-gray-500">{user.role}</p>
                  </div>
                </div>
              ))}
              {onlineUsers.length === 0 && (
                <p className="text-sm text-gray-500">No users online</p>
              )}
            </div>
          </div>

          {/* Chat Rules */}
          <div className="card mt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Chat Guidelines</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-start space-x-2">
                <i className="fas fa-check text-green-500 text-xs mt-1" />
                <span>Be respectful and kind to others</span>
              </li>
              <li className="flex items-start space-x-2">
                <i className="fas fa-check text-green-500 text-xs mt-1" />
                <span>Stay on topic related to the course</span>
              </li>
              <li className="flex items-start space-x-2">
                <i className="fas fa-check text-green-500 text-xs mt-1" />
                <span>No spam or promotional content</span>
              </li>
              <li className="flex items-start space-x-2">
                <i className="fas fa-check text-green-500 text-xs mt-1" />
                <span>Use appropriate language</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Chat
