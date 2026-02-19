// src/EmployeeSettings.js
import React, { useState } from 'react';

const EmployeeSettings = () => {
  const [settings, setSettings] = useState({
    name: '',
    email: '',
    phone: '',
    department: '',
    notificationsEnabled: true,
    preferredLeaveType: 'Annual Leave',
  });

  const update = (field, value) => {
    setSettings(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div style={{ flex: 1 }}>
      <h3>Employee Settings</h3>

      <label>
        Name:
        <input
          type="text"
          value={settings.name}
          onChange={e => update('name', e.target.value)}
          style={inputStyle}
        />
      </label>

      <label>
        Email:
        <input
          type="email"
          value={settings.email}
          onChange={e => update('email', e.target.value)}
          style={inputStyle}
        />
      </label>

      <label>
        Phone Number:
        <input
          type="tel"
          value={settings.phone}
          onChange={e => update('phone', e.target.value)}
          style={inputStyle}
        />
      </label>

      <label>
        Department:
        <input
          type="text"
          value={settings.department}
          onChange={e => update('department', e.target.value)}
          style={inputStyle}
        />
      </label>

      <label>
        Preferred Leave Type:
        <select
          value={settings.preferredLeaveType}
          onChange={e => update('preferredLeaveType', e.target.value)}
          style={inputStyle}
        >
          <option>Annual Leave</option>
          <option>Sick Leave</option>
          <option>Casual Leave</option>
        </select>
      </label>

      {/* Inline Stylish Toggle */}
      <div style={{ marginTop: '20px' }}>
        <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
          <span style={{ marginRight: '12px' }}>Enable Notifications</span>
          <div
            onClick={() => update('notificationsEnabled', !settings.notificationsEnabled)}
            style={{
              width: '50px',
              height: '24px',
              background: settings.notificationsEnabled ? '#4caf50' : '#ccc',
              borderRadius: '12px',
              position: 'relative',
              transition: 'background 0.3s',
            }}
          >
            <div
              style={{
                width: '22px',
                height: '22px',
                background: '#fff',
                borderRadius: '50%',
                position: 'absolute',
                top: '1px',
                left: settings.notificationsEnabled ? '26px' : '2px',
                transition: 'left 0.3s',
              }}
            />
          </div>
        </label>
      </div>
    </div>
  );
};

const inputStyle = {
  padding: '8px',
  width: '100%',
  marginTop: '6px',
  marginBottom: '12px',
};

export default EmployeeSettings;
