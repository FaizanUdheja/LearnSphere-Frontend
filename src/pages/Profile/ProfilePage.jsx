import { useState, useEffect } from 'react'
import { useAuth } from '../../context/AuthContext'
import { userApi } from '../../api/userApi'
import { useToast } from '../../components/common/Toast'
import Loader from '../../components/common/Loader'

function ProfilePage() {
  const { user } = useAuth()
  const { showSuccess, showError } = useToast()
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    bio: '',
    location: '',
    website: '',
    avatar: null
  })

  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    try {
      setLoading(true)
      const response = await userApi.getProfile(user?.id)
      const profileData = response.data
      setProfile(profileData)
      setFormData({
        name: profileData.name || '',
        email: profileData.email || '',
        bio: profileData.bio || '',
        location: profileData.location || '',
        website: profileData.website || '',
        avatar: null
      })
    } catch (error) {
      console.error('Error fetching profile:', error)
      // Mock data for demo
      setProfile({
        id: user?.id,
        name: user?.name || 'John Doe',
        email: user?.email || 'john@example.com',
        bio: 'Passionate learner and developer',
        location: 'San Francisco, CA',
        website: 'https://johndoe.dev',
        avatar: null,
        joinDate: '2024-01-15',
        points: 1250,
        badges: ['First Course', 'Quiz Master', 'Active Learner'],
        coursesCompleted: 8,
        coursesEnrolled: 12
      })
      setFormData({
        name: user?.name || 'John Doe',
        email: user?.email || 'john@example.com',
        bio: 'Passionate learner and developer',
        location: 'San Francisco, CA',
        website: 'https://johndoe.dev',
        avatar: null
      })
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    const { name, value, files } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: files ? files[0] : value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const updateData = { ...formData }
      if (updateData.avatar) {
        const response = await userApi.uploadProfilePicture(user.id, updateData.avatar)
        updateData.avatarUrl = response.data.avatarUrl
      }
      delete updateData.avatar

      await userApi.updateProfile(user.id, updateData)
      setProfile(prev => ({ ...prev, ...updateData }))
      setEditing(false)
      showSuccess('Profile updated successfully!')
    } catch (error) {
      showError('Failed to update profile')
    }
  }

  const handleCancel = () => {
    setFormData({
      name: profile?.name || '',
      email: profile?.email || '',
      bio: profile?.bio || '',
      location: profile?.location || '',
      website: profile?.website || '',
      avatar: null
    })
    setEditing(false)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader size="lg" text="Loading profile..." />
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Profile Header */}
      <div className="card">
        <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6">
          {/* Avatar */}
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-primary flex items-center justify-center text-white text-2xl font-bold">
              {profile?.name?.charAt(0) || 'U'}
            </div>
            {editing && (
              <label className="absolute bottom-0 right-0 bg-white rounded-full p-2 shadow-md cursor-pointer hover:bg-gray-50">
                <i className="fas fa-camera text-gray-600 text-sm" />
                <input
                  type="file"
                  name="avatar"
                  accept="image/*"
                  onChange={handleChange}
                  className="hidden"
                />
              </label>
            )}
          </div>

          {/* Profile Info */}
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-gray-900">{profile?.name}</h1>
            <p className="text-gray-600">{profile?.email}</p>
            <p className="text-sm text-gray-500 mt-1">
              Member since {new Date(profile?.joinDate).toLocaleDateString()}
            </p>
            {!editing && (
              <button
                onClick={() => setEditing(true)}
                className="mt-4 btn-secondary"
              >
                <i className="fas fa-edit mr-2" />
                Edit Profile
              </button>
            )}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-primary">{profile?.points || 0}</div>
              <div className="text-sm text-gray-500">Points</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary">{profile?.coursesCompleted || 0}</div>
              <div className="text-sm text-gray-500">Completed</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary">{profile?.coursesEnrolled || 0}</div>
              <div className="text-sm text-gray-500">Enrolled</div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Form */}
        <div className="lg:col-span-2">
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Profile Information</h2>
            
            {editing ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="input-field"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="input-field"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Bio
                  </label>
                  <textarea
                    name="bio"
                    value={formData.bio}
                    onChange={handleChange}
                    rows={4}
                    className="input-field"
                    placeholder="Tell us about yourself..."
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Location
                    </label>
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      className="input-field"
                      placeholder="City, Country"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Website
                    </label>
                    <input
                      type="url"
                      name="website"
                      value={formData.website}
                      onChange={handleChange}
                      className="input-field"
                      placeholder="https://yourwebsite.com"
                    />
                  </div>
                </div>

                <div className="flex justify-end space-x-4">
                  <button
                    type="button"
                    onClick={handleCancel}
                    className="btn-secondary"
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn-primary">
                    Save Changes
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Bio</label>
                  <p className="mt-1 text-gray-900">{profile?.bio || 'No bio provided'}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Location</label>
                  <p className="mt-1 text-gray-900">{profile?.location || 'Not specified'}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Website</label>
                  <p className="mt-1 text-gray-900">
                    {profile?.website ? (
                      <a href={profile.website} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                        {profile.website}
                      </a>
                    ) : (
                      'Not provided'
                    )}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Badges and Achievements */}
        <div className="space-y-6">
          {/* Badges */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Badges</h3>
            <div className="space-y-3">
              {profile?.badges?.map((badge, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className="p-2 bg-yellow-100 text-yellow-600 rounded-full">
                    <i className="fas fa-trophy text-sm" />
                  </div>
                  <span className="text-sm font-medium text-gray-900">{badge}</span>
                </div>
              )) || (
                <p className="text-gray-500 text-sm">No badges earned yet</p>
              )}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-sm">
                <div className="p-2 bg-green-100 text-green-600 rounded-full">
                  <i className="fas fa-check text-xs" />
                </div>
                <span className="text-gray-600">Completed "React Fundamentals"</span>
              </div>
              <div className="flex items-center space-x-3 text-sm">
                <div className="p-2 bg-blue-100 text-blue-600 rounded-full">
                  <i className="fas fa-star text-xs" />
                </div>
                <span className="text-gray-600">Earned 50 points</span>
              </div>
              <div className="flex items-center space-x-3 text-sm">
                <div className="p-2 bg-purple-100 text-purple-600 rounded-full">
                  <i className="fas fa-book text-xs" />
                </div>
                <span className="text-gray-600">Enrolled in "JavaScript Advanced"</span>
              </div>
            </div>
          </div>

          {/* Settings */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Settings</h3>
            <div className="space-y-3">
              <button className="w-full text-left p-3 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">
                <i className="fas fa-bell mr-2" />
                Notification Preferences
              </button>
              <button className="w-full text-left p-3 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">
                <i className="fas fa-shield-alt mr-2" />
                Privacy Settings
              </button>
              <button className="w-full text-left p-3 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">
                <i className="fas fa-key mr-2" />
                Change Password
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProfilePage
