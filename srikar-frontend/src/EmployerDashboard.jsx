import React, { useState } from 'react';

const EmployeeDashboard = () => {
  const [activeTab, setActiveTab] = useState('summary');
  const [showEditModal, setShowEditModal] = useState(false);

  const [profile, setProfile] = useState({
    name: 'Akella Srikar',
    email: 'srikar@svaga.com',
    department: 'HR & Administration',
    role: 'Employee',
  });

  const leaveSummary = {
    totalLeaves: 30,
    leavesTaken: 12,
    remainingLeaves: 18,
  };

  const recentActivities = [
    'Approved leave request for Rajashekar',
    'Reviewed attendance report',
    'Updated employee salary details',
  ];

  const leaveHistory = [
    { date: '2025-05-12', reason: 'Medical', status: 'Approved' },
    { date: '2025-04-01', reason: 'Family Function', status: 'Approved' },
    { date: '2025-03-15', reason: 'Travel', status: 'Denied' },
  ];

  const timesheetData = [
    { date: '2025-05-28', task: 'Reviewed CVs', hours: 2 },
    { date: '2025-05-27', task: 'Team meeting', hours: 1 },
    { date: '2025-05-26', task: 'Updated employee records', hours: 3 },
  ];

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfile(prev => ({ ...prev, [name]: value }));
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'summary':
        return (
          <div style={styles.card}>
            <h3>Leave Summary</h3>
            <p><strong>Total Leaves:</strong> {leaveSummary.totalLeaves}</p>
            <p><strong>Leaves Taken:</strong> {leaveSummary.leavesTaken}</p>
            <p><strong>Remaining Leaves:</strong> {leaveSummary.remainingLeaves}</p>
          </div>
        );
      case 'activities':
        return (
          <div style={styles.card}>
            <h3>Recent Activities</h3>
            <ul>
              {recentActivities.map((activity, index) => (
                <li key={index}>{activity}</li>
              ))}
            </ul>
          </div>
        );
      case 'applyLeave':
        return (
          <div style={styles.card}>
            <h3>Apply for Leave</h3>
            <button style={styles.btn} onClick={() => alert('Apply Leave Clicked!')}>
              Open Leave Form
            </button>
          </div>
        );
      case 'leaveHistory':
        return (
          <div style={styles.card}>
            <h3>Leave History</h3>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Reason</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {leaveHistory.map((leave, index) => (
                  <tr key={index}>
                    <td>{leave.date}</td>
                    <td>{leave.reason}</td>
                    <td>{leave.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      case 'timesheet':
        return (
          <div style={styles.card}>
            <h3>Timesheet / Tasks</h3>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Task</th>
                  <th>Hours</th>
                </tr>
              </thead>
              <tbody>
                {timesheetData.map((entry, index) => (
                  <tr key={index}>
                    <td>{entry.date}</td>
                    <td>{entry.task}</td>
                    <td>{entry.hours}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Employee Dashboard</h2>

      <div style={styles.profileCard}>
        <h3>👤 {profile.name}</h3>
        <p>📧 {profile.email}</p>
        <p>🏢 {profile.department}</p>
        <p>🧑‍💼 {profile.role}</p>
        <button style={styles.editBtn} onClick={() => setShowEditModal(true)}>Edit Profile</button>
      </div>

      <nav style={styles.navbar}>
        {['summary', 'activities', 'applyLeave', 'leaveHistory', 'timesheet'].map(tab => (
          <button
            key={tab}
            style={activeTab === tab ? styles.activeBtn : styles.btn}
            onClick={() => setActiveTab(tab)}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1).replace(/([A-Z])/g, ' $1')}
          </button>
        ))}
      </nav>

      <div style={{ marginTop: 20 }}>{renderContent()}</div>

      {showEditModal && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <h3>Edit Profile</h3>
            <input
              name="name"
              value={profile.name}
              onChange={handleProfileChange}
              placeholder="Name"
              style={styles.input}
            />
            <input
              name="email"
              value={profile.email}
              onChange={handleProfileChange}
              placeholder="Email"
              style={styles.input}
            />
            <input
              name="department"
              value={profile.department}
              onChange={handleProfileChange}
              placeholder="Department"
              style={styles.input}
            />
            <input
              name="role"
              value={profile.role}
              onChange={handleProfileChange}
              placeholder="Role"
              style={styles.input}
            />
            <div style={{ textAlign: 'right' }}>
              <button onClick={() => setShowEditModal(false)} style={styles.saveBtn}>Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    padding: '40px',
    backgroundColor: '#f4f9fc',
    minHeight: '100vh',
    color: '#003366',
  },
  heading: {
    fontSize: '2.5rem',
    textAlign: 'center',
    marginBottom: '30px',
  },
  profileCard: {
    backgroundColor: '#e6f2ff',
    padding: '20px',
    borderRadius: '12px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    marginBottom: '30px',
    maxWidth: '600px',
    marginLeft: 'auto',
    marginRight: 'auto',
    textAlign: 'center',
  },
  editBtn: {
    marginTop: '10px',
    padding: '8px 16px',
    backgroundColor: '#3399ff',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
  },
  navbar: {
    display: 'flex',
    justifyContent: 'center',
    gap: '15px',
    flexWrap: 'wrap',
    marginBottom: '30px',
  },
  btn: {
    backgroundColor: '#3399ff',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '20px',
    cursor: 'pointer',
    fontSize: '1rem',
  },
  activeBtn: {
    backgroundColor: '#007acc',
    color: '#fff',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '20px',
    cursor: 'pointer',
    fontSize: '1rem',
    boxShadow: '0 0 10px #007accaa',
  },
  card: {
    backgroundColor: '#ffffff',
    padding: '25px',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    maxWidth: '700px',
    margin: '0 auto',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
  },
  modalOverlay: {
    position: 'fixed',
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modal: {
    backgroundColor: '#fff',
    padding: '30px',
    borderRadius: '10px',
    width: '300px',
    boxShadow: '0 5px 15px rgba(0,0,0,0.3)',
  },
  input: {
    width: '100%',
    marginBottom: '15px',
    padding: '10px',
    fontSize: '1rem',
    borderRadius: '6px',
    border: '1px solid #ccc',
  },
  saveBtn: {
    padding: '8px 16px',
    backgroundColor: '#007acc',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
  },
};

export default EmployeeDashboard;
