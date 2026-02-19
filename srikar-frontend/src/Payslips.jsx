import React, { useState } from 'react';

const Payslips = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [payslips] = useState([
    { id: 1, month: 'April 2025', employeeName: 'Srikar', department: 'Developer', netPay: '30,200', fileUrl: '/payslips/april2025_srikar.pdf' },
    { id: 2, month: 'March 2025', employeeName: 'Akash', department: 'Trainee', netPay: '13,800', fileUrl: '/payslips/march2025_akash.pdf' },
    { id: 3, month: 'March 2025', employeeName: 'Meghana', department: 'Finance', netPay: '24,000', fileUrl: '/payslips/march2025_meghana.pdf' },
  ]);

  const filteredPayslips = payslips.filter(payslip =>
    `${payslip.employeeName} ${payslip.month}`.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Payslips</h2>
      <p style={styles.subHeading}>Search, view, and download payslips easily.</p>

      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search by employee or month..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={styles.searchInput}
      />

      {/* Table */}
      <table style={styles.table}>
        <thead>
          <tr style={styles.tableHeader}>
            <th>Employee</th>
            <th>Department</th>
            <th>Month</th>
            <th>Net Pay</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredPayslips.length > 0 ? (
            filteredPayslips.map((payslip) => (
              <tr key={payslip.id} style={styles.tableRow}>
                <td>{payslip.employeeName}</td>
                <td>{payslip.department}</td>
                <td>{payslip.month}</td>
                <td>₹{payslip.netPay}</td>
                <td>
                  <a
                    href={payslip.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={styles.button}
                    title="View Payslip"
                  >
                    📄 View
                  </a>
                  <a
                    href={payslip.fileUrl}
                    download
                    style={{ ...styles.button, backgroundColor: '#28a745', marginLeft: '10px' }}
                    title="Download Payslip"
                  >
                    ⬇️ Download
                  </a>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" style={styles.noResults}>No payslips found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

// Enhanced styles
const styles = {
  container: {
    padding: '30px',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    maxWidth: '1000px',
    margin: '0 auto',
  },
  heading: {
    fontSize: '28px',
    marginBottom: '5px',
    color: '#003366',
  },
  subHeading: {
    color: '#666',
    marginBottom: '20px',
  },
  searchInput: {
    width: '100%',
    padding: '10px',
    marginBottom: '20px',
    fontSize: '1rem',
    borderRadius: '8px',
    border: '1px solid #ccc',
    boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.1)',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    backgroundColor: '#fff',
    borderRadius: '10px',
    overflow: 'hidden',
    boxShadow: '0 0 10px rgba(0,0,0,0.05)',
  },
  tableHeader: {
    backgroundColor: '#0078d4',
    color: '#fff',
  },
  tableRow: {
    borderBottom: '1px solid #f1f1f1',
    transition: 'background-color 0.3s',
  },
  button: {
    textDecoration: 'none',
    backgroundColor: '#0078d4',
    color: '#fff',
    padding: '6px 12px',
    borderRadius: '6px',
    fontSize: '14px',
    transition: 'background-color 0.3s',
  },
  noResults: {
    textAlign: 'center',
    padding: '20px',
    color: '#999',
  },
};

export default Payslips;
