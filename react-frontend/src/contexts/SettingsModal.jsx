import React from 'react';
import { X, Moon, Sun, Scroll, Send, Clock, Type, Globe, MessageCircle } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useSettings } from '../contexts/SettingsContext';

const SettingsModal = ({ isOpen, onClose }) => {
  const { isDarkMode, toggleTheme } = useTheme();
  const { settings, updateSettings } = useSettings();

  if (!isOpen) return null;

  const settingGroups = [
    {
      title: 'Appearance',
      icon: <Sun size={18} />,
      settings: [
        {
          key: 'theme',
          label: 'Theme',
          type: 'toggle',
          value: isDarkMode,
          onChange: toggleTheme,
          options: [
            { label: 'Light', value: false, icon: <Sun size={16} /> },
            { label: 'Dark', value: true, icon: <Moon size={16} /> }
          ]
        },
        {
          key: 'fontSize',
          label: 'Font Size',
          type: 'select',
          value: settings.fontSize,
          onChange: (value) => updateSettings({ fontSize: value }),
          options: [
            { label: 'Small', value: 'small' },
            { label: 'Medium', value: 'medium' },
            { label: 'Large', value: 'large' }
          ]
        }
      ]
    },
    {
      title: 'Behavior',
      icon: <Send size={18} />,
      settings: [
        {
          key: 'autoScroll',
          label: 'Auto-scroll',
          type: 'checkbox',
          value: settings.autoScroll,
          onChange: (value) => updateSettings({ autoScroll: value }),
          icon: <Scroll size={16} />
        },
        {
          key: 'enterToSend',
          label: 'Enter to send',
          type: 'checkbox',
          value: settings.enterToSend,
          onChange: (value) => updateSettings({ enterToSend: value }),
          icon: <Send size={16} />
        },
        {
          key: 'showTimestamps',
          label: 'Show timestamps',
          type: 'checkbox',
          value: settings.showTimestamps,
          onChange: (value) => updateSettings({ showTimestamps: value }),
          icon: <Clock size={16} />
        }
      ]
    },
    {
      title: 'Language',
      icon: <Globe size={18} />,
      settings: [
        {
          key: 'language',
          label: 'Interface Language',
          type: 'select',
          value: settings.language,
          onChange: (value) => updateSettings({ language: value }),
          options: [
            { label: 'English', value: 'english' },
            { label: 'Spanish', value: 'spanish' },
            { label: 'French', value: 'french' },
            { label: 'German', value: 'german' }
          ]
        }
      ]
    }
  ];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="settings-modal" onClick={e => e.stopPropagation()}>
        <div className="settings-header">
          <h2>Settings</h2>
          <button className="icon-button" onClick={onClose}>
            <X size={20} />
          </button>
        </div>
        
        <div className="settings-content">
          {settingGroups.map((group, index) => (
            <div key={index} className="settings-group">
              <div className="settings-group-header">
                <div className="settings-group-icon">
                  {group.icon}
                </div>
                <h3>{group.title}</h3>
              </div>
              
              <div className="settings-list">
                {group.settings.map((setting, settingIndex) => (
                  <div key={settingIndex} className="setting-item">
                    <div className="setting-info">
                      {setting.icon && (
                        <div className="setting-icon">
                          {setting.icon}
                        </div>
                      )}
                      <div className="setting-label">
                        <span>{setting.label}</span>
                      </div>
                    </div>
                    
                    <div className="setting-control">
                      {setting.type === 'checkbox' && (
                        <label className="toggle">
                          <input
                            type="checkbox"
                            checked={setting.value}
                            onChange={(e) => setting.onChange(e.target.checked)}
                          />
                          <span className="toggle-slider"></span>
                        </label>
                      )}
                      
                      {setting.type === 'select' && (
                        <select
                          value={setting.value}
                          onChange={(e) => setting.onChange(e.target.value)}
                          className="select-input"
                        >
                          {setting.options.map(option => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </select>
                      )}
                      
                      {setting.type === 'toggle' && (
                        <div className="theme-toggle">
                          {setting.options.map(option => (
                            <button
                              key={option.value}
                              className={`theme-option ${setting.value === option.value ? 'active' : ''}`}
                              onClick={() => setting.onChange(option.value)}
                            >
                              {option.icon}
                              <span>{option.label}</span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;