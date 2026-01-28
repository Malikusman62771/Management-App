
import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider } from './contexts/ThemeContext'
import Login from './components/Login'
import Signup from './components/Signup'
import TasksPage from './components/TasksPage'
import AnalyticsPage from './components/AnalyticsPage'
import SettingsPage from './components/SettingsPage'
import UsersPage from './components/UsersPage'
import ProjectModal from './components/ProjectModal'
import NotificationPopup from './components/NotificationPopup'
import ThemeToggle from './components/ThemeToggle'
import './App.css'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [currentUser, setCurrentUser] = useState(null)
  const [showLogin, setShowLogin] = useState(true)
  const [showProjectModal, setShowProjectModal] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  const [projects, setProjects] = useState([])
  const [activeTab, setActiveTab] = useState('dashboard')
  
  // Sample notifications data
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'project',
      title: 'New Project Created',
      message: 'Website Redesign project has been created and assigned to Team A.',
      timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
      read: false
    },
    {
      id: 2,
      type: 'task',
      title: 'Task Completed',
      message: 'John Doe completed the UI Design task ahead of schedule.',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
      read: false
    },
    {
      id: 3,
      type: 'user',
      title: 'New User Registered',
      message: 'Sarah Wilson joined the platform and completed onboarding.',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5), // 5 hours ago
      read: true
    },
    {
      id: 4,
      type: 'system',
      title: 'System Update',
      message: 'System maintenance scheduled for tonight at 2 AM EST.',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
      read: true
    },
    {
      id: 5,
      type: 'success',
      title: 'Milestone Achieved',
      message: 'Congratulations! Your team completed 100 projects this month.',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48), // 2 days ago
      read: true
    }
  ])

  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser')
    const savedProjects = localStorage.getItem('projects')
    
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser))
      setIsAuthenticated(true)
    }
    
    if (savedProjects) {
      setProjects(JSON.parse(savedProjects))
    }
  }, [])

  const handleLogin = (userData) => {
    const user = {
      ...userData,
      id: Date.now(),
      name: userData.email.split('@')[0]
    }
    setCurrentUser(user)
    setIsAuthenticated(true)
    localStorage.setItem('currentUser', JSON.stringify(user))
  }

  const handleSignup = (userData) => {
    const user = {
      ...userData,
      id: Date.now()
    }
    setCurrentUser(user)
    setIsAuthenticated(true)
    localStorage.setItem('currentUser', JSON.stringify(user))
  }

  const handleLogout = () => {
    setCurrentUser(null)
    setIsAuthenticated(false)
    localStorage.removeItem('currentUser')
  }

  const handleAddProject = (projectData) => {
    const updatedProjects = [...projects, projectData]
    setProjects(updatedProjects)
    localStorage.setItem('projects', JSON.stringify(updatedProjects))
    
    // Add notification for new project
    const newNotification = {
      id: Date.now(),
      type: 'project',
      title: 'Project Created',
      message: `New project "${projectData.title}" has been created successfully.`,
      timestamp: new Date(),
      read: false
    }
    setNotifications([newNotification, ...notifications])
  }

  const handleDeleteProject = (projectId) => {
    const updatedProjects = projects.filter(p => p.id !== projectId)
    setProjects(updatedProjects)
    localStorage.setItem('projects', JSON.stringify(updatedProjects))
  }

  const handleUpdateProjectStatus = (projectId, newStatus) => {
    const updatedProjects = projects.map(p => 
      p.id === projectId ? { ...p, status: newStatus } : p
    )
    setProjects(updatedProjects)
    localStorage.setItem('projects', JSON.stringify(updatedProjects))
  }

  const unreadCount = notifications.filter(n => !n.read).length

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'tasks', label: 'Tasks', icon: '📋' },
    { id: 'users', label: 'Users', icon: '👥' },
    { id: 'analytics', label: 'Analytics', icon: '📈' },
    { id: 'settings', label: 'Settings', icon: '⚙️' }
  ]

  if (!isAuthenticated) {
    return (
      <ThemeProvider>
        <div className="auth-wrapper">
          {showLogin ? (
            <Login
              onLogin={handleLogin}
              onSwitchToSignup={() => setShowLogin(false)}
            />
          ) : (
            <Signup
              onSignup={handleSignup}
              onSwitchToLogin={() => setShowLogin(true)}
            />
          )}
        </div>
      </ThemeProvider>
    )
  }

  return (
    <ThemeProvider>
      <Router>
        <div className="app-container">
          {/* Sidebar */}
          <aside className="sidebar">
            <div className="sidebar-header">
              <h2>ManageHub</h2>
            </div>
            <nav className="sidebar-nav">
              {menuItems.map(item => (
                <button
                  key={item.id}
                  className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(item.id)}
                >
                  <span className="nav-icon">{item.icon}</span>
                  <span className="nav-label">{item.label}</span>
                </button>
              ))}
            </nav>
            <div className="sidebar-footer">
              <ThemeToggle />
              <button className="logout-btn" onClick={handleLogout}>
                <span className="nav-icon">🚪</span>
                <span className="nav-label">Logout</span>
              </button>
            </div>
          </aside>

          {/* Main Content */}
          <div className="main-content">
            {/* Header */}
            <header className="header">
              <div className="header-left">
                <h1>{menuItems.find(item => item.id === activeTab)?.label}</h1>
              </div>
              <div className="header-right">
                <div className="notification-wrapper">
                  <button 
                    className="notification-btn" 
                    onClick={() => setShowNotifications(!showNotifications)}
                  >
                    🔔
                    {unreadCount > 0 && (
                      <span className="notification-badge">{unreadCount}</span>
                    )}
                  </button>
                  <NotificationPopup
                    isOpen={showNotifications}
                    onClose={() => setShowNotifications(false)}
                    notifications={notifications}
                  />
                </div>
                <div className="user-profile">
                  <div className="avatar">
                    {currentUser?.name?.charAt(0).toUpperCase() || 'U'}
                  </div>
                  <span>{currentUser?.name || 'User'}</span>
                </div>
              </div>
            </header>

            {/* Content Area */}
            <main className="content">
              {activeTab === 'dashboard' && (
                <div className="dashboard">
                  <div className="stats-grid">
                    <div className="stat-card">
                      <div className="stat-icon">👥</div>
                      <div className="stat-info">
                        <h3>1,234</h3>
                        <p>Total Users</p>
                      </div>
                    </div>
                    <div className="stat-card">
                      <div className="stat-icon">📁</div>
                      <div className="stat-info">
                        <h3>{projects.length}</h3>
                        <p>Active Projects</p>
                      </div>
                    </div>
                    <div className="stat-card">
                      <div className="stat-icon">📈</div>
                      <div className="stat-info">
                        <h3>89%</h3>
                        <p>Growth Rate</p>
                      </div>
                    </div>
                    <div className="stat-card">
                      <div className="stat-icon">💰</div>
                      <div className="stat-info">
                        <h3>$45.2k</h3>
                        <p>Revenue</p>
                      </div>
                    </div>
                  </div>

                  <div className="content-grid">
                    <div className="card">
                      <h3>Recent Activity</h3>
                      <div className="activity-list">
                        <div className="activity-item">
                          <span className="activity-icon">📝</span>
                          <div className="activity-details">
                            <p>New project created</p>
                            <span className="activity-time">2 hours ago</span>
                          </div>
                        </div>
                        <div className="activity-item">
                          <span className="activity-icon">👤</span>
                          <div className="activity-details">
                            <p>New user registered</p>
                            <span className="activity-time">5 hours ago</span>
                          </div>
                        </div>
                        <div className="activity-item">
                          <span className="activity-icon">✅</span>
                          <div className="activity-details">
                            <p>Task completed</p>
                            <span className="activity-time">1 day ago</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="card">
                      <h3>Quick Actions</h3>
                      <div className="quick-actions">
                        <button 
                          className="action-btn primary" 
                          onClick={() => setShowProjectModal(true)}
                        >
                          + New Project
                        </button>
                        <button className="action-btn secondary">+ Add User</button>
                        <button className="action-btn secondary">📊 Generate Report</button>
                        <button className="action-btn secondary">📧 Send Email</button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'tasks' && (
                <TasksPage
                  projects={projects}
                  onDeleteProject={handleDeleteProject}
                  onUpdateProjectStatus={handleUpdateProjectStatus}
                />
              )}

              {activeTab === 'analytics' && <AnalyticsPage />}

              {activeTab === 'users' && <UsersPage />}

              {activeTab === 'settings' && <SettingsPage />}
            </main>
          </div>

          {/* Project Modal */}
          <ProjectModal
            isOpen={showProjectModal}
            onClose={() => setShowProjectModal(false)}
            onAddProject={handleAddProject}
          />
        </div>
      </Router>
    </ThemeProvider>
  )
}

export default App
