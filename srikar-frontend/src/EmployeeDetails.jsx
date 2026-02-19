// src/EmployeeDetails.js
import React from 'react';

const employees = [
  {
    id: '001',
    name: 'Srikar',
    email: 'srikar.akella03@gmail.com',
    department: 'Engineering',
    totalLeaves: 24,
    leavesTaken: 8,
    status: 'Active',
  },
  {
    id: '002',
    name: 'Tulasi naidu',
    email: 'tulasinaidu004@gmail.com',
    department: 'senior developer',
    totalLeaves: 20,
    leavesTaken: 5,
    status: 'Active',
  },
  {
    id: '003',
    name: 'Ram kumar',
    email: 'ramkumar563@gmail.com',
    department: 'developer',
    totalLeaves: 22,
    leavesTaken: 10,
    status: 'On Leave',
  },
];

const EmployeeDetails = () => {
  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Employee Details</h2>
      <p style={styles.subheading}>Overview of employee leave records</p>
      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Emp ID</th>
              <th style={styles.th}>Name</th>
              <th style={styles.th}>Email</th>
              <th style={styles.th}>Department</th>
              <th style={styles.th}>Total Leaves</th>
              <th style={styles.th}>Leaves Taken</th>
              <th style={styles.th}>Remaining</th>
              <th style={styles.th}>Status</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => (
              <tr key={emp.id} style={styles.row}>
                <td style={styles.td}>{emp.id}</td>
                <td style={styles.td}>{emp.name}</td>
                <td style={styles.td}>{emp.email}</td>
                <td style={styles.td}>{emp.department}</td>
                <td style={styles.td}>{emp.totalLeaves}</td>
                <td style={styles.td}>{emp.leavesTaken}</td>
                <td style={styles.td}>{emp.totalLeaves - emp.leavesTaken}</td>
                <td style={{ ...styles.td, color: emp.status === 'Active' ? 'green' : 'orange' }}>
                  {emp.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '40px',
    fontFamily: 'Segoe UI, sans-serif',
    backgroundColor: '#f5f9ff',
    minHeight: '100vh',
  },
  heading: {
    fontSize: '28px',
    color: '#333',
    marginBottom: '5px',
  },
  subheading: {
    fontSize: '16px',
    color: '#666',
    marginBottom: '20px',
  },
  tableWrapper: {
    overflowX: 'auto',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    backgroundColor: '#fff',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  th: {
    backgroundColor: '#007bff',
    color: 'white',
    padding: '12px',
    textAlign: 'left',
    fontSize: '14px',
  },
  td: {
    padding: '10px 12px',
    borderBottom: '1px solid #eee',
    fontSize: '14px',
  },
  row: {
    transition: 'background-color 0.2s ease',
  },
};

export default EmployeeDetails;
