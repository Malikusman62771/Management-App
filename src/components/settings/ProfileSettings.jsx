import React, { useState } from 'react'
import './ProfileSettings.css'

function ProfileSettings() {
  const [profileData, setProfileData] = useState({
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    bio: 'Product manager with 5+ years of experience in agile development and team leadership.',
    location: 'San Francisco, CA',
    website: 'https://johndoe.com',
    linkedin: 'https://linkedin.com/in/johndoe'
  })

  const [isEditing, setIsEditing] = useState(false)
  const [avatar, setAvatar] = useState('JD')

  const handleChange = (e) => {
    setProfileData({
      ...profileData,
      [e.target.name]: e.target.value
    })
  }

  const handleSave = () => {
    // Save logic here
    setIsEditing(false)
    console.log('Profile saved:', profileData)
  }

  const handleCancel = () => {
    setIsEditing(false)
    // Reset to original values
  }

  const handleAvatarChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        // In a real app, you'd upload the file
        // For now, just use first letter of name
        setAvatar(profileData.firstName.charAt(0).toUpperCase())
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <div className="profile-settings">
      <div className="settings-section-header">
        <h3>Profile Information</h3>
        <p>Update your personal information and profile details</p>
      </div>

      {/* Avatar Section */}
      <div className="profile-avatar-section">
        <div className="avatar-upload">
          <div className="avatar-preview">
            {avatar}
          </div>
          <div className="avatar-actions">
            <input
              type="file"
              id="avatar-upload"
              accept="image/*"
              onChange={handleAvatarChange}
              className="avatar-input"
            />
            <label htmlFor="avatar-upload" className="avatar-upload-btn">
              Change Photo
            </label>
            <button className="avatar-remove-btn">Remove</button>
          </div>
        </div>
      </div>

      {/* Profile Form */}
      <div className="profile-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="firstName">First Name</label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              value={profileData.firstName}
              onChange={handleChange}
              disabled={!isEditing}
              className={isEditing ? 'editable' : 'readonly'}
            />
          </div>
          <div className="form-group">
            <label htmlFor="lastName">Last Name</label>
            <input
              type="text"
              id="lastName"
              name="lastName"
              value={profileData.lastName}
              onChange={handleChange}
              disabled={!isEditing}
              className={isEditing ? 'editable' : 'readonly'}
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input
            type="email"
            id="email"
            name="email"
            value={profileData.email}
            onChange={handleChange}
            disabled={!isEditing}
            className={isEditing ? 'editable' : 'readonly'}
          />
        </div>

        <div className="form-group">
          <label htmlFor="phone">Phone Number</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={profileData.phone}
            onChange={handleChange}
            disabled={!isEditing}
            className={isEditing ? 'editable' : 'readonly'}
          />
        </div>

        <div className="form-group">
          <label htmlFor="location">Location</label>
          <input
            type="text"
            id="location"
            name="location"
            value={profileData.location}
            onChange={handleChange}
            disabled={!isEditing}
            className={isEditing ? 'editable' : 'readonly'}
          />
        </div>

        <div className="form-group">
          <label htmlFor="bio">Bio</label>
          <textarea
            id="bio"
            name="bio"
            value={profileData.bio}
            onChange={handleChange}
            disabled={!isEditing}
            className={isEditing ? 'editable' : 'readonly'}
            rows={4}
            placeholder="Tell us about yourself..."
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="website">Website</label>
            <input
              type="url"
              id="website"
              name="website"
              value={profileData.website}
              onChange={handleChange}
              disabled={!isEditing}
              className={isEditing ? 'editable' : 'readonly'}
              placeholder="https://yourwebsite.com"
            />
          </div>
          <div className="form-group">
            <label htmlFor="linkedin">LinkedIn</label>
            <input
              type="url"
              id="linkedin"
              name="linkedin"
              value={profileData.linkedin}
              onChange={handleChange}
              disabled={!isEditing}
              className={isEditing ? 'editable' : 'readonly'}
              placeholder="https://linkedin.com/in/yourprofile"
            />
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="profile-actions">
        {!isEditing ? (
          <button 
            className="btn primary"
            onClick={() => setIsEditing(true)}
          >
            Edit Profile
          </button>
        ) : (
          <>
            <button 
              className="btn secondary"
              onClick={handleCancel}
            >
              Cancel
            </button>
            <button 
              className="btn primary"
              onClick={handleSave}
            >
              Save Changes
            </button>
          </>
        )}
      </div>

      {/* Account Statistics */}
      <div className="profile-stats">
        <h4>Account Statistics</h4>
        <div className="stats-grid">
          <div className="stat-item">
            <span className="stat-value">156</span>
            <span className="stat-label">Projects Created</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">89%</span>
            <span className="stat-label">Completion Rate</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">2.5</span>
            <span className="stat-label">Years on Platform</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">4.8</span>
            <span className="stat-label">Average Rating</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProfileSettings
