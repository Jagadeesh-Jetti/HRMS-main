// src/ViewEmailsPage.js
import React from 'react';

const ViewEmailsPage = ({ emails }) => {
  return (
    <div style={styles.container}>
      <h2>Inbox – Employer Emails</h2>
      {emails.length === 0 ? (
        <p>No messages received yet.</p>
      ) : (
        emails.map((email, index) => (
          <div key={index} style={styles.emailCard}>
            <h4>{email.subject}</h4>
            <p>{email.message}</p>
            <small style={{ color: 'gray' }}>{email.date}</small>
          </div>
        ))
      )}
    </div>
  );
};

const styles = {
  container: {
    padding: '40px',
    fontFamily: 'Segoe UI, sans-serif',
  },
  emailCard: {
    background: '#f9f9f9',
    borderLeft: '4px solid #007bff',
    padding: '15px',
    marginBottom: '15px',
    boxShadow: '0 1px 4px rgba(0,0,0,0.1)',
  },
};

export default ViewEmailsPage;
