import React from 'react';
import { useFinance } from '../context/FinanceContext';
import './Settings.css';

const Settings = () => {
  const { currentRole, theme, toggleTheme } = useFinance();

  return (
    <section className="settings-container animate-fade-in">
      <header className="settings-header">
        <h1>Settings</h1>
        <p className="subtitle">Manage your account preferences and application settings.</p>
      </header>

      <div className="settings-content-wrapper">
        <div className="config-card glass">
          <div className="config-header">
            <h3>App Configuration</h3>
            <p>Personalize your experience</p>
          </div>
          
          <div className="config-items">
            <div className="config-item">
              <div className="item-info">
                <span>Dark Mode</span>
                <p>Switch between light and dark themes</p>
              </div>
              <button 
                className={`toggle-switch ${theme === 'dark' ? 'on' : ''}`}
                onClick={toggleTheme}
              >
                <div className="switch-handle" />
              </button>
            </div>
            
            <div className="config-item">
              <div className="item-info">
                <span>Current Role</span>
                <p>Your current access level</p>
              </div>
              <span className="role-badge">{currentRole}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Settings;
