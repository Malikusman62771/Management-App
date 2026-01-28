import React, { useState } from 'react'
import { useTheme } from '../../contexts/ThemeContext'
import './AppearanceSettings.css'

function AppearanceSettings() {
  const { theme, toggleTheme } = useTheme()
  const [appearanceSettings, setAppearanceSettings] = useState({
    theme: theme,
    fontSize: 'medium',
    sidebarCollapsed: false,
    compactMode: false,
    animationsEnabled: true,
    highContrast: false,
    language: 'en',
    dateFormat: 'MM/DD/YYYY',
    timeFormat: '12h'
  })

  const handleThemeChange = (newTheme) => {
    setAppearanceSettings(prev => ({ ...prev, theme: newTheme }))
    if (newTheme !== theme) {
      toggleTheme()
    }
  }

  const handleSettingChange = (setting, value) => {
    setAppearanceSettings(prev => ({
      ...prev,
      [setting]: value
    }))
  }

  const fontSizes = [
    { value: 'small', label: 'Small', description: '12px base font size' },
    { value: 'medium', label: 'Medium', description: '14px base font size' },
    { value: 'large', label: 'Large', description: '16px base font size' },
    { value: 'extra-large', label: 'Extra Large', description: '18px base font size' }
  ]

  const languages = [
    { value: 'en', label: 'English' },
    { value: 'es', label: 'Español' },
    { value: 'fr', label: 'Français' },
    { value: 'de', label: 'Deutsch' },
    { value: 'zh', label: '中文' },
    { value: 'ja', label: '日本語' }
  ]

  const dateFormats = [
    { value: 'MM/DD/YYYY', label: 'MM/DD/YYYY', example: '12/31/2024' },
    { value: 'DD/MM/YYYY', label: 'DD/MM/YYYY', example: '31/12/2024' },
    { value: 'YYYY-MM-DD', label: 'YYYY-MM-DD', example: '2024-12-31' },
    { value: 'DD-MM-YYYY', label: 'DD-MM-YYYY', example: '31-12-2024' }
  ]

  return (
    <div className="appearance-settings">
      <div className="settings-section-header">
        <h3>Appearance Settings</h3>
        <p>Customize the look and feel of your workspace</p>
      </div>

      {/* Theme Selection */}
      <div className="appearance-section">
        <h4>Theme</h4>
        <p className="section-description">Choose your preferred color scheme</p>
        
        <div className="theme-options">
          <div className="theme-option">
            <input
              type="radio"
              name="theme"
              id="light-theme"
              value="light"
              checked={appearanceSettings.theme === 'light'}
              onChange={() => handleThemeChange('light')}
              className="theme-input"
            />
            <label htmlFor="light-theme" className="theme-label">
              <div className="theme-preview light-theme-preview">
                <div className="preview-header"></div>
                <div className="preview-content">
                  <div className="preview-sidebar"></div>
                  <div className="preview-main">
                    <div className="preview-card"></div>
                  </div>
                </div>
              </div>
              <div className="theme-info">
                <span className="theme-name">Light</span>
                <span className="theme-description">Clean and bright interface</span>
              </div>
            </label>
          </div>

          <div className="theme-option">
            <input
              type="radio"
              name="theme"
              id="dark-theme"
              value="dark"
              checked={appearanceSettings.theme === 'dark'}
              onChange={() => handleThemeChange('dark')}
              className="theme-input"
            />
            <label htmlFor="dark-theme" className="theme-label">
              <div className="theme-preview dark-theme-preview">
                <div className="preview-header"></div>
                <div className="preview-content">
                  <div className="preview-sidebar"></div>
                  <div className="preview-main">
                    <div className="preview-card"></div>
                  </div>
                </div>
              </div>
              <div className="theme-info">
                <span className="theme-name">Dark</span>
                <span className="theme-description">Easy on the eyes in low light</span>
              </div>
            </label>
          </div>
        </div>
      </div>

      {/* Font Size */}
      <div className="appearance-section">
        <h4>Font Size</h4>
        <p className="section-description">Adjust the text size for better readability</p>
        
        <div className="font-size-options">
          {fontSizes.map(size => (
            <div key={size.value} className="font-size-option">
              <input
                type="radio"
                name="fontSize"
                id={`font-${size.value}`}
                value={size.value}
                checked={appearanceSettings.fontSize === size.value}
                onChange={() => handleSettingChange('fontSize', size.value)}
                className="font-size-input"
              />
              <label htmlFor={`font-${size.value}`} className="font-size-label">
                <div className="font-size-preview">
                  <span className={`preview-text ${size.value}`}>Aa</span>
                </div>
                <div className="font-size-info">
                  <span className="font-size-name">{size.label}</span>
                  <span className="font-size-description">{size.description}</span>
                </div>
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Layout Options */}
      <div className="appearance-section">
        <h4>Layout Options</h4>
        <p className="section-description">Customize the interface layout</p>
        
        <div className="layout-options">
          <div className="toggle-option">
            <label className="toggle-label">
              <input
                type="checkbox"
                checked={appearanceSettings.sidebarCollapsed}
                onChange={() => handleSettingChange('sidebarCollapsed', !appearanceSettings.sidebarCollapsed)}
                className="toggle-input"
              />
              <span className="toggle-slider"></span>
              <span className="toggle-text">Collapsed Sidebar</span>
            </label>
            <span className="option-description">Collapse sidebar by default to save space</span>
          </div>

          <div className="toggle-option">
            <label className="toggle-label">
              <input
                type="checkbox"
                checked={appearanceSettings.compactMode}
                onChange={() => handleSettingChange('compactMode', !appearanceSettings.compactMode)}
                className="toggle-input"
              />
              <span className="toggle-slider"></span>
              <span className="toggle-text">Compact Mode</span>
            </label>
            <span className="option-description">Reduce spacing and padding for more content</span>
          </div>

          <div className="toggle-option">
            <label className="toggle-label">
              <input
                type="checkbox"
                checked={appearanceSettings.animationsEnabled}
                onChange={() => handleSettingChange('animationsEnabled', !appearanceSettings.animationsEnabled)}
                className="toggle-input"
              />
              <span className="toggle-slider"></span>
              <span className="toggle-text">Enable Animations</span>
            </label>
            <span className="option-description">Show smooth transitions and animations</span>
          </div>

          <div className="toggle-option">
            <label className="toggle-label">
              <input
                type="checkbox"
                checked={appearanceSettings.highContrast}
                onChange={() => handleSettingChange('highContrast', !appearanceSettings.highContrast)}
                className="toggle-input"
              />
              <span className="toggle-slider"></span>
              <span className="toggle-text">High Contrast</span>
            </label>
            <span className="option-description">Increase contrast for better visibility</span>
          </div>
        </div>
      </div>

      {/* Regional Settings */}
      <div className="appearance-section">
        <h4>Regional Settings</h4>
        <p className="section-description">Configure language and format preferences</p>
        
        <div className="regional-options">
          <div className="select-group">
            <label htmlFor="language">Language</label>
            <select
              id="language"
              value={appearanceSettings.language}
              onChange={(e) => handleSettingChange('language', e.target.value)}
              className="select-input"
            >
              {languages.map(lang => (
                <option key={lang.value} value={lang.value}>
                  {lang.label}
                </option>
              ))}
            </select>
          </div>

          <div className="select-group">
            <label htmlFor="dateFormat">Date Format</label>
            <select
              id="dateFormat"
              value={appearanceSettings.dateFormat}
              onChange={(e) => handleSettingChange('dateFormat', e.target.value)}
              className="select-input"
            >
              {dateFormats.map(format => (
                <option key={format.value} value={format.value}>
                  {format.label}
                </option>
              ))}
            </select>
            <span className="format-example">Example: {dateFormats.find(f => f.value === appearanceSettings.dateFormat)?.example}</span>
          </div>

          <div className="select-group">
            <label htmlFor="timeFormat">Time Format</label>
            <select
              id="timeFormat"
              value={appearanceSettings.timeFormat}
              onChange={(e) => handleSettingChange('timeFormat', e.target.value)}
              className="select-input"
            >
              <option value="12h">12-hour (AM/PM)</option>
              <option value="24h">24-hour</option>
            </select>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="settings-actions">
        <button className="btn primary">Save Appearance Settings</button>
      </div>
    </div>
  )
}

export default AppearanceSettings
