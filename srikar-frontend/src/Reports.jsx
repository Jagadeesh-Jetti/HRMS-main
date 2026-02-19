import React, { useState } from 'react';

const Reports = () => {
  const [reports] = useState([
    { id: 1, title: 'May 2025 Leave Summary', generated: '2025-05-30', file: '/reports/may2025_leave.pdf' },
    { id: 2, title: 'Q1 2025 Absenteeism Report', generated: '2025-04-01', file: '/reports/q1_2025_absentee.pdf' },
    { id: 3, title: 'Annual Leave Report 2024', generated: '2025-01-10', file: '/reports/annual_2024.pdf' },
  ]);

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>📄 Leave Reports</h2>
      <p style={styles.subheading}>Generate, view, and download employee leave reports.</p>

      {/* Placeholder for filter controls */}
      <div style={styles.filterBox}>
        <input type="date" style={styles.input} />
        <span style={styles.to}>to</span>
        <input type="date" style={styles.input} />
        <button style={styles.button}>Filter</button>
      </div>

      <table style={styles.table}>
        <thead>
          <tr>
            <th>Title</th>
            <th>Date Generated</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {reports.length > 0 ? (
            reports.map(({ id, title, generated, file }) => (
              <tr key={id}>
                <td>{title}</td>
                <td>{generated}</td>
                <td>
                  <a
                    href={file}
                    download
                    style={styles.downloadBtn}
                  >
                    Download
                  </a>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3" style={styles.noData}>No reports available for the selected period.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

const styles = {
  container: {
    padding: '30px 5%',
    fontFamily: "'Segoe UI', Tahoma, Geneva, sans-serif",
    backgroundColor: '#f9fafc',
    minHeight: '100vh',
  },
  heading: {
    fontSize: '26px',
    marginBottom: '5px',
    color: '#0a66c2',
  },
  subheading: {
    fontSize: '15px',
    color: '#555',
    marginBottom: '20px',
  },
  filterBox: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    marginBottom: '20px',
    flexWrap: 'wrap',
  },
  input: {
    padding: '8px',
    fontSize: '14px',
    borderRadius: '6px',
    border: '1px solid #ccc',
  },
  to: {
    color: '#333',
    fontWeight: '500',
  },
  button: {
    padding: '8px 16px',
    backgroundColor: '#0a66c2',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 'bold',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    backgroundColor: '#fff',
    boxShadow: '0 0 8px rgba(0,0,0,0.05)',
    borderRadius: '8px',
    overflow: 'hidden',
  },
  downloadBtn: {
    textDecoration: 'none',
    backgroundColor: '#28a745',
    color: 'white',
    padding: '6px 12px',
    borderRadius: '4px',
    fontSize: '14px',
  },
  noData: {
    textAlign: 'center',
    padding: '20px',
    fontStyle: 'italic',
    color: '#777',
  },
};

export default Reports;
