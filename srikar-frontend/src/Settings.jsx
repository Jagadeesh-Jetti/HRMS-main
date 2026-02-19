// src/Settings.js
import React from 'react';
import EmployeeSettings from './EmployeeSettings';
import AdminSettings from './AdminSettings';

const Settings = () => {
  const handleLogout = () => {
    alert('Logged out!');
    window.location.href = '/login';
  };

  const handleSave = () => {
    alert('Settings saved!');
    // Combine actual data if needed via context/state management
  };

  return (
    <div style={{
      padding: '20px',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      maxWidth: '1000px',
      margin: '0 auto',
      position: 'relative'
    }}>
      {/* Logout Button */}
      <div style={{ position: 'absolute', top: '20px', right: '20px' }}>
        <button
          onClick={handleLogout}
          style={{
            padding: '8px 16px',
            backgroundColor: '#f44336',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Logout
        </button>
      </div>

      <h2 style={{ textAlign: 'center' }}>Settings</h2>

      <div style={{ display: 'flex', gap: '40px', marginTop: '30px' }}>
        <EmployeeSettings />
        <AdminSettings />
      </div>

      <div style={{ textAlign: 'center', marginTop: '40px' }}>
        <button
          onClick={handleSave}
          style={{
            padding: '12px 24px',
            backgroundColor: '#0078d4',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Save All Settings
        </button>
      </div>
    </div>
  );
};

export default Settings;
