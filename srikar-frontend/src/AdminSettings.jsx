// src/AdminSettings.js
import React, { useState } from 'react';

const AdminSettings = () => {
  const [settings, setSettings] = useState({
    defaultLeaveQuota: 20,
    carryOverEnabled: true,
    maxCarryOver: 5,
    leaveTypes: ['Annual Leave', 'Sick Leave'],
    newLeaveType: '',
    approvalMode: 'Manual',
    maxSickDays: 10,
    syncCalendar: false,
  });

  const update = (field, value) => {
    setSettings(prev => ({ ...prev, [field]: value }));
  };

  const addLeaveType = () => {
    const { newLeaveType, leaveTypes } = settings;
    if (newLeaveType.trim() && !leaveTypes.includes(newLeaveType)) {
      update('leaveTypes', [...leaveTypes, newLeaveType.trim()]);
      update('newLeaveType', '');
    }
  };

  const removeLeaveType = (typeToRemove) => {
    update('leaveTypes', settings.leaveTypes.filter(type => type !== typeToRemove));
  };

  return (
    <div style={{ flex: 1 }}>
      <h3>Admin Settings</h3>

      <label>
        Default Leave Quota (days):
        <input
          type="number"
          value={settings.defaultLeaveQuota}
          onChange={e => update('defaultLeaveQuota', parseInt(e.target.value))}
          style={inputStyle}
        />
      </label>

      {/* Inline Toggle: Carry Over */}
      <div style={{ marginTop: '20px' }}>
        <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
          <span style={{ marginRight: '12px' }}>Allow Carry Over</span>
          <div
            onClick={() => update('carryOverEnabled', !settings.carryOverEnabled)}
            style={{
              width: '50px',
              height: '24px',
              background: settings.carryOverEnabled ? '#4caf50' : '#ccc',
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
                left: settings.carryOverEnabled ? '26px' : '2px',
                transition: 'left 0.3s',
              }}
            />
          </div>
        </label>
      </div>

      {settings.carryOverEnabled && (
        <label>
          Max Carry Over Limit (days):
          <input
            type="number"
            value={settings.maxCarryOver}
            onChange={e => update('maxCarryOver', parseInt(e.target.value))}
            style={inputStyle}
          />
        </label>
      )}

      <label>
        Max Sick Days per Year:
        <input
          type="number"
          value={settings.maxSickDays}
          onChange={e => update('maxSickDays', parseInt(e.target.value))}
          style={inputStyle}
        />
      </label>

      <label>
        Leave Approval Mode:
        <select
          value={settings.approvalMode}
          onChange={e => update('approvalMode', e.target.value)}
          style={inputStyle}
        >
          <option>Manual</option>
          <option>Auto</option>
        </select>
      </label>

      {/* Inline Toggle: Calendar Sync */}
      <div style={{ marginTop: '20px' }}>
        <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
          <span style={{ marginRight: '12px' }}>Enable Calendar Sync</span>
          <div
            onClick={() => update('syncCalendar', !settings.syncCalendar)}
            style={{
              width: '50px',
              height: '24px',
              background: settings.syncCalendar ? '#4caf50' : '#ccc',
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
                left: settings.syncCalendar ? '26px' : '2px',
                transition: 'left 0.3s',
              }}
            />
          </div>
        </label>
      </div>

      <div style={{ marginTop: '20px' }}>
        <h4>Leave Types</h4>
        <ul>
          {settings.leaveTypes.map((type, index) => (
            <li key={index}>
              {type}
              <button
                onClick={() => removeLeaveType(type)}
                style={{
                  marginLeft: '10px',
                  backgroundColor: '#e74c3c',
                  color: '#fff',
                  border: 'none',
                  padding: '4px 8px',
                  cursor: 'pointer',
                }}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>

        <input
          type="text"
          value={settings.newLeaveType}
          onChange={e => update('newLeaveType', e.target.value)}
          placeholder="New leave type"
          style={{ padding: '6px', width: '65%', marginRight: '10px' }}
        />
        <button
          onClick={addLeaveType}
          style={{
            backgroundColor: '#28a745',
            color: '#fff',
            padding: '6px 12px',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          Add
        </button>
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

export default AdminSettings;
