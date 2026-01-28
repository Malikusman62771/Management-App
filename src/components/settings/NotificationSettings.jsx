import React, { useState } from 'react'
import './NotificationSettings.css'

function NotificationSettings() {
  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: {
      projectUpdates: true,
      taskAssigned: true,
      taskCompleted: true,
      teamInvites: true,
      weeklyDigest: false,
      productUpdates: false
    },
    pushNotifications: {
      projectUpdates: true,
      taskAssigned: true,
      taskCompleted: true,
      teamInvites: true,
      mentions: true,
      deadlines: true
    },
    inAppNotifications: {
      projectUpdates: true,
      taskAssigned: true,
      taskCompleted: true,
      teamInvites: true,
      mentions: true,
      deadlines: true,
      systemUpdates: false
    },
    frequency: 'real-time',
    quietHours: {
      enabled: true,
      start: '22:00',
      end: '08:00'
    }
  })

  const handleToggle = (category, setting) => {
    setNotificationSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [setting]: !prev[category][setting]
      }
    }))
  }

  const handleFrequencyChange = (frequency) => {
    setNotificationSettings(prev => ({
      ...prev,
      frequency
    }))
  }

  const handleQuietHoursChange = (field, value) => {
    setNotificationSettings(prev => ({
      ...prev,
      quietHours: {
        ...prev.quietHours,
        [field]: field === 'enabled' ? !prev.quietHours.enabled : value
      }
    }))
  }

  return (
    <div className="notification-settings">
      <div className="settings-section-header">
        <h3>Notification Preferences</h3>
        <p>Choose how and when you want to be notified</p>
      </div>

      {/* Email Notifications */}
      <div className="notification-section">
        <h4>Email Notifications</h4>
        <p className="section-description">Receive notifications via email</p>
        
        <div className="notification-options">
          <div className="notification-option">
            <label className="toggle-label">
              <input
                type="checkbox"
                checked={notificationSettings.emailNotifications.projectUpdates}
                onChange={() => handleToggle('emailNotifications', 'projectUpdates')}
                className="toggle-input"
              />
              <span className="toggle-slider"></span>
              <span className="toggle-text">Project Updates</span>
            </label>
            <span className="option-description">Get notified when projects are created or updated</span>
          </div>

          <div className="notification-option">
            <label className="toggle-label">
              <input
                type="checkbox"
                checked={notificationSettings.emailNotifications.taskAssigned}
                onChange={() => handleToggle('emailNotifications', 'taskAssigned')}
                className="toggle-input"
              />
              <span className="toggle-slider"></span>
              <span className="toggle-text">Task Assigned</span>
            </label>
            <span className="option-description">When tasks are assigned to you</span>
          </div>

          <div className="notification-option">
            <label className="toggle-label">
              <input
                type="checkbox"
                checked={notificationSettings.emailNotifications.taskCompleted}
                onChange={() => handleToggle('emailNotifications', 'taskCompleted')}
                className="toggle-input"
              />
              <span className="toggle-slider"></span>
              <span className="toggle-text">Task Completed</span>
            </label>
            <span className="option-description">When tasks you're involved in are completed</span>
          </div>

          <div className="notification-option">
            <label className="toggle-label">
              <input
                type="checkbox"
                checked={notificationSettings.emailNotifications.teamInvites}
                onChange={() => handleToggle('emailNotifications', 'teamInvites')}
                className="toggle-input"
              />
              <span className="toggle-slider"></span>
              <span className="toggle-text">Team Invites</span>
            </label>
            <span className="option-description">When someone invites you to join a team</span>
          </div>

          <div className="notification-option">
            <label className="toggle-label">
              <input
                type="checkbox"
                checked={notificationSettings.emailNotifications.weeklyDigest}
                onChange={() => handleToggle('emailNotifications', 'weeklyDigest')}
                className="toggle-input"
              />
              <span className="toggle-slider"></span>
              <span className="toggle-text">Weekly Digest</span>
            </label>
            <span className="option-description">Summary of your weekly activity</span>
          </div>

          <div className="notification-option">
            <label className="toggle-label">
              <input
                type="checkbox"
                checked={notificationSettings.emailNotifications.productUpdates}
                onChange={() => handleToggle('emailNotifications', 'productUpdates')}
                className="toggle-input"
              />
              <span className="toggle-slider"></span>
              <span className="toggle-text">Product Updates</span>
            </label>
            <span className="option-description">New features and product announcements</span>
          </div>
        </div>
      </div>

      {/* Push Notifications */}
      <div className="notification-section">
        <h4>Push Notifications</h4>
        <p className="section-description">Browser and mobile push notifications</p>
        
        <div className="notification-options">
          <div className="notification-option">
            <label className="toggle-label">
              <input
                type="checkbox"
                checked={notificationSettings.pushNotifications.projectUpdates}
                onChange={() => handleToggle('pushNotifications', 'projectUpdates')}
                className="toggle-input"
              />
              <span className="toggle-slider"></span>
              <span className="toggle-text">Project Updates</span>
            </label>
            <span className="option-description">Instant updates about project changes</span>
          </div>

          <div className="notification-option">
            <label className="toggle-label">
              <input
                type="checkbox"
                checked={notificationSettings.pushNotifications.taskAssigned}
                onChange={() => handleToggle('pushNotifications', 'taskAssigned')}
                className="toggle-input"
              />
              <span className="toggle-slider"></span>
              <span className="toggle-text">Task Assigned</span>
            </label>
            <span className="option-description">When tasks are assigned to you</span>
          </div>

          <div className="notification-option">
            <label className="toggle-label">
              <input
                type="checkbox"
                checked={notificationSettings.pushNotifications.taskCompleted}
                onChange={() => handleToggle('pushNotifications', 'taskCompleted')}
                className="toggle-input"
              />
              <span className="toggle-slider"></span>
              <span className="toggle-text">Task Completed</span>
            </label>
            <span className="option-description">When tasks are completed</span>
          </div>

          <div className="notification-option">
            <label className="toggle-label">
              <input
                type="checkbox"
                checked={notificationSettings.pushNotifications.teamInvites}
                onChange={() => handleToggle('pushNotifications', 'teamInvites')}
                className="toggle-input"
              />
              <span className="toggle-slider"></span>
              <span className="toggle-text">Team Invites</span>
            </label>
            <span className="option-description">Team collaboration invitations</span>
          </div>

          <div className="notification-option">
            <label className="toggle-label">
              <input
                type="checkbox"
                checked={notificationSettings.pushNotifications.mentions}
                onChange={() => handleToggle('pushNotifications', 'mentions')}
                className="toggle-input"
              />
              <span className="toggle-slider"></span>
              <span className="toggle-text">Mentions</span>
            </label>
            <span className="option-description">When someone mentions you</span>
          </div>

          <div className="notification-option">
            <label className="toggle-label">
              <input
                type="checkbox"
                checked={notificationSettings.pushNotifications.deadlines}
                onChange={() => handleToggle('pushNotifications', 'deadlines')}
                className="toggle-input"
              />
              <span className="toggle-slider"></span>
              <span className="toggle-text">Deadlines</span>
            </label>
            <span className="option-description">Reminders about upcoming deadlines</span>
          </div>
        </div>
      </div>

      {/* In-App Notifications */}
      <div className="notification-section">
        <h4>In-App Notifications</h4>
        <p className="section-description">Notifications that appear within the application</p>
        
        <div className="notification-options">
          <div className="notification-option">
            <label className="toggle-label">
              <input
                type="checkbox"
                checked={notificationSettings.inAppNotifications.projectUpdates}
                onChange={() => handleToggle('inAppNotifications', 'projectUpdates')}
                className="toggle-input"
              />
              <span className="toggle-slider"></span>
              <span className="toggle-text">Project Updates</span>
            </label>
            <span className="option-description">See project changes in real-time</span>
          </div>

          <div className="notification-option">
            <label className="toggle-label">
              <input
                type="checkbox"
                checked={notificationSettings.inAppNotifications.taskAssigned}
                onChange={() => handleToggle('inAppNotifications', 'taskAssigned')}
                className="toggle-input"
              />
              <span className="toggle-slider"></span>
              <span className="toggle-text">Task Assigned</span>
            </label>
            <span className="option-description">When tasks are assigned to you</span>
          </div>

          <div className="notification-option">
            <label className="toggle-label">
              <input
                type="checkbox"
                checked={notificationSettings.inAppNotifications.taskCompleted}
                onChange={() => handleToggle('inAppNotifications', 'taskCompleted')}
                className="toggle-input"
              />
              <span className="toggle-slider"></span>
              <span className="toggle-text">Task Completed</span>
            </label>
            <span className="option-description">When tasks are completed</span>
          </div>

          <div className="notification-option">
            <label className="toggle-label">
              <input
                type="checkbox"
                checked={notificationSettings.inAppNotifications.mentions}
                onChange={() => handleToggle('inAppNotifications', 'mentions')}
                className="toggle-input"
              />
              <span className="toggle-slider"></span>
              <span className="toggle-text">Mentions</span>
            </label>
            <span className="option-description">When someone mentions you</span>
          </div>

          <div className="notification-option">
            <label className="toggle-label">
              <input
                type="checkbox"
                checked={notificationSettings.inAppNotifications.deadlines}
                onChange={() => handleToggle('inAppNotifications', 'deadlines')}
                className="toggle-input"
              />
              <span className="toggle-slider"></span>
              <span className="toggle-text">Deadlines</span>
            </label>
            <span className="option-description">Deadline reminders</span>
          </div>

          <div className="notification-option">
            <label className="toggle-label">
              <input
                type="checkbox"
                checked={notificationSettings.inAppNotifications.systemUpdates}
                onChange={() => handleToggle('inAppNotifications', 'systemUpdates')}
                className="toggle-input"
              />
              <span className="toggle-slider"></span>
              <span className="toggle-text">System Updates</span>
            </label>
            <span className="option-description">System maintenance and updates</span>
          </div>
        </div>
      </div>

      {/* Notification Frequency */}
      <div className="notification-section">
        <h4>Notification Frequency</h4>
        <p className="section-description">How often you want to receive notifications</p>
        
        <div className="frequency-options">
          <label className="radio-label">
            <input
              type="radio"
              name="frequency"
              value="real-time"
              checked={notificationSettings.frequency === 'real-time'}
              onChange={() => handleFrequencyChange('real-time')}
              className="radio-input"
            />
            <span className="radio-text">Real-time</span>
            <span className="option-description">Get notifications as they happen</span>
          </label>

          <label className="radio-label">
            <input
              type="radio"
              name="frequency"
              value="hourly"
              checked={notificationSettings.frequency === 'hourly'}
              onChange={() => handleFrequencyChange('hourly')}
              className="radio-input"
            />
            <span className="radio-text">Hourly Digest</span>
            <span className="option-description">Batch notifications every hour</span>
          </label>

          <label className="radio-label">
            <input
              type="radio"
              name="frequency"
              value="daily"
              checked={notificationSettings.frequency === 'daily'}
              onChange={() => handleFrequencyChange('daily')}
              className="radio-input"
            />
            <span className="radio-text">Daily Digest</span>
            <span className="option-description">Summary once per day</span>
          </label>
        </div>
      </div>

      {/* Quiet Hours */}
      <div className="notification-section">
        <h4>Quiet Hours</h4>
        <p className="section-description">Limit notifications during specific hours</p>
        
        <div className="quiet-hours-settings">
          <div className="notification-option">
            <label className="toggle-label">
              <input
                type="checkbox"
                checked={notificationSettings.quietHours.enabled}
                onChange={() => handleQuietHoursChange('enabled')}
                className="toggle-input"
              />
              <span className="toggle-slider"></span>
              <span className="toggle-text">Enable Quiet Hours</span>
            </label>
            <span className="option-description">Pause notifications during specific hours</span>
          </div>

          {notificationSettings.quietHours.enabled && (
            <div className="time-range">
              <div className="time-input-group">
                <label htmlFor="quiet-start">From</label>
                <input
                  type="time"
                  id="quiet-start"
                  value={notificationSettings.quietHours.start}
                  onChange={(e) => handleQuietHoursChange('start', e.target.value)}
                  className="time-input"
                />
              </div>
              <div className="time-input-group">
                <label htmlFor="quiet-end">To</label>
                <input
                  type="time"
                  id="quiet-end"
                  value={notificationSettings.quietHours.end}
                  onChange={(e) => handleQuietHoursChange('end', e.target.value)}
                  className="time-input"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Save Button */}
      <div className="settings-actions">
        <button className="btn primary">Save Notification Settings</button>
      </div>
    </div>
  )
}

export default NotificationSettings
