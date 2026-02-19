import React, { useState } from 'react';

const ManageRequests = () => {
  const [requests, setRequests] = useState([
    { id: 1, employee: 'Srikar', type: 'Casual Leave', from: '2025-06-01', to: '2025-06-03', status: 'Pending' },
    { id: 2, employee: 'Akash', type: 'Sick Leave', from: '2025-05-28', to: '2025-05-30', status: 'Pending' },
    { id: 3, employee: 'Divya', type: 'Earned Leave', from: '2025-06-10', to: '2025-06-15', status: 'Approved' },
  ]);

  const [search, setSearch] = useState('');

  const handleAction = (id, action) => {
    setRequests(prev =>
      prev.map(req => (req.id === id ? { ...req, status: action } : req))
    );
  };

  const filteredRequests = requests.filter(req =>
    req.employee.toLowerCase().includes(search.toLowerCase()) ||
    req.status.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>📂 Manage Leave Requests</h2>
      <p style={styles.subheading}>Review, approve, or reject employee leave applications.</p>

      <input
        type="text"
        placeholder="Search by employee or status..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.searchInput}
      />

      <table style={styles.table}>
        <thead>
          <tr>
            <th>Employee</th>
            <th>Leave Type</th>
            <th>From</th>
            <th>To</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredRequests.length ? (
            filteredRequests.map(({ id, employee, type, from, to, status }) => (
              <tr key={id}>
                <td>{employee}</td>
                <td>{type}</td>
                <td>{from}</td>
                <td>{to}</td>
                <td style={{ fontWeight: 'bold', color: statusColor(status) }}>{status}</td>
                <td>
                  {status === 'Pending' ? (
                    <>
                      <button onClick={() => handleAction(id, 'Approved')} style={styles.approveBtn}>✅</button>
                      <button onClick={() => handleAction(id, 'Rejected')} style={styles.rejectBtn}>❌</button>
                    </>
                  ) : (
                    <span style={{ fontStyle: 'italic' }}>No action</span>
                  )}
                </td>
              </tr>
            ))
          ) : (
            <tr><td colSpan="6" style={styles.noData}>No matching requests found.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

// Utility for status color
const statusColor = (status) => {
  switch (status) {
    case 'Approved': return 'green';
    case 'Rejected': return 'red';
    default: return '#f39c12';
  }
};

const styles = {
  container: {
    padding: '30px 5%',
    fontFamily: "'Segoe UI', Tahoma, sans-serif",
    backgroundColor: '#f9fafa',
    minHeight: '100vh',
  },
  heading: {
    fontSize: '26px',
    marginBottom: '5px',
    color: '#0a66c2',
  },
  subheading: {
    fontSize: '16px',
    color: '#555',
    marginBottom: '20px',
  },
  searchInput: {
    width: '100%',
    padding: '10px',
    fontSize: '15px',
    marginBottom: '20px',
    border: '1px solid #ccc',
    borderRadius: '6px',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    backgroundColor: '#fff',
    boxShadow: '0 0 8px rgba(0,0,0,0.05)',
    borderRadius: '10px',
    overflow: 'hidden',
  },
  approveBtn: {
    backgroundColor: '#28a745',
    color: 'white',
    border: 'none',
    padding: '6px 10px',
    marginRight: '8px',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  rejectBtn: {
    backgroundColor: '#dc3545',
    color: 'white',
    border: 'none',
    padding: '6px 10px',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  noData: {
    textAlign: 'center',
    padding: '20px',
    fontStyle: 'italic',
    color: '#777',
  },
};

export default ManageRequests;
