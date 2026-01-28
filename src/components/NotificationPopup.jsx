import React, { useState, useEffect } from 'react'
import './NotificationPopup.css'

const NotificationPopup = ({ isOpen, onClose, notifications }) => {
  const [filter, setFilter] = useState('all')

  const filteredNotifications = notifications.filter(notification => {
    if (filter === 'all') return true
    return notification.type === filter
  })

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'project':
        return '📁'
      case 'task':
        return '✅'
      case 'user':
        return '👤'
      case 'system':
        return '⚙️'
      case 'warning':
        return '⚠️'
      case 'success':
        return '✨'
      default:
        return '📢'
    }
  }

  const getNotificationColor = (type) => {
    switch (type) {
      case 'project':
        return '#667eea'
      case 'task':
        return '#10b981'
      case 'user':
        return '#f59e0b'
      case 'system':
        return '#6b7280'
      case 'warning':
        return '#ef4444'
      case 'success':
        return '#22c55e'
      default:
        return '#3b82f6'
    }
  }

  const formatTime = (timestamp) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffMs = now - date
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMs / 3600000)
    const diffDays = Math.floor(diffMs / 86400000)

    if (diffMins < 1) return 'Just now'
    if (diffMins < 60) return `${diffMins}m ago`
    if (diffHours < 24) return `${diffHours}h ago`
    if (diffDays < 7) return `${diffDays}d ago`
    return date.toLocaleDateString()
  }

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isOpen && !event.target.closest('.notification-popup') && !event.target.closest('.notification-btn')) {
        onClose()
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div className="notification-popup">
      <div className="notification-header">
        <h3>Notifications</h3>
        <button className="close-btn" onClick={onClose}>×</button>
      </div>

      <div className="notification-filters">
        <button
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All
        </button>
        <button
          className={`filter-btn ${filter === 'project' ? 'active' : ''}`}
          onClick={() => setFilter('project')}
        >
          Projects
        </button>
        <button
          className={`filter-btn ${filter === 'task' ? 'active' : ''}`}
          onClick={() => setFilter('task')}
        >
          Tasks
        </button>
        <button
          className={`filter-btn ${filter === 'user' ? 'active' : ''}`}
          onClick={() => setFilter('user')}
        >
          Users
        </button>
      </div>

      <div className="notification-list">
        {filteredNotifications.length === 0 ? (
          <div className="no-notifications">
            <div className="no-notifications-icon">🔔</div>
            <p>No notifications</p>
            <span className="no-notifications-text">
              {filter === 'all' 
                ? "You're all caught up!" 
                : `No ${filter} notifications`
              }
            </span>
          </div>
        ) : (
          filteredNotifications.map(notification => (
            <div key={notification.id} className={`notification-item ${notification.read ? 'read' : 'unread'}`}>
              <div 
                className="notification-icon"
                style={{ backgroundColor: getNotificationColor(notification.type) }}
              >
                {getNotificationIcon(notification.type)}
              </div>
              <div className="notification-content">
                <div className="notification-title">{notification.title}</div>
                <div className="notification-message">{notification.message}</div>
                <div className="notification-time">{formatTime(notification.timestamp)}</div>
              </div>
              {!notification.read && (
                <div className="notification-dot"></div>
              )}
            </div>
          ))
        )}
      </div>

      {notifications.length > 0 && (
        <div className="notification-footer">
          <button className="mark-all-read-btn">Mark all as read</button>
          <button className="clear-all-btn">Clear all</button>
        </div>
      )}
    </div>
  )
}

export default NotificationPopup
