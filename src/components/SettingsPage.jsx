import React, { useState } from 'react'
import { useTheme } from '../contexts/ThemeContext'
import ProfileSettings from './settings/ProfileSettings'
import NotificationSettings from './settings/NotificationSettings'
import AppearanceSettings from './settings/AppearanceSettings'
import SecuritySettings from './settings/SecuritySettings'
import './SettingsPage.css'

function SettingsPage() {
  const [activeSection, setActiveSection] = useState('profile')
  const { theme } = useTheme()

  const settingsSections = [
    {
      id: 'profile',
      label: 'Profile',
      icon: '👤',
      description: 'Manage your personal information'
    },
    {
      id: 'notifications',
      label: 'Notifications',
      icon: '🔔',
      description: 'Configure notification preferences'
    },
    {
      id: 'appearance',
      label: 'Appearance',
      icon: '🎨',
      description: 'Customize the look and feel'
    },
    {
      id: 'security',
      label: 'Security',
      icon: '🔒',
      description: 'Manage your security settings'
    }
  ]

  const renderActiveSection = () => {
    switch (activeSection) {
      case 'profile':
        return <ProfileSettings />
      case 'notifications':
        return <NotificationSettings />
      case 'appearance':
        return <AppearanceSettings />
      case 'security':
        return <SecuritySettings />
      default:
        return <ProfileSettings />
    }
  }

  return (
    <div className="settings-page">
      <div className="settings-header">
        <h2>Settings</h2>
        <p>Manage your account and application preferences</p>
      </div>

      <div className="settings-content">
        {/* Settings Sidebar */}
        <aside className="settings-sidebar">
          <nav className="settings-nav">
            {settingsSections.map(section => (
              <button
                key={section.id}
                className={`settings-nav-item ${activeSection === section.id ? 'active' : ''}`}
                onClick={() => setActiveSection(section.id)}
              >
                <span className="settings-nav-icon">{section.icon}</span>
                <div className="settings-nav-content">
                  <span className="settings-nav-label">{section.label}</span>
                  <span className="settings-nav-description">{section.description}</span>
                </div>
              </button>
            ))}
          </nav>
        </aside>

        {/* Settings Main Content */}
        <main className="settings-main">
          <div className="settings-section">
            {renderActiveSection()}
          </div>
        </main>
      </div>
    </div>
  )
}

export default SettingsPage
