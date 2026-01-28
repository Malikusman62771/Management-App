import React, { useState } from 'react'
import './SecuritySettings.css'

function SecuritySettings() {
  const [securitySettings, setSecuritySettings] = useState({
    twoFactorEnabled: false,
    emailNotifications: true,
    sessionTimeout: '30',
    passwordChangeRequired: false,
    loginAlerts: true,
    apiAccessEnabled: false,
    activeSessions: [
      {
        id: 1,
        device: 'Chrome on Windows',
        location: 'San Francisco, CA',
        ip: '192.168.1.1',
        lastActive: '2 hours ago',
        current: true
      },
      {
        id: 2,
        device: 'Safari on iPhone',
        location: 'New York, NY',
        ip: '10.0.0.1',
        lastActive: '2 days ago',
        current: false
      },
      {
        id: 3,
        device: 'Firefox on Mac',
        location: 'London, UK',
        ip: '172.16.0.1',
        lastActive: '1 week ago',
        current: false
      }
    ]
  })

  const [showPasswordModal, setShowPasswordModal] = useState(false)
  const [show2FAModal, setShow2FAModal] = useState(false)
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })

  const handleToggle = (setting) => {
    setSecuritySettings(prev => ({
      ...prev,
      [setting]: !prev[setting]
    }))
  }

  const handleSettingChange = (setting, value) => {
    setSecuritySettings(prev => ({
      ...prev,
      [setting]: value
    }))
  }

  const handlePasswordChange = (e) => {
    setPasswordData({
      ...passwordData,
      [e.target.name]: e.target.value
    })
  }

  const handlePasswordSubmit = (e) => {
    e.preventDefault()
    // Password change logic here
    console.log('Password change:', passwordData)
    setShowPasswordModal(false)
    setPasswordData({
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    })
  }

  const handleRevokeSession = (sessionId) => {
    setSecuritySettings(prev => ({
      ...prev,
      activeSessions: prev.activeSessions.filter(session => session.id !== sessionId)
    }))
  }

  const handleRevokeAllSessions = () => {
    setSecuritySettings(prev => ({
      ...prev,
      activeSessions: prev.activeSessions.filter(session => session.current)
    }))
  }

  return (
    <div className="security-settings">
      <div className="settings-section-header">
        <h3>Security Settings</h3>
        <p>Manage your account security and privacy</p>
      </div>

      {/* Two-Factor Authentication */}
      <div className="security-section">
        <h4>Two-Factor Authentication</h4>
        <p className="section-description">Add an extra layer of security to your account</p>
        
        <div className="security-option">
          <div className="security-info">
            <div className="security-status">
              <span className={`status-badge ${securitySettings.twoFactorEnabled ? 'enabled' : 'disabled'}`}>
                {securitySettings.twoFactorEnabled ? 'Enabled' : 'Disabled'}
              </span>
              <span className="status-description">
                {securitySettings.twoFactorEnabled 
                  ? 'Your account is protected with 2FA'
                  : 'Protect your account with an additional security layer'
                }
              </span>
            </div>
            <div className="security-actions">
              {!securitySettings.twoFactorEnabled ? (
                <button 
                  className="btn primary"
                  onClick={() => setShow2FAModal(true)}
                >
                  Enable 2FA
                </button>
              ) : (
                <>
                  <button className="btn secondary">Manage 2FA</button>
                  <button 
                    className="btn danger"
                    onClick={() => handleToggle('twoFactorEnabled')}
                  >
                    Disable
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Password */}
      <div className="security-section">
        <h4>Password</h4>
        <p className="section-description">Manage your password and authentication</p>
        
        <div className="security-option">
          <div className="security-info">
            <div className="password-strength">
              <span className="strength-label">Password Strength:</span>
              <div className="strength-bar">
                <div className="strength-fill strong"></div>
              </div>
              <span className="strength-text">Strong</span>
            </div>
            <span className="status-description">
              Last changed 3 months ago
            </span>
          </div>
          <div className="security-actions">
            <button 
              className="btn primary"
              onClick={() => setShowPasswordModal(true)}
            >
              Change Password
            </button>
          </div>
        </div>
      </div>

      {/* Session Management */}
      <div className="security-section">
        <h4>Session Management</h4>
        <p className="section-description">Control how long you stay logged in</p>
        
        <div className="session-settings">
          <div className="form-group">
            <label htmlFor="sessionTimeout">Auto-logout after</label>
            <select
              id="sessionTimeout"
              value={securitySettings.sessionTimeout}
              onChange={(e) => handleSettingChange('sessionTimeout', e.target.value)}
              className="select-input"
            >
              <option value="15">15 minutes</option>
              <option value="30">30 minutes</option>
              <option value="60">1 hour</option>
              <option value="240">4 hours</option>
              <option value="480">8 hours</option>
              <option value="0">Never</option>
            </select>
          </div>

          <div className="toggle-option">
            <label className="toggle-label">
              <input
                type="checkbox"
                checked={securitySettings.passwordChangeRequired}
                onChange={() => handleToggle('passwordChangeRequired')}
                className="toggle-input"
              />
              <span className="toggle-slider"></span>
              <span className="toggle-text">Require password change every 90 days</span>
            </label>
          </div>
        </div>
      </div>

      {/* Login Alerts */}
      <div className="security-section">
        <h4>Login Alerts</h4>
        <p className="section-description">Get notified about account activity</p>
        
        <div className="alert-options">
          <div className="toggle-option">
            <label className="toggle-label">
              <input
                type="checkbox"
                checked={securitySettings.emailNotifications}
                onChange={() => handleToggle('emailNotifications')}
                className="toggle-input"
              />
              <span className="toggle-slider"></span>
              <span className="toggle-text">Email notifications for new logins</span>
            </label>
          </div>

          <div className="toggle-option">
            <label className="toggle-label">
              <input
                type="checkbox"
                checked={securitySettings.loginAlerts}
                onChange={() => handleToggle('loginAlerts')}
                className="toggle-input"
              />
              <span className="toggle-slider"></span>
              <span className="toggle-text">Alert for suspicious login attempts</span>
            </label>
          </div>
        </div>
      </div>

      {/* Active Sessions */}
      <div className="security-section">
        <h4>Active Sessions</h4>
        <p className="section-description">Manage devices where you're currently logged in</p>
        
        <div className="sessions-list">
          {securitySettings.activeSessions.map(session => (
            <div key={session.id} className="session-item">
              <div className="session-info">
                <div className="session-device">
                  <span className="device-icon">
                    {session.device.includes('iPhone') ? '📱' : 
                     session.device.includes('Mac') ? '🖥️' : 
                     session.device.includes('Windows') ? '💻' : '📱'}
                  </span>
                  <div className="device-details">
                    <span className="device-name">{session.device}</span>
                    <span className="session-details">
                      {session.location} • {session.ip}
                    </span>
                    <span className="last-active">Last active: {session.lastActive}</span>
                  </div>
                </div>
                {session.current && (
                  <span className="current-session-badge">Current</span>
                )}
              </div>
              {!session.current && (
                <button 
                  className="btn danger small"
                  onClick={() => handleRevokeSession(session.id)}
                >
                  Revoke
                </button>
              )}
            </div>
          ))}
        </div>

        <div className="session-actions">
          <button 
            className="btn secondary"
            onClick={handleRevokeAllSessions}
          >
            Revoke All Other Sessions
          </button>
        </div>
      </div>

      {/* API Access */}
      <div className="security-section">
        <h4>API Access</h4>
        <p className="section-description">Manage API keys and third-party integrations</p>
        
        <div className="api-settings">
          <div className="toggle-option">
            <label className="toggle-label">
              <input
                type="checkbox"
                checked={securitySettings.apiAccessEnabled}
                onChange={() => handleToggle('apiAccessEnabled')}
                className="toggle-input"
              />
              <span className="toggle-slider"></span>
              <span className="toggle-text">Enable API Access</span>
            </label>
            <span className="option-description">Allow applications to access your account via API</span>
          </div>

          {securitySettings.apiAccessEnabled && (
            <div className="api-keys">
              <div className="api-key-item">
                <div className="api-key-info">
                  <code className="api-key">••••••••••••••••••••••••••••••••••••••••</code>
                  <span className="api-key-description">Created on Jan 15, 2024</span>
                </div>
                <div className="api-key-actions">
                  <button className="btn secondary small">Regenerate</button>
                  <button className="btn danger small">Revoke</button>
                </div>
              </div>
              <button className="btn secondary">Generate New API Key</button>
            </div>
          )}
        </div>
      </div>

      {/* Save Button */}
      <div className="settings-actions">
        <button className="btn primary">Save Security Settings</button>
      </div>

      {/* Password Change Modal */}
      {showPasswordModal && (
        <div className="modal-overlay">
          <div className="modal-container">
            <div className="modal-header">
              <h3>Change Password</h3>
              <button className="close-btn" onClick={() => setShowPasswordModal(false)}>×</button>
            </div>
            <form onSubmit={handlePasswordSubmit} className="modal-form">
              <div className="form-group">
                <label htmlFor="currentPassword">Current Password</label>
                <input
                  type="password"
                  id="currentPassword"
                  name="currentPassword"
                  value={passwordData.currentPassword}
                  onChange={handlePasswordChange}
                  required
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <label htmlFor="newPassword">New Password</label>
                <input
                  type="password"
                  id="newPassword"
                  name="newPassword"
                  value={passwordData.newPassword}
                  onChange={handlePasswordChange}
                  required
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <label htmlFor="confirmPassword">Confirm New Password</label>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  value={passwordData.confirmPassword}
                  onChange={handlePasswordChange}
                  required
                  className="form-input"
                />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn secondary" onClick={() => setShowPasswordModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn primary">
                  Change Password
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 2FA Modal */}
      {show2FAModal && (
        <div className="modal-overlay">
          <div className="modal-container">
            <div className="modal-header">
              <h3>Enable Two-Factor Authentication</h3>
              <button className="close-btn" onClick={() => setShow2FAModal(false)}>×</button>
            </div>
            <div className="modal-content">
              <div className="setup-steps">
                <div className="step">
                  <h4>Step 1: Choose your method</h4>
                  <div className="method-options">
                    <button className="method-option">
                      <span className="method-icon">📱</span>
                      <span className="method-name">Authenticator App</span>
                    </button>
                    <button className="method-option">
                      <span className="method-icon">📧</span>
                      <span className="method-name">Email</span>
                    </button>
                    <button className="method-option">
                      <span className="method-icon">💬</span>
                      <span className="method-name">SMS</span>
                    </button>
                  </div>
                </div>
              </div>
              <div className="modal-actions">
                <button className="btn secondary" onClick={() => setShow2FAModal(false)}>
                  Cancel
                </button>
                <button className="btn primary" onClick={() => {
                  setShow2FAModal(false)
                  handleToggle('twoFactorEnabled')
                }}>
                  Enable 2FA
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default SecuritySettings
