import React from 'react';

const LeaveStatus = () => {
  const leaveData = [
    { id: 1, type: 'Casual Leave', start: '2025-06-01', end: '2025-06-03', status: 'Approved' },
    { id: 2, type: 'Sick Leave', start: '2025-06-10', end: '2025-06-12', status: 'Pending' },
    { id: 3, type: 'Earned Leave', start: '2025-05-15', end: '2025-05-17', status: 'Rejected' },
  ];

  const summary = {
    total: 30,
    used: 12,
    remaining: 18,
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Approved': return '#4CAF50';
      case 'Pending': return '#FFC107';
      case 'Rejected': return '#F44336';
      default: return '#ccc';
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Leave Status</h2>
      <p style={styles.subText}>Track the approval status of your leave requests and leave balance.</p>

      {/* Summary Cards */}
      <div style={styles.cardContainer}>
        <div style={{ ...styles.card, backgroundColor: '#e0f7fa' }}>
          <h4>Total Leave</h4>
          <p>{summary.total} days</p>
        </div>
        <div style={{ ...styles.card, backgroundColor: '#ffe0b2' }}>
          <h4>Used</h4>
          <p>{summary.used} days</p>
        </div>
        <div style={{ ...styles.card, backgroundColor: '#dcedc8' }}>
          <h4>Remaining</h4>
          <p>{summary.remaining} days</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div style={styles.progressContainer}>
        <div style={styles.progressBarBackground}>
          <div style={{ ...styles.progressBarFill, width: `${(summary.used / summary.total) * 100}%` }}></div>
        </div>
        <p style={styles.progressLabel}>{summary.used} of {summary.total} days used</p>
      </div>

      {/* Table */}
      <table style={styles.table}>
        <thead>
          <tr>
            <th>Leave Type</th>
            <th>From</th>
            <th>To</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {leaveData.map(({ id, type, start, end, status }) => (
            <tr key={id}>
              <td>{type}</td>
              <td>{start}</td>
              <td>{end}</td>
              <td style={{ color: getStatusColor(status), fontWeight: 'bold' }}>{status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const styles = {
  container: {
    padding: '40px',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    backgroundColor: '#f9fcff',
    color: '#003366',
  },
  heading: {
    fontSize: '2rem',
    marginBottom: '10px',
  },
  subText: {
    fontSize: '1rem',
    marginBottom: '30px',
    color: '#555',
  },
  cardContainer: {
    display: 'flex',
    justifyContent: 'space-around',
    marginBottom: '30px',
    flexWrap: 'wrap',
    gap: '20px',
  },
  card: {
    flex: '1 1 200px',
    padding: '20px',
    borderRadius: '10px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    textAlign: 'center',
  },
  progressContainer: {
    marginBottom: '30px',
  },
  progressBarBackground: {
    width: '100%',
    height: '20px',
    backgroundColor: '#ddd',
    borderRadius: '10px',
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#3399ff',
    transition: 'width 0.5s ease-in-out',
  },
  progressLabel: {
    marginTop: '8px',
    fontSize: '0.9rem',
    textAlign: 'center',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    backgroundColor: '#fff',
    boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
    borderRadius: '8px',
    overflow: 'hidden',
  },
  th: {
    backgroundColor: '#3399ff',
    color: 'white',
    padding: '12px',
    textAlign: 'left',
  },
  td: {
    padding: '12px',
    borderBottom: '1px solid #ccc',
  },
};

export default LeaveStatus;
