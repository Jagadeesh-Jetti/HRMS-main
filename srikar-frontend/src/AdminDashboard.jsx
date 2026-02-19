import React, { useState } from 'react'; 

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [showEditModal, setShowEditModal] = useState(false);
  const [profile, setProfile] = useState({
    name: 'Akella Srikar',
    email: 'srikar@svaga.com',
    role: 'System Administrator',
    department: 'HR & IT',
  });

  const stats = {
    users: 128,
    online: 24,
    errors: 3,
    uptime: '99.97%',
  };

  const leaveTypes = [
    { type: 'Casual Leave', days: 12 },
    { type: 'Sick Leave', days: 10 },
    { type: 'Earned Leave', days: 15 },
    { type: 'Maternity Leave', days: 90 },
    { type: 'Paternity Leave', days: 10 },
  ];

  // Sample data for requests and reports
  const requests = [
    { id: 1, type: 'Leave Request', user: 'srkar', status: 'Pending' },
    { id: 2, type: 'Access Request', user: 'praneeth', status: 'Approved' },
    { id: 3, type: 'Equipment Request', user: 'mabish', status: 'Denied' },
  ];

  const reports = [
    { id: 1, title: 'Monthly User Activity', date: '2025-05-01' },
    { id: 2, title: 'System Error Logs', date: '2025-05-25' },
    { id: 3, title: 'Leave Summary Report', date: '2025-05-28' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div style={styles.cardContainer}>
            <div style={styles.card}><h3>Total Users</h3><p>{stats.users}</p></div>
            <div style={styles.card}><h3>Online Now</h3><p>{stats.online}</p></div>
            <div style={styles.card}><h3>System Errors</h3><p>{stats.errors}</p></div>
            <div style={styles.card}><h3>System Uptime</h3><p>{stats.uptime}</p></div>
          </div>
        );
      case 'users':
        return (
          <div style={styles.card}>
            <h3>User Management</h3>
            <p>View, add, or remove users from the system.</p>
            <button style={styles.button}>Manage Users</button>
          </div>
        );
      case 'requests':
        return (
          <div style={styles.card}>
            <h3>Requests</h3>
            <table style={styles.table}>
              <thead style={styles.thead}>
                <tr>
                  <th style={styles.th}>Type</th>
                  <th style={styles.th}>User</th>
                  <th style={styles.th}>Status</th>
                </tr>
              </thead>
              <tbody>
                {requests.map(({ id, type, user, status }) => (
                  <tr key={id}>
                    <td style={styles.td}>{type}</td>
                    <td style={styles.td}>{user}</td>
                    <td style={styles.td}>{status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      case 'reports':
        return (
          <div style={styles.card}>
            <h3>Reports</h3>
            <ul>
              {reports.map(({ id, title, date }) => (
                <li key={id}>{title} - <em>{date}</em></li>
              ))}
            </ul>
          </div>
        );
      case 'leave':
        return (
          <div style={styles.card}>
            <h3>Leave Structure</h3>
            <table style={styles.table}>
              <thead style={styles.thead}>
                <tr><th style={styles.th}>Leave Type</th><th style={styles.th}>Days Allocated</th></tr>
              </thead>
              <tbody>
                {leaveTypes.map((leave, index) => (
                  <tr key={index}>
                    <td style={styles.td}>{leave.type}</td>
                    <td style={styles.td}>{leave.days}</td>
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

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfile({ ...profile, [name]: value });
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>ADMIN DASHBOARD</h2>

      {/* Profile Card */}
      <div style={styles.profileCard}>
        <h3>{profile.name}</h3>
        <p><strong>Email:</strong> {profile.email}</p>
        <p><strong>Role:</strong> {profile.role}</p>
        <p><strong>Department:</strong> {profile.department}</p>
        <button style={styles.editBtn} onClick={() => setShowEditModal(true)}>Edit Profile</button>
      </div>

      {/* Tabs */}
      <nav style={styles.navbar}>
        {['overview', 'users', 'requests', 'reports', 'leave'].map((tab) => (
          <button
            key={tab}
            style={activeTab === tab ? styles.activeBtn : styles.btn}
            onClick={() => setActiveTab(tab)}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </nav>

      {renderContent()}

      {/* Edit Profile Modal */}
      {showEditModal && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <h3>Edit Profile</h3>
            <input
              type="text"
              name="name"
              value={profile.name}
              onChange={handleInputChange}
              placeholder="Name"
              style={styles.input}
            />
            <input
              type="email"
              name="email"
              value={profile.email}
              onChange={handleInputChange}
              placeholder="Email"
              style={styles.input}
            />
            <input
              type="text"
              name="role"
              value={profile.role}
              onChange={handleInputChange}
              placeholder="Role"
              style={styles.input}
            />
            <input
              type="text"
              name="department"
              value={profile.department}
              onChange={handleInputChange}
              placeholder="Department"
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
    marginBottom: '20px',
  },
  profileCard: {
    backgroundColor: '#e6f2ff',
    padding: '20px',
    borderRadius: '12px',
    boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
    marginBottom: '30px',
    maxWidth: '600px',
    marginLeft: 'auto',
    marginRight: 'auto',
    textAlign: 'center',
  },
  editBtn: {
    marginTop: '10px',
    padding: '8px 16px',
    fontSize: '0.9rem',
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
    marginBottom: '30px',
    flexWrap: 'wrap',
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
  cardContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '20px',
  },
  card: {
    backgroundColor: '#fff',
    padding: '25px',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    width: '100%',
    maxWidth: '600px',
    margin: '0 auto',
    textAlign: 'center',
  },
  button: {
    marginTop: '15px',
    padding: '10px 20px',
    fontSize: '1rem',
    borderRadius: '8px',
    backgroundColor: '#3399ff',
    color: '#fff',
    border: 'none',
    cursor: 'pointer',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    marginTop: '15px',
  },
  thead: {
    backgroundColor: '#3399ff',
    color: '#fff',
  },
  th: {
    padding: '12px',
    borderBottom: '2px solid #ccc',
    textAlign: 'left',
  },
  td: {
    padding: '10px',
    borderBottom: '1px solid #ccc',
    textAlign: 'left',
  },
  modalOverlay: {
    position: 'fixed',
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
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

export default AdminDashboard;
